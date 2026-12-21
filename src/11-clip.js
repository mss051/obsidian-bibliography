// ───────────────────────────── smart paste, copy to Word, citations in reading view ─────────────────────────────

addStrings({
  en: {
    "clip.citeFailed": "could not complete the citation: {error}",
    "clip.readingPage": "reading the page data…",
    "clip.completeWebHeading": "Complete the web page data",
    "clip.pageUnreadable": "The page could not be read ({error}).",
    "clip.missingFields": "Missing: {fields}.",
    "clip.sourceAdded": "source added — {source}",
    "clip.sourceAddedIncomplete": "source added — {source} (data to complete)",
    "clip.webError": "error with the web page: {error}",
  },
  it: {
    "clip.citeFailed": "non sono riuscito a completare la citazione: {error}",
    "clip.readingPage": "leggo i dati della pagina…",
    "clip.completeWebHeading": "Completa i dati della pagina web",
    "clip.pageUnreadable": "Non sono riuscito a leggere la pagina ({error}).",
    "clip.missingFields": "Mancano: {fields}.",
    "clip.sourceAdded": "fonte aggiunta — {source}",
    "clip.sourceAddedIncomplete": "fonte aggiunta — {source} (dati da completare)",
    "clip.webError": "errore con la pagina web: {error}",
  },
  es: {
    "clip.citeFailed": "no se pudo completar la cita: {error}",
    "clip.readingPage": "leyendo los datos de la página…",
    "clip.completeWebHeading": "Completa los datos de la página web",
    "clip.pageUnreadable": "No se pudo leer la página ({error}).",
    "clip.missingFields": "Faltan: {fields}.",
    "clip.sourceAdded": "fuente añadida — {source}",
    "clip.sourceAddedIncomplete": "fuente añadida — {source} (faltan datos)",
    "clip.webError": "error con la página web: {error}",
  },
  fr: {
    "clip.citeFailed": "impossible de compléter la citation\u00a0: {error}",
    "clip.readingPage": "lecture des données de la page…",
    "clip.completeWebHeading": "Complétez les données de la page web",
    "clip.pageUnreadable": "Impossible de lire la page ({error}).",
    "clip.missingFields": "Il manque\u00a0: {fields}.",
    "clip.sourceAdded": "source ajoutée — {source}",
    "clip.sourceAddedIncomplete": "source ajoutée — {source} (données à compléter)",
    "clip.webError": "erreur avec la page web\u00a0: {error}",
  },
  de: {
    "clip.citeFailed": "die Zitation konnte nicht vervollständigt werden: {error}",
    "clip.readingPage": "Seitendaten werden gelesen…",
    "clip.completeWebHeading": "Vervollständige die Daten der Webseite",
    "clip.pageUnreadable": "Die Seite konnte nicht gelesen werden ({error}).",
    "clip.missingFields": "Es fehlen: {fields}.",
    "clip.sourceAdded": "Quelle hinzugefügt — {source}",
    "clip.sourceAddedIncomplete": "Quelle hinzugefügt — {source} (Angaben unvollständig)",
    "clip.webError": "Fehler bei der Webseite: {error}",
  },
});

const wordCount = (s) => (String(s || "").match(/[\p{L}\p{N}]+/gu) || []).length;

function cleanPastedText(text, kind) {
  text = String(text || "").replace(/\r\n?/g, "\n").replace(/\u00a0/g, " ").replace(/[ \t]+\n/g, "\n").replace(/\n[ \t]+/g, "\n").trim();
  if (kind === "pdf") {
    text = text.replace(/(\p{L})[-\u00ad]\n(\p{Ll})/gu, "$1$2");
    // At the end of a line a PDF may give "attri- buted" (hyphen and space): join it, but not "Wirtschafts- und", "pre- and"
    text = text.replace(/(\p{L})[-\u00ad] +(\p{Ll}\p{L}*)/gu, (m, a, b) => (/^(und|oder|bis|sowie|als|wie|and|or|nor|to|e|o|ed|od|et|ou|y|u)$/i.test(b) ? m : a + b));
    return text.split(/\n{2,}/).map((p) => p.replace(/\n/g, " ").replace(/[ \t]{2,}/g, " ").trim()).filter(Boolean).join("\n\n");
  }
  return text.split(/\n+/).map((p) => p.replace(/[ \t]{2,}/g, " ").trim()).filter(Boolean).join("\n\n");
}

