// ───────────────────────────── the source archive ─────────────────────────────
// All sources live in one JSON file of the vault, with the libraries: { format, version, libraries, items, deleted }.
// Items are CSL-JSON plus the plugin's own fields, whose names start with "_" (_files, _note, _verify, _added…).

// CSL item types offered in the source editor, in this order.
const TYPE_ORDER = ["book", "chapter", "article-journal", "article-newspaper", "article-magazine", "webpage", "post-weblog",
  "report", "thesis", "dataset", "interview", "personal_communication", "paper-conference", "legislation", "document",
  "manuscript", "speech", "entry-encyclopedia", "graphic", "motion_picture", "broadcast", "post", "map", "patent",
  "software", "standard", "pamphlet", "review"];
const typeLabel = (type) => (STRINGS.en[`type.${type}`] ? t(`type.${type}`) : String(type || ""));

const TYPE_FIELDS = {
  "book": ["issued", "title", "edition", "publisher", "publisher-place", "collection-title", "ISBN", "DOI", "URL", "language"],
  "chapter": ["issued", "title", "container-title", "page", "edition", "publisher", "publisher-place", "ISBN", "DOI", "URL", "language"],
  "article-journal": ["issued", "title", "container-title", "volume", "issue", "page", "DOI", "URL", "language"],
  "article-newspaper": ["issued", "title", "container-title", "page", "URL", "accessed", "language"],
  "article-magazine": ["issued", "title", "container-title", "volume", "issue", "page", "URL", "accessed", "language"],
  "webpage": ["title", "container-title", "issued", "URL", "accessed", "language"],
  "post-weblog": ["title", "container-title", "issued", "URL", "accessed", "language"],
  "post": ["title", "container-title", "issued", "URL", "accessed"],
  "report": ["issued", "title", "genre", "number", "publisher", "publisher-place", "collection-title", "DOI", "URL", "accessed", "language"],
  "thesis": ["issued", "title", "genre", "publisher", "publisher-place", "URL", "language"],
  "dataset": ["issued", "title", "medium", "version", "number", "publisher", "URL", "accessed"],
  "interview": ["issued", "title", "genre", "medium", "URL"],
  "personal_communication": ["issued", "title", "genre", "medium"],
  "paper-conference": ["issued", "title", "container-title", "event-title", "page", "publisher", "publisher-place", "DOI", "URL"],
  "legislation": ["issued", "title", "container-title", "number", "URL"],
  "document": ["issued", "title", "genre", "publisher", "publisher-place", "archive", "archive_location", "URL", "accessed"],
  "manuscript": ["issued", "title", "genre", "archive", "archive_location", "URL"],
  "speech": ["issued", "title", "event-title", "event-place", "genre", "URL"],
};
const DEFAULT_FIELDS = ["issued", "title", "container-title", "publisher", "publisher-place", "volume", "issue", "page", "DOI", "URL", "accessed"];

// Some fields have a more precise label for certain types (e.g. "container-title" of a journal article = "Journal").
const FIELD_VARIANTS = {
  "issued": { "interview": "interview" },
  "title": { "interview": "interview" },
  "container-title": {
    "article-journal": "journal", "chapter": "book", "article-newspaper": "newspaper", "article-magazine": "magazine",
    "webpage": "site", "post-weblog": "site", "post": "site", "paper-conference": "proceedings", "legislation": "gazette",
  },
  "publisher": { "thesis": "thesis" },
  "page": { "article-newspaper": "single" },
  "genre": { "interview": "interview", "personal_communication": "interview", "thesis": "thesis", "report": "report" },
  "number": { "report": "report" },
  "medium": { "dataset": "dataset" },
};
function fieldLabel(field, type) {
  const v = (FIELD_VARIANTS[field] || {})[type];
  const key = v ? `field.${field}.${v}` : `field.${field}`;
  return STRINGS.en[key] ? t(key) : field;
}

const CREATOR_ROLES = ["author", "editor", "translator", "interviewer", "container-author"];
const roleLabel = (role) => t(`role.${role}`);

