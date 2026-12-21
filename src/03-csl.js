// ───────────────────────────── CSL styles and the citeproc engine ─────────────────────────────
// Built-in styles and locales come inside main.js (BUNDLE_STYLES, BUNDLE_LOCALES, written by build.py).
// Styles downloaded from the Zotero catalog or written by the user are .csl files in the styles folder
// (by default the "styles" folder of the plugin); other locales are downloaded into its "locales" subfolder.

const STYLE_CATALOG_URL = "https://www.zotero.org/styles-files/styles.json";
const STYLE_DOWNLOAD_URL = (name) => `https://www.zotero.org/styles/${name}`;
const LOCALE_URL = (lang) => `https://raw.githubusercontent.com/citation-style-language/locales/master/locales-${lang}.xml`;
const LOCALE_CHOICES = ["en-US", "en-GB", "it-IT", "es-ES", "fr-FR", "de-DE", "de-AT", "de-CH", "pt-PT", "pt-BR", "nl-NL",
  "pl-PL", "ca-AD", "ro-RO", "sv-SE", "da-DK", "nb-NO", "fi-FI", "cs-CZ", "el-GR", "tr-TR", "ru-RU", "uk-UA", "ja-JP", "zh-CN"];
const STYLE_ORDER = ["builtin/apa", "builtin/chicago-author-date", "builtin/chicago-notes-bibliography",
  "builtin/modern-language-association", "builtin/harvard-cite-them-right", "builtin/ieee", "builtin/nature", "builtin/notes-web"];

addStrings({
  en: {
    "csl.downloadFailed": "could not download the style {name} ({error}).",
    "csl.notesWeb": "Footnotes for web pages and interviews",
    "csl.parentMissing": "the parent style {parent} is missing",
    "csl.catalogUnreachable": "the style catalog cannot be reached ({error})",
    "csl.styleFailed": "the style “{name}” does not load: {error}",
  },
  it: {
    "csl.downloadFailed": "impossibile scaricare lo stile {name} ({error}).",
    "csl.notesWeb": "Note per pagine web e interviste",
    "csl.parentMissing": "manca lo stile genitore {parent}",
    "csl.catalogUnreachable": "il catalogo degli stili non è raggiungibile ({error})",
    "csl.styleFailed": "lo stile «{name}» non si carica: {error}",
  },
  es: {
    "csl.downloadFailed": "no se pudo descargar el estilo {name} ({error}).",
    "csl.notesWeb": "Notas para páginas web y entrevistas",
    "csl.parentMissing": "falta el estilo principal {parent}",
    "csl.catalogUnreachable": "no se puede acceder al catálogo de estilos ({error})",
    "csl.styleFailed": "el estilo «{name}» no se carga: {error}",
  },
  fr: {
    "csl.downloadFailed": "impossible de télécharger le style {name} ({error}).",
    "csl.notesWeb": "Notes pour pages web et entretiens",
    "csl.parentMissing": "le style parent {parent} est introuvable",
    "csl.catalogUnreachable": "le catalogue des styles est inaccessible ({error})",
    "csl.styleFailed": "le style « {name} » ne se charge pas : {error}",
  },
  de: {
    "csl.downloadFailed": "der Stil {name} konnte nicht heruntergeladen werden ({error}).",
    "csl.notesWeb": "Fußnoten für Webseiten und Interviews",
    "csl.parentMissing": "der übergeordnete Stil {parent} fehlt",
    "csl.catalogUnreachable": "der Stilkatalog ist nicht erreichbar ({error})",
    "csl.styleFailed": "der Stil „{name}“ lässt sich nicht laden: {error}",
  },
});

class StyleManager {
  constructor(plugin) {
    this.plugin = plugin;
    this.app = plugin.app;
    this.CSL = null;
    this.styles = new Map();
    this.xml = new Map();
    this.locales = new Map();
    this.catalog = null;
  }

  // Folder of the user's styles: a vault folder chosen in the settings, or the "styles" folder of the plugin.
  get userDir() {
    const f = String(this.plugin.settings.stylesFolder || "").trim();
    return f ? normalizePath(f) : `${this.plugin.manifest.dir}/styles`;
  }

