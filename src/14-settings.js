// ───────────────────────────── settings ─────────────────────────────

const DEFAULT_SETTINGS = {
  language: "auto",
  archivePath: "Bibliography/library.json",
  style: "builtin/apa",
  noteStyle: "builtin/notes-web",
  locale: "auto",
  stylesFolder: "",
  typeRules: {},
  tweaks: { andText: false, noSerialComma: false, etAlMin: 0, etAlUseFirst: 1 },
  writeBlock: true,
  blockTitle: "",
  pasteMagic: true,
  minWords: 4,
  quoteMarks: "auto",
  blockQuoteWords: 40,
  askMissing: true,
  confirmPage: true,
  pasteExclude: [],
  ignoreSites: ["chatgpt.com", "chat.openai.com", "claude.ai", "gemini.google.com", "copilot.microsoft.com", "perplexity.ai",
    "translate.google.com", "deepl.com", "mail.google.com", "outlook.live.com", "outlook.office.com",
    "web.whatsapp.com", "docs.google.com", "notion.so"],
  sourceFolders: [],
  libraryExclude: [],
  autoAddNewFiles: true,
  indexOnMobile: false,
  webInObsidian: true,
  autocomplete: true,
  firstRunDone: false,
};

const RULE_TYPES = ["webpage", "post-weblog", "post", "interview", "personal_communication", "article-newspaper", "article-magazine",
  "report", "dataset", "legislation", "document", "manuscript", "speech", "book", "chapter", "article-journal", "thesis"];
const QUOTE_SAMPLES = { curly: "“…”", guillemets: "«…»", french: "« … »", german: "„…“", straight: "\"…\"" };