addStrings({
  en: {
    "type.book": "Book",
    "type.chapter": "Book chapter",
    "type.article-journal": "Journal article",
    "type.article-newspaper": "Newspaper article",
    "type.article-magazine": "Magazine article",
    "type.webpage": "Web page",
    "type.post-weblog": "Blog post",
    "type.report": "Report or institutional document",
    "type.thesis": "Thesis",
    "type.dataset": "Database or statistical series",
    "type.interview": "Interview",
    "type.personal_communication": "Personal communication",
    "type.paper-conference": "Conference paper",
    "type.legislation": "Law or regulation",
    "type.document": "Document",
    "type.manuscript": "Archival source or manuscript",
    "type.speech": "Speech",
    "type.entry-encyclopedia": "Encyclopedia entry",
    "type.graphic": "Image or poster",
    "type.motion_picture": "Video or film",
    "type.broadcast": "Radio or TV broadcast",
    "type.post": "Social media post",
    "type.map": "Map",
    "type.patent": "Patent",
    "type.software": "Software",
    "type.standard": "Technical standard",
    "type.pamphlet": "Pamphlet",
    "type.review": "Review",
    "role.author": "Author",
    "role.editor": "Editor",
    "role.translator": "Translator",
    "role.interviewer": "Interviewer",
    "role.container-author": "Author of the book",
    "field.issued": "Publication date",
    "field.issued.interview": "Interview date",
    "field.title": "Title",
    "field.title.interview": "Title (e.g. Interview with Jane Smith)",
    "field.container-title": "Container (journal, book, website)",
    "field.container-title.journal": "Journal",
    "field.container-title.book": "Book title",
    "field.container-title.newspaper": "Newspaper",
    "field.container-title.magazine": "Magazine",
    "field.container-title.site": "Website name",
    "field.container-title.proceedings": "Proceedings title",
    "field.container-title.gazette": "Official journal or collection",
    "field.publisher": "Publisher",
    "field.publisher.thesis": "University",
    "field.publisher-place": "Place of publication",
    "field.volume": "Volume",
    "field.issue": "Issue",
    "field.page": "Pages (e.g. 147-162)",
    "field.page.single": "Page",
    "field.edition": "Edition",
    "field.genre": "Genre or type",
    "field.genre.interview": "Role of the interviewee",
    "field.genre.thesis": "Type (e.g. Master's thesis)",
    "field.genre.report": "Type (e.g. Working paper)",
    "field.number": "Number",
    "field.number.report": "Report number",
    "field.collection-title": "Series",
    "field.DOI": "DOI",
    "field.ISBN": "ISBN",
    "field.URL": "Web address (URL)",
    "field.accessed": "Accessed on",
    "field.language": "Language of the source (en, it, de…)",
    "field.medium": "Medium (e.g. video call)",
    "field.medium.dataset": "Format (e.g. Dataset)",
    "field.version": "Version",
    "field.archive": "Archive",
    "field.archive_location": "Location in the archive",
    "field.event-title": "Event",
    "field.event-place": "Place of the event",
    "names.and": "and",
    "names.noDate": "n.d.",
    "library.inbox": "Unsorted",
    "archive.invalidJson": "the archive {path} is not valid JSON. Fix it or restore a copy.",
    "archive.conflictsMerged.one": "merged {n} conflicting copy of the archive.",
    "archive.conflictsMerged.other": "merged {n} conflicting copies of the archive.",
    "archive.missing.title": "title",
    "archive.missing.creator": "author or organization",
    "archive.missing.date": "date",
    "archive.missing.journal": "journal",
    "archive.keyFallback": "source",
    "archive.keyNoDate": "nd",
  },
  it: {
    "type.book": "Libro",
    "type.chapter": "Capitolo di libro",
    "type.article-journal": "Articolo su rivista",
    "type.article-newspaper": "Articolo di giornale",
    "type.article-magazine": "Articolo di periodico",
    "type.webpage": "Pagina web",
    "type.post-weblog": "Post di blog",
    "type.report": "Report o documento di un ente",
    "type.thesis": "Tesi",
    "type.dataset": "Banca dati o serie statistica",
    "type.interview": "Intervista",
    "type.personal_communication": "Comunicazione personale",
    "type.paper-conference": "Atti di convegno",
    "type.legislation": "Legge o norma",
    "type.document": "Documento",
    "type.manuscript": "Fonte d'archivio o manoscritto",
    "type.speech": "Discorso",
    "type.entry-encyclopedia": "Voce di enciclopedia",
    "type.graphic": "Immagine o manifesto",
    "type.motion_picture": "Video o film",
    "type.broadcast": "Trasmissione radio o TV",
    "type.post": "Post sui social",
    "type.map": "Mappa",
    "type.patent": "Brevetto",
    "type.software": "Software",
    "type.standard": "Norma tecnica",
    "type.pamphlet": "Opuscolo",
    "type.review": "Recensione",
    "role.author": "Autore",
    "role.editor": "Curatore",
    "role.translator": "Traduttore",
    "role.interviewer": "Intervistatore",
    "role.container-author": "Autore del volume",
    "field.issued": "Data di pubblicazione",
    "field.issued.interview": "Data dell'intervista",
    "field.title": "Titolo",
    "field.title.interview": "Titolo (es. Intervista a Mario Rossi)",
    "field.container-title": "Contenitore (rivista, volume, sito)",
    "field.container-title.journal": "Rivista",
    "field.container-title.book": "Titolo del volume",
    "field.container-title.newspaper": "Giornale",
    "field.container-title.magazine": "Periodico",
    "field.container-title.site": "Nome del sito",
    "field.container-title.proceedings": "Titolo degli atti",
    "field.container-title.gazette": "Gazzetta o raccolta",
    "field.publisher": "Editore",
    "field.publisher.thesis": "Università",
    "field.publisher-place": "Luogo di pubblicazione",
    "field.volume": "Volume",
    "field.issue": "Numero del fascicolo",
    "field.page": "Pagine (es. 147-162)",
    "field.page.single": "Pagina",
    "field.edition": "Edizione",
    "field.genre": "Genere o tipo",
    "field.genre.interview": "Ruolo dell'intervistato",
    "field.genre.thesis": "Tipo (es. Tesi di laurea)",
    "field.genre.report": "Tipo (es. Working paper)",
    "field.number": "Numero",
    "field.number.report": "Numero del report",
    "field.collection-title": "Collana o serie",
    "field.DOI": "DOI",
    "field.ISBN": "ISBN",
    "field.URL": "Indirizzo web (URL)",
    "field.accessed": "Consultato il",
    "field.language": "Lingua della fonte (it, en, de…)",
    "field.medium": "Mezzo (es. videochiamata)",
    "field.medium.dataset": "Formato (es. Dataset)",
    "field.version": "Versione",
    "field.archive": "Archivio",
    "field.archive_location": "Collocazione",
    "field.event-title": "Evento",
    "field.event-place": "Luogo dell'evento",
    "names.and": "e",
    "names.noDate": "s.d.",
    "library.inbox": "Da smistare",
    "archive.invalidJson": "l'archivio {path} non è un JSON valido. Correggilo o ripristinane una copia.",
    "archive.conflictsMerged.one": "unita {n} copia in conflitto dell'archivio.",
    "archive.conflictsMerged.other": "unite {n} copie in conflitto dell'archivio.",
    "archive.missing.title": "titolo",
    "archive.missing.creator": "autore o ente",
    "archive.missing.date": "data",
    "archive.missing.journal": "rivista",
    "archive.keyFallback": "fonte",
    "archive.keyNoDate": "sd",
  },
  es: {
    "type.book": "Libro",
    "type.chapter": "Capítulo de libro",
    "type.article-journal": "Artículo de revista académica",
    "type.article-newspaper": "Artículo de periódico",
    "type.article-magazine": "Artículo de revista",
    "type.webpage": "Página web",
    "type.post-weblog": "Entrada de blog",
    "type.report": "Informe o documento institucional",
    "type.thesis": "Tesis",
    "type.dataset": "Base de datos o serie estadística",
    "type.interview": "Entrevista",
    "type.personal_communication": "Comunicación personal",
    "type.paper-conference": "Comunicación en congreso",
    "type.legislation": "Ley o norma",
    "type.document": "Documento",
    "type.manuscript": "Fuente de archivo o manuscrito",
    "type.speech": "Discurso",
    "type.entry-encyclopedia": "Entrada de enciclopedia",
    "type.graphic": "Imagen o cartel",
    "type.motion_picture": "Vídeo o película",
    "type.broadcast": "Emisión de radio o televisión",
    "type.post": "Publicación en redes sociales",
    "type.map": "Mapa",
    "type.patent": "Patente",
    "type.software": "Software",
    "type.standard": "Norma técnica",
    "type.pamphlet": "Folleto",
    "type.review": "Reseña",
    "role.author": "Autor",
    "role.editor": "Editor",
    "role.translator": "Traductor",
    "role.interviewer": "Entrevistador",
    "role.container-author": "Autor del libro",
    "field.issued": "Fecha de publicación",
    "field.issued.interview": "Fecha de la entrevista",
    "field.title": "Título",
    "field.title.interview": "Título (p. ej., Entrevista a María López)",
    "field.container-title": "Contenedor (revista, libro, sitio web)",
    "field.container-title.journal": "Revista",
    "field.container-title.book": "Título del libro",
    "field.container-title.newspaper": "Periódico",
    "field.container-title.magazine": "Revista",
    "field.container-title.site": "Nombre del sitio web",
    "field.container-title.proceedings": "Título de las actas",
    "field.container-title.gazette": "Boletín oficial o recopilación",
    "field.publisher": "Editorial",
    "field.publisher.thesis": "Universidad",
    "field.publisher-place": "Lugar de publicación",
    "field.volume": "Volumen",
    "field.issue": "Número",
    "field.page": "Páginas (p. ej., 147-162)",
    "field.page.single": "Página",
    "field.edition": "Edición",
    "field.genre": "Género o tipo",
    "field.genre.interview": "Cargo de la persona entrevistada",
    "field.genre.thesis": "Tipo (p. ej., Trabajo de fin de máster)",
    "field.genre.report": "Tipo (p. ej., Documento de trabajo)",
    "field.number": "Número",
    "field.number.report": "Número del informe",
    "field.collection-title": "Colección o serie",
    "field.DOI": "DOI",
    "field.ISBN": "ISBN",
    "field.URL": "Dirección web (URL)",
    "field.accessed": "Consultado el",
    "field.language": "Idioma de la fuente (es, en, de…)",
    "field.medium": "Medio (p. ej., videollamada)",
    "field.medium.dataset": "Formato (p. ej., Conjunto de datos)",
    "field.version": "Versión",
    "field.archive": "Archivo",
    "field.archive_location": "Signatura",
    "field.event-title": "Evento",
    "field.event-place": "Lugar del evento",
    "names.and": "y",
    "names.noDate": "s.f.",
    "library.inbox": "Por clasificar",
    "archive.invalidJson": "el archivo {path} no es un JSON válido. Corrígelo o restaura una copia.",
    "archive.conflictsMerged.one": "se ha fusionado {n} copia en conflicto del archivo.",
    "archive.conflictsMerged.other": "se han fusionado {n} copias en conflicto del archivo.",
    "archive.missing.title": "título",
    "archive.missing.creator": "autor o entidad",
    "archive.missing.date": "fecha",
    "archive.missing.journal": "revista",
    "archive.keyFallback": "fuente",
    "archive.keyNoDate": "sf",
  },
  fr: {
    "type.book": "Livre",
    "type.chapter": "Chapitre de livre",
    "type.article-journal": "Article de revue",
    "type.article-newspaper": "Article de journal",
    "type.article-magazine": "Article de magazine",
    "type.webpage": "Page web",
    "type.post-weblog": "Billet de blog",
    "type.report": "Rapport ou document institutionnel",
    "type.thesis": "Thèse ou mémoire",
    "type.dataset": "Base de données ou série statistique",
    "type.interview": "Entretien",
    "type.personal_communication": "Communication personnelle",
    "type.paper-conference": "Communication de colloque",
    "type.legislation": "Loi ou règlement",
    "type.document": "Document",
    "type.manuscript": "Source d'archives ou manuscrit",
    "type.speech": "Discours",
    "type.entry-encyclopedia": "Article d'encyclopédie",
    "type.graphic": "Image ou affiche",
    "type.motion_picture": "Vidéo ou film",
    "type.broadcast": "Émission de radio ou de télévision",
    "type.post": "Publication sur les réseaux sociaux",
    "type.map": "Carte",
    "type.patent": "Brevet",
    "type.software": "Logiciel",
    "type.standard": "Norme technique",
    "type.pamphlet": "Brochure",
    "type.review": "Compte rendu",
    "role.author": "Auteur",
    "role.editor": "Directeur de publication",
    "role.translator": "Traducteur",
    "role.interviewer": "Intervieweur",
    "role.container-author": "Auteur de l'ouvrage",
    "field.issued": "Date de publication",
    "field.issued.interview": "Date de l'entretien",
    "field.title": "Titre",
    "field.title.interview": "Titre (p. ex. Entretien avec Jean Dupont)",
    "field.container-title": "Conteneur (revue, ouvrage, site)",
    "field.container-title.journal": "Revue",
    "field.container-title.book": "Titre de l'ouvrage",
    "field.container-title.newspaper": "Journal",
    "field.container-title.magazine": "Magazine",
    "field.container-title.site": "Nom du site",
    "field.container-title.proceedings": "Titre des actes",
    "field.container-title.gazette": "Journal officiel ou recueil",
    "field.publisher": "Éditeur",
    "field.publisher.thesis": "Université",
    "field.publisher-place": "Lieu de publication",
    "field.volume": "Volume",
    "field.issue": "Numéro",
    "field.page": "Pages (p. ex. 147-162)",
    "field.page.single": "Page",
    "field.edition": "Édition",
    "field.genre": "Genre ou type",
    "field.genre.interview": "Fonction de la personne interviewée",
    "field.genre.thesis": "Type (p. ex. Mémoire de master)",
    "field.genre.report": "Type (p. ex. Document de travail)",
    "field.number": "Numéro",
    "field.number.report": "Numéro du rapport",
    "field.collection-title": "Collection ou série",
    "field.DOI": "DOI",
    "field.ISBN": "ISBN",
    "field.URL": "Adresse web (URL)",
    "field.accessed": "Consulté le",
    "field.language": "Langue de la source (fr, en, de…)",
    "field.medium": "Support (p. ex. visioconférence)",
    "field.medium.dataset": "Format (p. ex. Jeu de données)",
    "field.version": "Version",
    "field.archive": "Fonds d'archives",
    "field.archive_location": "Cote",
    "field.event-title": "Événement",
    "field.event-place": "Lieu de l'événement",
    "names.and": "et",
    "names.noDate": "s.d.",
    "library.inbox": "À trier",
    "archive.invalidJson": "l'archive {path} n'est pas un fichier JSON valide. Corrigez-la ou restaurez-en une copie.",
    "archive.conflictsMerged.one": "{n} copie en conflit de l'archive a été fusionnée.",
    "archive.conflictsMerged.other": "{n} copies en conflit de l'archive ont été fusionnées.",
    "archive.missing.title": "titre",
    "archive.missing.creator": "auteur ou organisme",
    "archive.missing.date": "date",
    "archive.missing.journal": "revue",
    "archive.keyFallback": "source",
    "archive.keyNoDate": "sd",
  },
  de: {
    "type.book": "Buch",
    "type.chapter": "Buchkapitel",
    "type.article-journal": "Zeitschriftenartikel",
    "type.article-newspaper": "Zeitungsartikel",
    "type.article-magazine": "Magazinartikel",
    "type.webpage": "Webseite",
    "type.post-weblog": "Blogbeitrag",
    "type.report": "Bericht oder institutionelles Dokument",
    "type.thesis": "Abschlussarbeit",
    "type.dataset": "Datenbank oder statistische Reihe",
    "type.interview": "Interview",
    "type.personal_communication": "Persönliche Mitteilung",
    "type.paper-conference": "Konferenzbeitrag",
    "type.legislation": "Gesetz oder Verordnung",
    "type.document": "Dokument",
    "type.manuscript": "Archivquelle oder Manuskript",
    "type.speech": "Rede",
    "type.entry-encyclopedia": "Lexikonartikel",
    "type.graphic": "Bild oder Plakat",
    "type.motion_picture": "Video oder Film",
    "type.broadcast": "Radio- oder Fernsehsendung",
    "type.post": "Social-Media-Beitrag",
    "type.map": "Karte",
    "type.patent": "Patent",
    "type.software": "Software",
    "type.standard": "Technische Norm",
    "type.pamphlet": "Broschüre",
    "type.review": "Rezension",
    "role.author": "Autor",
    "role.editor": "Herausgeber",
    "role.translator": "Übersetzer",
    "role.interviewer": "Interviewer",
    "role.container-author": "Autor des Bandes",
    "field.issued": "Erscheinungsdatum",
    "field.issued.interview": "Datum des Interviews",
    "field.title": "Titel",
    "field.title.interview": "Titel (z. B. Interview mit Anna Schmidt)",
    "field.container-title": "Übergeordnetes Werk (Zeitschrift, Band, Website)",
    "field.container-title.journal": "Zeitschrift",
    "field.container-title.book": "Titel des Bandes",
    "field.container-title.newspaper": "Zeitung",
    "field.container-title.magazine": "Magazin",
    "field.container-title.site": "Name der Website",
    "field.container-title.proceedings": "Titel des Tagungsbands",
    "field.container-title.gazette": "Amtsblatt oder Sammlung",
    "field.publisher": "Verlag",
    "field.publisher.thesis": "Hochschule",
    "field.publisher-place": "Erscheinungsort",
    "field.volume": "Band",
    "field.issue": "Heft",
    "field.page": "Seiten (z. B. 147-162)",
    "field.page.single": "Seite",
    "field.edition": "Auflage",
    "field.genre": "Gattung oder Art",
    "field.genre.interview": "Funktion der befragten Person",
    "field.genre.thesis": "Art (z. B. Masterarbeit)",
    "field.genre.report": "Art (z. B. Arbeitspapier)",
    "field.number": "Nummer",
    "field.number.report": "Berichtsnummer",
    "field.collection-title": "Reihe",
    "field.DOI": "DOI",
    "field.ISBN": "ISBN",
    "field.URL": "Webadresse (URL)",
    "field.accessed": "Abgerufen am",
    "field.language": "Sprache der Quelle (de, en, fr…)",
    "field.medium": "Medium (z. B. Videoanruf)",
    "field.medium.dataset": "Format (z. B. Datensatz)",
    "field.version": "Version",
    "field.archive": "Archiv",
    "field.archive_location": "Signatur",
    "field.event-title": "Veranstaltung",
    "field.event-place": "Veranstaltungsort",
    "names.and": "und",
    "names.noDate": "o. J.",
    "library.inbox": "Unsortiert",
    "archive.invalidJson": "das Archiv {path} ist kein gültiges JSON. Korrigiere es oder stelle eine Kopie wieder her.",
    "archive.conflictsMerged.one": "{n} Konfliktkopie des Archivs wurde zusammengeführt.",
    "archive.conflictsMerged.other": "{n} Konfliktkopien des Archivs wurden zusammengeführt.",
    "archive.missing.title": "Titel",
    "archive.missing.creator": "Autor oder Institution",
    "archive.missing.date": "Datum",
    "archive.missing.journal": "Zeitschrift",
    "archive.keyFallback": "quelle",
    "archive.keyNoDate": "oj",
  },
});