  async init() {
    this.loadCiteproc();
    await this.scan();
    await this.ensureLocale("en-US");
    await this.ensureLocale(this.plugin.cslLocale());
  }

  loadCiteproc() {
    if (this.CSL) return;
    const m = { exports: {} };
    BUNDLE_CITEPROC(m, m.exports);
    this.CSL = m.exports;
  }

  parseInfo(xml) {
    const head = xml.slice(0, 6000);
    const title = (/<title>([\s\S]*?)<\/title>/.exec(head) || [])[1] || "";
    const short = (/<title-short>([\s\S]*?)<\/title-short>/.exec(head) || [])[1] || "";
    const cls = (/<style\b[^>]*\bclass="(in-text|note)"/.exec(head) || [])[1] || "in-text";
    const cslId = ((/<id>([\s\S]*?)<\/id>/.exec(head) || [])[1] || "").trim();
    let parent = null;
    const linkRe = /<link\b[^>]*>/g;
    let m;
    while ((m = linkRe.exec(head))) {
      if (/rel="independent-parent"/.test(m[0])) parent = ((/href="([^"]+)"/.exec(m[0]) || [])[1] || null);
    }
    const fmt = (/citation-format="([^"]+)"/.exec(head) || [])[1] || "";
    const unesc = (s) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'");
    return { title: unesc(title.trim()), short: unesc(short.trim()), cls, cslId, parent, format: fmt };
  }

  async scan() {
    this.styles.clear();
    this.xml.clear();
    for (const [name, xml] of Object.entries(BUNDLE_STYLES)) {
      const id = `builtin/${name}`;
      const info = { id, file: null, builtin: true, ...this.parseInfo(xml) };
      // The plugin's own footnote style is named in the interface language.
      if (name === "notes-web") Object.defineProperty(info, "title", { get: () => t("csl.notesWeb"), enumerable: true });
      this.styles.set(id, info);
    }
    const ad = this.app.vault.adapter;
    const dir = this.userDir;
    if (!(await ad.exists(dir))) return;
    const listing = await ad.list(dir);
    for (const f of listing.files) {
      if (!f.endsWith(".csl")) continue;
      try {
        const xml = await ad.read(f);
        const id = `user/${baseName(f)}`;
        this.styles.set(id, { id, file: f, builtin: false, ...this.parseInfo(xml) });
      } catch (e) {
        logError("unreadable style", f, e);
      }
    }
  }

  list() {
    const arr = Array.from(this.styles.values());
    const pos = (s) => { const i = STYLE_ORDER.indexOf(s.id); return i < 0 ? (s.builtin ? 900 : 950) : i; };
    return arr.sort((a, b) => pos(a) - pos(b) || a.title.localeCompare(b.title));
  }
  info(id) { return this.styles.get(id) || null; }
  displayName(id) {
    const s = this.info(id);
    return s ? (s.title || s.id) : id;
  }

  // The style's own XML (built-in or from its file).
  async rawXml(id) {
    const s = this.info(id);
    if (!s) return null;
    return s.builtin ? BUNDLE_STYLES[id.slice("builtin/".length)] : await this.app.vault.adapter.read(s.file);
  }

  // XML ready for citeproc (a dependent style uses its parent).
  async getXml(id) {
    if (this.xml.has(id)) return this.xml.get(id);
    const s = this.info(id);
    if (!s) return null;
    let xml = await this.rawXml(id);
    if (s.parent) {
      const parent = await this.ensureParent(s.parent);
      if (!parent) throw new Error(t("csl.parentMissing", { parent: s.parent }));
      xml = parent;
    }
    this.xml.set(id, xml);
    return xml;
  }

  async ensureParent(href) {
    const plain = href.replace(/^https?:/, "");
    for (const s of this.styles.values()) if (s.cslId.replace(/^https?:/, "") === plain) return await this.rawXml(s.id);
    const name = href.split("/").pop();
    const saved = await this.downloadStyle(name, true);
    return saved ? await this.rawXml(saved.id) : null;
  }

  async writeUserFile(name, text) {
    const dir = this.userDir;
    await ensureFolder(this.app, dir);
    const file = `${dir}/${name}.csl`;
    await this.app.vault.adapter.write(file, text);
    return file;
  }

  async downloadStyle(name, quiet) {
    let res;
    try { res = await requestUrl({ url: STYLE_DOWNLOAD_URL(name), throw: false }); }
    catch (e) { res = { status: 0, text: "", error: e.message }; }
    if (res.status !== 200 || !/<style\b/.test(res.text)) {
      if (!quiet) notify(t("csl.downloadFailed", { name, error: res.error || t("common.error", { status: res.status }) }));
      return null;
    }
    const file = await this.writeUserFile(name, res.text);
    const info = this.parseInfo(res.text);
    const id = `user/${name}`;
    this.styles.set(id, { id, file, builtin: false, ...info });
    this.xml.delete(id);
    if (info.parent) await this.ensureParent(info.parent);
    return this.styles.get(id);
  }

  async saveUserStyle(name, xml) {
    const safe = keyPart(name) || "style-" + uid(4);
    const file = await this.writeUserFile(safe, xml);
    const id = `user/${safe}`;
    this.styles.set(id, { id, file, builtin: false, ...this.parseInfo(xml) });
    this.xml.delete(id);
    return this.styles.get(id);
  }

  async deleteUserStyle(id) {
    const s = this.info(id);
    if (!s || s.builtin) return;
    await this.app.vault.adapter.remove(s.file);
    this.styles.delete(id);
    this.xml.delete(id);
  }

  async fetchCatalog() {
    if (this.catalog) return this.catalog;
    const res = await requestUrl({ url: STYLE_CATALOG_URL, throw: false });
    if (res.status !== 200) throw new Error(t("csl.catalogUnreachable", { error: t("common.error", { status: res.status }) }));
    this.catalog = res.json;
    return this.catalog;
  }

  async ensureLocale(lang) {
    lang = this.normLang(lang);
    if (this.locales.has(lang)) return true;
    if (BUNDLE_LOCALES[lang]) {
      this.locales.set(lang, BUNDLE_LOCALES[lang]);
      return true;
    }
    const ad = this.app.vault.adapter;
    const file = `${this.userDir}/locales/locales-${lang}.xml`;
    if (await ad.exists(file)) {
      this.locales.set(lang, await ad.read(file));
      return true;
    }
    try {
      const res = await requestUrl({ url: LOCALE_URL(lang), throw: false });
      if (res.status === 200 && /<locale\b/.test(res.text)) {
        await ensureFolder(this.app, `${this.userDir}/locales`);
        await ad.write(file, res.text);
        this.locales.set(lang, res.text);
        return true;
      }
    } catch (e) { /* offline: English is used */ }
    return false;
  }

  normLang(l) {
    l = String(l || "en-US");
    const map = { it: "it-IT", en: "en-US", de: "de-DE", fr: "fr-FR", es: "es-ES", pt: "pt-PT", nl: "nl-NL", pl: "pl-PL", ru: "ru-RU", zh: "zh-CN", ja: "ja-JP" };
    return map[l] || (l.length === 2 ? `${l}-${l.toUpperCase()}` : l);
  }

  retrieveLocale(lang) {
    lang = this.normLang(lang);
    return this.locales.get(lang) || this.locales.get("en-US");
  }

  // A simple term of the citation language (e.g. "and"), for the few texts the plugin writes by itself.
  term(name) {
    const xml = this.retrieveLocale(this.plugin.cslLocale()) || "";
    const m = new RegExp(`<term name="${name}">([^<]*)</term>`).exec(xml);
    return m ? m[1] : null;
  }

  applyTweaks(xml) {
    const tw = this.plugin.settings.tweaks || {};
    if (tw.andText) xml = xml.replace(/\band="symbol"/g, 'and="text"');
    if (tw.noSerialComma) xml = xml.replace(/delimiter-precedes-last="(always|contextual)"/g, 'delimiter-precedes-last="never"');
    const setAttr = (attrs, name, val) => {
      const re = new RegExp(`\\s${name}="[^"]*"`);
      return re.test(attrs) ? attrs.replace(re, ` ${name}="${val}"`) : `${attrs} ${name}="${val}"`;
    };
    if (Number(tw.etAlMin) > 0) {
      xml = xml.replace(/<citation\b([^>]*)>/, (m, attrs) => `<citation${setAttr(setAttr(attrs, "et-al-min", Number(tw.etAlMin)), "et-al-use-first", Number(tw.etAlUseFirst) || 1)}>`);
    }
    return xml;
  }
}

