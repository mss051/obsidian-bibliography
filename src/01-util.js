// ───────────────────────────── general helpers ─────────────────────────────

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const nowISO = () => new Date().toISOString();
const uid = (n = 8) => Math.random().toString(36).slice(2, 2 + n) + Date.now().toString(36).slice(-4);

function escapeHtml(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function parseHtmlBody(html) {
  return new DOMParser().parseFromString(`<!doctype html><body>${html || ""}</body>`, "text/html").body;
}

function htmlToText(html) {
  return parseHtmlBody(html).textContent.replace(/\u00a0/g, " ").replace(/[ \t]+\n/g, "\n").trim();
}

// Puts into el an HTML fragment made by citeproc (or similar), keeping only the formatting tags.
// Inline styles become classes of styles.css.
const SAFE_TAGS = new Set(["I", "B", "EM", "STRONG", "SUP", "SUB", "SPAN", "BR", "U", "SMALL"]);
function setSafeHtml(el, html) {
  el.empty ? el.empty() : (el.textContent = "");
  const copy = (src, dst) => {
    for (const ch of Array.from(src.childNodes)) {
      if (ch.nodeType === 3) dst.appendChild(document.createTextNode(ch.nodeValue));
      else if (ch.nodeType === 1) {
        if (SAFE_TAGS.has(ch.tagName)) {
          const n = document.createElement(ch.tagName.toLowerCase());
          if (ch.tagName === "SPAN") {
            const st = ch.getAttribute("style") || "";
            if (/small-caps/.test(st)) n.classList.add("cit-smallcaps");
            if (/font-style:\s*normal/.test(st)) n.classList.add("cit-upright");
            if (/font-style:\s*italic/.test(st)) n.classList.add("cit-italic");
            if (/font-weight:\s*bold/.test(st)) n.classList.add("cit-bold");
          }
          copy(ch, n);
          dst.appendChild(n);
        } else copy(ch, dst);
      }
    }
  };
  copy(parseHtmlBody(html), el);
  return el;
}

// ── text and keys ──
function asciiFold(s) {
  return String(s || "")
    .normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/ß/g, "ss").replace(/[æÆ]/g, "ae").replace(/[øØ]/g, "o").replace(/[œŒ]/g, "oe").replace(/[łŁ]/g, "l")
    .toLowerCase();
}
const keyPart = (s) => asciiFold(s).replace(/[^a-z0-9]+/g, "");

// Normalization used to find a copied passage in the text of a document: only letters and digits, lower case
// (spaces, line breaks, hyphenation and punctuation disappear).
function normForMatch(s) {
  return String(s || "").normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
}

function truncate(s, n) {
  s = String(s || "");
  return s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s;
}

function fileExt(path) {
  const m = /\.([^./\\]+)$/.exec(path || "");
  return m ? m[1].toLowerCase() : "";
}
function baseName(path) {
  const p = String(path || "").split("/").pop();
  return p.replace(/\.[^.]+$/, "");
}
function dirName(path) {
  const i = String(path || "").lastIndexOf("/");
  return i < 0 ? "" : path.slice(0, i);
}
function isInFolders(path, folders) {
  return (folders || []).some((f) => {
    f = String(f || "").replace(/\/+$/, "");
    return f && (path === f || path.startsWith(f + "/"));
  });
}