const NOTE_TYPES = ["webpage", "post-weblog", "post"];
const SOURCE_EXTS = ["pdf", "docx", "doc", "odt", "rtf", "md", "xlsx", "xls", "csv", "pptx", "ppt", "epub", "html", "htm", "txt"];

class Archive extends Events {
  constructor(plugin) {
    super();
    this.plugin = plugin;
    this.app = plugin.app;
    this.items = new Map();
    this.libraries = [];
    this.deleted = {};
    this.loaded = false;
    this.version = 0;
    this.lastText = null;
    this.syncedKeys = new Set();
    this.syncedLibs = new Set();
    this.cslCache = new Map();
    this.saveSoon = debounceFn(() => this.save().catch((e) => logError("could not save the archive", e)), 400);
  }

  get path() {
    return normalizePath(this.plugin.settings.archivePath || DEFAULT_SETTINGS.archivePath);
  }

  // ── loading, saving, merging ──
  async load() {
    const ad = this.app.vault.adapter;
    // Nothing is written while the archive is being read: an empty or half-read archive must never reach the file.
    // (Callers that change the path or reload write what is pending first.)
    this.saveSoon.cancel();
    this.loaded = false;
    this.items.clear();
    this.libraries = [];
    this.deleted = {};
    this.lastText = null;
    if (await ad.exists(this.path)) {
      const text = await ad.read(this.path);
      let data;
      try { data = JSON.parse(text); }
      catch (e) {
        notify(t("archive.invalidJson", { path: this.path }), 15000);
        throw e;
      }
      this.applyData(data);
      this.lastText = text;
      this.markSynced();
    }
    const merged = await this.mergeConflictFiles();
    this.loaded = true;
    if (merged) await this.save();
    this.changed(null);
  }

