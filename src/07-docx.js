// ───────────────────────────── Word documents (.docx): text, pages, footnotes, citation fields ─────────────────────────────

addStrings({
  en: {
    "docx.invalid": "invalid Word document (word/document.xml is missing)",
    "docx.page": "Page {page}",
    "docx.pageMark": "[page {page}]",
    "docx.footnotes": "Footnotes",
  },
  it: {
    "docx.invalid": "documento Word non valido (manca word/document.xml)",
    "docx.page": "Pagina {page}",
    "docx.pageMark": "[pagina {page}]",
    "docx.footnotes": "Note",
  },
  es: {
    "docx.invalid": "documento de Word no válido (falta word/document.xml)",
    "docx.page": "Página {page}",
    "docx.pageMark": "[página {page}]",
    "docx.footnotes": "Notas al pie",
  },
  fr: {
    "docx.invalid": "document Word non valide (word/document.xml est absent)",
    "docx.page": "Page {page}",
    "docx.pageMark": "[page {page}]",
    "docx.footnotes": "Notes de bas de page",
  },
  de: {
    "docx.invalid": "ungültiges Word-Dokument (word/document.xml fehlt)",
    "docx.page": "Seite {page}",
    "docx.pageMark": "[Seite {page}]",
    "docx.footnotes": "Fußnoten",
  },
});