addStrings({
  en: {
    "settings.language.name": "Interface language",
    "settings.language.desc": "Language of the plugin's menus and messages. Command names change the next time Obsidian starts.",
    "settings.language.auto": "Same as Obsidian ({name})",
    "settings.h.style": "Style",
    "settings.style.name": "Citation style",
    "settings.style.desc": "When you change it, every citation, footnote and bibliography updates by itself.",
    "settings.style.more": "More styles…",
    "settings.noteStyle.name": "Footnote style",
    "settings.noteStyle.desc": "For the sources that go in a footnote even with an author-date style (see the rules by source type below).",
    "settings.locale.name": "Citation language",
    "settings.locale.desc": "Language of words such as “and”, “edited by”, “accessed” and of the names of the months.",
    "settings.locale.auto": "Same as the interface ({name})",
    "settings.locale.unavailable": "This language is not available yet: the first time it needs an internet connection.",
    "settings.edit.name": "Edit the style",
    "settings.edit.desc": "Paste a CSL style or adjust a copy of the current one.",
    "settings.edit.button": "Open the editor",
    "settings.userStyle.desc": "Added style ({file})",
    "settings.userStyle.edit": "Edit a copy",
    "settings.userStyle.inUse": "This style is in use: choose another one first.",
    "settings.stylesFolder.name": "Folder of added styles",
    "settings.stylesFolder.desc": "Downloaded and custom styles are saved here as .csl files. Leave it empty to keep them in the plugin's folder; choose a folder of the vault to sync them with your notes.",
    "settings.h.tweaks": "Adjustments to the style",
    "settings.tweak.and": "“and” instead of “&” between authors",
    "settings.tweak.serial": "No comma before the last author",
    "settings.tweak.etAl.name": "“et al.” from how many authors",
    "settings.tweak.etAl.desc": "0 = as the style says.",
    "settings.h.rules": "Rules by source type",
    "settings.rules.desc": "Where the citation goes (in the text or in a footnote) and whether the source enters the bibliography. With a note style every citation goes in a footnote.",
    "settings.rules.text": "In the text",
    "settings.rules.note": "In a footnote",
    "settings.rules.bib": "In the bibliography",
    "settings.rules.noBib": "Not in the bibliography",
    "settings.h.notes": "In the notes",
    "settings.autocomplete.name": "Suggestions after @",
    "settings.autocomplete.desc": "Typing [@ or @ shows the list of sources.",
    "settings.block.name": "Footnotes and bibliography at the end of each note",
    "settings.block.desc": "At the end of every note with citations the plugin writes, and keeps up to date, a box with the numbered footnotes and the note's bibliography.",
    "settings.blockTitle.name": "Title of the box",
    "settings.blockTitle.desc": "Leave it empty for the default title in the citation language.",
    "settings.h.paste": "Smart paste",
    "settings.paste.name": "Add the citation when you paste",
    "settings.paste.desc": "Text copied from a website, a PDF or a Word file among your sources. {keys} pastes without the citation.",
    "settings.minWords.name": "Minimum words",
    "settings.minWords.desc": "Shorter text is pasted as usual (names, figures, single words).",
    "settings.quotes.name": "Quotation marks",
    "settings.quotes.auto": "By the citation language",
    "settings.blockQuote.name": "Block quotation from",
    "settings.blockQuote.desc": "From how many words the text becomes an indented block without quotation marks (APA: 40).",
    "settings.askMissing.name": "Ask for missing data",
    "settings.askMissing.desc": "If a web page lacks the title or the author, open the source form to complete them.",
    "settings.confirmPage.name": "Ask for the printed page",
    "settings.confirmPage.desc": "The first time you cite a PDF without recognizable page numbers, ask for the printed number and remember the difference.",
    "settings.pasteExclude.name": "Folders without smart paste",
    "settings.pasteExclude.desc": "One per line. The templates folder is always excluded.",
    "settings.sites.name": "Sites not to cite",
    "settings.sites.desc": "Text from these sites is pasted as usual (AI assistants, translators, email…). One per line.",
    "settings.h.archive": "Archive and libraries",
    "settings.archive.name": "Archive file",
    "settings.archive.desc": "The sources are kept in this JSON file of the vault, so they sync with everything else.",
    "settings.archive.reload": "Reload",
    "settings.archive.reloaded": "Archive reloaded.",
    "settings.folders.name": "Source folders",
    "settings.folders.desc": "The PDFs and Word files in these folders are read to recognize copied passages, and each folder becomes a library. One per line.",
    "settings.folders.add": "Add a folder",
    "settings.folders.create": "Create the libraries",
    "settings.exclude.name": "Excluded folders",
    "settings.exclude.desc": "They do not become libraries and are not read. One per line.",
    "settings.autoAdd.name": "Add new sources automatically",
    "settings.autoAdd.desc": "A file put in a source folder joins that folder's library, or “{inbox}”.",
    "settings.mobile.name": "Read the documents on mobile too",
    "settings.mobile.desc": "Needed to recognize passages copied from PDFs opened outside Obsidian; on a phone it uses battery.",
    "settings.indexed.name": "Indexed documents",
    "settings.indexed.progress": "In progress: {done}/{total}",
    "settings.indexed.count.one": "{n} document in the index of this device.",
    "settings.indexed.count.other": "{n} documents in the index of this device.",
    "settings.indexed.rebuild": "Read everything again",
    "settings.h.web": "Web pages",
    "settings.web.name": "Open web pages inside Obsidian",
    "settings.web.on": "The core plugin Web viewer is on: pages open beside the note, with the “Cite this” button.",
    "settings.web.off": "The core plugin Web viewer is off: pages open in your default browser. Turn it on in Settings → Core plugins to read them inside Obsidian.",
    "settings.pickFolder": "Choose a folder…",
  },
  it: {
    "settings.language.name": "Lingua dell'interfaccia",
    "settings.language.desc": "Lingua dei menu e dei messaggi del plugin. I nomi dei comandi cambiano al prossimo avvio di Obsidian.",
    "settings.language.auto": "Come Obsidian ({name})",
    "settings.h.style": "Stile",
    "settings.style.name": "Stile delle citazioni",
    "settings.style.desc": "Cambiandolo si aggiornano da sole tutte le citazioni, le note e le bibliografie.",
    "settings.style.more": "Altri stili…",
    "settings.noteStyle.name": "Stile delle note a piè di pagina",
    "settings.noteStyle.desc": "Per le fonti che vanno in nota anche con uno stile autore-anno (vedi le regole per tipo di fonte qui sotto).",
    "settings.locale.name": "Lingua delle citazioni",
    "settings.locale.desc": "Lingua di parole come «e», «a cura di», «consultato il» e dei nomi dei mesi.",
    "settings.locale.auto": "Come l'interfaccia ({name})",
    "settings.locale.unavailable": "Questa lingua non è ancora disponibile: la prima volta serve la connessione a internet.",
    "settings.edit.name": "Modifica lo stile",
    "settings.edit.desc": "Incolla uno stile CSL o ritocca una copia di quello attuale.",
    "settings.edit.button": "Apri l'editor",
    "settings.userStyle.desc": "Stile aggiunto ({file})",
    "settings.userStyle.edit": "Modifica una copia",
    "settings.userStyle.inUse": "È lo stile in uso: prima scegline un altro.",
    "settings.stylesFolder.name": "Cartella degli stili aggiunti",
    "settings.stylesFolder.desc": "Gli stili scaricati o creati da te si salvano qui come file .csl. Lasciala vuota per tenerli nella cartella del plugin; scegli una cartella del vault per sincronizzarli con le note.",
    "settings.h.tweaks": "Ritocchi allo stile",
    "settings.tweak.and": "«e» al posto di «&» tra gli autori",
    "settings.tweak.serial": "Niente virgola prima dell'ultimo autore",
    "settings.tweak.etAl.name": "«et al.» da quanti autori in su",
    "settings.tweak.etAl.desc": "0 = come dice lo stile.",
    "settings.h.rules": "Regole per tipo di fonte",
    "settings.rules.desc": "Dove va la citazione (nel testo o in nota a piè di pagina) e se la fonte entra in bibliografia. Con uno stile a note tutte le citazioni vanno in nota.",
    "settings.rules.text": "Nel testo",
    "settings.rules.note": "In nota",
    "settings.rules.bib": "In bibliografia",
    "settings.rules.noBib": "Fuori dalla bibliografia",
    "settings.h.notes": "Nelle note",
    "settings.autocomplete.name": "Suggerimenti dopo @",
    "settings.autocomplete.desc": "Scrivendo [@ o @ compare l'elenco delle fonti.",
    "settings.block.name": "Note e bibliografia in fondo a ogni nota",
    "settings.block.desc": "In fondo a ogni nota con citazioni il plugin scrive e aggiorna un riquadro con le note numerate e la bibliografia della nota.",
    "settings.blockTitle.name": "Titolo del riquadro",
    "settings.blockTitle.desc": "Lascialo vuoto per il titolo predefinito nella lingua delle citazioni.",
    "settings.h.paste": "Incolla magico",
    "settings.paste.name": "Aggiungi la citazione quando incolli",
    "settings.paste.desc": "Testo copiato da un sito, da un PDF o da un file Word delle tue fonti. {keys} incolla senza citazione.",
    "settings.minWords.name": "Parole minime",
    "settings.minWords.desc": "Sotto questa lunghezza il testo si incolla normalmente (nomi, cifre, parole singole).",
    "settings.quotes.name": "Virgolette",
    "settings.quotes.auto": "Secondo la lingua delle citazioni",
    "settings.blockQuote.name": "Citazione in blocco da",
    "settings.blockQuote.desc": "Da quante parole in su il testo diventa un blocco rientrato senza virgolette (APA: 40).",
    "settings.askMissing.name": "Chiedi i dati che mancano",
    "settings.askMissing.desc": "Se di una pagina web manca il titolo o l'autore, apri la scheda per completarli.",
    "settings.confirmPage.name": "Chiedi la pagina stampata",
    "settings.confirmPage.desc": "La prima volta che citi un PDF senza numeri di pagina riconoscibili, chiedi il numero stampato e ricorda la differenza.",
    "settings.pasteExclude.name": "Cartelle senza incolla magico",
    "settings.pasteExclude.desc": "Una per riga. La cartella dei modelli è sempre esclusa.",
    "settings.sites.name": "Siti da non citare",
    "settings.sites.desc": "Da qui il testo si incolla normalmente (assistenti IA, traduttori, posta…). Uno per riga.",
    "settings.h.archive": "Archivio e librerie",
    "settings.archive.name": "File dell'archivio",
    "settings.archive.desc": "Le fonti stanno in questo file JSON del vault, così si sincronizzano con tutto il resto.",
    "settings.archive.reload": "Ricarica",
    "settings.archive.reloaded": "Archivio ricaricato.",
    "settings.folders.name": "Cartelle delle fonti",
    "settings.folders.desc": "I PDF e i file Word di queste cartelle vengono letti per riconoscere i passi copiati, e ogni cartella diventa una libreria. Una per riga.",
    "settings.folders.add": "Aggiungi una cartella",
    "settings.folders.create": "Crea le librerie",
    "settings.exclude.name": "Cartelle escluse",
    "settings.exclude.desc": "Non diventano librerie e non vengono lette. Una per riga.",
    "settings.autoAdd.name": "Aggiungi da sole le fonti nuove",
    "settings.autoAdd.desc": "Un file messo in una cartella delle fonti entra nella libreria di quella cartella, o in «{inbox}».",
    "settings.mobile.name": "Leggi i documenti anche sul telefono",
    "settings.mobile.desc": "Serve a riconoscere i passi copiati da PDF aperti fuori da Obsidian; sul telefono consuma batteria.",
    "settings.indexed.name": "Documenti letti",
    "settings.indexed.progress": "In corso: {done}/{total}",
    "settings.indexed.count.one": "{n} documento nell'indice di questo dispositivo.",
    "settings.indexed.count.other": "{n} documenti nell'indice di questo dispositivo.",
    "settings.indexed.rebuild": "Rileggi tutto",
    "settings.h.web": "Pagine web",
    "settings.web.name": "Apri le pagine web dentro Obsidian",
    "settings.web.on": "Il plugin principale «Web viewer» è attivo: le pagine si aprono accanto alla nota, con il pulsante «Cita questo».",
    "settings.web.off": "Il plugin principale «Web viewer» è spento: le pagine si aprono nel browser predefinito. Attivalo in Impostazioni → Plugin principali per leggerle dentro Obsidian.",
    "settings.pickFolder": "Scegli una cartella…",
  },
  es: {
    "settings.language.name": "Idioma de la interfaz",
    "settings.language.desc": "Idioma de los menús y mensajes del complemento. Los nombres de los comandos cambian la próxima vez que se inicie Obsidian.",
    "settings.language.auto": "Como Obsidian ({name})",
    "settings.h.style": "Estilo",
    "settings.style.name": "Estilo de citas",
    "settings.style.desc": "Al cambiarlo, todas las citas, notas al pie y bibliografías se actualizan solas.",
    "settings.style.more": "Más estilos…",
    "settings.noteStyle.name": "Estilo de las notas al pie",
    "settings.noteStyle.desc": "Para las fuentes que van en nota al pie incluso con un estilo autor-fecha (ver las reglas por tipo de fuente más abajo).",
    "settings.locale.name": "Idioma de las citas",
    "settings.locale.desc": "Idioma de palabras como «y», «ed.», «consultado el» y de los nombres de los meses.",
    "settings.locale.auto": "Como la interfaz ({name})",
    "settings.locale.unavailable": "Este idioma aún no está disponible: la primera vez necesita conexión a internet.",
    "settings.edit.name": "Editar el estilo",
    "settings.edit.desc": "Pega un estilo CSL o ajusta una copia del actual.",
    "settings.edit.button": "Abrir el editor",
    "settings.userStyle.desc": "Estilo añadido ({file})",
    "settings.userStyle.edit": "Editar una copia",
    "settings.userStyle.inUse": "Es el estilo en uso: primero elige otro.",
    "settings.stylesFolder.name": "Carpeta de estilos añadidos",
    "settings.stylesFolder.desc": "Los estilos descargados o creados por ti se guardan aquí como archivos .csl. Déjala vacía para guardarlos en la carpeta del complemento; elige una carpeta de la bóveda para sincronizarlos con tus notas.",
    "settings.h.tweaks": "Ajustes del estilo",
    "settings.tweak.and": "«y» en lugar de «&» entre los autores",
    "settings.tweak.serial": "Sin coma antes del último autor",
    "settings.tweak.etAl.name": "«et al.» a partir de cuántos autores",
    "settings.tweak.etAl.desc": "0 = como indica el estilo.",
    "settings.h.rules": "Reglas por tipo de fuente",
    "settings.rules.desc": "Dónde va la cita (en el texto o en nota al pie) y si la fuente entra en la bibliografía. Con un estilo de notas, todas las citas van en nota al pie.",
    "settings.rules.text": "En el texto",
    "settings.rules.note": "En nota al pie",
    "settings.rules.bib": "En la bibliografía",
    "settings.rules.noBib": "Fuera de la bibliografía",
    "settings.h.notes": "En las notas",
    "settings.autocomplete.name": "Sugerencias tras @",
    "settings.autocomplete.desc": "Al escribir [@ o @ aparece la lista de fuentes.",
    "settings.block.name": "Notas al pie y bibliografía al final de cada nota",
    "settings.block.desc": "Al final de cada nota con citas, el complemento escribe y mantiene actualizado un recuadro con las notas al pie numeradas y la bibliografía de la nota.",
    "settings.blockTitle.name": "Título del recuadro",
    "settings.blockTitle.desc": "Déjalo vacío para usar el título predeterminado en el idioma de las citas.",
    "settings.h.paste": "Pegado inteligente",
    "settings.paste.name": "Añadir la cita al pegar",
    "settings.paste.desc": "Texto copiado de un sitio web, de un PDF o de un archivo de Word de tus fuentes. {keys} pega sin la cita.",
    "settings.minWords.name": "Palabras mínimas",
    "settings.minWords.desc": "Un texto más corto se pega normalmente (nombres, cifras, palabras sueltas).",
    "settings.quotes.name": "Comillas",
    "settings.quotes.auto": "Según el idioma de las citas",
    "settings.blockQuote.name": "Cita en bloque a partir de",
    "settings.blockQuote.desc": "A partir de cuántas palabras el texto se convierte en un bloque sangrado sin comillas (APA: 40).",
    "settings.askMissing.name": "Pedir los datos que faltan",
    "settings.askMissing.desc": "Si a una página web le falta el título o el autor, abrir la ficha para completarlos.",
    "settings.confirmPage.name": "Pedir la página impresa",
    "settings.confirmPage.desc": "La primera vez que citas un PDF sin números de página reconocibles, pedir el número impreso y recordar la diferencia.",
    "settings.pasteExclude.name": "Carpetas sin pegado inteligente",
    "settings.pasteExclude.desc": "Una por línea. La carpeta de plantillas siempre queda excluida.",
    "settings.sites.name": "Sitios que no se citan",
    "settings.sites.desc": "El texto de estos sitios se pega normalmente (asistentes de IA, traductores, correo…). Uno por línea.",
    "settings.h.archive": "Archivo y bibliotecas",
    "settings.archive.name": "Archivo de fuentes",
    "settings.archive.desc": "Las fuentes se guardan en este archivo JSON de la bóveda, así se sincronizan con todo lo demás.",
    "settings.archive.reload": "Recargar",
    "settings.archive.reloaded": "Archivo recargado.",
    "settings.folders.name": "Carpetas de fuentes",
    "settings.folders.desc": "Los PDF y archivos de Word de estas carpetas se leen para reconocer los pasajes copiados, y cada carpeta se convierte en una biblioteca. Una por línea.",
    "settings.folders.add": "Añadir una carpeta",
    "settings.folders.create": "Crear las bibliotecas",
    "settings.exclude.name": "Carpetas excluidas",
    "settings.exclude.desc": "No se convierten en bibliotecas ni se leen. Una por línea.",
    "settings.autoAdd.name": "Añadir las fuentes nuevas automáticamente",
    "settings.autoAdd.desc": "Un archivo colocado en una carpeta de fuentes entra en la biblioteca de esa carpeta, o en «{inbox}».",
    "settings.mobile.name": "Leer los documentos también en el móvil",
    "settings.mobile.desc": "Sirve para reconocer pasajes copiados de PDF abiertos fuera de Obsidian; en el móvil gasta batería.",
    "settings.indexed.name": "Documentos leídos",
    "settings.indexed.progress": "En curso: {done}/{total}",
    "settings.indexed.count.one": "{n} documento en el índice de este dispositivo.",
    "settings.indexed.count.other": "{n} documentos en el índice de este dispositivo.",
    "settings.indexed.rebuild": "Releer todo",
    "settings.h.web": "Páginas web",
    "settings.web.name": "Abrir las páginas web dentro de Obsidian",
    "settings.web.on": "El complemento principal «Web viewer» está activado: las páginas se abren junto a la nota, con el botón «Citar esto».",
    "settings.web.off": "El complemento principal «Web viewer» está desactivado: las páginas se abren en el navegador predeterminado. Actívalo en Ajustes → Complementos principales para leerlas dentro de Obsidian.",
    "settings.pickFolder": "Elige una carpeta…",
  },
  fr: {
    "settings.language.name": "Langue de l'interface",
    "settings.language.desc": "Langue des menus et des messages du module. Le nom des commandes change au prochain démarrage d'Obsidian.",
    "settings.language.auto": "Comme Obsidian ({name})",
    "settings.h.style": "Style",
    "settings.style.name": "Style de citation",
    "settings.style.desc": "Si vous le changez, toutes les citations, notes et bibliographies se mettent à jour automatiquement.",
    "settings.style.more": "Plus de styles…",
    "settings.noteStyle.name": "Style des notes de bas de page",
    "settings.noteStyle.desc": "Pour les sources placées en note même avec un style auteur-date (voir les règles par type de source ci-dessous).",
    "settings.locale.name": "Langue des citations",
    "settings.locale.desc": "Langue de mots comme « et », « sous la direction de », « consulté le » et des noms des mois.",
    "settings.locale.auto": "Comme l'interface ({name})",
    "settings.locale.unavailable": "Cette langue n'est pas encore disponible : la première fois, une connexion internet est nécessaire.",
    "settings.edit.name": "Modifier le style",
    "settings.edit.desc": "Collez un style CSL ou retouchez une copie du style actuel.",
    "settings.edit.button": "Ouvrir l'éditeur",
    "settings.userStyle.desc": "Style ajouté ({file})",
    "settings.userStyle.edit": "Modifier une copie",
    "settings.userStyle.inUse": "C'est le style utilisé : choisissez-en d'abord un autre.",
    "settings.stylesFolder.name": "Dossier des styles ajoutés",
    "settings.stylesFolder.desc": "Les styles téléchargés ou créés par vous sont enregistrés ici en fichiers .csl. Laissez vide pour les garder dans le dossier du module ; choisissez un dossier du coffre pour les synchroniser avec vos notes.",
    "settings.h.tweaks": "Ajustements du style",
    "settings.tweak.and": "« et » au lieu de « & » entre les auteurs",
    "settings.tweak.serial": "Pas de virgule avant le dernier auteur",
    "settings.tweak.etAl.name": "« et al. » à partir de combien d'auteurs",
    "settings.tweak.etAl.desc": "0 = comme le prévoit le style.",
    "settings.h.rules": "Règles par type de source",
    "settings.rules.desc": "Où va la citation (dans le texte ou en note de bas de page) et si la source figure dans la bibliographie. Avec un style à notes, toutes les citations vont en note.",
    "settings.rules.text": "Dans le texte",
    "settings.rules.note": "En note",
    "settings.rules.bib": "Dans la bibliographie",
    "settings.rules.noBib": "Hors de la bibliographie",
    "settings.h.notes": "Dans les notes",
    "settings.autocomplete.name": "Suggestions après @",
    "settings.autocomplete.desc": "Taper [@ ou @ affiche la liste des sources.",
    "settings.block.name": "Notes et bibliographie à la fin de chaque note",
    "settings.block.desc": "À la fin de chaque note contenant des citations, le module écrit et tient à jour un encadré avec les notes numérotées et la bibliographie de la note.",
    "settings.blockTitle.name": "Titre de l'encadré",
    "settings.blockTitle.desc": "Laissez vide pour le titre par défaut dans la langue des citations.",
    "settings.h.paste": "Collage intelligent",
    "settings.paste.name": "Ajouter la citation lors du collage",
    "settings.paste.desc": "Texte copié depuis un site web, un PDF ou un fichier Word de vos sources. {keys} colle sans la citation.",
    "settings.minWords.name": "Nombre minimal de mots",
    "settings.minWords.desc": "Un texte plus court est collé normalement (noms, chiffres, mots isolés).",
    "settings.quotes.name": "Guillemets",
    "settings.quotes.auto": "Selon la langue des citations",
    "settings.blockQuote.name": "Citation en bloc à partir de",
    "settings.blockQuote.desc": "À partir de combien de mots le texte devient un bloc en retrait sans guillemets (APA : 40).",
    "settings.askMissing.name": "Demander les données manquantes",
    "settings.askMissing.desc": "S'il manque le titre ou l'auteur d'une page web, ouvrir la fiche pour les compléter.",
    "settings.confirmPage.name": "Demander la page imprimée",
    "settings.confirmPage.desc": "La première fois que vous citez un PDF sans numéros de page reconnaissables, demander le numéro imprimé et mémoriser l'écart.",
    "settings.pasteExclude.name": "Dossiers sans collage intelligent",
    "settings.pasteExclude.desc": "Un par ligne. Le dossier des modèles est toujours exclu.",
    "settings.sites.name": "Sites à ne pas citer",
    "settings.sites.desc": "Le texte de ces sites est collé normalement (assistants d'IA, traducteurs, messagerie…). Un par ligne.",
    "settings.h.archive": "Archive et bibliothèques",
    "settings.archive.name": "Fichier de l'archive",
    "settings.archive.desc": "Les sources sont conservées dans ce fichier JSON du coffre, synchronisé avec tout le reste.",
    "settings.archive.reload": "Recharger",
    "settings.archive.reloaded": "Archive rechargée.",
    "settings.folders.name": "Dossiers de sources",
    "settings.folders.desc": "Les PDF et fichiers Word de ces dossiers sont lus pour reconnaître les passages copiés, et chaque dossier devient une bibliothèque. Un par ligne.",
    "settings.folders.add": "Ajouter un dossier",
    "settings.folders.create": "Créer les bibliothèques",
    "settings.exclude.name": "Dossiers exclus",
    "settings.exclude.desc": "Ils ne deviennent pas des bibliothèques et ne sont pas lus. Un par ligne.",
    "settings.autoAdd.name": "Ajouter automatiquement les nouvelles sources",
    "settings.autoAdd.desc": "Un fichier placé dans un dossier de sources rejoint la bibliothèque de ce dossier, ou « {inbox} ».",
    "settings.mobile.name": "Lire les documents aussi sur mobile",
    "settings.mobile.desc": "Sert à reconnaître les passages copiés de PDF ouverts hors d'Obsidian ; sur un téléphone, cela consomme de la batterie.",
    "settings.indexed.name": "Documents lus",
    "settings.indexed.progress": "En cours : {done}/{total}",
    "settings.indexed.count.one": "{n} document dans l'index de cet appareil.",
    "settings.indexed.count.other": "{n} documents dans l'index de cet appareil.",
    "settings.indexed.rebuild": "Tout relire",
    "settings.h.web": "Pages web",
    "settings.web.name": "Ouvrir les pages web dans Obsidian",
    "settings.web.on": "Le module principal « Web viewer » est activé : les pages s'ouvrent à côté de la note, avec le bouton « Citer ceci ».",
    "settings.web.off": "Le module principal « Web viewer » est désactivé : les pages s'ouvrent dans le navigateur par défaut. Activez-le dans Paramètres → Modules principaux pour les lire dans Obsidian.",
    "settings.pickFolder": "Choisissez un dossier…",
  },
  de: {
    "settings.language.name": "Sprache der Oberfläche",
    "settings.language.desc": "Sprache der Menüs und Meldungen des Plugins. Die Befehlsnamen ändern sich beim nächsten Start von Obsidian.",
    "settings.language.auto": "Wie Obsidian ({name})",
    "settings.h.style": "Stil",
    "settings.style.name": "Zitierstil",
    "settings.style.desc": "Wenn du ihn änderst, werden alle Zitationen, Fußnoten und Literaturverzeichnisse automatisch aktualisiert.",
    "settings.style.more": "Weitere Stile …",
    "settings.noteStyle.name": "Stil der Fußnoten",
    "settings.noteStyle.desc": "Für Quellen, die auch bei einem Autor-Jahr-Stil in eine Fußnote kommen (siehe die Regeln nach Quellentyp weiter unten).",
    "settings.locale.name": "Sprache der Zitationen",
    "settings.locale.desc": "Sprache von Wörtern wie „und“, „hrsg. von“, „abgerufen am“ und der Monatsnamen.",
    "settings.locale.auto": "Wie die Oberfläche ({name})",
    "settings.locale.unavailable": "Diese Sprache ist noch nicht verfügbar: Beim ersten Mal ist eine Internetverbindung nötig.",
    "settings.edit.name": "Stil bearbeiten",
    "settings.edit.desc": "Füge einen CSL-Stil ein oder passe eine Kopie des aktuellen an.",
    "settings.edit.button": "Editor öffnen",
    "settings.userStyle.desc": "Hinzugefügter Stil ({file})",
    "settings.userStyle.edit": "Kopie bearbeiten",
    "settings.userStyle.inUse": "Dieser Stil wird gerade verwendet: Wähle zuerst einen anderen.",
    "settings.stylesFolder.name": "Ordner für hinzugefügte Stile",
    "settings.stylesFolder.desc": "Heruntergeladene und eigene Stile werden hier als .csl-Dateien gespeichert. Leer lassen, um sie im Plugin-Ordner zu behalten; wähle einen Ordner im Tresor, um sie mit deinen Notizen zu synchronisieren.",
    "settings.h.tweaks": "Anpassungen am Stil",
    "settings.tweak.and": "„und“ statt „&“ zwischen den Autoren",
    "settings.tweak.serial": "Kein Komma vor dem letzten Autor",
    "settings.tweak.etAl.name": "„et al.“ ab wie vielen Autoren",
    "settings.tweak.etAl.desc": "0 = wie im Stil vorgesehen.",
    "settings.h.rules": "Regeln nach Quellentyp",
    "settings.rules.desc": "Wo die Zitation steht (im Text oder in einer Fußnote) und ob die Quelle ins Literaturverzeichnis kommt. Bei einem Fußnotenstil stehen alle Zitationen in Fußnoten.",
    "settings.rules.text": "Im Text",
    "settings.rules.note": "In einer Fußnote",
    "settings.rules.bib": "Im Literaturverzeichnis",
    "settings.rules.noBib": "Nicht im Literaturverzeichnis",
    "settings.h.notes": "In den Notizen",
    "settings.autocomplete.name": "Vorschläge nach @",
    "settings.autocomplete.desc": "Bei Eingabe von [@ oder @ erscheint die Liste der Quellen.",
    "settings.block.name": "Fußnoten und Literaturverzeichnis am Ende jeder Notiz",
    "settings.block.desc": "Am Ende jeder Notiz mit Zitationen schreibt das Plugin einen Kasten mit den nummerierten Fußnoten und dem Literaturverzeichnis der Notiz und hält ihn aktuell.",
    "settings.blockTitle.name": "Titel des Kastens",
    "settings.blockTitle.desc": "Leer lassen für den Standardtitel in der Sprache der Zitationen.",
    "settings.h.paste": "Intelligentes Einfügen",
    "settings.paste.name": "Beim Einfügen die Zitation ergänzen",
    "settings.paste.desc": "Text aus einer Website, einem PDF oder einer Word-Datei deiner Quellen. {keys} fügt ohne Zitation ein.",
    "settings.minWords.name": "Mindestanzahl an Wörtern",
    "settings.minWords.desc": "Kürzerer Text wird normal eingefügt (Namen, Zahlen, einzelne Wörter).",
    "settings.quotes.name": "Anführungszeichen",
    "settings.quotes.auto": "Nach der Sprache der Zitationen",
    "settings.blockQuote.name": "Blockzitat ab",
    "settings.blockQuote.desc": "Ab wie vielen Wörtern der Text zu einem eingerückten Block ohne Anführungszeichen wird (APA: 40).",
    "settings.askMissing.name": "Nach fehlenden Angaben fragen",
    "settings.askMissing.desc": "Fehlen bei einer Webseite Titel oder Autor, öffnet sich das Formular der Quelle zum Ergänzen.",
    "settings.confirmPage.name": "Nach der gedruckten Seitenzahl fragen",
    "settings.confirmPage.desc": "Beim ersten Zitieren eines PDFs ohne erkennbare Seitenzahlen nach der gedruckten Zahl fragen und den Unterschied merken.",
    "settings.pasteExclude.name": "Ordner ohne intelligentes Einfügen",
    "settings.pasteExclude.desc": "Einer pro Zeile. Der Vorlagenordner ist immer ausgeschlossen.",
    "settings.sites.name": "Nicht zu zitierende Websites",
    "settings.sites.desc": "Text von diesen Websites wird normal eingefügt (KI-Assistenten, Übersetzer, E-Mail …). Eine pro Zeile.",
    "settings.h.archive": "Archiv und Bibliotheken",
    "settings.archive.name": "Archivdatei",
    "settings.archive.desc": "Die Quellen liegen in dieser JSON-Datei im Tresor und werden so mit allem anderen synchronisiert.",
    "settings.archive.reload": "Neu laden",
    "settings.archive.reloaded": "Archiv neu geladen.",
    "settings.folders.name": "Quellordner",
    "settings.folders.desc": "Die PDFs und Word-Dateien in diesen Ordnern werden gelesen, um kopierte Passagen zu erkennen, und jeder Ordner wird zu einer Bibliothek. Einer pro Zeile.",
    "settings.folders.add": "Ordner hinzufügen",
    "settings.folders.create": "Bibliotheken erstellen",
    "settings.exclude.name": "Ausgeschlossene Ordner",
    "settings.exclude.desc": "Sie werden weder zu Bibliotheken noch gelesen. Einer pro Zeile.",
    "settings.autoAdd.name": "Neue Quellen automatisch hinzufügen",
    "settings.autoAdd.desc": "Eine Datei in einem Quellordner kommt in die Bibliothek dieses Ordners oder in „{inbox}“.",
    "settings.mobile.name": "Dokumente auch auf dem Smartphone lesen",
    "settings.mobile.desc": "Nötig, um Passagen aus PDFs zu erkennen, die außerhalb von Obsidian geöffnet sind; auf dem Smartphone kostet das Akku.",
    "settings.indexed.name": "Gelesene Dokumente",
    "settings.indexed.progress": "Läuft: {done}/{total}",
    "settings.indexed.count.one": "{n} Dokument im Index dieses Geräts.",
    "settings.indexed.count.other": "{n} Dokumente im Index dieses Geräts.",
    "settings.indexed.rebuild": "Alles neu lesen",
    "settings.h.web": "Webseiten",
    "settings.web.name": "Webseiten in Obsidian öffnen",
    "settings.web.on": "Das Kern-Plugin „Web viewer“ ist aktiv: Seiten öffnen sich neben der Notiz, mit der Schaltfläche „Dies zitieren“.",
    "settings.web.off": "Das Kern-Plugin „Web viewer“ ist aus: Seiten öffnen sich im Standardbrowser. Aktiviere es unter Einstellungen → Kern-Plugins, um sie in Obsidian zu lesen.",
    "settings.pickFolder": "Ordner wählen …",
  },
});

