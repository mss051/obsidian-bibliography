// ───────────────────────────── metadata: web pages, DOI, ISBN, PDFs, file names ─────────────────────────────

addStrings({
  en: {
    "meta.siteError": "the site answered with error {status}",
    "meta.doiInvalid": "invalid DOI",
    "meta.doiNotFound": "DOI not found (error {status})",
    "meta.isbnInvalid": "invalid ISBN",
    "meta.isbnNotFound": "ISBN not found",
    "meta.identifierHelp": "type a DOI, an ISBN or a web address",
    "meta.thesisGenre": "Thesis",
  },
  it: {
    "meta.siteError": "il sito ha risposto con l'errore {status}",
    "meta.doiInvalid": "DOI non valido",
    "meta.doiNotFound": "DOI non trovato (errore {status})",
    "meta.isbnInvalid": "ISBN non valido",
    "meta.isbnNotFound": "ISBN non trovato",
    "meta.identifierHelp": "scrivi un DOI, un ISBN o un indirizzo web",
    "meta.thesisGenre": "Tesi di laurea",
  },
  es: {
    "meta.siteError": "el sitio respondió con el error {status}",
    "meta.doiInvalid": "DOI no válido",
    "meta.doiNotFound": "DOI no encontrado (error {status})",
    "meta.isbnInvalid": "ISBN no válido",
    "meta.isbnNotFound": "ISBN no encontrado",
    "meta.identifierHelp": "escribe un DOI, un ISBN o una dirección web",
    "meta.thesisGenre": "Tesis",
  },
  fr: {
    "meta.siteError": "le site a répondu par l'erreur {status}",
    "meta.doiInvalid": "DOI non valide",
    "meta.doiNotFound": "DOI introuvable (erreur {status})",
    "meta.isbnInvalid": "ISBN non valide",
    "meta.isbnNotFound": "ISBN introuvable",
    "meta.identifierHelp": "saisissez un DOI, un ISBN ou une adresse web",
    "meta.thesisGenre": "Mémoire",
  },
  de: {
    "meta.siteError": "die Website antwortete mit Fehler {status}",
    "meta.doiInvalid": "ungültige DOI",
    "meta.doiNotFound": "DOI nicht gefunden (Fehler {status})",
    "meta.isbnInvalid": "ungültige ISBN",
    "meta.isbnNotFound": "ISBN nicht gefunden",
    "meta.identifierHelp": "gib eine DOI, eine ISBN oder eine Webadresse ein",
    "meta.thesisGenre": "Abschlussarbeit",
  },
});

const NEWS_HOSTS = [
  "ilsole24ore.com", "corriere.it", "repubblica.it", "lastampa.it", "ilmessaggero.it", "ilgiornale.it", "ilfattoquotidiano.it",
  "ilpost.it", "ansa.it", "milanofinanza.it", "wired.it", "avvenire.it", "today.it", "rainews.it", "tgcom24.mediaset.it",
  "agi.it", "adnkronos.com", "huffingtonpost.it", "open.online", "money.it", "quotidiano.net", "ilsecoloxix.it",
  "reuters.com", "ft.com", "bloomberg.com", "nytimes.com", "wsj.com", "economist.com", "theguardian.com", "bbc.com",
  "bbc.co.uk", "cnbc.com", "apnews.com", "politico.eu", "politico.com", "euronews.com", "washingtonpost.com",
  "forbes.com", "businessinsider.com", "cnn.com", "axios.com", "theverge.com", "techcrunch.com", "autonews.com",
  "europe.autonews.com", "electrive.com", "electrek.co", "insideevs.com", "spiegel.de", "zeit.de", "faz.net",
  "sueddeutsche.de", "handelsblatt.com", "welt.de", "tagesschau.de", "dw.com", "manager-magazin.de", "wiwo.de",
  "n-tv.de", "focus.de", "stern.de", "automobilwoche.de", "lemonde.fr", "lesechos.fr", "lefigaro.fr", "elpais.com",
  "scmp.com", "caixinglobal.com", "chinadaily.com.cn", "globaltimes.cn", "nikkei.com", "asia.nikkei.com",
  "ilfoglio.it", "independent.co.uk", "telegraph.co.uk", "latimes.com", "usatoday.com", "npr.org", "aljazeera.com",
  "theatlantic.com", "newyorker.com", "time.com", "afp.com", "france24.com", "rfi.fr", "liberation.fr", "francetvinfo.fr",
  "latribune.fr", "lexpress.fr", "lepoint.fr", "leparisien.fr", "20minutes.fr", "ouest-france.fr", "elmundo.es", "abc.es",
  "lavanguardia.com", "elconfidencial.com", "expansion.com", "eldiario.es", "rtve.es", "20minutos.es", "clarin.com",
  "lanacion.com.ar", "nzz.ch", "derstandard.at", "diepresse.com", "taz.de", "tagesspiegel.de", "deutschlandfunk.de", "zdf.de",
];