  applyData(d) {
    const list = Array.isArray(d) ? d : (d.items || []);
    for (const it of list) if (it && it.id) this.items.set(String(it.id), it);
    this.libraries = Array.isArray(d.libraries) ? d.libraries.filter((l) => l && l.id) : [];
    for (const l of this.libraries) if (!Array.isArray(l.members)) l.members = [];
    this.deleted = d.deleted && typeof d.deleted === "object" ? d.deleted : {};
  }

  toData() {
    const items = Array.from(this.items.values()).sort((a, b) => a.id.localeCompare(b.id));
    return { format: "obsidian-bibliography", version: 1, libraries: this.libraries, items, deleted: this.deleted };
  }

  markSynced() {
    this.syncedKeys = new Set(this.items.keys());
    this.syncedLibs = new Set(this.libraries.map((l) => l.id));
  }

  async save() {
    if (!this.loaded) return;
    const text = JSON.stringify(this.toData(), null, 1);
    if (text === this.lastText) return;
    // An empty archive is not written: no file and no folder in the vault until there is something to keep.
    const empty = !this.items.size && !this.libraries.length && !Object.keys(this.deleted).length;
    if (empty && this.lastText === null && !(await this.app.vault.adapter.exists(this.path))) return;
    await ensureFolder(this.app, dirName(this.path));
    this.lastText = text;
    await this.app.vault.adapter.write(this.path, text);
    this.markSynced();
  }