// Picks a folder of the vault.
class FolderPickModal extends FuzzySuggestModal {
  constructor(app, onChoose) {
    super(app);
    this.onChoose = onChoose;
    this.setPlaceholder(t("settings.pickFolder"));
  }
  getItems() {
    return this.app.vault.getAllLoadedFiles()
      .filter((f) => f instanceof TFolder && !f.isRoot())
      .map((f) => f.path)
      .sort((a, b) => a.localeCompare(b));
  }
  getItemText(path) { return path; }
  onChooseItem(path) { this.onChoose(path); }
}

class BibliographySettingTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display() {
    const p = this.plugin, s = p.settings;
    const c = this.containerEl;
    c.empty();
    c.addClass("cit-settings");
    const save = async (opts) => { await p.saveSettings(opts); };
    const lines = (arr) => (arr || []).join("\n");
    const unlines = (v) => v.split("\n").map((x) => x.trim()).filter(Boolean);

    new Setting(c).setName(t("settings.language.name")).setDesc(t("settings.language.desc"))
      .addDropdown((d) => {
        d.addOption("auto", t("settings.language.auto", { name: LANGUAGES[resolveLanguage("auto")] }));
        for (const [code, name] of Object.entries(LANGUAGES)) d.addOption(code, name);
        d.setValue(s.language || "auto");
        d.onChange(async (v) => {
          s.language = v;
          await p.saveData(s);
          await p.applyLanguage();
          this.display();
        });
      });

