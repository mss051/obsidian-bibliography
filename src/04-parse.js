// ───────────────────────────── finding citations in the text ─────────────────────────────
// Pandoc syntax: [@key], [see @key, p. 33; @other], [-@key], @key [p. 33]

const KEY_CHARS = "[\\p{L}\\p{N}_][\\p{L}\\p{N}_:.#$%&\\-+?<>~/]*";
// before the @ there can only be a prefix that ends with a space ("see @smith2024"), so "jane@example.com" is not a citation
const RE_KEY_PART = new RegExp(`^((?:[\\s\\S]*?\\s)?)(-?)@(${KEY_CHARS})([\\s\\S]*)$`, "u");
const RE_BRACKET = /\[([^\[\]\n]*@[^\[\]\n]*)\]/g;
const RE_NARRATIVE = new RegExp(`(^|[^\\p{L}\\p{N}_@.\\/\\\\\\[=+\\-])@(${KEY_CHARS})`, "gu");
const RE_TRAIL = /[:.#$%&\-+?<>~/]+$/;

// Locator labels in en, it, es, fr, de → CSL locator types. The first match wins. The single capital letters of
// German ("S." page, "Z." line) are case-sensitive, so that "s." (siehe) is not a page.
const LOCATOR_LABELS = [
  [/^s\.\s?vv?\.\s*/iu, "sub-verbo"],
  [/^S\.\s*/u, "page"],
  [/^Z\.\s*/u, "line"],
  [/^(?:pp?\.|pagg?\.|págs?\.|pags\.|pages?(?!\p{L})|pagin[ae](?!\p{L})|páginas?(?!\p{L})|seiten?(?!\p{L}))\s*/iu, "page"],
  [/^(?:capp?\.|caps\.|capitol[oi](?!\p{L})|capítulos?(?!\p{L})|chaps?\.|ch\.|chapters?(?!\p{L})|chapitres?(?!\p{L})|kap\.|kapitel(?!\p{L}))\s*/iu, "chapter"],
  [/^(?:§§?|sezz?\.|sezion[ei](?!\p{L})|secc?\.|secs\.|sect\.|sections?(?!\p{L})|secci[óo]n(?:es)?(?!\p{L})|abschn\.|abschnitte?(?!\p{L}))\s*/iu, "section"],
  [/^(?:parr?\.|párr?\.|paragraf[oi](?!\p{L})|paras?\.|paragraphs?(?!\p{L})|paragraphes?(?!\p{L})|párrafos?(?!\p{L})|abs\.|absatz(?!\p{L})|absätze(?!\p{L})|¶)\s*/iu, "paragraph"],
  [/^(?:figg?\.|figs\.|figur[ae](?!\p{L})|figuras(?!\p{L})|figures?(?!\p{L})|abb\.|abbildung(?:en)?(?!\p{L}))\s*/iu, "figure"],
  [/^(?:tabb?\.|tabl\.|tabell[ae](?!\p{L})|tabellen(?!\p{L})|tables?(?!\p{L})|tablas?(?!\p{L})|tableaux?(?!\p{L}))\s*/iu, "table"],
  [/^(?:nn?\.|not[ae]s?(?!\p{L})|anm\.|anmerkung(?:en)?(?!\p{L})|fn\.|fußnoten?(?!\p{L}))\s*/iu, "note"],
  [/^(?:nos?\.|nr\.|núm\.|n°|nº|fasc\.|issues?(?!\p{L})|heft(?!\p{L}))\s*/iu, "issue"],
  [/^(?:voll?\.|vols\.|volum[ei](?!\p{L})|volumes(?!\p{L})|volumen(?!\p{L})|volúmenes(?!\p{L})|tomes?(?!\p{L})|bde?\.|band(?!\p{L})|bände(?!\p{L}))\s*/iu, "volume"],
  [/^(?:ll?\.|rig(?:a|he)(?!\p{L})|rr?\.|lines?(?!\p{L})|lignes?(?!\p{L})|lín\.|líneas?(?!\p{L})|zeilen?(?!\p{L}))\s*/iu, "line"],
  [/^(?:coll?\.|cols\.|colonn[ae](?!\p{L})|colonnes(?!\p{L})|columns?(?!\p{L})|columnas?(?!\p{L})|sp\.|spalten?(?!\p{L}))\s*/iu, "column"],
  [/^(?:vv?\.|vers[oi]s?(?!\p{L})|verses?(?!\p{L})|vers(?!\p{L}))\s*/iu, "verse"],
  [/^(?:lib\.|libr[oi]s?(?!\p{L})|bk\.|books?(?!\p{L})|liv\.|livres?(?!\p{L})|buch(?!\p{L})|bücher(?!\p{L}))\s*/iu, "book"],
  [/^(?:pts?\.|part\.|part[ei](?!\p{L})|partes(?!\p{L})|parts?(?!\p{L})|parties?(?!\p{L})|teile?(?!\p{L}))\s*/iu, "part"],
  [/^(?:app\.|appx\.|appendic[ei](?!\p{L})|appendix(?!\p{L})|appendices(?!\p{L})|apénd\.|apéndices?(?!\p{L})|anexos?(?!\p{L})|ann\.|annexes?(?!\p{L})|anh\.|anhang(?!\p{L})|anhänge(?!\p{L}))\s*/iu, "appendix"],
  [/^(?:fols?\.|folios?(?!\p{L})|fogli[o]?(?!\p{L})|bl\.|blatt(?!\p{L}))\s*/iu, "folio"],
];
// Labels the plugin writes into notes, in the language of the document (LOCATOR_LABELS reads all of them back).
const PAGE_LABELS = { en: ["p.", "pp."], it: ["p.", "pp."], es: ["p.", "pp."], fr: ["p.", "p."], de: ["S.", "S."] };
const LABEL_SHORT = {
  en: { chapter: "ch.", section: "sec.", paragraph: "para.", figure: "fig.", table: "tab.", note: "n.", issue: "no.", volume: "vol.", line: "l.", column: "col.", verse: "v.", book: "bk.", part: "pt.", appendix: "app.", folio: "fol.", "sub-verbo": "s.v." },
  it: { chapter: "cap.", section: "sez.", paragraph: "par.", figure: "fig.", table: "tab.", note: "n.", issue: "fasc.", volume: "vol.", line: "riga", column: "col.", verse: "v.", book: "lib.", part: "parte", appendix: "app.", folio: "fol.", "sub-verbo": "s.v." },
  es: { chapter: "cap.", section: "secc.", paragraph: "párr.", figure: "fig.", table: "tabla", note: "n.", issue: "núm.", volume: "vol.", line: "lín.", column: "col.", verse: "v.", book: "lib.", part: "pt.", appendix: "apénd.", folio: "fol.", "sub-verbo": "s.v." },
  fr: { chapter: "chap.", section: "sect.", paragraph: "par.", figure: "fig.", table: "tabl.", note: "n.", issue: "n°", volume: "vol.", line: "l.", column: "col.", verse: "v.", book: "liv.", part: "part.", appendix: "ann.", folio: "fol.", "sub-verbo": "s.v." },
  de: { chapter: "Kap.", section: "Abschn.", paragraph: "Abs.", figure: "Abb.", table: "Tab.", note: "Anm.", issue: "Nr.", volume: "Bd.", line: "Z.", column: "Sp.", verse: "V.", book: "Buch", part: "Teil", appendix: "Anh.", folio: "Bl.", "sub-verbo": "s.v." },
};

function parseLocator(raw) {
  let s = String(raw || "").replace(/^\s*,?\s*/, "");
  let label = null;
  for (const [re, lab] of LOCATOR_LABELS) {
    const m = re.exec(s);
    if (m) { label = lab; s = s.slice(m[0].length); break; }
  }
  const num = "(?:\\d+[a-z]?|[ivxlcdm]{1,8})";
  const range = `${num}(?:\\s*[-–—]\\s*${num})?`;
  // "ff." / "ss." / "sgg." / "et seq." / "sq." / "y ss." / "et suiv.": and the following pages
  const re = new RegExp(`^(${range}(?:\\s*[,&]\\s*${range})*(?:\\s*(?:ff?\\.|ss\\.|sgg\\.|e\\s+segg\\.|et\\s+seq\\.|sqq?\\.|y\\s+ss\\.|et\\s+suiv\\.))?)(?=$|[\\s,;.)])`, "i");
  const m = re.exec(s);
  if (!m || (!label && !/\d/.test(m[1]) && !/^[ivxlcdm]{1,8}$/i.test(m[1]))) {
    return { label: null, locator: null, suffix: String(raw || "").trim() ? String(raw) : "" };
  }
  const locator = m[1].replace(/\s*[–—]\s*/g, "-").replace(/\s*-\s*/g, "-").trim();
  const suffix = s.slice(m[0].length);
  return { label: label || "page", locator, suffix: suffix.trim() ? suffix : "" };
}

function locatorText(it) {
  if (!it.locator) return "";
  const lab = it.label || "page";
  const lang = LABEL_SHORT[DOC_LANG] ? DOC_LANG : "en";
  if (lab === "page") return `${PAGE_LABELS[lang][/[-,&]/.test(it.locator) ? 1 : 0]} ${it.locator}`;
  return `${LABEL_SHORT[lang][lab] || lab} ${it.locator}`;
}

// Writes a citation in the syntax of notes.
function formatCitationMd(items, narrative) {
  if (narrative && items.length === 1) {
    const it = items[0];
    const loc = locatorText(it);
    return `@${it.key}` + (loc || it.suffix ? ` [${[loc, (it.suffix || "").replace(/^\s*,\s*/, "")].filter(Boolean).join(", ")}]` : "");
  }
  return "[" + items.map((it) => {
    let s = (it.prefix ? it.prefix.trim() + " " : "") + (it.suppressAuthor ? "-" : "") + "@" + it.key;
    const loc = locatorText(it);
    if (loc) s += ", " + loc;
    if (it.suffix) s += (/^\s*,/.test(it.suffix) ? it.suffix : " " + it.suffix.trim());
    return s;
  }).join("; ") + "]";
}

function parseClusterInner(inner) {
  const parts = inner.split(";");
  const items = [];
  for (const part of parts) {
    const m = RE_KEY_PART.exec(part);
    if (!m) return null;
    let prefix = m[1], key = m[3], rest = m[4];
    const trail = RE_TRAIL.exec(key);
    if (trail) { key = key.slice(0, -trail[0].length); rest = trail[0] + rest; }
    if (!key) return null;
    let locator = null, label = null, suffix = "";
    if (rest.trim()) {
      const p = parseLocator(rest);
      locator = p.locator; label = p.label; suffix = p.suffix;
    }
    items.push({ key, prefix: prefix.trim() ? prefix.replace(/\s+$/, "") + " " : "", locator, label, suffix, suppressAuthor: m[2] === "-" });
  }
  return items.length ? items : null;
}

// Fenced code blocks (``` or ~~~): [from, to] ranges.
function fenceRanges(text) {
  const R = [];
  let offset = 0, fenceStart = -1, fenceMark = "";
  for (const line of text.split("\n")) {
    const f = /^[ \t]{0,3}(`{3,}|~{3,})/.exec(line);
    if (fenceStart < 0) {
      if (f) { fenceStart = offset; fenceMark = f[1]; }
    } else if (f && f[1][0] === fenceMark[0] && f[1].length >= fenceMark.length && /^[ \t]{0,3}[`~]+[ \t]*$/.test(line)) {
      R.push([fenceStart, offset + line.length]);
      fenceStart = -1;
    }
    offset += line.length + 1;
  }
  if (fenceStart >= 0) R.push([fenceStart, text.length]);
  return R;
}

