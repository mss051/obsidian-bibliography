// ───────────────────────────── to Word: HTML with real footnotes and hidden fields ─────────────────────────────

// Marks the HTML the plugin puts on the clipboard: pasted back into a note, the Markdown is used instead.
const OWN_COPY_TOKEN = "bibliography:md";
const OWN_COPY_MARK = `<!--${OWN_COPY_TOKEN}-->`;

// Word field "ADDIN OBSIDIANBIB v2 <JSON, percent-encoded>" around each citation: it lets the plugin read the citations
// back from the Word file (scanDocxCitations in 07-docx.js). Every character but letters, digits and "%._" is encoded,
// so the field code holds nothing that HTML, the conditional comments around it or Word could take for markup (not even
// the "--" of a comment). Versions up to 1.0.3 wrote "v1" fields in base64.
const wordFieldCode = (obj) =>
  encodeURIComponent(JSON.stringify(obj)).replace(/[!'()*~-]/g, (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase());

const wordFieldHtml = (code, inner) =>
  `<!--[if supportFields]><span style='mso-element:field-begin'></span> ADDIN ${WORD_FIELD} v2 ${code} <span style='mso-element:field-separator'></span><![endif]-->${inner}<!--[if supportFields]><span style='mso-element:field-end'></span><![endif]-->`;
const wordFnMark = (n) => `<span class=MsoFootnoteReference><span style='mso-special-character:footnote'><![if !supportFootnotes]><sup>${n}</sup><![endif]></span></span>`;
const wordFnRef = (n) => `<a style='mso-footnote-id:ftn${n}' href="#_ftn${n}" name="_ftnref${n}" title="">${wordFnMark(n)}</a>`;
const wordFnBody = (n, inner) =>
  `<div style='mso-element:footnote' id=ftn${n}><p class=MsoFootnoteText><a style='mso-footnote-id:ftn${n}' href="#_ftnref${n}" name="_ftn${n}" title="">${wordFnMark(n)}</a> ${inner}</p></div>`;
const wordFnList = (bodies) => (bodies.length ? `<div style='mso-element:footnote-list'>${bodies.join("")}</div>` : "");

// ── Markdown → HTML (synchronous, enough for the text of an academic paper) ──
function mdInlineToHtml(s, tok) {
  const keep = [];
  const protect = (html) => { keep.push(html); return `\uE002${keep.length - 1}\uE003`; };
  s = String(s || "");
  s = s.replace(/\\([\\`*_{}\[\]()#+\-.!|~=<>$%^])/g, (m, c) => protect(escapeHtml(c)));
  s = s.replace(/(`+)([^`][\s\S]*?)\1(?!`)/g, (m, f, c) => protect(`<code>${escapeHtml(c.trim())}</code>`));
  s = s.replace(/!\[\[[^\]]*\]\]/g, "").replace(/!\[[^\]]*\]\([^)]*\)/g, "");
  s = s.replace(/\[\[([^\]|]*?)(?:\|([^\]]*))?\]\]/g, (m, target, alias) =>
    protect(escapeHtml(alias != null ? alias : target.replace(/^.*\//, "").replace(/#\^?/g, " › "))));
  s = s.replace(/\[([^\]\n]+)\]\((<[^>]*>|[^)\s]+)(?:\s+"[^"]*")?\)/g, (m, text, url) => {
    url = url.replace(/^<|>$/g, "");
    const inner = mdInlineToHtml(text, tok);
    return protect(/^(https?:|mailto:)/i.test(url) ? `<a href="${escapeHtml(url)}">${inner}</a>` : inner);
  });
  s = s.replace(/<(https?:\/\/[^>\s]+)>/g, (m, url) => protect(`<a href="${escapeHtml(url)}">${escapeHtml(url)}</a>`));
  s = s.replace(/<\/?(sup|sub|u|b|i|em|strong|s|br)\s*\/?>/gi, (m) => protect(m.toLowerCase()));
  s = escapeHtml(s);
  s = s
    .replace(/\*\*\*(?=\S)([\s\S]*?\S)\*\*\*/g, "<b><i>$1</i></b>")
    .replace(/\*\*(?=\S)([\s\S]*?\S)\*\*/g, "<b>$1</b>")
    .replace(/(?<![\p{L}\p{N}_])__(?=\S)([\s\S]*?\S)__(?![\p{L}\p{N}_])/gu, "<b>$1</b>")
    .replace(/\*(?=\S)([\s\S]*?\S)\*/g, "<i>$1</i>")
    .replace(/(?<![\p{L}\p{N}_])_(?=\S)([\s\S]*?\S)_(?![\p{L}\p{N}_])/gu, "<i>$1</i>")
    .replace(/~~(?=\S)([\s\S]*?\S)~~/g, "<s>$1</s>")
    .replace(/==(?=\S)([\s\S]*?\S)==/g, "$1");
  if (tok) s = s.replace(/\uE000([A-Z])(\d+)\uE001/g, (m, k, n) => tok(k, Number(n)));
  for (let i = 0; i < 3 && /\uE002\d+\uE003/.test(s); i++) s = s.replace(/\uE002(\d+)\uE003/g, (m, i2) => keep[Number(i2)]);
  return s;
}

function mdListHtml(items, ordered, inline) {
  const tag = ordered ? "ol" : "ul";
  let html = "";
  const stack = [];
  for (const it of items) {
    while (stack.length && it.indent < stack[stack.length - 1]) { html += `</li></${tag}>`; stack.pop(); }
    if (!stack.length || it.indent > stack[stack.length - 1]) { html += `<${tag}>`; stack.push(it.indent); }
    else html += "</li>";
    html += `<li>${inline(it.text)}`;
  }
  while (stack.length) { html += `</li></${tag}>`; stack.pop(); }
  return html;
}

function mdTableHtml(rows, inline) {
  const cells = (r) => r.trim().replace(/^\|/, "").replace(/\|$/, "").split(/(?<!\\)\|/).map((c) => c.trim());
  const head = cells(rows[0]);
  const body = rows.slice(2).map(cells);
  const cell = (c, b) => `<td style='border:solid windowtext 1.0pt;padding:0cm 5.4pt'><p class=MsoNormal>${b ? "<b>" : ""}${inline(c)}${b ? "</b>" : ""}</p></td>`;
  return `<table class=MsoTableGrid border=1 cellspacing=0 cellpadding=0 style='border-collapse:collapse;border:none'>`
    + `<tr>${head.map((c) => cell(c, true)).join("")}</tr>`
    + body.map((r) => `<tr>${r.map((c) => cell(c, false)).join("")}</tr>`).join("")
    + `</table>`;
}

const RE_LIST_LINE = /^(\s*)([-*+]|\d+[.)])\s+(?:\[[ xX]\]\s+)?(.*)$/;