    // ── style ──
    new Setting(c).setName(t("settings.h.style")).setHeading();
    new Setting(c).setName(t("settings.style.name")).setDesc(t("settings.style.desc"))
      .addDropdown((d) => {
        for (const st of p.styles.list()) if (st.id !== "builtin/notes-web") d.addOption(st.id, st.title);
        d.setValue(s.style);
        d.onChange(async (v) => { await p.setStyle(v); });
      })
      .addButton((b) => b.setButtonText(t("settings.style.more")).onClick(() => p.openStyleCatalog()));
    new Setting(c).setName(t("settings.noteStyle.name")).setDesc(t("settings.noteStyle.desc"))
      .addDropdown((d) => {
        for (const st of p.styles.list()) if (st.cls === "note") d.addOption(st.id, st.title);
        d.setValue(s.noteStyle);
        d.onChange(async (v) => { s.noteStyle = v; await save({ format: true }); });
      });
    new Setting(c).setName(t("settings.locale.name")).setDesc(t("settings.locale.desc"))
      .addDropdown((d) => {
        d.addOption("auto", t("settings.locale.auto", { name: languageName(CSL_LOCALE_FOR[LANG]) }));
        const codes = LOCALE_CHOICES.slice();
        if (s.locale && s.locale !== "auto" && !codes.includes(s.locale)) codes.push(s.locale);
        for (const code of codes) d.addOption(code, languageName(code));
        d.setValue(s.locale || "auto");
        d.onChange(async (v) => {
          const before = s.locale;
          s.locale = v;
          if (!(await p.styles.ensureLocale(p.cslLocale()))) {
            s.locale = before;
            d.setValue(before || "auto");
            notify(t("settings.locale.unavailable"));
            return;
          }
          await save({ format: true });
        });
      });
    new Setting(c).setName(t("settings.edit.name")).setDesc(t("settings.edit.desc"))
      .addButton((b) => b.setButtonText(t("settings.edit.button")).onClick(() => p.openCslEditor()));
    for (const st of p.styles.list().filter((x) => !x.builtin)) {
      new Setting(c).setName(st.title || st.id).setDesc(t("settings.userStyle.desc", { file: `${st.id.replace(/^user\//, "")}.csl` }))
        .addExtraButton((b) => b.setIcon("pencil").setTooltip(t("settings.userStyle.edit")).onClick(() => p.openCslEditor(st.id)))
        .addExtraButton((b) => b.setIcon("trash").setTooltip(t("common.delete")).onClick(async () => {
          if (st.id === s.style || st.id === s.noteStyle) { notify(t("settings.userStyle.inUse")); return; }
          await p.styles.deleteUserStyle(st.id);
          this.display();
        }));
    }
    new Setting(c).setName(t("settings.stylesFolder.name")).setDesc(t("settings.stylesFolder.desc"))
      .addText((tx) => {
        tx.setPlaceholder(`${p.manifest.dir}/styles`).setValue(s.stylesFolder || "");
        tx.inputEl.addEventListener("change", async () => {
          s.stylesFolder = tx.getValue().trim() ? normalizePath(tx.getValue().trim()) : "";
          await save();
          await p.styles.scan();
          this.display();
        });
      });