  // The file changed on disk (a sync tool, an edit by hand): merge without losing anything.
  async onExternalChange() {
    const ad = this.app.vault.adapter;
    if (!(await ad.exists(this.path))) return;
    // the archive could not be read at startup (half-written, a typo): read it again now that it changed
    if (!this.loaded) { await this.load(); return; }
    const text = await ad.read(this.path);
    if (text === this.lastText) return;
    let data;
    try { data = JSON.parse(text); } catch (e) { return; } // half-written file: another event will follow
    const before = JSON.stringify(this.toData());
    this.mergeData(data, true);
    this.lastText = text;
    const after = JSON.stringify(this.toData());
    this.markSynced();
    if (JSON.stringify(this.toData(), null, 1) !== text) this.saveSoon();
    if (before !== after) this.changed(null);
  }

  mergeData(d, fromMainFile) {
    const disk = new Map();
    for (const it of (Array.isArray(d) ? d : (d.items || []))) if (it && it.id) disk.set(String(it.id), it);
    const diskDeleted = d.deleted || {};
    for (const [k, t] of Object.entries(diskDeleted)) if (!this.deleted[k] || t > this.deleted[k]) this.deleted[k] = t;
    for (const [k, it] of disk) {
      const del = this.deleted[k];
      if (del && (it._modified || "") <= del) continue;
      const mine = this.items.get(k);
      if (!mine || (it._modified || "") > (mine._modified || "")) this.items.set(k, it);
    }
    for (const [k, mine] of Array.from(this.items)) {
      const del = this.deleted[k];
      if (del && (mine._modified || "") <= del) { this.items.delete(k); continue; }
      // removed by hand from the main file (it was there at the last sync and now it is gone)
      if (fromMainFile && !disk.has(k) && this.syncedKeys.has(k)) this.items.delete(k);
    }
    const diskLibs = new Map((d.libraries || []).filter((l) => l && l.id && Array.isArray(l.members)).map((l) => [l.id, l]));
    const mineLibs = new Map(this.libraries.map((l) => [l.id, l]));
    for (const [id, l] of diskLibs) {
      const del = this.deleted["lib:" + id];
      if (del && (l._modified || "") <= del) continue;
      const mine = mineLibs.get(id);
      if (!mine || (l._modified || "") > (mine._modified || "")) mineLibs.set(id, l);
    }
    for (const [id, l] of Array.from(mineLibs)) {
      const del = this.deleted["lib:" + id];
      if (del && (l._modified || "") <= del) mineLibs.delete(id);
      else if (fromMainFile && !diskLibs.has(id) && this.syncedLibs.has(id)) mineLibs.delete(id);
    }
    this.libraries = Array.from(mineLibs.values());
  }