// The "notes and bibliography" block that the plugin writes at the bottom of a note.
// Its start marker opens a line and is not inside a code block (a note may show the markers as an example).
function blockRange(text) {
  let a = text.indexOf(BLOCK_START);
  if (a < 0) return null;
  let fences = null;
  for (; a >= 0; a = text.indexOf(BLOCK_START, a + 1)) {
    if (a > 0 && text[a - 1] !== "\n") continue;
    if (!fences) fences = fenceRanges(text);
    if (!fences.some(([x, y]) => a >= x && a < y)) break;
  }
  if (a < 0) return null;
  const from = a;
  const e = text.indexOf(BLOCK_END, a);
  if (e >= 0) return { from, to: e + BLOCK_END.length };
  // end marker deleted: the block is the callout right under the start marker, up to its last "> " line;
  // a blank line ends it, so that what the user wrote further down is never taken
  let to = text.indexOf("\n", a);
  if (to < 0) return { from, to: text.length };
  let pos = to + 1;
  while (pos < text.length) {
    const nl = text.indexOf("\n", pos);
    const line = text.slice(pos, nl < 0 ? text.length : nl);
    if (!/^\s*>/.test(line)) break;
    to = nl < 0 ? text.length : nl;
    if (nl < 0) break;
    pos = nl + 1;
  }
  return { from, to };
}