// ── dates ──
// Month names recognized when reading dates from web pages and documents.
const MONTH_NAMES = [
  ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"],
  ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"],
  ["januar", "februar", "märz", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "dezember"],
  ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
  ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
];
function monthIndex(word) {
  const w = String(word || "").toLowerCase().replace(/\.$/, "");
  if (w.length < 3) return 0;
  for (const list of MONTH_NAMES) {
    const i = list.findIndex((m) => m === w || (w.length >= 3 && m.startsWith(w)));
    if (i >= 0) return i + 1;
  }
  if (w === "maerz" || w === "mrz") return 3;
  return 0;
}
function dateParts(y, m, d) {
  const a = [Number(y)];
  if (m && Number(m) >= 1 && Number(m) <= 12) {
    a.push(Number(m));
    if (d && Number(d) >= 1 && Number(d) <= 31) a.push(Number(d));
  }
  return { "date-parts": [a] };
}
function todayDate() {
  const d = new Date();
  return dateParts(d.getFullYear(), d.getMonth() + 1, d.getDate());
}
// Accepts: 2005 · 2026-03-14 · 14/03/2026 · 14.03.2026 · 03/14/2026 · 14 March 2026 · March 14, 2026 · 14. März 2026 ·
// 1er mars 2026 · 12 de marzo de 2026 · marzo 2026 · n.d. (and "no date" in the five languages)
function parseDateInput(s) {
  s = String(s || "").trim();
  if (!s || /^(s\.?\s?d\.?|n\.?\s?d\.?|s\.?\s?f\.?|o\.?\s?j\.?|senza data|sine data|no date|undated|sin fecha|sans date|ohne jahr|ohne datum)$/i.test(s)) return null;
  let m;
  if ((m = s.match(/^(\d{4})(?:[-/.](\d{1,2})(?:[-/.](\d{1,2}))?)?(?:[T\s].*)?$/))) return dateParts(m[1], m[2], m[3]);
  if ((m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/))) {
    // day/month/year, or month/day/year when the second number cannot be a month
    return Number(m[2]) > 12 && Number(m[1]) <= 12 ? dateParts(m[3], m[1], m[2]) : dateParts(m[3], m[2], m[1]);
  }
  if ((m = s.match(/^(\d{1,2})[-/.](\d{4})$/))) return dateParts(m[2], m[1]);
  // day with its ordinal marks: "14.", "1°", "1er", "14th"; Spanish "de" between the parts
  if ((m = s.match(/^(\d{1,2})(?:\.|°|º|er|st|nd|rd|th)?\s+(?:de\s+)?(\p{L}+)\.?,?\s+(?:de\s+|del\s+)?(\d{4})/u))) { const mo = monthIndex(m[2]); if (mo) return dateParts(m[3], mo, m[1]); }
  if ((m = s.match(/^(\p{L}+)\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})/u))) { const mo = monthIndex(m[1]); if (mo) return dateParts(m[3], mo, m[2]); }
  if ((m = s.match(/^(\p{L}+)\.?,?\s+(?:de\s+|del\s+)?(\d{4})$/u))) { const mo = monthIndex(m[1]); if (mo) return dateParts(m[2], mo); }
  if ((m = s.match(/\b(1[5-9]\d\d|20\d\d)\b/))) return dateParts(m[1]);
  return { literal: s };
}
// A date as the user reads and types it: year first in English (2026-03-14, so that day and month cannot be
// confused), day first in the other languages (14/03/2026; German 14.03.2026). parseDateInput reads all of them.
function dateToInput(date) {
  if (!date) return "";
  if (date.literal) return date.literal;
  const p = date["date-parts"] && date["date-parts"][0];
  if (!p || !p[0]) return date.raw || "";
  const two = (n) => String(n).padStart(2, "0");
  if (LANG === "en") return [String(p[0])].concat(p.slice(1, 3).map(two)).join("-");
  const sep = LANG === "de" ? "." : "/";
  if (p.length >= 3) return `${two(p[2])}${sep}${two(p[1])}${sep}${p[0]}`;
  if (p.length === 2) return `${two(p[1])}${sep}${p[0]}`;
  return String(p[0]);
}
function dateYear(date) {
  const p = date && date["date-parts"] && date["date-parts"][0];
  if (p && p[0]) return Number(p[0]);
  if (date && date.literal) { const m = /\b(\d{4})\b/.exec(date.literal); if (m) return Number(m[1]); }
  return null;
}