  // Conflict copies that sync tools leave next to the archive (Syncthing "name.sync-conflict-….json", Dropbox and
  // Nextcloud "name (… conflicted copy …).json"): merged into the archive, then moved to the trash.
  // Merges them into the archive in memory and returns how many there were: the caller saves.
  isConflictCopy(path) {
    if (dirName(path) !== dirName(this.path)) return false;
    const base = baseName(this.path);
    const ext = fileExt(this.path) ? "." + fileExt(this.path) : "";
    const name = path.split("/").pop();
    return name !== base + ext && name.startsWith(base) && name.endsWith(ext) && /conflict/i.test(name.slice(base.length));
  }
  async mergeConflictFiles() {
    const dir = dirName(this.path);
    let listing;
    try { listing = await this.app.vault.adapter.list(dir || "/"); } catch (e) { return 0; }
    const conflicts = listing.files.filter((f) => this.isConflictCopy(f));
    if (!conflicts.length) return 0;
    for (const f of conflicts) {
      try {
        const data = JSON.parse(await this.app.vault.adapter.read(f));
        this.mergeData(data, false);
        const tf = this.app.vault.getAbstractFileByPath(f);
        if (tf) await this.app.vault.trash(tf, true);
        else await this.app.vault.adapter.remove(f);
      } catch (e) {
        logError("conflict copy not merged", f, e);
      }
    }
    notify(tn("archive.conflictsMerged", conflicts.length));
    return conflicts.length;
  }

  // A sync tool left a conflict copy while Obsidian is open: merge it now, so that nothing seems lost until the next start.
  async mergeConflictsNow() {
    if (!this.loaded) return;
    const before = JSON.stringify(this.toData());
    if (!(await this.mergeConflictFiles())) return;
    await this.save();
    if (JSON.stringify(this.toData()) !== before) this.changed(null);
  }