// Quotation marks for pasted quotations. "auto" (and any unknown value) follows the language of the citations.
const QUOTE_MARKS = {
  curly: ["“", "”"],
  guillemets: ["«", "»"],
  french: ["«\u00a0", "\u00a0»"],
  german: ["„", "“"],
  straight: ['"', '"'],
};
const AUTO_QUOTE_STYLE = { en: "curly", it: "guillemets", es: "guillemets", fr: "french", de: "german" };

function quoteStyle(style, locale) {
  if (QUOTE_MARKS[style]) return style;
  return AUTO_QUOTE_STYLE[String(locale || "").slice(0, 2).toLowerCase()] || "curly";
}

function quoteMarks(style, locale) {
  return QUOTE_MARKS[quoteStyle(style, locale)];
}

// Quotation marks already inside the quoted text become the secondary ones of the chosen style.
function nestQuotes(inner, style) {
  switch (style) {
    case "curly": return inner.replace(/“/g, "‘").replace(/”/g, "’");
    case "guillemets": case "french": return inner.replace(/«\s*/g, "“").replace(/\s*»/g, "”");
    case "german":
      inner = /„/.test(inner) ? inner.replace(/„/g, "‚").replace(/[“”]/g, "‘") : inner.replace(/“/g, "‚").replace(/”/g, "‘");
      return inner.replace(/»/g, "›").replace(/«/g, "‹");
    default: return inner;
  }
}

// Copied text + citation → a short quotation in quotation marks, or a long one as a block quote
// (as in APA: 40 words or more, or more than one paragraph).
// locale: language of the citations (plugin.cslLocale()), used when the quotation-mark style is "auto".
function buildQuote(text, cite, kind, s, locale) {
  const paras = cleanPastedText(text, kind).split(/\n{2,}/).filter(Boolean);
  const words = wordCount(paras.join(" "));
  if (paras.length > 1 || words >= (Number(s.blockQuoteWords) || 40)) {
    return { block: true, text: paras.map((p) => "> " + p).join("\n>\n") + " " + cite };
  }
  let inner = (paras[0] || "").trim();
  const style = quoteStyle(s.quoteMarks, locale || s.locale);
  const [o, c] = QUOTE_MARKS[style];
  const wrapped = /^["“«„]([\s\S]*)["”»“]$/.exec(inner);
  if (wrapped) inner = wrapped[1].trim();
  inner = nestQuotes(inner, style);
  let tail = "";
  if (/[?!]$/.test(inner)) tail = ".";
  else if (/[.;,:]$/.test(inner) && !/(\.\.\.|…)$/.test(inner)) {
    if (inner.endsWith(".")) tail = ".";
    inner = inner.slice(0, -1);
  }
  return { block: false, text: `${o}${inner}${c} ${cite}${tail}` };
}

async function pdfFindPage(buf, passage) {
  const q = normForMatch(passage);
  if (q.length < 24) return null;
  const probe = q.length > 80 ? q.slice(0, 60) : q;
  const pdfjs = await loadPdfJs();
  const pdf = await pdfjs.getDocument({ data: new Uint8Array(buf.slice(0)) }).promise;
  try {
    let labels = null;
    try { labels = await pdf.getPageLabels(); } catch (e) { labels = null; }
    let prev = "";
    for (let p = 1; p <= pdf.numPages; p++) {
      const page = await pdf.getPage(p);
      const tc = await page.getTextContent();
      const pageText = normForMatch(tc.items.map((i) => i.str || "").join(" "));
      const joined = prev + pageText;
      const i = joined.indexOf(probe);
      if (i >= 0) {
        const start = i < prev.length ? p - 1 : p;
        const end = (i + q.length > joined.length) ? Math.min(pdf.numPages, p + 1) : p;
        return { page: Math.max(1, start), endPage: end, labels };
      }
      prev = pageText.slice(-200);
    }
  } finally {
    try { await pdf.destroy(); } catch (e) { /* nothing to do */ }
  }
  return null;
}

class ClipboardMagic {
  constructor(plugin) {
    this.plugin = plugin;
    this.app = plugin.app;
    this.lastCopy = null;
    this.plainPasteAt = 0;
  }

