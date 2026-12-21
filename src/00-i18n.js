// ───────────────────────────── translations ─────────────────────────────
// Each file adds its own strings near its top:
//
//   addStrings({
//     en: {
//       "area.key": "Text with a {name}",
//     },
//     it: { … }, es: { … }, fr: { … }, de: { … },
//   });
//
// t(key, vars) gives the text of a key in the interface language (English when a translation is missing).
// td(key, vars) is the same in the language of the document (see DOC_LANG).
// tn(key, n, vars) picks key + ".one" or key + ".other" by the plural rules of the language; {n} is the number.

const LANGUAGES = { en: "English", it: "Italiano", es: "Español", fr: "Français", de: "Deutsch" };
const CSL_LOCALE_FOR = { en: "en-US", it: "it-IT", es: "es-ES", fr: "fr-FR", de: "de-DE" };
const STRINGS = { en: {}, it: {}, es: {}, fr: {}, de: {} };
let LANG = "en";
// Language of what the plugin writes into documents (block at the bottom of notes, Word headings): the language of
// the citations when the plugin knows it, otherwise the interface language.
let DOC_LANG = "en";

function addStrings(dict) {
  for (const [lang, entries] of Object.entries(dict)) Object.assign(STRINGS[lang] || (STRINGS[lang] = {}), entries);
}

// The language of Obsidian's own interface (getLanguage() exists since Obsidian 1.8.7; before, the <html lang> attribute).
function obsidianLanguage() {
  try { if (typeof obsidian.getLanguage === "function") return String(obsidian.getLanguage() || "en").toLowerCase(); }
  catch (e) { /* older Obsidian */ }
  try { return String(document.documentElement.lang || window.localStorage.getItem("language") || "en").toLowerCase(); }
  catch (e) { return "en"; }
}

function resolveLanguage(pref) {
  const l = !pref || pref === "auto" ? obsidianLanguage().slice(0, 2) : pref;
  return LANGUAGES[l] ? l : "en";
}

function setLanguage(pref) {
  LANG = resolveLanguage(pref);
}

function setDocLanguage(cslLocale) {
  const l = String(cslLocale || "").slice(0, 2).toLowerCase();
  DOC_LANG = LANGUAGES[l] ? l : LANG;
}

function fillVars(s, vars) {
  return vars ? s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? String(vars[k]) : m)) : s;
}

function t(key, vars) {
  const s = STRINGS[LANG][key] ?? STRINGS.en[key];
  return s == null ? key : fillVars(s, vars);
}

// Like t(), in the language of the document.
function td(key, vars) {
  const s = STRINGS[DOC_LANG][key] ?? STRINGS.en[key];
  return s == null ? key : fillVars(s, vars);
}

function tn(key, n, vars) {
  let cat = "other";
  try { cat = new Intl.PluralRules(LANG).select(n); } catch (e) { cat = n === 1 ? "one" : "other"; }
  const pick = (d) => d[`${key}.${cat}`] ?? d[`${key}.other`];
  const s = pick(STRINGS[LANG]) ?? pick(STRINGS.en);
  return s == null ? key : fillVars(s, { n, ...(vars || {}) });
}

// Names of languages and dates in the interface language.
function languageName(code) {
  try { return new Intl.DisplayNames([LANG], { type: "language" }).of(code) || code; } catch (e) { return code; }
}
function formatDay(d) {
  try { return new Intl.DateTimeFormat(LANG, { day: "numeric", month: "long", year: "numeric" }).format(d); }
  catch (e) { return d.toDateString(); }
}

addStrings({
  en: {
    "common.cancel": "Cancel",
    "common.save": "Save",
    "common.ok": "OK",
    "common.delete": "Delete",
    "common.close": "Close",
    "common.add": "Add",
    "common.copy": "Copy",
    "common.open": "Open",
    "common.edit": "Edit",
    "common.none": "(none)",
    "common.untitled": "(untitled)",
    "common.error": "error {status}",
  },
  it: {
    "common.cancel": "Annulla",
    "common.save": "Salva",
    "common.ok": "OK",
    "common.delete": "Elimina",
    "common.close": "Chiudi",
    "common.add": "Aggiungi",
    "common.copy": "Copia",
    "common.open": "Apri",
    "common.edit": "Modifica",
    "common.none": "(nessuno)",
    "common.untitled": "(senza titolo)",
    "common.error": "errore {status}",
  },
  es: {
    "common.cancel": "Cancelar",
    "common.save": "Guardar",
    "common.ok": "Aceptar",
    "common.delete": "Eliminar",
    "common.close": "Cerrar",
    "common.add": "Añadir",
    "common.copy": "Copiar",
    "common.open": "Abrir",
    "common.edit": "Editar",
    "common.none": "(ninguno)",
    "common.untitled": "(sin título)",
    "common.error": "error {status}",
  },
  fr: {
    "common.cancel": "Annuler",
    "common.save": "Enregistrer",
    "common.ok": "OK",
    "common.delete": "Supprimer",
    "common.close": "Fermer",
    "common.add": "Ajouter",
    "common.copy": "Copier",
    "common.open": "Ouvrir",
    "common.edit": "Modifier",
    "common.none": "(aucun)",
    "common.untitled": "(sans titre)",
    "common.error": "erreur {status}",
  },
  de: {
    "common.cancel": "Abbrechen",
    "common.save": "Speichern",
    "common.ok": "OK",
    "common.delete": "Löschen",
    "common.close": "Schließen",
    "common.add": "Hinzufügen",
    "common.copy": "Kopieren",
    "common.open": "Öffnen",
    "common.edit": "Bearbeiten",
    "common.none": "(keine)",
    "common.untitled": "(ohne Titel)",
    "common.error": "Fehler {status}",
  },
});

addStrings({
  en: {
    "block.marker": "written by the Bibliography plugin, do not edit by hand",
    "block.title": "Notes and bibliography",
    "block.notes": "Notes",
    "block.bibliography": "Bibliography",
    "block.missing": "Not in the library: {keys}",
  },
  it: {
    "block.marker": "scritto dal plugin Bibliography, non modificare a mano",
    "block.title": "Note e bibliografia",
    "block.notes": "Note",
    "block.bibliography": "Bibliografia",
    "block.missing": "Non trovate nell'archivio: {keys}",
  },
  es: {
    "block.marker": "escrito por el plugin Bibliography, no editar a mano",
    "block.title": "Notas y bibliografía",
    "block.notes": "Notas",
    "block.bibliography": "Bibliografía",
    "block.missing": "No están en la biblioteca: {keys}",
  },
  fr: {
    "block.marker": "écrit par le plugin Bibliography, ne pas modifier à la main",
    "block.title": "Notes et bibliographie",
    "block.notes": "Notes",
    "block.bibliography": "Bibliographie",
    "block.missing": "Absentes de la bibliothèque : {keys}",
  },
  de: {
    "block.marker": "vom Plugin Bibliography geschrieben, nicht von Hand ändern",
    "block.title": "Anmerkungen und Literatur",
    "block.notes": "Anmerkungen",
    "block.bibliography": "Literaturverzeichnis",
    "block.missing": "Nicht in der Bibliothek: {keys}",
  },
});