class CiteEngine {
  constructor(plugin) {
    this.plugin = plugin;
    this.engines = new Map();
    this.ready = new Map();
    this.docCache = new Map();
    this.version = 0;
  }

  get styles() { return this.plugin.styles; }

  invalidate() {
    this.engines.clear();
    this.docCache.clear();
    this.version++;
  }

  async prepare(ids) {
    const s = this.plugin.settings;
    await this.styles.ensureLocale(this.plugin.cslLocale());
    for (const id of ids || [s.style, s.noteStyle]) {
      if (!id || this.ready.has(id)) continue;
      try {
        const xml = await this.styles.getXml(id);
        if (xml) this.ready.set(id, xml);
      } catch (e) {
        logError("style not available", id, e);
        notify(t("csl.styleFailed", { name: this.styles.displayName(id), error: e.message }));
      }
    }
  }
  forget(id) { this.ready.delete(id); this.invalidate(); }
  isReady() {
    const s = this.plugin.settings;
    return !!(this.styles.CSL && this.ready.has(s.style) && (this.mainIsNote() || this.ready.has(s.noteStyle)));
  }

  mainIsNote(styleId) {
    const info = this.styles.info(styleId || this.plugin.settings.style);
    return !!(info && info.cls === "note");
  }

  engine(styleId) {
    const s = this.plugin.settings;
    const xml0 = this.ready.get(styleId);
    if (!xml0 || !this.styles.CSL) return null;
    const key = `${styleId}|${this.plugin.cslLocale()}|${JSON.stringify(s.tweaks || {})}|${this.plugin.archive.version}`;
    let eng = this.engines.get(key);
    if (!eng) {
      for (const k of Array.from(this.engines.keys())) if (k.startsWith(styleId + "|")) this.engines.delete(k);
      const sys = {
        retrieveLocale: (lang) => this.styles.retrieveLocale(lang),
        retrieveItem: (id) => {
          const it = this.plugin.archive.cslItem(id);
          if (!it) return undefined;
          const c = deepClone(it);
          c.system_id = id; // needed by embedBibliographyEntry
          return c;
        },
        // every bibliography entry carries its own key (some styles skip entries, and then the list entry_ids
        // no longer matches the entries)
        embedBibliographyEntry: (id) => `<!--cit-id:${String(id).replace(/--/g, "")}-->`,
      };
      eng = new this.styles.CSL.Engine(sys, this.styles.applyTweaks(xml0), this.plugin.cslLocale(), true);
      this.engines.set(key, eng);
    }
    return eng;
  }