    new Setting(c).setName(t("settings.h.tweaks")).setHeading();
    new Setting(c).setName(t("settings.tweak.and"))
      .addToggle((tg) => tg.setValue(!!s.tweaks.andText).onChange(async (v) => { s.tweaks.andText = v; await save({ format: true }); }));
    new Setting(c).setName(t("settings.tweak.serial"))
      .addToggle((tg) => tg.setValue(!!s.tweaks.noSerialComma).onChange(async (v) => { s.tweaks.noSerialComma = v; await save({ format: true }); }));
    new Setting(c).setName(t("settings.tweak.etAl.name")).setDesc(t("settings.tweak.etAl.desc"))
      .addText((tx) => tx.setValue(String(s.tweaks.etAlMin || 0)).onChange(async (v) => {
        s.tweaks.etAlMin = Math.max(0, parseInt(v, 10) || 0);
        await save({ format: true });
      }));

    new Setting(c).setName(t("settings.h.rules")).setHeading();
    c.createEl("p", { cls: "setting-item-description", text: t("settings.rules.desc") });
    for (const type of RULE_TYPES) {
      const r = s.typeRules[type] || { place: "text", bib: true };
      new Setting(c).setName(typeLabel(type))
        .addDropdown((d) => d.addOption("text", t("settings.rules.text")).addOption("note", t("settings.rules.note"))
          .setValue(r.place || "text").onChange(async (v) => {
            s.typeRules[type] = { ...(s.typeRules[type] || { bib: true }), place: v };
            await save({ format: true });
          }))
        .addDropdown((d) => d.addOption("yes", t("settings.rules.bib")).addOption("no", t("settings.rules.noBib"))
          .setValue(r.bib === false ? "no" : "yes").onChange(async (v) => {
            s.typeRules[type] = { ...(s.typeRules[type] || { place: "text" }), bib: v === "yes" };
            await save({ format: true });
          }));
    }