// ── names ──
const PARTICLES = /^(von|van|de|del|della|degli|dei|di|da|der|den|des|du|la|le|zu|zur|ter|ten|dos|das|do|af|al|el|vom)$/i;
// Words that make an author an organization rather than a person (en, it, es, fr, de). German compounds count too
// (Bundesministerium, Arbeitgeberverband…).
const ORG_HINT = new RegExp("(?<![\\p{L}\\p{N}])(?:" + [
  "inc", "ltd", "llc", "gmbh", "ag", "s\\.?p\\.?a", "s\\.?r\\.?l", "spa", "plc", "corp", "co\\.", "sarl",
  "association", "associazione", "asociación", "verein", "\\p{L}*verband",
  "institute", "istituto", "instituto", "\\p{L}*institut",
  "ministry", "ministero", "ministerio", "ministère", "\\p{L}*ministerium",
  "agency", "agenzia", "agencia", "agence", "\\p{L}*agentur",
  "commission", "commissione", "comisión", "\\p{L}*kommission", "authority", "autorità", "autoridad", "autorité", "\\p{L}*behörde",
  "bank", "banca", "banco", "banque", "zentralbank", "sparkasse",
  "office", "ufficio", "oficina", "bureau", "amt",
  "group", "gruppo", "grupo", "groupe", "gruppe",
  "university", "università", "universität", "universidad", "université", "hochschule",
  "redazione", "redaktion", "redacción", "rédaction", "staff", "news", "press", "stampa", "prensa", "presse",
  "council", "consiglio", "consejo", "conseil", "rat",
  "federation", "federazione", "federación", "fédération", "confederazione", "confederación", "confédération", "confindustria",
  "bund", "bundes\\p{L}*", "statistisches", "statistik", "estadística", "statistique", "eurostat", "istat", "insee", "destatis",
  "ocse", "oecd", "ocde", "imf", "fmi", "iwf", "ilo", "wto",
  "organization", "organisation", "organizzazione", "organización",
  "foundation", "fondazione", "fundación", "fondation", "\\p{L}*stiftung",
  "centre", "center", "centro", "\\p{L}*zentrum", "osservatorio", "observatorio", "observatoire",
  "department", "dipartimento", "departamento", "département",
  "government", "governo", "gobierno", "gouvernement", "regierung",
  "parliament", "parlamento", "parlement", "union", "unione", "unión",
  "society", "società", "sociedad", "société", "\\p{L}*gesellschaft",
  "company", "compañía", "compagnie", "empresa", "entreprise", "unternehmen", "team", "board",
].join("|") + ")(?![\\p{L}\\p{N}])", "iu");
function parseName(s) {
  s = String(s || "").trim().replace(/\s+/g, " ");
  // byline words ("by John Smith", "di Mario Rossi", "por Juan Pérez"): dropped only before a full name, so that
  // "Di Pietro, Antonio" and "von der Leyen" keep their particle
  const by = /^(by|di|von|par|por)\s+(\S+)\s+\S/i.exec(s);
  if (by && !s.includes(",") && !PARTICLES.test(by[2])) s = s.slice(by[1].length).trim();
  if (!s) return null;
  if (ORG_HINT.test(s) || s.split(" ").length > 4) return { literal: s };
  if (s.includes(",")) {
    const i = s.indexOf(",");
    const family = s.slice(0, i).trim(), given = s.slice(i + 1).trim();
    return given ? { family, given } : { family };
  }
  const words = s.split(" ");
  if (words.length === 1) return { literal: s };
  let i = words.length - 1;
  while (i > 1 && PARTICLES.test(words[i - 1])) i--;
  return { given: words.slice(0, i).join(" "), family: words.slice(i).join(" ") };
}
function nameToInput(n) {
  if (!n) return "";
  if (n.literal) return n.literal;
  return [n.family, n.given].filter(Boolean).join(", ");
}
function nameShort(n) {
  if (!n) return "";
  return n.literal || n.family || n.given || "";
}