function mdBlocksToHtml(md, inline, pAttr) {
  pAttr = pAttr || "class=MsoNormal";
  const lines = String(md || "").replace(/\r\n?/g, "\n").split("\n");
  const out = [];
  let para = [];
  const flush = () => {
    if (para.length) out.push(`<p ${pAttr}>${para.map((l) => inline(l.trim())).join("<br>")}</p>`);
    para = [];
  };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) { flush(); continue; }
    let m;
    if ((m = /^\s{0,3}(#{1,6})\s+(.*?)(?:\s+#+)?\s*$/.exec(line))) {
      flush();
      const n = m[1].length;
      out.push(`<h${n}>${inline(m[2])}</h${n}>`);
      continue;
    }
    if (/^\s{0,3}([-*_])(\s*\1){2,}\s*$/.test(line)) { flush(); continue; }
    if ((m = /^\s{0,3}(```+|~~~+)/.exec(line))) {
      flush();
      const fence = m[1], code = [];
      for (i++; i < lines.length && !lines[i].trim().startsWith(fence); i++) code.push(lines[i]);
      out.push(`<pre>${escapeHtml(code.join("\n"))}</pre>`);
      continue;
    }
    if (/^\s{0,3}>/.test(line)) {
      flush();
      const q = [];
      for (; i < lines.length && /^\s{0,3}>/.test(lines[i]); i++) q.push(lines[i].replace(/^\s{0,3}> ?/, ""));
      i--;
      if (q.length && /^\[![^\]]+\]/.test(q[0])) {
        const head = /^\[![^\]]+\][+-]?\s*(.*)$/.exec(q.shift());
        if (head && head[1]) q.unshift(`**${head[1]}**`);
      }
      out.push(mdBlocksToHtml(q.join("\n"), inline, "class=MsoNormal style='margin-left:36.0pt'"));
      continue;
    }
    if (RE_LIST_LINE.test(line)) {
      flush();
      const ordered = /\d/.test(RE_LIST_LINE.exec(line)[2]);
      const items = [];
      while (i < lines.length && (m = RE_LIST_LINE.exec(lines[i]))) {
        items.push({ indent: m[1].replace(/\t/g, "    ").length, text: m[3] });
        i++;
        while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !RE_LIST_LINE.test(lines[i])) {
          items[items.length - 1].text += " " + lines[i].trim();
          i++;
        }
      }
      i--;
      out.push(mdListHtml(items, ordered, inline));
      continue;
    }
    if (/^\s*\|.*\|\s*$/.test(line) && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1])) {
      flush();
      const rows = [];
      for (; i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i]); i++) rows.push(lines[i]);
      i--;
      out.push(mdTableHtml(rows, inline));
      continue;
    }
    if (/^\s{0,3}\[\^[^\]]+\]:/.test(line)) {
      flush();
      while (i + 1 < lines.length && /^( {2,}|\t)\S/.test(lines[i + 1])) i++;
      continue;
    }
    para.push(line);
  }
  flush();
  return out.join("\n");
}

function footnoteDefs(text) {
  const defs = new Map();
  const re = /^\s{0,3}\[\^([^\]]+)\]:[ \t]*(.*(?:\n(?: {2,}|\t).*)*)/gm;
  let m;
  while ((m = re.exec(text))) defs.set(m[1], m[2].replace(/\n\s+/g, " ").trim());
  return defs;
}

class WordExport {
  constructor(plugin) { this.plugin = plugin; }

  payload(items) {
    const a = this.plugin.archive;
    const c = [], d = {};
    for (const it of items) {
      if (!a.has(it.key)) continue;
      const o = { id: it.key };
      if (it.locator) { o.l = it.locator; o.lb = it.label || "page"; }
      if (it.prefix) o.p = it.prefix;
      if (it.suffix) o.s = it.suffix;
      if (it.suppressAuthor) o.sa = 1;
      c.push(o);
      d[it.key] = a.cslItem(it.key);
    }
    return wordFieldCode({ v: 2, c, d });
  }

  // Word HTML for the parts of a citation already processed by CiteEngine.
  citeHtml(items, rc, fnBodies, counter) {
    if (!rc || !rc.parts.length) return null;
    const code = this.payload(items);
    let html = "";
    for (const p of rc.parts) {
      if (p.kind === "text") html += (html ? " " : "") + wordFieldHtml(code, p.html);
      else {
        const n = ++counter.n;
        fnBodies.push(wordFnBody(n, wordFieldHtml(code, p.html)));
        html += wordFnRef(n);
      }
    }
    return html;
  }

  // Markdown text of the note (selection from..to) → HTML for Word. null if there is nothing to convert.
  fromMarkdown(fullText, from, to) {
    const plugin = this.plugin;
    const ex = excludedRanges(fullText);
    const clusters = parseCitations(fullText, { excluded: ex, knownKey: (k) => plugin.archive.has(k) });
    const res = clusters.length && plugin.engine.isReady()
      ? plugin.engine.process(clusters.map((c) => ({ items: c.items, narrative: c.narrative })))
      : null;
    const inEx = (i) => ex.some(([a, b]) => i >= a && i < b);

    const reps = [];
    const tokens = [];
    const blk = blockRange(fullText);
    if (blk && blk.from < to && blk.to > from) reps.push({ from: Math.max(from, blk.from), to: Math.min(to, blk.to), text: "" });
    const fm = /^---\r?\n[\s\S]*?\r?\n(?:---|\.\.\.)[ \t]*(?:\r?\n|$)/.exec(fullText);
    if (fm && from < fm[0].length) reps.push({ from, to: Math.min(to, fm[0].length), text: "" });

    clusters.forEach((c, i) => {
      if (c.from < from || c.to > to) return;
      const rc = res && res.clusters[i];
      let f = c.from;
      if (rc && rc.parts.length && rc.parts.every((p) => p.kind === "note")) while (f > from && /[ \t]/.test(fullText[f - 1])) f--;
      tokens.push({ kind: "cite", c, rc });
      reps.push({ from: f, to: c.to, text: `\uE000C${tokens.length - 1}\uE001` });
    });
    const defs = footnoteDefs(fullText);
    const fnRe = /\[\^([^\]\s]+)\](?!:)|\^\[([^\]\n]+)\]/g;
    let m;
    while ((m = fnRe.exec(fullText))) {
      if (m.index < from || m.index + m[0].length > to || inEx(m.index)) continue;
      const md = m[1] != null ? defs.get(m[1]) : m[2];
      if (md == null) continue;
      tokens.push({ kind: "fn", md });
      reps.push({ from: m.index, to: m.index + m[0].length, text: `\uE000F${tokens.length - 1}\uE001` });
    }
    if (!tokens.some((tk) => tk.kind === "fn" || (tk.rc && tk.rc.parts.length))) return null;

    reps.sort((a, b) => a.from - b.from);
    let seg = "", pos = from;
    for (const r of reps) {
      if (r.from < pos) continue;
      seg += fullText.slice(pos, r.from) + r.text;
      pos = r.to;
    }
    seg += fullText.slice(pos, to);
    seg = seg.replace(/%%[\s\S]*?%%/g, "").replace(/<!--[\s\S]*?-->/g, "");

    const fnBodies = [];
    const counter = { n: 0 };
    const tok = (k, n) => {
      const tk = tokens[n];
      if (!tk) return "";
      if (tk.kind === "fn") {
        const num = ++counter.n;
        fnBodies.push(wordFnBody(num, mdInlineToHtml(tk.md, tok)));
        return wordFnRef(num);
      }
      return this.citeHtml(tk.c.items, tk.rc, fnBodies, counter) || escapeHtml(tk.c.raw);
    };
    const body = mdBlocksToHtml(seg, (s) => mdInlineToHtml(s, tok));
    return OWN_COPY_MARK + body + wordFnList(fnBodies);
  }

  // Selection in reading view (DOM with the citations already drawn by the plugin).
  fromDom(fragment, container) {
    const fnBodies = [];
    const counter = { n: 0 };
    let found = false;
    const walk = (node) => {
      let out = "";
      for (const ch of Array.from(node.childNodes)) {
        if (ch.nodeType === 3) { out += escapeHtml(ch.nodeValue); continue; }
        if (ch.nodeType !== 1) continue;
        const el = ch;
        const cls = el.classList;
        if (cls.contains("cit-cite")) {
          const rec = this.plugin.rendered.get(el.dataset.citId);
          const html = rec ? this.citeHtml(rec.items, rec.rc, fnBodies, counter) : null;
          if (html) { found = true; out += html; } else out += escapeHtml(el.textContent);
          continue;
        }
        if (cls.contains("footnote-ref") || (el.tagName === "SUP" && el.querySelector("a.footnote-link"))) {
          const a = el.querySelector("a");
          const id = a && (a.getAttribute("href") || "").replace(/^#/, "");
          const li = id && container ? container.querySelector(`li[id="${CSS.escape(id)}"]`) : null;
          if (li) {
            const clone = li.cloneNode(true);
            clone.querySelectorAll(".footnote-backref").forEach((x) => x.remove());
            const num = ++counter.n;
            fnBodies.push(wordFnBody(num, walk(clone).replace(/<\/?p[^>]*>/g, " ").trim()));
            out += wordFnRef(num);
            found = true;
            continue;
          }
        }
        if (el.matches(`.frontmatter, .frontmatter-container, .metadata-container, .callout[data-callout='${BLOCK_CALLOUT}'], .cit-skip, button, svg, .copy-code-button, .collapse-indicator, .heading-collapse-indicator, .footnotes, .markdown-embed-link, .mod-header, .inline-title, .embedded-backlinks`)) continue;
        const inner = walk(el);
        switch (el.tagName) {
          case "P": out += `<p class=MsoNormal>${inner}</p>`; break;
          case "H1": case "H2": case "H3": case "H4": case "H5": case "H6": out += `<${el.tagName.toLowerCase()}>${inner}</${el.tagName.toLowerCase()}>`; break;
          case "UL": case "OL": case "LI": case "TABLE": case "TR": case "TD": case "TH": case "THEAD": case "TBODY": case "SUP": case "SUB": case "U": case "PRE": case "CODE":
            out += `<${el.tagName.toLowerCase()}>${inner}</${el.tagName.toLowerCase()}>`; break;
          case "STRONG": case "B": out += `<b>${inner}</b>`; break;
          case "EM": case "I": out += `<i>${inner}</i>`; break;
          case "DEL": case "S": out += `<s>${inner}</s>`; break;
          case "BR": out += "<br>"; break;
          case "BLOCKQUOTE": out += inner.replace(/<p class=MsoNormal>/g, "<p class=MsoNormal style='margin-left:36.0pt'>"); break;
          case "A": {
            const href = el.getAttribute("href") || "";
            out += /^https?:/i.test(href) && !cls.contains("internal-link") ? `<a href="${escapeHtml(href)}">${inner}</a>` : inner;
            break;
          }
          case "MARK": default: out += inner; break;
        }
      }
      return out;
    };
    const body = walk(fragment);
    if (!found) return null;
    return OWN_COPY_MARK + body + wordFnList(fnBodies);
  }

  bibliographyHtml(entries, hanging) {
    const style = hanging === false ? "" : " style='margin-left:36.0pt;text-indent:-36.0pt'";
    return entries.map((e) => `<p class=MsoBibliography${style}>${e.html}</p>`).join("\n");
  }
}

async function writeClipboard(html, text) {
  const cb = electronClipboard();
  if (cb) { cb.write({ html, text }); return; }
  if (navigator.clipboard && window.ClipboardItem) {
    await navigator.clipboard.write([new ClipboardItem({
      "text/html": new Blob([html], { type: "text/html" }),
      "text/plain": new Blob([text], { type: "text/plain" }),
    })]);
    return;
  }
  await navigator.clipboard.writeText(text);
}