// Ranges to ignore: frontmatter, code, comments, math, internal links, the plugin's own block.
function excludedRanges(text) {
  const R = [];
  const fm = /^---\r?\n[\s\S]*?\r?\n(?:---|\.\.\.)[ \t]*(?:\r?\n|$)/.exec(text);
  if (fm) R.push([0, fm[0].length]);
  for (const r of fenceRanges(text)) R.push(r);
  const blk = blockRange(text);
  if (blk) R.push([blk.from, blk.to]);
  const inR = (i) => { for (const [a, b] of R) if (i >= a && i < b) return true; return false; };
  const addRe = (re) => {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(text))) {
      if (!m[0].length) { re.lastIndex++; continue; }
      if (!inR(m.index)) R.push([m.index, m.index + m[0].length]);
    }
  };
  addRe(/%%[\s\S]*?%%/g);
  addRe(/<!--[\s\S]*?-->/g);
  addRe(/\$\$[\s\S]*?\$\$/g);
  addRe(/(`+)(?!`)[\s\S]*?[^`]\1(?!`)/g);
  addRe(/(?<![\\$\d])\$(?=[^\s$])[^$\n]*?[^\s\\$]\$(?!\d)/g);
  addRe(/!?\[\[[^\]\n]*\]\]/g);
  addRe(/<https?:\/\/[^>\s]+>/g);
  addRe(/\]\([^)\n]*\)/g);
  R.sort((a, b) => a[0] - b[0]);
  return R;
}

