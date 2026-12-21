// ───────────────────────────── index of the text of the documents (to recognize copied passages) ─────────────────────────────
// For every PDF and .docx of the source folders the index keeps the normalized text (only letters and digits) and the
// start of each page. It lives in IndexedDB, on each device: it is not synced.

const INDEX_EXTS = ["pdf", "docx"];
const INDEX_VERSION = 2;

// Printed page numbers: on every page, look at the numbers at the start and at the end of the text (running heads
// and footers). If "number − PDF page" is the same on many pages, that is the offset between the PDF page and the
// printed page. Needed because the page labels of PDFs are sometimes wrong (JSTOR counts its cover page too) and
// because scanned books have none.
function detectPageOffset(pages) {
  const counts = new Map();
  let withNums = 0;
  pages.forEach((t, i) => {
    const s = String(t || "").replace(/\s+/g, " ").trim();
    if (s.length < 200) return;
    const zones = s.slice(0, 160) + " | " + s.slice(-260);
    const nums = new Set();
    for (const m of zones.matchAll(/(?<![\d.,/:])(\d{1,4})(?![\d]|[.,/:]\d)/g)) {
      const n = Number(m[1]);
      if (n >= 1 && n <= 5000) nums.add(n);
    }
    if (!nums.size) return;
    withNums++;
    for (const off of new Set(Array.from(nums, (n) => n - (i + 1)))) counts.set(off, (counts.get(off) || 0) + 1);
  });
  let best = null, bestN = 0;
  for (const [off, c] of counts) if (c > bestN || (c === bestN && off === 0)) { best = off; bestN = c; }
  if (best == null || bestN < 3 || bestN < withNums * 0.4) return null;
  return best;
}

function pageAt(starts, idx) {
  let lo = 0, hi = starts.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (starts[mid] <= idx) lo = mid; else hi = mid - 1;
  }
  return lo + 1;
}

class TextIndex extends Events {
  constructor(plugin) {
    super();
    this.plugin = plugin;
    this.app = plugin.app;
    this.docs = new Map();
    this.db = null;
    this.running = false;
    this.again = false;
    this.stopped = false;
    this.status = { done: 0, total: 0, current: null };
  }

  dbName() { return `bibliography-index-${this.app.appId || this.app.vault.getName()}`; }