  onKeyDown(e) {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === "v" || e.key === "V")) this.plainPasteAt = Date.now();
  }

  // ── copy ──
  // capture = true: listener in the capture phase, needed for PDFs (pdf.js stops the "copy" event of its text layer);
  // capture = false: normal phase, for notes (after CodeMirror has put its text on the clipboard).
  onCopy(evt, capture) {
    try {
      const plugin = this.plugin;
      const sel = window.getSelection();
      const node = sel && sel.anchorNode;
      const view = plugin.viewForNode(node) || this.app.workspace.getActiveViewOfType(MarkdownView);
      if (!view) return;
      const type = view.getViewType();
      if ((view instanceof MarkdownView) === !!capture) return;
      if (view instanceof MarkdownView) {
        if (view.getMode() === "source") {
          const cm = view.editor && view.editor.cm;
          if (!cm || !cm.dom.contains(document.activeElement)) return;
          const ranges = cm.state.selection.ranges.filter((r) => !r.empty);
          if (ranges.length !== 1) return;
          const r = ranges[0];
          const full = cm.state.doc.toString();
          const selText = full.slice(r.from, r.to);
          this.lastCopy = { text: selText, time: Date.now(), source: { kind: "note", path: view.file && view.file.path } };
          if (!evt.clipboardData || !/@|\[\^|\^\[/.test(selText)) return;
          const html = plugin.word.fromMarkdown(full, r.from, r.to);
          if (!html) return;
          if (!evt.clipboardData.getData("text/plain")) evt.clipboardData.setData("text/plain", selText);
          evt.clipboardData.setData("text/html", html);
          evt.preventDefault();
        } else {
          if (!sel || sel.isCollapsed || !sel.rangeCount) return;
          const text = sel.toString();
          this.lastCopy = { text, time: Date.now(), source: { kind: "note", path: view.file && view.file.path } };
          const frag = sel.getRangeAt(0).cloneContents();
          if (!frag.querySelector(".cit-cite, .footnote-ref, sup a.footnote-link")) return;
          const html = plugin.word.fromDom(frag, view.containerEl);
          if (!html || !evt.clipboardData) return;
          evt.preventDefault();
          evt.clipboardData.setData("text/plain", text);
          evt.clipboardData.setData("text/html", html);
        }
        return;
      }
      if (!sel || sel.isCollapsed) return;
      const text = sel.toString();
      if (type === "pdf" && view.file) {
        const pageOf = (n) => {
          const el = n && (n.nodeType === 3 ? n.parentElement : n);
          const pg = el && el.closest(".page[data-page-number]");
          return pg ? Number(pg.dataset.pageNumber) : null;
        };
        const page = pageOf(sel.anchorNode) || plugin.pdfCurrentPage(view);
        const end = pageOf(sel.focusNode) || page;
        this.lastCopy = { text, time: Date.now(), source: { kind: "pdf", path: view.file.path, page: Math.min(page, end), endPage: Math.max(page, end) } };
      } else if (type === VIEW_DOCX && view.file) {
        const pageOf = (n) => {
          const el = n && (n.nodeType === 3 ? n.parentElement : n);
          const pg = el && el.closest("[data-page]");
          return pg ? Number(pg.dataset.page) : null;
        };
        const page = pageOf(sel.anchorNode) || 1;
        const end = pageOf(sel.focusNode) || page;
        this.lastCopy = { text, time: Date.now(), source: { kind: "docx", path: view.file.path, page: Math.min(page, end), endPage: Math.max(page, end) } };
      }
    } catch (e) {
      logError("copy failed", e);
    }
  }

  // ── paste ──
  onPaste(evt, editor, info) {
    try {
      if (evt.defaultPrevented) return;
      const plugin = this.plugin, s = plugin.settings;
      const dt = evt.clipboardData;
      if (!dt) return;
      const html = dt.getData("text/html") || "";
      const plain = dt.getData("text/plain") || "";
      // Text copied from a note by the plugin itself: paste the Markdown, not the HTML made for Word.
      if (html.includes(OWN_COPY_TOKEN)) {
        if (plain) { evt.preventDefault(); editor.replaceSelection(plain); }
        return;
      }
      const file = info && info.file;
      if (!s.pasteMagic || !file || !plain.trim()) return;
      if (dt.files && dt.files.length) return;
      if (isInFolders(file.path, s.pasteExclude.concat(this.plugin.templateFolders || []))) return;
      if (Date.now() - this.plainPasteAt < 1500) return;
      if (/^\s*\S+\s*$/.test(plain) && /^\s*(https?:\/\/|www\.)/i.test(plain)) return;

      const lc = this.lastCopy;
      const np = normForMatch(plain);
      if (lc && Date.now() - lc.time < 6 * 3600 * 1000 && np && normForMatch(lc.text) === np) {
        if (lc.source.kind === "note") {
          const item = lc.source.path && lc.source.path !== file.path ? plugin.itemForPath(lc.source.path) : null;
          if (!item || wordCount(plain) < s.minWords) return;
          evt.preventDefault();
          this.pasteQuote(editor, file, plain, { path: lc.source.path, kind: "note" });
          return;
        }
        if (wordCount(plain) < s.minWords) return;
        evt.preventDefault();
        this.pasteQuote(editor, file, plain, { ...lc.source });
        return;
      }

      const link = /\[\[([^\]|#]+\.pdf)#page=(\d+)[^\]]*\]\]/i.exec(plain);
      if (link) {
        const dest = this.app.metadataCache.getFirstLinkpathDest(link[1], file.path);
        if (dest && (plugin.itemForPath(dest.path) || plugin.isSourceFile(dest.path))) {
          evt.preventDefault();
          this.pasteWithPdfLink(editor, file, plain, dest.path, Number(link[2]));
          return;
        }
      }

      if (wordCount(plain) < s.minWords) return;
      const src = this.sourceUrl();
      if (src) {
        const local = plugin.vaultPathFromFileUrl(src);
        if (local) {
          const hit = plugin.index.find(plain, local);
          evt.preventDefault();
          this.pasteQuote(editor, file, plain, { path: local, kind: fileExt(local), page: hit ? hit.page : null, endPage: hit ? hit.endPage : null, labels: hit ? hit.labels : null });
          return;
        }
        if (!this.ignoredUrl(src)) {
          evt.preventDefault();
          this.pasteFromWeb(editor, file, plain, src);
          return;
        }
        return;
      }
      const hit = plugin.index.find(plain);
      if (hit) {
        evt.preventDefault();
        this.pasteQuote(editor, file, plain, { path: hit.path, kind: fileExt(hit.path), page: hit.page, endPage: hit.endPage, labels: hit.labels });
      }
    } catch (e) {
      logError("paste failed", e);
    }
  }

  // Address of the page the copied text comes from (Windows puts it in the "HTML Format" of the clipboard).
  sourceUrl() {
    const cb = electronClipboard();
    if (!cb) return null;
    try {
      if (!cb.availableFormats().some((f) => f === "text/html")) return null;
      const buf = cb.readBuffer("HTML Format");
      if (!buf || !buf.length) return null;
      const head = buf.toString("utf8", 0, Math.min(buf.length, 4000));
      const m = /^SourceURL:(.+)$/m.exec(head);
      return m ? m[1].trim() : null;
    } catch (e) {
      return null;
    }
  }

  ignoredUrl(url) {
    let u;
    try { u = new URL(url); } catch (e) { return true; }
    if (!/^https?:$/.test(u.protocol)) return true;
    const host = u.hostname.replace(/^www\./, "").toLowerCase();
    if (host === "localhost" || /^127\./.test(host) || host === "obsidian.md") return true;
    return (this.plugin.settings.ignoreSites || []).some((d) => {
      d = String(d || "").trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, "");
      return d && (host === d || host.endsWith("." + d));
    });
  }

  insertQuote(editor, text, items, kind) {
    const s = this.plugin.settings;
    const q = buildQuote(text, formatCitationMd(items), kind, s, this.plugin.cslLocale());
    const from = editor.getCursor("from");
    const line = editor.getLine(from.line);
    if (q.block) {
      const before = line.slice(0, from.ch);
      const to = editor.getCursor("to");
      const after = editor.getLine(to.line).slice(to.ch);
      const prevLine = from.line > 0 ? editor.getLine(from.line - 1) : "";
      const nextLine = to.line < editor.lineCount() - 1 ? editor.getLine(to.line + 1) : null;
      const prefix = before.trim() ? "\n\n" : (prevLine.trim() ? "\n" : "");
      // after the block there must be an empty line, without adding one if it is already there
      const suffix = after.trim() ? "\n\n" : (nextLine === null ? "\n" : (nextLine.trim() ? "\n" : ""));
      editor.replaceSelection(prefix + q.text + suffix);
    } else {
      const before = line.slice(0, from.ch);
      const lead = before && !/[\s(\[“«„‚"'‘]$/.test(before) ? " " : "";
      editor.replaceSelection(lead + q.text);
    }
  }

  // Passage copied from a document of the vault (PDF, Word file, source note).
  pasteQuote(editor, file, text, src) {
    const plugin = this.plugin;
    const kind = src.kind === "pdf" || fileExt(src.path) === "pdf" ? "pdf" : (src.kind === "note" ? "note" : "docx");
    const item = plugin.itemForPath(src.path);
    const needPage = !!src.page && plugin.needsPageConfirm(item, src);
    if (item && !needPage) {
      const loc = plugin.pageLocator(item, src.path, src.page, src.endPage, src.labels);
      this.insertQuote(editor, text, [{ key: item.id, locator: loc, label: loc ? "page" : null }], kind);
      plugin.markUsed(item.id);
      return;
    }
    const pend = PENDING_PREFIX + uid(6);
    const loc0 = src.page ? plugin.pageLocator(item, src.path, src.page, src.endPage, src.labels) : null;
    this.insertQuote(editor, text, [{ key: pend, locator: loc0, label: loc0 ? "page" : null }], kind);
    (async () => {
      let it = item;
      try {
        if (!it) it = await plugin.addFileSource(src.path, { auto: true, ask: true });
        if (!it) { await plugin.resolvePending(file, pend, null); return; }
        let loc = loc0;
        if (src.page && plugin.needsPageConfirm(it, src)) {
          const r = await plugin.confirmPage(it, src);
          if (r) loc = r;
        }
        await plugin.resolvePending(file, pend, it.id, loc);
        plugin.markUsed(it.id);
      } catch (e) {
        logError(e);
        notify(t("clip.citeFailed", { error: e.message }));
      }
    })();
  }

  pasteWithPdfLink(editor, file, text, path, page) {
    const plugin = this.plugin;
    const item = plugin.itemForPath(path);
    const trimmed = text.replace(/\s+$/, "");
    if (item && !plugin.needsPageConfirm(item, { path, page })) {
      const loc = plugin.pageLocator(item, path, page, page, null);
      editor.replaceSelection(trimmed + " " + formatCitationMd([{ key: item.id, locator: loc, label: "page" }]) + text.slice(trimmed.length));
      return;
    }
    const pend = PENDING_PREFIX + uid(6);
    editor.replaceSelection(trimmed + " " + formatCitationMd([{ key: pend, locator: String(page), label: "page" }]) + text.slice(trimmed.length));
    (async () => {
      let it = item || await plugin.addFileSource(path, { auto: true, ask: true });
      if (!it) { await plugin.resolvePending(file, pend, null); return; }
      let loc = plugin.pageLocator(it, path, page, page, null);
      if (plugin.needsPageConfirm(it, { path, page })) loc = (await plugin.confirmPage(it, { path, page })) || loc;
      await plugin.resolvePending(file, pend, it.id, loc);
    })();
  }

  // Passage copied from a website: the citation goes in at once, the page data right after.
  pasteFromWeb(editor, file, text, rawUrl) {
    const plugin = this.plugin;
    const url = cleanUrl(rawUrl);
    const known = plugin.archive.findByUrl(url);
    if (known) {
      plugin.archive.touch(known.id, { accessed: todayDate() });
      this.insertQuote(editor, text, [{ key: known.id }], "web");
      plugin.markUsed(known.id);
      return;
    }
    const isPdf = /\.pdf($|[?#])/i.test(url);
    const pend = PENDING_PREFIX + uid(6);
    this.insertQuote(editor, text, [{ key: pend }], isPdf ? "pdf" : "web");
    (async () => {
      const notice = notify(t("clip.readingPage"), 0);
      let meta = null, loc;
      let problem = "";
      try {
        if (isPdf) {
          const res = await requestUrl({ url, throw: false });
          if (res.status < 400) {
            meta = await metadataFromPdfBytes(res.arrayBuffer, url);
            if (meta.type === "document") meta.type = "report";
            meta.URL = url;
            meta.accessed = todayDate();
            const f = await pdfFindPage(res.arrayBuffer, text);
            if (f) loc = plugin.pageLocator(null, null, f.page, f.endPage, f.labels);
          }
        }
        if (!meta) meta = await plugin.webMetadata(url);
      } catch (e) {
        problem = e.message || String(e);
      } finally {
        notice.hide();
      }
      if (!meta) meta = { type: "webpage", URL: url, accessed: todayDate(), "container-title": hostOf(url) };
      meta.URL = url;
      if (!meta.accessed) meta.accessed = todayDate();
      let miss = plugin.archive.missingFields(meta);
      if (miss.length && plugin.settings.askMissing) {
        const missing = t("clip.missingFields", { fields: miss.join(", ") });
        const edited = await plugin.editSource(meta, {
          isNew: true,
          heading: t("clip.completeWebHeading"),
          note: problem ? `${t("clip.pageUnreadable", { error: problem })} ${missing}` : missing,
        });
        if (edited) meta = edited;
        miss = plugin.archive.missingFields(meta);
      }
      if (miss.length) meta._verify = true;
      const it = plugin.archive.add(meta, { inbox: true });
      await plugin.resolvePending(file, pend, it.id, loc);
      plugin.markUsed(it.id);
      const source = plugin.archive.label(it);
      notify(miss.length ? t("clip.sourceAddedIncomplete", { source }) : t("clip.sourceAdded", { source }));
    })().catch((e) => {
      logError(e);
      notify(t("clip.webError", { error: e.message }));
    });
  }
}

// Citations in reading view (and in the PDF export).
function citationPostProcessor(plugin) {
  return (el, ctx) => {
    if (!plugin.engine.isReady() || !el.textContent.includes("@")) return;
    if (el.closest && el.closest(`.callout[data-callout='${BLOCK_CALLOUT}']`)) return;
    const info = ctx.getSectionInfo(el);
    let clusters, res;
    if (info && info.text) {
      const doc = plugin.processText(info.text);
      if (!doc) return;
      const lines = info.text.split("\n");
      let a = 0;
      for (let i = 0; i < info.lineStart; i++) a += lines[i].length + 1;
      let b = a;
      for (let i = info.lineStart; i <= info.lineEnd && i < lines.length; i++) b += lines[i].length + 1;
      clusters = [];
      doc.clusters.forEach((c, i) => { if (c.from >= a && c.to <= b) clusters.push({ c, rc: doc.res.clusters[i], res: doc.res }); });
    } else {
      const text = el.textContent;
      const cl = parseCitations(text, { knownKey: (k) => plugin.archive.has(k) });
      if (!cl.length) return;
      res = plugin.engine.process(cl.map((c) => ({ items: c.items, narrative: c.narrative })));
      if (!res) return;
      clusters = cl.map((c, i) => ({ c, rc: res.clusters[i], res }));
    }
    if (!clusters.length) return;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentElement && n.parentElement.closest("code, pre, .cit-cite, .math") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    // Each citation is looked for from where the previous one was found. One whose text is not in a single text node
    // (emphasis or a line break inside it) stays as written, and the ones after it are still rendered.
    let ni = 0;
    for (const { c, rc, res: r } of clusters) {
      let at = -1, idx = -1;
      for (let j = ni; j < nodes.length; j++) {
        idx = nodes[j].nodeValue.indexOf(c.raw);
        if (idx >= 0) { at = j; break; }
      }
      if (at < 0) continue;
      const node = nodes[at];
      const rest = node.splitText(idx);
      const after = rest.splitText(c.raw.length);
      const data = plugin.citationData(c, rc, r);
      const span = plugin.renderCitationEl(data);
      span.dataset.citId = plugin.storeRendered(c.items, rc);
      if (rc && rc.parts.length && rc.parts.every((p) => p.kind === "note") && node.nodeValue.endsWith(" ")) node.nodeValue = node.nodeValue.slice(0, -1);
      rest.replaceWith(span);
      nodes[at] = after;
      ni = at;
    }
  };
}