    // ── in the notes ──
    new Setting(c).setName(t("settings.h.notes")).setHeading();
    new Setting(c).setName(t("settings.autocomplete.name")).setDesc(t("settings.autocomplete.desc"))
      .addToggle((tg) => tg.setValue(s.autocomplete).onChange(async (v) => { s.autocomplete = v; await save(); }));
    new Setting(c).setName(t("settings.block.name")).setDesc(t("settings.block.desc"))
      .addToggle((tg) => tg.setValue(s.writeBlock).onChange(async (v) => { s.writeBlock = v; await save(); if (v) p.refreshAllNotes(false); }));
    new Setting(c).setName(t("settings.blockTitle.name")).setDesc(t("settings.blockTitle.desc"))
      .addText((tx) => {
        tx.setPlaceholder(td("block.title")).setValue(s.blockTitle || "");
        tx.inputEl.addEventListener("change", async () => { s.blockTitle = tx.getValue().trim(); await save({ format: true }); });
      });

    // ── smart paste ──
    new Setting(c).setName(t("settings.h.paste")).setHeading();
    new Setting(c).setName(t("settings.paste.name"))
      .setDesc(t("settings.paste.desc", { keys: Platform.isMacOS ? "⌘⇧V" : "Ctrl+Shift+V" }))
      .addToggle((tg) => tg.setValue(s.pasteMagic).onChange(async (v) => { s.pasteMagic = v; await save(); }));
    new Setting(c).setName(t("settings.minWords.name")).setDesc(t("settings.minWords.desc"))
      .addText((tx) => tx.setValue(String(s.minWords)).onChange(async (v) => { s.minWords = Math.max(1, parseInt(v, 10) || 4); await save(); }));
    new Setting(c).setName(t("settings.quotes.name"))
      .addDropdown((d) => {
        d.addOption("auto", t("settings.quotes.auto"));
        for (const [k, sample] of Object.entries(QUOTE_SAMPLES)) d.addOption(k, sample);
        d.setValue(s.quoteMarks || "auto");
        d.onChange(async (v) => { s.quoteMarks = v; await save(); });
      });
    new Setting(c).setName(t("settings.blockQuote.name")).setDesc(t("settings.blockQuote.desc"))
      .addText((tx) => tx.setValue(String(s.blockQuoteWords)).onChange(async (v) => { s.blockQuoteWords = Math.max(5, parseInt(v, 10) || 40); await save(); }));
    new Setting(c).setName(t("settings.askMissing.name")).setDesc(t("settings.askMissing.desc"))
      .addToggle((tg) => tg.setValue(s.askMissing).onChange(async (v) => { s.askMissing = v; await save(); }));
    new Setting(c).setName(t("settings.confirmPage.name")).setDesc(t("settings.confirmPage.desc"))
      .addToggle((tg) => tg.setValue(s.confirmPage).onChange(async (v) => { s.confirmPage = v; await save(); }));
    new Setting(c).setName(t("settings.pasteExclude.name")).setDesc(t("settings.pasteExclude.desc"))
      .addTextArea((ta) => { ta.inputEl.addClass("cit-folder-list"); ta.setValue(lines(s.pasteExclude)); ta.onChange(async (v) => { s.pasteExclude = unlines(v); await save(); }); });
    new Setting(c).setName(t("settings.sites.name")).setDesc(t("settings.sites.desc"))
      .addTextArea((ta) => { ta.setValue(lines(s.ignoreSites)); ta.inputEl.rows = 6; ta.onChange(async (v) => { s.ignoreSites = unlines(v); await save(); }); });