  changed(keys) {
    this.version++;
    this.cslCache.clear();
    this.trigger("changed", keys);
  }

  // ── sources ──
  get(key) { return this.items.get(key) || null; }
  has(key) { return this.items.has(key); }
  all() { return Array.from(this.items.values()); }

  cslItem(key) {
    if (this.cslCache.has(key)) return this.cslCache.get(key);
    const it = this.items.get(key);
    if (!it) return undefined;
    const out = {};
    for (const [k, v] of Object.entries(it)) if (!k.startsWith("_") && v !== "" && v != null) out[k] = v;
    out.id = key;
    if (!out.type) out.type = "document";
    this.cslCache.set(key, out);
    return out;
  }

  add(item, opts = {}) {
    const it = { ...item };
    if (!it.type) it.type = "document";
    if (!it.id || this.items.has(it.id)) it.id = this.makeKey(it);
    const t = nowISO();
    it._added = it._added || t;
    it._modified = t;
    delete this.deleted[it.id];
    this.items.set(it.id, it);
    if (opts.library) this.addToLib(opts.library, it.id, true);
    else if (opts.inbox && !this.libsOf(it.id).length) this.addToLib(this.inbox().id, it.id, true);
    this.saveSoon();
    this.changed([it.id]);
    return it;
  }

  // Updates a source; when its key changes, the libraries and the notes that cite it change too.
  async update(key, newItem) {
    const old = this.items.get(key);
    if (!old) return null;
    const it = { ...newItem };
    let newKey = String(it.id || key).trim() || key;
    if (newKey !== key && this.items.has(newKey)) newKey = this.makeKey(it);
    it.id = newKey;
    it._added = old._added || nowISO();
    it._modified = nowISO();
    if (newKey !== key) {
      this.items.delete(key);
      this.deleted[key] = nowISO();
      for (const l of this.libraries) {
        const i = l.members.indexOf(key);
        if (i >= 0) { l.members[i] = newKey; l._modified = nowISO(); }
      }
    }
    this.items.set(newKey, it);
    this.saveSoon();
    this.changed([key, newKey]);
    if (newKey !== key) await this.plugin.renameKeyInNotes(key, newKey);
    return it;
  }

  touch(key, patch) {
    const it = this.items.get(key);
    if (!it) return;
    Object.assign(it, patch, { _modified: nowISO() });
    this.saveSoon();
    this.changed([key]);
  }

  remove(key) {
    if (!this.items.has(key)) return;
    this.items.delete(key);
    this.deleted[key] = nowISO();
    for (const l of this.libraries) {
      const i = l.members.indexOf(key);
      if (i >= 0) { l.members.splice(i, 1); l._modified = nowISO(); }
    }
    this.saveSoon();
    this.changed([key]);
  }

  makeKey(item) {
    const orgKey = (s) => {
      const acr = /\(([A-ZÄÖÜ][A-Za-zÄÖÜ0-9&]{1,9})\)/.exec(s);
      if (acr) return keyPart(acr[1]);
      const words = String(s).split(/\s+/).filter(Boolean);
      if (words.length >= 3) {
        const ini = keyPart(words.map((w) => w[0]).join(""));
        if (ini.length >= 2 && !/\d/.test(ini)) return ini;
      }
      const sig = words.find((w) => !/^(the|a|an|il|lo|la|i|gli|le|un|una|uno|el|los|las|les|une|des|der|die|das|ein|eine)$/i.test(w)) || words[0] || "";
      return keyPart(sig);
    };
    let base = "";
    const first = (item.author && item.author[0]) || (item.editor && item.editor[0]);
    if (first) base = first.literal ? orgKey(first.literal) : keyPart(first.family || first.given || "");
    if (!base && item.URL) base = siteKeyFromHost(hostOf(item.URL));
    if (!base && item["container-title"]) base = orgKey(item["container-title"]);
    if (!base && item.title) base = keyPart(String(item.title).split(/\s+/).slice(0, 2).join(""));
    if (!base) base = keyPart(td("archive.keyFallback")) || "source";
    base = base.slice(0, 24);
    const y = dateYear(item.issued) || (NOTE_TYPES.includes(item.type) ? dateYear(item.accessed) : null);
    const stem = base + (y || keyPart(td("archive.keyNoDate")) || "nd");
    let k = stem;
    for (let i = 0; this.items.has(k) || this.deleted[k]; i++) {
      k = i < 26 ? stem + String.fromCharCode(97 + i) : stem + "-" + uid(4);
      if (i > 60) break;
    }
    return k;
  }

  findByUrl(url) {
    if (!url) return null;
    const k = urlKey(url);
    for (const it of this.items.values()) if (it.URL && urlKey(it.URL) === k) return it;
    return null;
  }
  findByFile(path) {
    for (const it of this.items.values()) if ((it._files || []).includes(path)) return it;
    return null;
  }
  findByScheda(path) {
    for (const it of this.items.values()) if (it._note === path) return it;
    return null;
  }
  findByDoi(doi) {
    if (!doi) return null;
    const d = String(doi).toLowerCase();
    for (const it of this.items.values()) if (it.DOI && String(it.DOI).toLowerCase() === d) return it;
    return null;
  }