function parseCitations(text, opts = {}) {
  const ex = opts.excluded || excludedRanges(text);
  const overlaps = (a, b) => { for (const [x, y] of ex) { if (x >= b) break; if (a < y && b > x) return true; } return false; };
  const out = [];
  RE_BRACKET.lastIndex = 0;
  let m;
  while ((m = RE_BRACKET.exec(text))) {
    const from = m.index, to = from + m[0].length;
    const prev = text[from - 1], next = text[to];
    if (prev === "[" || prev === "!" || prev === "\\") continue;
    if (next === "(" || next === "[" || next === ":") continue;
    if (overlaps(from, to)) continue;
    const items = parseClusterInner(m[1]);
    if (!items) continue;
    out.push({ from, to, raw: m[0], items, narrative: false });
  }
  if (opts.narrative !== false && opts.knownKey) {
    RE_NARRATIVE.lastIndex = 0;
    while ((m = RE_NARRATIVE.exec(text))) {
      const at = m.index + m[1].length;
      let key = m[2];
      const trail = RE_TRAIL.exec(key);
      if (trail) key = key.slice(0, -trail[0].length);
      if (!key || !opts.knownKey(key)) continue;
      let to = at + 1 + key.length;
      if (overlaps(at, to) || out.some((c) => at >= c.from && at < c.to)) continue;
      const item = { key, prefix: "", locator: null, label: null, suffix: "", suppressAuthor: false };
      const lm = /^ ?\[([^\[\]\n@]*)\](?![(\[:])/.exec(text.slice(to, to + 120));
      if (lm) {
        const p = parseLocator(lm[1]);
        item.locator = p.locator; item.label = p.label; item.suffix = p.suffix;
        to += lm[0].length;
      }
      out.push({ from: at, to, raw: text.slice(at, to), items: [item], narrative: true });
    }
    out.sort((a, b) => a.from - b.from);
  }
  return out;
}

// Abbreviations whose period does not end a sentence (en, it, es, fr, de)…
const ABBR_BEFORE_DOT = /(?:^|[^\p{L}])(?:pp?|pagg?|págs?|capp?|chap|ch|parr?|párr|paras?|sez|secc?|sect|figg?|figs|tabl?|voll?|vols|ecc|etc|usw|cfr|cf|vgl|es|ej|ca|sig|sigg|dott|dr|dra|prof|ing|avv|st|vs|al|eds?|hrsg|bzw|ggf|evtl|inkl|mio|mrd|abb|kap|bd|anm|jh|mr|mrs|ms|sr|sra|mme|mlle|d|e|i|o|u|v|z|z\.\s?b|d\.\s?h|u\.\s?a|e\.\s?g|i\.\s?e|o\.\s?ä)$/iu;
// …and those that do not end it before a number ("No. 5", "S. 12", "n. 3", "art. 7").
const NUM_ABBR_BEFORE_DOT = /(?:^|[^\p{L}])(?:nos?|nr|núm|nn?|s|art|abs)$/iu;

// Finds the end of the sentence around pos (for "Cite this"): returns where the citation goes (before the final
// period) and the citation already there, if any.
function sentenceInsertPoint(text, pos) {
  const lineEnd = (() => { const i = text.indexOf("\n", pos); return i < 0 ? text.length : i; })();
  let i = pos;
  // cursor inside a citation: go to its end
  const cl = parseCitations(text.slice(Math.max(0, pos - 400), Math.min(text.length, pos + 400)));
  for (const c of cl) {
    const a = c.from + Math.max(0, pos - 400), b = c.to + Math.max(0, pos - 400);
    if (pos > a && pos < b) { i = b; break; }
  }
  for (; i < lineEnd; i++) {
    const ch = text[i];
    if (ch === "[" && text[i + 1] === "@") {
      const close = text.indexOf("]", i);
      if (close > 0 && close < lineEnd) { i = close; continue; }
    }
    if (/[.!?…;:]/.test(ch)) {
      const nx = text[i + 1];
      if (ch === "." && /\d/.test(text[i - 1] || "") && /\d/.test(nx || "")) continue; // 1.250.000
      if (ch === ".") {
        const before = text.slice(Math.max(0, i - 8), i);
        if (ABBR_BEFORE_DOT.test(before)) continue;
        if (NUM_ABBR_BEFORE_DOT.test(before) && /^\s*\d/.test(text.slice(i + 1, i + 4))) continue;
        // initials ("J. M. Keynes"): one capital letter, a period, then another capital
        if (/(?:^|[^\p{L}])\p{Lu}$/u.test(before) && /^\s+\p{Lu}/u.test(text.slice(i + 1, i + 4))) continue;
      }
      if (nx === undefined || nx === "\n" || /[\s"'”“’»)\]*_]/.test(nx)) break;
    }
  }
  let at = i;
  // cursor right after the final period of the sentence: the citation goes before the period
  if (at >= lineEnd) {
    const lineStart = text.lastIndexOf("\n", pos - 1) + 1;
    let j = pos;
    while (j > lineStart && /[ \t]/.test(text[j - 1])) j--;
    if (j > lineStart && /[.!?…]/.test(text[j - 1]) && !text.slice(pos, lineEnd).trim()) at = j - 1;
  }
  // a citation right before: merge with it
  const before = text.slice(Math.max(0, at - 300), at);
  const mm = /\[([^\[\]\n]*@[^\[\]\n]*)\]\s*$/.exec(before);
  if (mm) {
    const start = at - mm[0].length;
    const cFrom = start + mm[0].indexOf("[");
    const cTo = cFrom + mm[1].length + 2;
    return { at: cTo, existing: { from: cFrom, to: cTo, inner: mm[1] } };
  }
  while (at > 0 && /[ \t]/.test(text[at - 1])) at--;
  return { at, existing: null };
}