  async openDb() {
    if (this.db) return this.db;
    this.db = await new Promise((resolve, reject) => {
      const req = indexedDB.open(this.dbName(), 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains("docs")) db.createObjectStore("docs", { keyPath: "path" });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return this.db;
  }
  async store(mode, fn) {
    const db = await this.openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction("docs", mode);
      const req = fn(tx.objectStore("docs"));
      tx.oncomplete = () => resolve(req ? req.result : undefined);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  }

  async load() {
    try {
      const recs = await this.store("readonly", (s) => s.getAll());
      for (const r of recs || []) this.docs.set(r.path, r);
    } catch (e) {
      console.warn(`${PLUGIN_NAME}: document index not available`, e);
    }
  }

  close() {
    this.stopped = true;
    try { if (this.db) this.db.close(); } catch (e) { /* already closed */ }
    this.db = null;
  }

  wantedFiles() {
    const s = this.plugin.settings;
    const out = new Map();
    for (const f of this.app.vault.getFiles()) {
      if (!INDEX_EXTS.includes(f.extension)) continue;
      if (isInFolders(f.path, s.sourceFolders) && !isInFolders(f.path, s.libraryExclude)) out.set(f.path, f);
    }
    for (const it of this.plugin.archive.all()) {
      for (const p of it._files || []) {
        const f = this.app.vault.getAbstractFileByPath(p);
        if (f instanceof TFile && INDEX_EXTS.includes(f.extension)) out.set(f.path, f);
      }
    }
    return out;
  }

  async update() {
    if (this.running) { this.again = true; return; }
    this.running = true;
    try {
      do {
        this.again = false;
        const wanted = this.wantedFiles();
        for (const p of Array.from(this.docs.keys())) {
          if (!wanted.has(p)) {
            this.docs.delete(p);
            this.store("readwrite", (s) => s.delete(p)).catch(() => {});
          }
        }
        const todo = Array.from(wanted.values()).filter((f) => {
          const d = this.docs.get(f.path);
          return !d || d.v !== INDEX_VERSION || d.mtime !== f.stat.mtime || d.size !== f.stat.size;
        });
        todo.sort((a, b) => a.stat.size - b.stat.size);
        this.status = { done: 0, total: todo.length, current: null };
        this.trigger("status", this.status);
        for (const f of todo) {
          if (this.stopped) return;
          this.status.current = f.path;
          this.trigger("status", this.status);
          let rec;
          try {
            rec = await this.extract(f);
          } catch (e) {
            console.warn(`${PLUGIN_NAME}: cannot read the text of`, f.path, e);
            rec = { v: INDEX_VERSION, path: f.path, mtime: f.stat.mtime, size: f.stat.size, text: "", starts: [0], labels: null, pages: 0, printedOffset: null, error: String((e && e.message) || e) };
          }
          if (this.stopped) return;
          this.docs.set(f.path, rec);
          try { await this.store("readwrite", (s) => s.put(rec)); } catch (e) { /* tried again at the next start */ }
          this.status.done++;
          await sleep(20);
        }
      } while (this.again && !this.stopped);
    } finally {
      this.running = false;
      this.status.current = null;
      this.trigger("status", this.status);
    }
  }

  async extract(file) {
    const buf = await this.app.vault.readBinary(file);
    let pages = [], labels = null;
    if (file.extension === "pdf") {
      const pdfjs = await loadPdfJs();
      const pdf = await pdfjs.getDocument({ data: new Uint8Array(buf) }).promise;
      try {
        try { labels = await pdf.getPageLabels(); } catch (e) { labels = null; }
        for (let p = 1; p <= pdf.numPages; p++) {
          if (this.stopped) break;
          const page = await pdf.getPage(p);
          const tc = await page.getTextContent();
          pages.push(tc.items.map((i) => i.str || "").join(" "));
          try { page.cleanup(); } catch (e) { /* nothing to do */ }
          if (p % 10 === 0) await sleep(5);
        }
      } finally {
        try { await pdf.destroy(); } catch (e) { /* nothing to do */ }
      }
    } else if (file.extension === "docx") {
      pages = (await parseDocx(buf)).pageTexts;
    }
    let text = "";
    const starts = [];
    for (const t of pages) {
      starts.push(text.length);
      text += normForMatch(t);
    }
    if (!starts.length) starts.push(0);
    const printedOffset = file.extension === "pdf" ? detectPageOffset(pages) : null;
    return { v: INDEX_VERSION, path: file.path, mtime: file.stat.mtime, size: file.stat.size, text, starts, labels, pages: pages.length, printedOffset, approx: file.extension === "docx" };
  }

  // Looks for a copied passage in the documents: { path, page, endPage, labels, approx, others } or null.
  find(passage, onlyPath) {
    const q = normForMatch(passage);
    if (q.length < 24) return null;
    const probes = [[q, 0]];
    if (q.length > 90) {
      const mid = Math.floor(q.length / 2);
      probes.push([q.slice(0, 60), 0], [q.slice(mid - 30, mid + 30), mid - 30], [q.slice(-60), q.length - 60]);
    }
    for (const [probe, offset] of probes) {
      const hits = [];
      for (const d of this.docs.values()) {
        if (!d.text || (onlyPath && d.path !== onlyPath)) continue;
        const i = d.text.indexOf(probe);
        if (i >= 0) hits.push({ d, i });
      }
      if (!hits.length) continue;
      const archive = this.plugin.archive;
      hits.sort((a, b) => (archive.findByFile(a.d.path) ? 0 : 1) - (archive.findByFile(b.d.path) ? 0 : 1));
      const { d, i } = hits[0];
      const start = Math.max(0, i - offset);
      const end = Math.min(d.text.length - 1, start + q.length - 1);
      return {
        path: d.path, page: pageAt(d.starts, start), endPage: pageAt(d.starts, end),
        labels: this.labelsFor(d.path), approx: !!d.approx, others: hits.slice(1).map((h) => h.d.path),
      };
    }
    return null;
  }

  // Printed page numbers when they were recognized in the text, else the page labels of the PDF.
  labelsFor(path) {
    const d = this.docs.get(path);
    if (!d) return null;
    if (d.printedOffset != null && d.pages) {
      const off = d.printedOffset;
      return Array.from({ length: d.pages }, (_, i) => {
        const n = i + 1 + off;
        return n >= 1 ? String(n) : ((d.labels && d.labels[i]) || String(i + 1));
      });
    }
    return d.labels || null;
  }
  hasPrintedPages(path) {
    const d = this.docs.get(path);
    return !!(d && d.printedOffset != null);
  }
}