function isNewsHost(host) {
  host = String(host || "").toLowerCase();
  return NEWS_HOSTS.some((h) => host === h || host.endsWith("." + h));
}

// Splits a byline into names: "John Smith and Jane Doe", "Rossi, Mario; Bianchi, Anna", "Juan Pérez y Ana Ruiz"…
function splitPeople(s) {
  s = String(s || "").trim();
  // byline words ("By", "di", "von", "par", "por", "de") are dropped only before a full name, so that
  // "De Gasperi, Alcide" and "de la Fuente" keep their particle
  const by = /^(by|di|von|par|por|de)\s+(\S+)\s+\S/i.exec(s);
  if (by && !s.includes(",") && !PARTICLES.test(by[2])) s = s.slice(by[1].length).trim();
  if (!s || /^https?:/i.test(s)) return [];
  const parts = s.split(/\s*(?:;|\||\band\b|\bund\b|\bet\b|\be\b|&)\s*/i).filter(Boolean);
  const words = (x) => x.trim().split(/\s+/).length;
  const out = [];
  for (const part of parts) {
    // Spanish "y" separates people but also joins compound surnames (Ortega y Gasset): a one-word piece goes back
    // to the name before it
    const ys = [];
    for (const seg of part.split(/\s+y\s+/)) {
      if (ys.length && (words(seg) < 2 || words(ys[ys.length - 1]) < 2)) ys[ys.length - 1] += " y " + seg;
      else ys.push(seg);
    }
    for (const p of ys) {
      if (p.includes(",") && p.split(",").every((x) => words(x) >= 2)) {
        for (const q of p.split(",")) out.push(q.trim());
      } else out.push(p.trim());
    }
  }
  return out.filter((x) => x && x.length < 120);
}

function metaContent(doc, names) {
  for (const n of names) {
    const el = doc.querySelector(`meta[name="${n}" i], meta[property="${n}" i], meta[itemprop="${n}" i]`);
    const c = el && (el.getAttribute("content") || "").trim();
    if (c) return c;
  }
  return "";
}
function metaAll(doc, name) {
  return Array.from(doc.querySelectorAll(`meta[name="${name}" i], meta[property="${name}" i]`))
    .map((el) => (el.getAttribute("content") || "").trim()).filter(Boolean);
}
function jsonLdObjects(doc) {
  const out = [];
  doc.querySelectorAll('script[type="application/ld+json"]').forEach((s) => {
    try {
      const visit = (o) => {
        if (!o || typeof o !== "object") return;
        if (Array.isArray(o)) { o.forEach(visit); return; }
        if (o["@graph"]) visit(o["@graph"]);
        if (o["@type"]) out.push(o);
        if (o.mainEntity) visit(o.mainEntity);
      };
      visit(JSON.parse(s.textContent));
    } catch (e) { /* invalid JSON-LD */ }
  });
  return out;
}
const ldTypes = (o) => [].concat(o["@type"] || []).map((t) => String(t).toLowerCase());
const ldName = (x) => {
  if (!x) return "";
  if (typeof x === "string") return x;
  if (Array.isArray(x)) return ldName(x[0]);
  return x.name || x.legalName || "";
};