  // Simple search: every word must appear in the key, authors, title, year, journal, publisher, files or URL.
  search(query, limit = 200) {
    const words = asciiFold(query).split(/\s+/).filter(Boolean);
    const res = [];
    for (const it of this.items.values()) {
      const hay = asciiFold([
        it.id, (it.author || []).map(nameToInput).join(" "), (it.editor || []).map(nameToInput).join(" "),
        it.title, it["container-title"], dateYear(it.issued), it.publisher, (it._files || []).join(" "), it.URL,
      ].filter(Boolean).join(" "));
      if (words.every((w) => hay.includes(w))) res.push(it);
      if (res.length >= limit) break;
    }
    return res.sort((a, b) => this.sortKey(a).localeCompare(this.sortKey(b)));
  }
  sortKey(it) {
    return asciiFold(this.authorsShort(it) + " " + (dateYear(it.issued) || "0000") + " " + (it.title || ""));
  }

  // ── short descriptions for the interface ──
  authorsShort(it, andWord) {
    const list = (it.author && it.author.length ? it.author : it.editor) || [];
    if (!list.length) {
      // With no author the title takes its place, as in the citations; a web page goes by its site.
      if (it.title && !/^(webpage|post|post-weblog)$/.test(it.type)) return truncate(it.title, 40);
      return it["container-title"] || hostOf(it.URL) || "";
    }
    if (list.length === 1) return nameShort(list[0]);
    if (list.length === 2) return `${nameShort(list[0])} ${andWord || t("names.and")} ${nameShort(list[1])}`;
    return `${nameShort(list[0])} et al.`;
  }
  yearOf(it) {
    return dateYear(it.issued) || t("names.noDate");
  }
  label(it) {
    return `${this.authorsShort(it) || "?"} (${this.yearOf(it)})`;
  }
  kindOf(it) {
    const f = (it._files || [])[0];
    if (f) {
      const e = fileExt(f);
      if (e === "pdf") return "pdf";
      if (e === "docx") return "docx";
      if (e === "md") return "note";
      return "file";
    }
    if (it.URL) return "web";
    return "none";
  }
  missingFields(it) {
    const miss = [];
    if (!it.title) miss.push(t("archive.missing.title"));
    const hasCreator = (it.author && it.author.length) || (it.editor && it.editor.length);
    if (NOTE_TYPES.includes(it.type)) {
      if (!hasCreator && !it["container-title"]) miss.push(t("archive.missing.creator"));
    } else {
      if (!hasCreator) miss.push(t("archive.missing.creator"));
      if (!it.issued && it.type !== "dataset") miss.push(t("archive.missing.date"));
      if (it.type === "article-journal" && !it["container-title"]) miss.push(t("archive.missing.journal"));
    }
    return miss;
  }

  // ── libraries ──
  lib(id) { return this.libraries.find((l) => l.id === id) || null; }
  libByName(name) { return this.libraries.find((l) => l.name === name) || null; }
  addLib(name, parent = null, extra = {}) {
    const l = { id: "lib-" + uid(6), name, parent, members: [], _modified: nowISO(), ...extra };
    this.libraries.push(l);
    this.saveSoon();
    this.changed(null);
    return l;
  }
  renameLib(id, name) {
    const l = this.lib(id);
    if (!l) return;
    l.name = name;
    l._modified = nowISO();
    this.saveSoon();
    this.changed(null);
  }
  removeLib(id) {
    const l = this.lib(id);
    if (!l) return;
    for (const c of this.libraries) if (c.parent === id) { c.parent = l.parent || null; c._modified = nowISO(); }
    this.libraries = this.libraries.filter((x) => x.id !== id);
    this.deleted["lib:" + id] = nowISO();
    this.saveSoon();
    this.changed(null);
  }
  setLibParent(id, parent) {
    const l = this.lib(id);
    if (!l || id === parent) return;
    for (let p = parent; p; p = (this.lib(p) || {}).parent) if (p === id) return; // no cycles
    l.parent = parent || null;
    l._modified = nowISO();
    this.saveSoon();
    this.changed(null);
  }
  addToLib(id, key, silent) {
    const l = this.lib(id);
    if (!l || l.members.includes(key)) return;
    l.members.push(key);
    l._modified = nowISO();
    if (!silent) { this.saveSoon(); this.changed(null); }
  }
  removeFromLib(id, key) {
    const l = this.lib(id);
    if (!l) return;
    const i = l.members.indexOf(key);
    if (i < 0) return;
    l.members.splice(i, 1);
    l._modified = nowISO();
    this.saveSoon();
    this.changed(null);
  }
  libsOf(key) { return this.libraries.filter((l) => l.members.includes(key)); }
  childLibs(id) { return this.libraries.filter((l) => (l.parent || null) === (id || null)); }
  inbox() {
    let l = this.libraries.find((x) => x.inbox);
    if (!l) l = this.addLib(t("library.inbox"), null, { inbox: true });
    return l;
  }
  // The inbox is named in the language it was created in. When the language changes, a name that is still one of the
  // default names follows the new language; a name the user chose stays.
  localizeInbox() {
    const l = this.libraries.find((x) => x.inbox);
    const name = t("library.inbox");
    if (!l || l.name === name) return;
    const defaults = Object.values(STRINGS).map((strings) => strings["library.inbox"]).filter(Boolean);
    if (defaults.includes(l.name)) this.renameLib(l.id, name);
  }
}