    // ── archive and libraries ──
    new Setting(c).setName(t("settings.h.archive")).setHeading();
    new Setting(c).setName(t("settings.archive.name")).setDesc(t("settings.archive.desc"))
      .addText((tx) => {
        tx.setPlaceholder(DEFAULT_SETTINGS.archivePath).setValue(s.archivePath);
        tx.inputEl.addEventListener("change", async () => {
          s.archivePath = normalizePath(tx.getValue().trim() || DEFAULT_SETTINGS.archivePath);
          await save();
          await p.archive.load();
        });
      })
      .addButton((b) => b.setButtonText(t("settings.archive.reload")).onClick(async () => {
        await p.archive.load();
        notify(t("settings.archive.reloaded"));
      }));
    let foldersArea = null;
    new Setting(c).setName(t("settings.folders.name")).setDesc(t("settings.folders.desc"))
      .addTextArea((ta) => {
        foldersArea = ta;
        ta.inputEl.addClass("cit-folder-list");
        ta.setValue(lines(s.sourceFolders));
        ta.onChange(async (v) => { s.sourceFolders = unlines(v); await save(); });
      });
    // The buttons go on a row of their own, so that the list of folders keeps the width of a normal text area.
    new Setting(c)
      .addButton((b) => b.setButtonText(t("settings.folders.add")).onClick(() => {
        new FolderPickModal(this.app, async (path) => {
          await p.addSourceFolder(path);
          if (foldersArea) foldersArea.setValue(lines(s.sourceFolders));
        }).open();
      }))
      .addButton((b) => b.setButtonText(t("settings.folders.create")).onClick(() => p.importFolders(true)));
    new Setting(c).setName(t("settings.exclude.name")).setDesc(t("settings.exclude.desc"))
      .addTextArea((ta) => { ta.inputEl.addClass("cit-folder-list"); ta.setValue(lines(s.libraryExclude)); ta.onChange(async (v) => { s.libraryExclude = unlines(v); await save(); }); });
    const inbox = p.archive.libraries.find((l) => l.inbox);
    new Setting(c).setName(t("settings.autoAdd.name")).setDesc(t("settings.autoAdd.desc", { inbox: inbox ? inbox.name : t("library.inbox") }))
      .addToggle((tg) => tg.setValue(s.autoAddNewFiles).onChange(async (v) => { s.autoAddNewFiles = v; await save(); }));
    new Setting(c).setName(t("settings.mobile.name")).setDesc(t("settings.mobile.desc"))
      .addToggle((tg) => tg.setValue(s.indexOnMobile).onChange(async (v) => { s.indexOnMobile = v; await save(); }));
    const st = p.index.status;
    new Setting(c).setName(t("settings.indexed.name"))
      .setDesc(st.current ? t("settings.indexed.progress", { done: st.done, total: st.total }) : tn("settings.indexed.count", p.index.docs.size))
      .addButton((b) => b.setButtonText(t("settings.indexed.rebuild")).onClick(() => p.rebuildIndex()));

    // ── web pages ──
    new Setting(c).setName(t("settings.h.web")).setHeading();
    new Setting(c).setName(t("settings.web.name")).setDesc(p.webviewerEnabled() ? t("settings.web.on") : t("settings.web.off"))
      .addToggle((tg) => tg.setValue(s.webInObsidian).onChange(async (v) => { s.webInObsidian = v; await save(); }));
  }
}