function cleanTitle(title, site) {
  let t = String(title || "").replace(/\s+/g, " ").trim();
  if (!t) return t;
  const seps = [" | ", " – ", " — ", " - ", " :: ", " · "];
  for (const sep of seps) {
    const i = t.lastIndexOf(sep);
    if (i > 10) {
      const tail = t.slice(i + sep.length).trim().toLowerCase();
      const s = String(site || "").toLowerCase();
      if (s && (tail === s || s.includes(tail) || tail.includes(s))) { t = t.slice(0, i).trim(); break; }
      if (/\.(com|it|de|org|net|eu|fr|uk|es|at|ch|co|io|info|news)$/.test(tail) || tail.split(" ").length <= 3 && /^[A-Z0-9]/.test(t.slice(i + sep.length).trim()) && sep === " | ") { t = t.slice(0, i).trim(); break; }
    }
  }
  return t;
}

// Data of a web page from its HTML (citation_* tags, JSON-LD, Dublin Core, Open Graph, <title>).
function extractFromHtml(html, pageUrl) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const lds = jsonLdObjects(doc);
  const pick = (types) => lds.find((o) => ldTypes(o).some((t) => types.includes(t)));
  const art = pick(["newsarticle", "reportagenewsarticle", "analysisnewsarticle", "opinionnewsarticle", "reviewnewsarticle", "backgroundnewsarticle"])
    || pick(["scholarlyarticle", "report", "blogposting", "article", "techarticle", "book", "dataset"])
    || pick(["webpage", "aboutpage", "collectionpage", "itempage"]);
  const types = art ? ldTypes(art) : [];
  const canonical = (doc.querySelector('link[rel="canonical"]') || {}).href || "";
  let url = cleanUrl(pageUrl || canonical);
  if (canonical && /^https?:/i.test(canonical) && hostOf(canonical) === hostOf(pageUrl)) url = cleanUrl(canonical);

  const site = metaContent(doc, ["og:site_name", "application-name", "citation_publisher", "dc.publisher"])
    || ldName(art && art.publisher) || ldName((lds.find((o) => ldTypes(o).includes("website")) || {}).name ? lds.find((o) => ldTypes(o).includes("website")) : null);
  const publisherName = ldName(art && art.publisher) || metaContent(doc, ["citation_publisher", "dc.publisher"]);

  let title = metaContent(doc, ["citation_title", "dc.title"]) || (art && (art.headline || art.name)) || metaContent(doc, ["og:title", "twitter:title"]) || (doc.querySelector("title") || {}).textContent || "";
  title = cleanTitle(String(title).replace(/\s+/g, " ").trim(), site || hostOf(url));

  let people = metaAll(doc, "citation_author");
  if (!people.length && art && art.author) {
    for (const a of [].concat(art.author)) {
      const nm = ldName(a);
      const isOrg = a && typeof a === "object" && ldTypes(a).includes("organization");
      if (nm) people.push(isOrg ? { literal: nm } : nm);
    }
  }
  if (!people.length) people = metaAll(doc, "dc.creator");
  if (!people.length) {
    const m = metaContent(doc, ["author", "article:author", "parsely-author", "sailthru.author", "byl", "dc.contributor"]);
    if (m && !/^https?:/i.test(m)) people = splitPeople(m);
  }
  const authors = [];
  for (const p of people) {
    const n = typeof p === "string" ? parseName(p) : p;
    if (n && !authors.some((x) => JSON.stringify(x) === JSON.stringify(n))) authors.push(n);
  }

  let date = metaContent(doc, ["citation_publication_date", "citation_date", "citation_online_date", "dc.date.issued", "dc.date", "dcterms.date", "article:published_time", "og:published_time", "datePublished", "pubdate", "publishdate", "parsely-pub-date", "sailthru.date", "date"])
    || (art && (art.datePublished || art.dateCreated)) || "";
  if (!date) { const t = doc.querySelector("article time[datetime], time[datetime]"); if (t) date = t.getAttribute("datetime"); }

  let doi = metaContent(doc, ["citation_doi", "prism.doi", "dc.identifier", "bepress_citation_doi"]);
  doi = (/10\.\d{4,9}\/[^\s"<>]+/.exec(doi || "") || [])[0] || "";
  const journal = metaContent(doc, ["citation_journal_title", "prism.publicationname"]);
  const isbn = metaContent(doc, ["citation_isbn"]) || (art && art.isbn) || "";
  const lang = (doc.documentElement.getAttribute("lang") || metaContent(doc, ["citation_language", "dc.language", "og:locale"]) || "").slice(0, 2).toLowerCase();
  const institution = metaContent(doc, ["citation_technical_report_institution"]);
  const thesisInst = metaContent(doc, ["citation_dissertation_institution"]);

  let type = "webpage";
  if (doi || journal) type = "article-journal";
  else if (institution || types.includes("report")) type = "report";
  else if (thesisInst) type = "thesis";
  else if (types.includes("book") || isbn) type = "book";
  else if (types.some((t) => t.endsWith("newsarticle")) || isNewsHost(hostOf(url))) type = "article-newspaper";
  else if (types.includes("blogposting")) type = "post-weblog";
  else if (types.includes("dataset")) type = "dataset";

  const item = { type, title, URL: url, accessed: todayDate() };
  if (authors.length) item.author = authors;
  const issued = parseDateInput(date);
  if (issued && !issued.literal) item.issued = issued;
  if (type === "article-journal") {
    if (journal) item["container-title"] = journal;
    const v = metaContent(doc, ["citation_volume", "prism.volume"]), is = metaContent(doc, ["citation_issue", "prism.number"]);
    const fp = metaContent(doc, ["citation_firstpage", "prism.startingpage"]), lp = metaContent(doc, ["citation_lastpage", "prism.endingpage"]);
    if (v) item.volume = v;
    if (is) item.issue = is;
    if (fp) item.page = lp ? `${fp}-${lp}` : fp;
  } else if (type === "report") {
    item.publisher = institution || publisherName || site || "";
    const num = metaContent(doc, ["citation_technical_report_number"]);
    if (num) item.number = num;
  } else if (type === "thesis") {
    item.publisher = thesisInst;
  } else if (type === "book") {
    if (publisherName) item.publisher = publisherName;
  } else {
    if (site) item["container-title"] = site;
    // page of an organization with no author: the organization is the author
    if (!authors.length && type === "webpage" && publisherName && publisherName !== site) item.author = [{ literal: publisherName }];
  }
  if (doi) item.DOI = doi;
  if (isbn) item.ISBN = String(isbn).replace(/[^0-9Xx-]/g, "");
  if (lang && /^[a-z]{2}$/.test(lang)) item.language = lang;
  return { item, doi, siteFromDomainOnly: !site };
}

async function fetchUrlMetadata(url) {
  url = cleanUrl(url);
  const res = await requestUrl({
    url,
    method: "GET",
    // the page in the interface language when the site has several (no other data about the user is sent)
    headers: {
      "Accept": "text/html,application/xhtml+xml,application/pdf;q=0.9,*/*;q=0.8",
      "Accept-Language": LANG === "en" ? "en-US,en;q=0.9" : `${CSL_LOCALE_FOR[LANG]},${LANG};q=0.9,en;q=0.8`,
    },
    throw: false,
  });
  if (res.status >= 400) throw new Error(t("meta.siteError", { status: res.status }));
  const headers = res.headers || {};
  const ct = String(headers["content-type"] || headers["Content-Type"] || "").toLowerCase();
  if (ct.includes("application/pdf")) {
    const item = await metadataFromPdfBytes(res.arrayBuffer, url);
    item.URL = url;
    item.accessed = todayDate();
    return item;
  }
  return await completeFromHtml(res.text, url);
}

async function completeFromHtml(html, url) {
  const { item, doi } = extractFromHtml(html, url);
  if (doi) {
    try {
      const csl = await fetchDoi(doi);
      return { ...item, ...csl, URL: item.URL, accessed: item.accessed };
    } catch (e) { /* keep the data of the page */ }
  }
  return item;
}

function normalizeCsl(c) {
  const item = {};
  const keep = ["type", "title", "container-title", "collection-title", "volume", "issue", "page", "DOI", "ISBN", "ISSN", "URL",
    "publisher", "publisher-place", "author", "editor", "translator", "issued", "language", "edition", "number", "genre", "event-title"];
  for (const k of keep) if (c[k] != null && c[k] !== "") item[k] = c[k];
  for (const k of ["container-title", "title", "ISBN", "ISSN", "publisher", "collection-title"]) if (Array.isArray(item[k])) item[k] = item[k][0];
  if (!item.issued) item.issued = c["published-print"] || c["published-online"] || c.created;
  if (item.issued && item.issued["date-parts"]) {
    const p = (item.issued["date-parts"][0] || []).filter((x) => x != null && x !== "");
    item.issued = p.length ? { "date-parts": [p.map(Number)] } : undefined;
  }
  for (const role of ["author", "editor", "translator"]) {
    if (!Array.isArray(item[role])) continue;
    item[role] = item[role].map((n) => {
      if (n.literal || n.name) return { literal: n.literal || n.name };
      const o = {};
      for (const k of ["family", "given", "non-dropping-particle", "dropping-particle", "suffix"]) if (n[k]) o[k] = n[k];
      return o;
    }).filter((n) => n.family || n.literal);
    if (!item[role].length) delete item[role];
  }
  const typeMap = { "journal-article": "article-journal", "book-chapter": "chapter", "proceedings-article": "paper-conference", "posted-content": "article", "monograph": "book", "edited-book": "book", "reference-entry": "entry-encyclopedia", "dissertation": "thesis", "report-component": "report" };
  if (typeMap[item.type]) item.type = typeMap[item.type];
  if (item.title) item.title = String(item.title).replace(/\s+/g, " ").trim();
  if (item.language && item.language.length > 2) item.language = item.language.slice(0, 2).toLowerCase();
  return item;
}

async function fetchDoi(doi) {
  doi = String(doi || "").replace(/^https?:\/\/(dx\.)?doi\.org\//i, "").replace(/^doi:\s*/i, "").trim();
  if (!/^10\.\d{4,9}\//.test(doi)) throw new Error(t("meta.doiInvalid"));
  const res = await requestUrl({ url: "https://doi.org/" + doi.split("/").map(encodeURIComponent).join("/"), headers: { Accept: "application/vnd.citationstyles.csl+json" }, throw: false });
  if (res.status !== 200) throw new Error(t("meta.doiNotFound", { status: res.status }));
  const item = normalizeCsl(res.json);
  item.DOI = doi;
  return item;
}

async function fetchIsbn(isbn) {
  isbn = String(isbn || "").replace(/[^0-9Xx]/g, "");
  if (isbn.length !== 10 && isbn.length !== 13) throw new Error(t("meta.isbnInvalid"));
  try {
    const g = await requestUrl({ url: `https://www.googleapis.com/books/v1/volumes?q=isbn:${isbn}`, throw: false });
    if (g.status === 200 && g.json && g.json.totalItems > 0) {
      const v = g.json.items[0].volumeInfo || {};
      const item = { type: "book", title: v.title + (v.subtitle ? ": " + v.subtitle : ""), ISBN: isbn };
      if (v.authors) item.author = v.authors.map(parseName).filter(Boolean);
      if (v.publisher) item.publisher = v.publisher;
      const d = parseDateInput(v.publishedDate);
      if (d && !d.literal) item.issued = { "date-parts": [[d["date-parts"][0][0]]] };
      if (v.language) item.language = v.language.slice(0, 2);
      return item;
    }
  } catch (e) { /* try Open Library */ }
  const o = await requestUrl({ url: `https://openlibrary.org/api/books?bibkeys=ISBN:${isbn}&format=json&jscmd=data`, throw: false });
  const d = o.status === 200 && o.json ? o.json[`ISBN:${isbn}`] : null;
  if (!d) throw new Error(t("meta.isbnNotFound"));
  const item = { type: "book", title: d.title + (d.subtitle ? ": " + d.subtitle : ""), ISBN: isbn };
  if (d.authors) item.author = d.authors.map((a) => parseName(a.name)).filter(Boolean);
  if (d.publishers && d.publishers[0]) item.publisher = d.publishers[0].name;
  if (d.publish_places && d.publish_places[0]) item["publisher-place"] = d.publish_places[0].name;
  const dd = parseDateInput(d.publish_date);
  if (dd && !dd.literal) item.issued = { "date-parts": [[dd["date-parts"][0][0]]] };
  return item;
}

// Recognizes a DOI, an ISBN or a URL in what the user types.
async function fetchByIdentifier(s) {
  s = String(s || "").trim();
  const doi = /10\.\d{4,9}\/[^\s"<>]+/.exec(s);
  if (doi) return await fetchDoi(doi[0].replace(/[.,;]+$/, ""));
  if (/^https?:\/\//i.test(s)) return await fetchUrlMetadata(s);
  const digits = s.replace(/[^0-9Xx]/g, "");
  if (/^(97[89])?\d{9}[\dXx]$/.test(digits)) return await fetchIsbn(digits);
  if (/^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(s)) return await fetchUrlMetadata("https://" + s);
  throw new Error(t("meta.identifierHelp"));
}

// ── PDFs and file names ──

// Smith-HistoryOfSteel-2005.pdf · OECD-EconomicOutlook-excerpt-2019.pdf · 123456_ROSSI_MARIO.pdf (a thesis from a
// university repository: student number, SURNAME, NAME)
function guessFromFilename(path) {
  const name = baseName(path);
  const ext = fileExt(path);
  const item = { type: ext === "csv" || ext === "xlsx" || ext === "xls" ? "dataset" : "document" };
  let m = /^\d{5,}_(\p{Lu}[\p{Lu}' -]*)_(\p{Lu}[\p{Lu}' -]*)$/u.exec(name);
  if (m) {
    const cap = (w) => w.toLowerCase().replace(/(^|[\s'-])(\p{L})/gu, (x, a, b) => a + b.toUpperCase());
    item.type = "thesis";
    item.author = [{ family: cap(m[1]), given: cap(m[2]) }];
    item.genre = td("meta.thesisGenre");
    return item;
  }
  const parts = name.split(/[-_]+/).filter(Boolean);
  const yearPart = parts.slice().reverse().find((p) => /\b(1[5-9]\d\d|20\d\d)\b/.test(p));
  if (yearPart) item.issued = dateParts(/\b(1[5-9]\d\d|20\d\d)\b/.exec(yearPart)[1]);
  const words = parts.filter((p) => p !== yearPart && !/^\d+$/.test(p) && !/^(estratto|excerpt|extracto|extrait|auszug|ed\d+|en|de|it|fr|es|scan|ocr)$/i.test(p));
  const spaced = (w) => w.replace(/([a-zà-ÿ])([A-ZÀ-Þ])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").trim();
  if (words.length >= 2 && /^\p{Lu}/u.test(words[0])) {
    const a = words[0];
    item.author = [/^[A-Z]{2,}$/.test(a) ? { literal: a } : { family: spaced(a) }];
    item.title = words.slice(1).map(spaced).join(" ");
  } else if (words.length) {
    item.title = words.map(spaced).join(" ");
  }
  return item;
}

// JSTOR cover page ("Author(s): … Source: …, Vol. 28, No. 3 (Aug., 1975), pp. 466-483").
function parseJstorCover(text) {
  if (!/Author\(s\):/.test(text) || !/Source:/.test(text)) return null;
  const t = text.replace(/\s+/g, " ");
  const title = (/^(.*?)\s+Author\(s\):/.exec(t) || [])[1];
  const authors = (/Author\(s\):\s*(.*?)\s+Source:/.exec(t) || [])[1];
  const source = (/Source:\s*(.*?)\s+(?:Published by:|Stable URL:|Accessed:)/.exec(t) || [])[1] || "";
  if (!title || !authors) return null;
  const item = { type: "article-journal", title: title.trim(), author: splitPeople(authors).map(parseName).filter(Boolean) };
  // old covers: "The Economic History Review, New Series, Vol. 28, No. 3 (Aug., 1975), pp. 466-483"
  // new covers: "The Economic History Review , Aug., 1975 , Vol. 28, No. 3 (Aug., 1975), pp. 466- 483"
  const sm = /^(.*?)\s*,?\s*Vol\.\s*([\w.]+)(?:,\s*No\.\s*([\w./-]+))?\s*\(([^)]*?)(\d{4})\),\s*pp?\.\s*([\divxlc]+)(?:\s*[-–]\s*([\divxlc]+))?/i.exec(source);
  if (sm) {
    let ct = sm[1].replace(/\s+,/g, ",").replace(/,\s*New Series\s*,?\s*$/i, "").replace(/[\s,]+$/, "");
    const SEASON = "(?:[A-Z][a-z]{2,8}\\.?(?:\\s*[-–/]\\s*[A-Z][a-z]{2,8}\\.?)?,?\\s*)?(?:1[5-9]|20)\\d\\d";
    ct = ct.replace(new RegExp(`,\\s*${SEASON}$`), "").replace(/,\s*New Series\s*$/i, "").replace(/[\s,]+$/, "");
    item["container-title"] = ct;
    item.volume = sm[2];
    if (sm[3]) item.issue = sm[3];
    item.issued = dateParts(sm[5]);
    item.page = sm[7] ? `${sm[6]}-${sm[7]}` : sm[6];
  }
  const pub = (/Published by:\s*(.*?)\s+Stable URL:/.exec(t) || [])[1];
  if (pub) item.publisher = pub.trim();
  const stable = (/Stable URL:\s*(https?:\/\/\S+)/.exec(t) || [])[1];
  if (stable) item.URL = stable.replace(/[.,]$/, "");
  return item;
}

async function pdfFirstPagesText(pdf, n = 2) {
  let text = "";
  for (let p = 1; p <= Math.min(n, pdf.numPages); p++) {
    const page = await pdf.getPage(p);
    const tc = await page.getTextContent();
    text += tc.items.map((i) => i.str + (i.hasEOL ? "\n" : " ")).join("") + "\n";
  }
  return text;
}

// Placeholder values that PDF tools leave in the metadata (en, it, es, fr, de): ignored.
const JUNK_TITLE = /^(some ?title|untitled|unknown|title|titolo|senza titolo|título|sin título|titre|sans titre|titel|ohne titel|unbenannt|document\d*|documento\d*|dokument\d*|doc\d*|microsoft (word|powerpoint)\b.*|pdf|scan\w*|img\w*|.*\.(docx?|pdf|indd|tex|qxd|rtf|odt))$/i;
const JUNK_AUTHOR = /^(some ?author|unknown|anonymous|anonimo|anónimo|anonyme|anonym|author|autore|autor|auteur|user|utente|usuario|utilisateur|benutzer|admin|administrator|amministratore|administrador|administrateur|owner|proprietario|propietario|propriétaire|besitzer|pc|hp|dell|lenovo|asus|acer|default|windows user|utente di windows|usuario de windows|utilisateur windows|windows-benutzer|microsoft office user)$/i;

function sharesWords(a, b) {
  const words = (s) => new Set(asciiFold(s).split(/[^a-z0-9]+/).filter((w) => w.length >= 4));
  const B = words(b);
  for (const w of words(a)) if (B.has(w)) return true;
  return false;
}

async function metadataFromPdfBytes(buf, nameOrUrl) {
  const pdfjs = await loadPdfJs();
  const pdf = await pdfjs.getDocument({ data: new Uint8Array(buf.slice ? buf.slice(0) : buf) }).promise;
  const guess = guessFromFilename(nameOrUrl.split("?")[0]);
  let item = { ...guess };
  try {
    const md = await pdf.getMetadata();
    const info = (md && md.info) || {};
    const t = String(info.Title || "").replace(/\s+/g, " ").trim();
    // the metadata title of a thesis is often only "Thesis" plus the student's name
    const thesisName = guess.type === "thesis" && guess.author && guess.author[0] ? guess.author[0].family : "";
    const junkThesisTitle = thesisName && (/\b(tesi|thesis|tesis|mémoire|memoire|arbeit)\b/i.test(t) || t.toLowerCase().includes(thesisName.toLowerCase()));
    if (t.length > 3 && !JUNK_TITLE.test(t) && !junkThesisTitle) {
      // the metadata title is sometimes the name of the series or of the website (e.g. "German History in Documents and Images")
      if (guess.title && guess.title.split(" ").length >= 2 && !sharesWords(guess.title, t)) item["container-title"] = t;
      else item.title = t;
    }
    const au = String(info.Author || "").replace(/\s+/g, " ").trim();
    if (au && !JUNK_AUTHOR.test(au)) {
      if (thesisName) {
        // A repository file name (student number, SURNAME, NAME) splits surname and name exactly ("DELLA VALLE" is
        // one surname); the metadata only completes a name the repository cut short ("FRANCESC" → "Francesca"), and
        // only when it is the same person (the author of the PDF is sometimes whoever owned the computer).
        const i = au.toLowerCase().indexOf(thesisName.toLowerCase());
        if (i >= 0) {
          const titled = (w) => (w === w.toUpperCase() ? w.toLowerCase().replace(/(^|[\s'-])(\p{L})/gu, (x, sp, ch) => sp + ch.toUpperCase()) : w);
          const family = titled(au.slice(i, i + thesisName.length));
          const given = titled((au.slice(0, i) + " " + au.slice(i + thesisName.length)).replace(/\s+/g, " ").trim());
          const g0 = (guess.author[0].given || "").toLowerCase();
          if (given && given.toLowerCase().startsWith(g0)) item.author = [{ family, given }];
          else item.author = [{ family, given: guess.author[0].given }];
        }
      } else {
        const a = splitPeople(au).map(parseName).filter(Boolean);
        const fromName = guess.author && guess.author[0] && (guess.author[0].family || guess.author[0].literal);
        if (a.length && (!fromName || asciiFold(au).includes(asciiFold(fromName)))) item.author = a;
      }
    }
  } catch (e) { /* no metadata */ }
  try {
    const text = await pdfFirstPagesText(pdf, 2);
    const jstor = parseJstorCover(text);
    if (jstor) item = { ...item, ...jstor };
    const doi = /\b(10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+[A-Za-z0-9])/.exec(text);
    if (doi) {
      try { item = { ...item, ...(await fetchDoi(doi[1])) }; } catch (e) { /* DOI not resolved */ }
    } else if (!jstor) {
      const more = pdf.numPages > 2 ? text + (await pdfFirstPagesText(pdf, 6)).slice(text.length) : text;
      const isbn = /ISBN(?:-1[03])?:?\s*((?:97[89][\s-]?)?\d[\d\s-]{8,14}[\dXx])/i.exec(more);
      if (isbn) {
        try { item = { ...item, ...(await fetchIsbn(isbn[1])), type: "book" }; } catch (e) { /* ISBN not resolved */ }
      }
    }
  } catch (e) { /* no extractable text */ }
  try { pdf.destroy(); } catch (e) { /* already closed */ }
  return item;
}

async function metadataForFile(app, file) {
  const ext = fileExt(file.path);
  if (ext === "pdf") {
    try { return await metadataFromPdfBytes(await app.vault.readBinary(file), file.path); }
    catch (e) { return guessFromFilename(file.path); }
  }
  if (ext === "md") {
    const item = { type: "document", title: file.basename };
    // a note about an interview: "Interview with Jane Smith", "Intervista a Mario Rossi", "Entrevista a Ana Ruiz",
    // "Entretien avec Jean Dupont", "Interview mit Anna Schmidt" (the interviewee is the author, as in CSL)
    if (/(?:^|[^\p{L}])(?:intervista|interview|entrevista|entretien)(?!\p{L})/iu.test(file.basename)) {
      item.type = "interview";
      const who = /(?:intervista\s+(?:ad?|con)|interview\s+(?:with|mit|avec|de)|entrevista\s+(?:a|con)|entretien\s+(?:avec|de))\s+(.+)$/iu.exec(file.basename);
      if (who) item.author = [parseName(who[1])].filter(Boolean);
    }
    return item;
  }
  return guessFromFilename(file.path);
}