const childByName = (el, name) => {
  for (const c of Array.from(el.children)) if (c.localName === name) return c;
  return null;
};
const wAttr = (el, name) => (el ? el.getAttribute("w:" + name) : null);
const xmlUnescape = (s) => String(s || "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#(\d+);/g, (m, n) => String.fromCodePoint(Number(n))).replace(/&#x([0-9a-f]+);/gi, (m, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&amp;/g, "&");

function docxToggle(rPr, name) {
  const el = rPr && childByName(rPr, name);
  if (!el) return false;
  const v = wAttr(el, "val");
  return !(v === "0" || v === "false" || v === "off");
}

async function parseDocx(buf) {
  const zip = new ZipReader(buf);
  const docXml = await zip.text("word/document.xml");
  if (!docXml) throw new Error(t("docx.invalid"));
  const stylesXml = await zip.text("word/styles.xml");
  const footXml = await zip.text("word/footnotes.xml");
  const dp = new DOMParser();

  const styles = new Map();
  if (stylesXml) {
    const sd = dp.parseFromString(stylesXml, "application/xml");
    for (const s of Array.from(sd.getElementsByTagName("w:style"))) {
      const nm = s.getElementsByTagName("w:name")[0];
      const ol = s.getElementsByTagName("w:outlineLvl")[0];
      styles.set(s.getAttribute("w:styleId"), { name: nm ? (wAttr(nm, "val") || "") : "", outline: ol ? Number(wAttr(ol, "val")) : null });
    }
  }
  const headingLevel = (sid) => {
    if (!sid) return 0;
    const s = styles.get(sid);
    const name = ((s && s.name) || "").toLowerCase();
    let m = /^heading (\d)$/.exec(name);
    if (m) return Number(m[1]);
    if (name === "title") return 1;
    if (name === "subtitle") return 2;
    m = /(heading|titolo|titre|berschrift|título|titulo)\s*(\d)$/i.exec(sid);
    if (m) return Number(m[2]);
    if (s && s.outline != null && s.outline < 6) return s.outline + 1;
    return 0;
  };

  const st = { page: 1, useRendered: docXml.includes("<w:lastRenderedPageBreak"), pageTexts: [""], fnRefs: [] };
  const newPage = (block) => {
    st.page++;
    st.pageTexts.push("");
    if (block && !block.runs.some((r) => r.text && r.text.trim())) {
      block.page = st.page;
      for (const r of block.runs) r.page = st.page;
    }
  };
  const addText = (block, text, f) => {
    if (!text) return;
    block.runs.push({ text, page: st.page, ...f });
    if (!block.inFootnote) st.pageTexts[st.page - 1] += text;
    else block.fnText = (block.fnText || "") + text;
  };

  const parseRun = (r, block) => {
    const rPr = childByName(r, "rPr");
    const va = rPr && childByName(rPr, "vertAlign");
    const u = rPr && childByName(rPr, "u");
    const f = {
      b: docxToggle(rPr, "b"), i: docxToggle(rPr, "i"),
      u: !!u && wAttr(u, "val") !== "none", caps: docxToggle(rPr, "smallCaps"),
      sup: !!va && wAttr(va, "val") === "superscript", sub: !!va && wAttr(va, "val") === "subscript",
    };
    for (const c of Array.from(r.children)) {
      switch (c.localName) {
        case "t": addText(block, c.textContent, f); break;
        case "tab": addText(block, "\t", f); break;
        case "br": {
          const brType = wAttr(c, "type");
          if (brType === "page") { if (!st.useRendered && !block.inFootnote) newPage(block); }
          else if (brType !== "column") addText(block, "\n", f);
          break;
        }
        case "cr": addText(block, "\n", f); break;
        case "noBreakHyphen": addText(block, "-", f); break;
        case "lastRenderedPageBreak": if (st.useRendered && !block.inFootnote) newPage(block); break;
        case "footnoteReference": {
          const id = wAttr(c, "id");
          st.fnRefs.push({ id, page: st.page });
          block.runs.push({ fn: id, n: st.fnRefs.length, page: st.page });
          break;
        }
        case "footnoteRef": if (block.inFootnote) block.isFnMarker = true; break;
        default: break;
      }
    }
  };
  const walkRuns = (node, block) => {
    for (const el of Array.from(node.children)) {
      switch (el.localName) {
        case "r": parseRun(el, block); break;
        case "hyperlink": case "ins": case "smartTag": case "customXml": case "fldSimple": case "sdt": case "sdtContent": case "moveTo":
          walkRuns(el, block); break;
        default: break;
      }
    }
  };
  const parsePara = (p, inFootnote) => {
    const pPr = childByName(p, "pPr");
    const block = { kind: "p", level: 0, page: st.page, runs: [], list: false, align: null, inFootnote };
    if (pPr) {
      const ps = childByName(pPr, "pStyle");
      block.level = headingLevel(wAttr(ps, "val"));
      const ol = childByName(pPr, "outlineLvl");
      if (ol && Number(wAttr(ol, "val")) < 6) block.level = Number(wAttr(ol, "val")) + 1;
      if (!inFootnote && !st.useRendered && childByName(pPr, "pageBreakBefore")) newPage(block);
      block.list = !!childByName(pPr, "numPr");
      block.align = wAttr(childByName(pPr, "jc"), "val");
    }
    walkRuns(p, block);
    if (!inFootnote) {
      st.pageTexts[st.page - 1] += "\n";
      const sect = pPr && childByName(pPr, "sectPr");
      const type = sect && wAttr(childByName(sect, "type"), "val");
      if (sect && !st.useRendered && (!type || type === "nextPage" || type === "oddPage" || type === "evenPage")) newPage(null);
    }
    return block;
  };
  const walkBody = (parent, out, inFootnote) => {
    for (const el of Array.from(parent.children)) {
      switch (el.localName) {
        case "p": out.push(parsePara(el, inFootnote)); break;
        case "tbl": {
          const rows = [];
          for (const tr of Array.from(el.children).filter((x) => x.localName === "tr")) {
            const cells = [];
            for (const tc of Array.from(tr.children).filter((x) => x.localName === "tc")) {
              const cb = [];
              walkBody(tc, cb, inFootnote);
              cells.push(cb);
            }
            rows.push(cells);
          }
          out.push({ kind: "table", page: st.page, rows });
          break;
        }
        case "sdt": { const c = childByName(el, "sdtContent"); if (c) walkBody(c, out, inFootnote); break; }
        case "customXml": walkBody(el, out, inFootnote); break;
        default: break;
      }
    }
  };

  const doc = dp.parseFromString(docXml, "application/xml");
  const body = doc.getElementsByTagName("w:body")[0];
  const blocks = [];
  if (body) walkBody(body, blocks, false);

  const footnotes = new Map();
  if (footXml && st.fnRefs.length) {
    const fd = dp.parseFromString(footXml, "application/xml");
    for (const fn of Array.from(fd.getElementsByTagName("w:footnote"))) {
      const type = wAttr(fn, "type");
      if (type && type !== "normal") continue;
      const fb = [];
      walkBody(fn, fb, true);
      footnotes.set(wAttr(fn, "id"), fb);
    }
    for (const ref of st.fnRefs) {
      const fb = footnotes.get(ref.id) || [];
      st.pageTexts[ref.page - 1] += " " + fb.map((b) => b.fnText || "").join(" ") + "\n";
    }
  }
  return { blocks, footnotes, fnRefs: st.fnRefs, pages: st.page, pageTexts: st.pageTexts, approximatePages: !st.useRendered };
}

function renderDocxModel(model, root) {
  root.empty();
  let lastPage = 0;
  const addRun = (seg, r) => {
    if (r.fn) { seg.createEl("sup", { text: String(r.n), cls: "cit-docx-fnref" }); return; }
    let el = seg;
    if (r.sup) el = el.createEl("sup");
    else if (r.sub) el = el.createEl("sub");
    if (r.b) el = el.createEl("strong");
    if (r.i) el = el.createEl("em");
    if (r.u) el = el.createEl("u");
    if (r.caps) el = el.createSpan({ cls: "cit-docx-smallcaps" });
    const lines = r.text.split("\n");
    lines.forEach((line, i) => {
      if (i) el.createEl("br");
      if (line) el.appendText(line.replace(/\t/g, "    "));
    });
  };
  const renderBlocks = (blocks, container, top) => {
    for (const b of blocks) {
      if (top && b.page !== lastPage) {
        const sep = container.createDiv({ cls: "cit-docx-page", text: t("docx.page", { page: b.page }) });
        sep.dataset.page = String(b.page);
        lastPage = b.page;
      }
      if (b.kind === "table") {
        const table = container.createEl("table", { cls: "cit-docx-table" });
        for (const row of b.rows) {
          const tr = table.createEl("tr");
          for (const cell of row) renderBlocks(cell, tr.createEl("td"), false);
        }
        continue;
      }
      const tag = b.level ? "h" + Math.min(6, b.level) : "p";
      const pel = container.createEl(tag, { cls: b.list ? "cit-docx-li" : "" });
      pel.dataset.page = String(b.page);
      if (b.align === "center") pel.addClass("cit-docx-center");
      else if (b.align === "right" || b.align === "end") pel.addClass("cit-docx-right");
      else if (b.align === "both") pel.addClass("cit-docx-justify");
      let seg = null, segPage = -1;
      for (const r of b.runs) {
        if (r.page !== segPage) {
          if (seg && top) {
            const mark = pel.createSpan({ cls: "cit-docx-pagemark", text: t("docx.pageMark", { page: r.page }) });
            mark.dataset.page = String(r.page);
            lastPage = r.page;
          }
          seg = pel.createSpan();
          seg.dataset.page = String(r.page);
          segPage = r.page;
        }
        addRun(seg, r);
      }
      if (!b.runs.length) pel.createEl("br");
    }
  };
  renderBlocks(model.blocks, root, true);
  if (model.fnRefs.length) {
    const fnBox = root.createDiv({ cls: "cit-docx-footnotes" });
    fnBox.createEl("h4", { text: t("docx.footnotes") });
    model.fnRefs.forEach((ref, i) => {
      const fb = model.footnotes.get(ref.id) || [];
      const p = fnBox.createEl("p");
      p.dataset.page = String(ref.page);
      p.createEl("sup", { text: String(i + 1) });
      p.appendText(" " + fb.map((b) => (b.fnText || "").trim()).join(" "));
    });
  }
}

// Field codes of a Word XML part, e.g. the "ADDIN OBSIDIANBIB" fields left in Word files by the plugin's copy and paste.
function scanFieldCodes(xml) {
  const codes = [];
  const stack = [];
  const re = /<w:fldChar\b[^>]*?w:fldCharType="(begin|separate|end)"[^>]*>|<w:instrText\b[^>]*>([\s\S]*?)<\/w:instrText>|<w:fldSimple\b[^>]*?w:instr="([^"]*)"/g;
  let m;
  while ((m = re.exec(xml))) {
    if (m[1] === "begin") stack.push({ code: "", done: false });
    else if (m[1] === "separate") { if (stack.length) stack[stack.length - 1].done = true; }
    else if (m[1] === "end") { const f = stack.pop(); if (f) codes.push(f.code); }
    else if (m[2] != null) { const top = stack[stack.length - 1]; if (top && !top.done) top.code += xmlUnescape(m[2]); }
    else if (m[3] != null) codes.push(xmlUnescape(m[3]));
  }
  return codes;
}

// Citations pasted by the plugin into a Word file (document, footnotes, endnotes): { payloads, older }, where payloads
// are the JSON payloads of the fields and older counts the fields written by versions up to 1.0.3, no longer read.
async function scanDocxCitations(buf) {
  const zip = new ZipReader(buf);
  const payloads = [];
  let older = 0;
  const re = new RegExp(`ADDIN\\s+${WORD_FIELD}\\s+(v\\d+)\\s+([A-Za-z0-9%!'()*\\-._~\\s]+)`);
  for (const part of ["word/document.xml", "word/footnotes.xml", "word/endnotes.xml"]) {
    const xml = await zip.text(part);
    if (!xml) continue;
    for (const code of scanFieldCodes(xml)) {
      const m = re.exec(code);
      if (!m) continue;
      if (m[1] === "v1") { older++; continue; }
      if (m[1] !== "v2") continue; // written by a later version of the plugin
      try { payloads.push(JSON.parse(decodeURIComponent(m[2].replace(/\s+/g, "")))); }
      catch (e) { console.warn(`${PLUGIN_NAME}: unreadable Word field`, e); }
    }
  }
  return { payloads, older };
}