  rule(type) {
    return (this.plugin.settings.typeRules || {})[type] || null;
  }
  placement(item, mainIsNote) {
    if (mainIsNote) return "note";
    const r = this.rule(item.type);
    return r && r.place === "note" ? "note" : "text";
  }
  inBibliography(item) {
    const r = this.rule(item.type);
    return !(r && r.bib === false);
  }

  static citationItem(it, extra) {
    const o = { id: it.key };
    if (it.locator) { o.locator = it.locator; o.label = it.label || "page"; }
    if (it.prefix) o.prefix = it.prefix;
    if (it.suffix) o.suffix = it.suffix;
    if (it.suppressAuthor) o["suppress-author"] = true;
    return Object.assign(o, extra || {});
  }

  // Processes all the citations of a document, in order: text, numbered notes and bibliography.
  process(clusters, opts = {}) {
    const s = this.plugin.settings;
    const styleId = opts.styleId || s.style;
    const noteStyleId = opts.noteStyleId || s.noteStyle;
    const archive = this.plugin.archive;
    const sig = hashString(JSON.stringify(clusters.map((c) => [c.narrative ? 1 : 0, c.items.map((i) => [i.key, i.locator, i.label, i.prefix, i.suffix, i.suppressAuthor ? 1 : 0])]))
      + `|${styleId}|${noteStyleId}|${this.plugin.settingsVersion}|${archive.version}|${this.version}|${(opts.uncited || []).join(",")}`);
    if (this.docCache.has(sig)) return this.docCache.get(sig);
    const mainIsNote = this.mainIsNote(styleId);
    const main = this.engine(styleId);
    const noteEng = mainIsNote ? null : this.engine(noteStyleId);
    if (!main || (!mainIsNote && !noteEng)) return null;

    const out = { clusters: [], notes: [], bibliography: [], keys: [], missing: [], errors: [] };
    const keySet = new Set(), missSet = new Set();
    const mainCits = [], noteCits = [];
    const textItemsOf = new Map();
    const uncited = new Set(opts.uncited || []);
    let n = 0;
    const cit = (id, items, noteIndex) => ({ citationID: id, citationItems: items, properties: { noteIndex } });

    clusters.forEach((c, ci) => {
      const rc = { index: ci, parts: [], missing: [], pending: [], keys: [] };
      const textItems = [], noteItems = [];
      for (const it of c.items) {
        if (it.key.startsWith(PENDING_PREFIX)) { rc.pending.push(it.key); continue; }
        const item = archive.get(it.key);
        if (!item) { rc.missing.push(it.key); missSet.add(it.key); continue; }
        rc.keys.push(it.key);
        keySet.add(it.key);
        const place = this.placement(item, mainIsNote);
        (place === "note" ? noteItems : textItems).push(it);
        if (place === "note" && !mainIsNote && this.inBibliography(item)) uncited.add(it.key);
      }
      rc.hasText = textItems.length > 0;
      // "According to @smith2020 …" with a source that goes in a footnote: the name in the text, then the note number
      // (the author-only option of note styles gives messy results, such as "John Smith, fasc.")
      const nameOnly = (x) => escapeHtml(archive.authorsShort(archive.get(x.key), this.plugin.styles.term("and")) || "");
      // A footnote starts with a capital letter, also when it starts with the user's prefix ("see" → "See").
      const noteItems2 = (list) => list.map((x, i) => CiteEngine.citationItem(i === 0 && x.prefix
        ? { ...x, prefix: x.prefix.replace(/^(\s*)(\p{Ll})/u, (m, sp, ch) => sp + ch.toLocaleUpperCase()) } : x));
      textItemsOf.set(ci, textItems);
      if (mainIsNote) {
        const all = textItems.concat(noteItems);
        if (all.length) {
          if (c.narrative) rc.authorHtml = nameOnly(all[0]);
          n++;
          rc.noteN = n;
          mainCits.push(cit("m" + ci, noteItems2(all), n));
        }
      } else {
        if (textItems.length) {
          if (c.narrative) {
            rc.authorId = "a" + ci;
            mainCits.push(cit(rc.authorId, [CiteEngine.citationItem(textItems[0], { "author-only": true })], 0));
            mainCits.push(cit("m" + ci, textItems.map((x) => CiteEngine.citationItem(x, { "suppress-author": true })), 0));
          } else {
            mainCits.push(cit("m" + ci, textItems.map((x) => CiteEngine.citationItem(x)), 0));
          }
        }
        if (noteItems.length) {
          if (c.narrative && !textItems.length) rc.authorHtml = nameOnly(noteItems[0]);
          n++;
          rc.noteN = n;
          noteCits.push(cit("n" + ci, noteItems2(noteItems), n));
        }
      }
      out.clusters.push(rc);
    });

    const mainRes = new Map(), noteRes = new Map();
    try {
      if (mainCits.length || uncited.size) {
        // citeproc keeps the citations of the previous document in its registry, and a run without citations (a
        // bibliography of chosen sources) would keep their sources too: every run starts from an empty registry.
        const reg = main.registry && main.registry.citationreg;
        if (reg) { reg.citationById = {}; reg.citationByIndex = []; reg.citationsByItemId = {}; }
        const res = main.rebuildProcessorState(mainCits, "html", Array.from(uncited));
        for (const r of res) mainRes.set(r[0], r[2]);
      }
    } catch (e) {
      logError("citeproc error", e);
      out.errors.push(e.message);
    }
    try {
      if (noteCits.length && noteEng) {
        const res = noteEng.rebuildProcessorState(noteCits, "html");
        for (const r of res) noteRes.set(r[0], r[2]);
      }
    } catch (e) {
      logError("citeproc error (footnotes)", e);
      out.errors.push(e.message);
    }

    for (const rc of out.clusters) {
      const ci = rc.index;
      if (mainIsNote) {
        if (rc.authorHtml) rc.parts.push({ kind: "text", html: rc.authorHtml });
        if (rc.noteN) {
          const html = mainRes.get("m" + ci) || "";
          rc.parts.push({ kind: "note", n: rc.noteN, html });
          out.notes.push({ n: rc.noteN, html, cluster: ci });
        }
      } else {
        if (rc.hasText) {
          let html = rc.authorId
            ? `${mainRes.get(rc.authorId) || ""} ${mainRes.get("m" + ci) || ""}`.trim()
            : (mainRes.get("m" + ci) || "");
          // [-@key] in a style where the author is all the citation shows (e.g. MLA without a page): keep the author.
          if (html.includes("NO_PRINTED_FORM")) {
            try {
              html = main.makeCitationCluster((textItemsOf.get(ci) || []).map((x) => CiteEngine.citationItem({ ...x, suppressAuthor: false })));
            } catch (e) { html = html.replace(/\[NO_PRINTED_FORM\]/g, ""); }
          }
          rc.parts.push({ kind: "text", html });
        } else if (rc.authorHtml) {
          rc.parts.push({ kind: "text", html: rc.authorHtml });
        }
        if (rc.noteN) {
          const html = noteRes.get("n" + ci) || "";
          rc.parts.push({ kind: "note", n: rc.noteN, html });
          out.notes.push({ n: rc.noteN, html, cluster: ci });
        }
      }
      for (const p of rc.parts) p.text = htmlToText(p.html);
    }
    for (const note of out.notes) note.text = htmlToText(note.html);

    try {
      const bib = (mainCits.length || uncited.size) ? main.makeBibliography() : null;
      if (bib && bib[1]) {
        const [params, entries] = bib;
        entries.forEach((html, i) => {
          const m = /<!--cit-id:([\s\S]*?)-->/.exec(html);
          const key = m ? m[1] : (params.entry_ids[i] || [])[0];
          const item = archive.get(key);
          if (item && !this.inBibliography(item)) return;
          const inner = html
            .replace(/<!--cit-id:[\s\S]*?-->/g, "")
            .replace(/^\s*<div class="csl-entry">/, "").replace(/<\/div>\s*$/, "")
            .replace(/<div class="csl-left-margin">([\s\S]*?)<\/div>/, "$1 ")
            .replace(/<div class="csl-right-inline">([\s\S]*?)<\/div>/, "$1")
            .replace(/<div class="csl-block">([\s\S]*?)<\/div>/g, "$1 ")
            .replace(/<div class="csl-indent">([\s\S]*?)<\/div>/g, "$1 ")
            .trim();
          out.bibliography.push({ key, html: inner, text: htmlToText(inner) });
        });
        out.hanging = !!params.hangingindent;
      }
    } catch (e) {
      logError("bibliography error", e);
      out.errors.push(e.message);
    }
    out.keys = Array.from(keySet);
    out.missing = Array.from(missSet);
    if (this.docCache.size > 300) this.docCache.clear();
    this.docCache.set(sig, out);
    return out;
  }

  // Bibliography of a set of sources (for "Copy bibliography").
  bibliography(keys) {
    const valid = keys.filter((k) => this.plugin.archive.has(k));
    const res = this.process([], { uncited: valid });
    return res ? res.bibliography : [];
  }

  // Preview of a single citation (panel, dialogs, settings).
  preview(items, narrative) {
    const res = this.process([{ items, narrative: !!narrative }]);
    if (!res) return null;
    return res;
  }
}