// ── URL ──
const TRACKING_PARAM = /^(utm_[a-z_]+|fbclid|gclid|dclid|gbraid|wbraid|msclkid|mc_cid|mc_eid|igshid|_hsenc|_hsmi|mkt_tok|ref_src|ref_url|spm|cmpid|ito|xtor|ns_mchannel|ns_source|ns_campaign|ns_linkname|ns_fee|sr_share|smid|_ga|yclid|oly_enc_id|oly_anon_id|vero_id|wt_mc|wt\.mc_id|at_medium|at_campaign|at_custom\d|ocid|cid|src|campaign|guccounter|guce_referrer|guce_referrer_sig)$/i;
function cleanUrl(u) {
  const raw = String(u || "").trim();
  try {
    const url = new URL(raw);
    for (const k of Array.from(url.searchParams.keys())) if (TRACKING_PARAM.test(k)) url.searchParams.delete(k);
    if (url.hash.startsWith("#:~:") || /^#(utm_|xtor)/i.test(url.hash)) url.hash = "";
    let s = url.toString();
    if (s.endsWith("?")) s = s.slice(0, -1);
    return s;
  } catch (e) {
    return raw;
  }
}
function urlKey(u) {
  try {
    const url = new URL(cleanUrl(u));
    return (url.host.replace(/^www\./, "") + url.pathname.replace(/\/+$/, "") + url.search).toLowerCase();
  } catch (e) {
    return String(u || "").toLowerCase();
  }
}
function hostOf(u) {
  try { return new URL(u).host.replace(/^www\./, ""); } catch (e) { return ""; }
}
function siteKeyFromHost(host) {
  const parts = String(host || "").split(".").filter(Boolean);
  if (parts.length === 0) return "";
  const sld = ["co", "com", "gov", "ac", "org", "net", "edu"];
  let core = parts.length >= 2 ? parts[parts.length - 2] : parts[0];
  if (parts.length >= 3 && sld.includes(core)) core = parts[parts.length - 3];
  return keyPart(core);
}

// ── Markdown ──
// Escapes the text that goes into the block at the bottom of a note (URLs stay intact).
function mdEscapeText(s) {
  const out = [];
  const re = /(https?:\/\/[^\s<>"]+)/g;
  let last = 0, m;
  const esc = (t) => t
    .replace(/\\/g, "\\\\")
    .replace(/([*_`\[\]<>$|])/g, "\\$1")
    .replace(/%%/g, "%\\%")
    .replace(/==/g, "=\\=")
    .replace(/~~/g, "~\\~")
    .replace(/#(?=[\p{L}])/gu, "\\#");
  while ((m = re.exec(s))) {
    out.push(esc(s.slice(last, m.index)));
    let url = m[1];
    const trail = /[.,;:)\]]+$/.exec(url);
    if (trail) url = url.slice(0, -trail[0].length);
    out.push(url);
    if (trail) out.push(esc(trail[0]));
    last = m.index + m[1].length;
  }
  out.push(esc(s.slice(last)));
  return out.join("");
}
function wrapMd(inner, mark) {
  const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(inner);
  return m[2] ? m[1] + mark + m[2] + mark + m[3] : inner;
}
// citeproc HTML → Obsidian Markdown.
function cslHtmlToMd(html) {
  const walk = (node, inItalic) => {
    let out = "";
    for (const ch of Array.from(node.childNodes)) {
      if (ch.nodeType === 3) { out += mdEscapeText(ch.nodeValue); continue; }
      if (ch.nodeType !== 1) continue;
      const tag = ch.tagName;
      const st = ch.getAttribute && (ch.getAttribute("style") || "");
      if (tag === "I" || tag === "EM" || /font-style:\s*italic/.test(st)) {
        const inner = walk(ch, true);
        out += inItalic ? inner : wrapMd(inner, "*");
      } else if (tag === "B" || tag === "STRONG" || /font-weight:\s*bold/.test(st)) {
        out += wrapMd(walk(ch, inItalic), "**");
      } else if (tag === "SUP") out += `<sup>${walk(ch, inItalic)}</sup>`;
      else if (tag === "SUB") out += `<sub>${walk(ch, inItalic)}</sub>`;
      else if (tag === "BR") out += " ";
      else out += walk(ch, inItalic);
    }
    return out;
  };
  return walk(parseHtmlBody(html), false).replace(/\s*\n\s*/g, " ").replace(/ {2,}/g, " ").trim();
}

// ── misc ──
function debounceFn(fn, ms) {
  let t = null;
  const f = (...args) => { clearTimeout(t); t = setTimeout(() => { t = null; fn(...args); }, ms); };
  f.cancel = () => { clearTimeout(t); t = null; };
  f.flush = (...args) => { if (t) { clearTimeout(t); t = null; fn(...args); } };
  return f;
}
function hashString(s) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  return h.toString(36);
}
function deepClone(o) {
  return o == null ? o : JSON.parse(JSON.stringify(o));
}
function arrEq(a, b) {
  if (a === b) return true;
  if (!a || !b || a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}
function electronClipboard() {
  try { if (Platform.isDesktopApp) return require("electron").clipboard; } catch (e) { /* mobile */ }
  return null;
}
async function ensureFolder(app, folder) {
  folder = normalizePath(folder || "");
  if (!folder || folder === "/") return;
  if (await app.vault.adapter.exists(folder)) return;
  const parts = folder.split("/");
  let cur = "";
  for (const p of parts) {
    cur = cur ? cur + "/" + p : p;
    if (!(await app.vault.adapter.exists(cur))) {
      try { await app.vault.createFolder(cur); } catch (e) { /* already there */ }
    }
  }
}
