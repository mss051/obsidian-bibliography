// ───────────────────────────── dialogs ─────────────────────────────

addStrings({
  en: {
    "modal.pickLibrary": "Choose a library…",
    "modal.topLevel": "(top level)",
    "modal.pickFile": "Choose a file from the vault…",
    "modal.sourceNewTitle": "New source",
    "modal.sourceTitle": "Source details",
    "modal.sourceVerify": "These details were filled in automatically: check them against the original document, then save.",
    "modal.fetchName": "Fetch the details",
    "modal.fetchDesc": "From a DOI, ISBN or web address: fills in the fields below.",
    "modal.fetchButton": "Fetch",
    "modal.searching": "Searching…",
    "modal.notFound": "Not found: {error}",
    "modal.sourceType": "Source type",
    "modal.people": "Authors, editors, translators",
    "modal.orgNamePlaceholder": "Name of the organization (e.g. Eurostat)",
    "modal.personNamePlaceholder": "Last name, First name",
    "modal.isOrg": "It is an organization (company, ministry, newspaper…)",
    "modal.remove": "Remove",
    "modal.addPerson": "Add a person",
    "modal.addOrg": "Add an organization",
    "modal.data": "Details",
    "modal.accessedPlaceholder": "e.g. 2026-12-06 (today if empty)",
    "modal.issuedPlaceholder": "e.g. 2005 · 2026-03-14 · March 2026 · n.d.",
    "modal.advanced": "Key, linked files and pages",
    "modal.key": "Key",
    "modal.keyDesc": "What you write in your notes: [@key]. If you change it, the plugin updates it in every note.",
    "modal.keyPlaceholder": "created automatically",
    "modal.file": "File",
    "modal.unlink": "Unlink",
    "modal.linkFile": "Link a file from the vault",
    "modal.linkFileDesc": "PDF, Word file, note… It opens from the Libraries panel.",
    "modal.choose": "Choose…",
    "modal.readingNote": "Reading note",
    "modal.readingNoteDesc": "The note with your own notes on this source.",
    "modal.notePath": "path of the note",
    "modal.pageOffset": "Difference between PDF pages and printed pages",
    "modal.pageOffsetDesc": "Printed page = PDF page + this number (e.g. -12). Empty: ask the first time.",
    "modal.previewNote": "In a footnote:",
    "modal.previewText": "In the text:",
    "modal.previewBib": "In the bibliography:",
    "modal.previewNoBib": "Not in the bibliography (rule for this source type).",
    "modal.previewMissing": "Missing: {fields}",
    "modal.previewError": "Preview not available: {error}",
    "modal.needTitleOrAuthor": "Enter at least the title or the author.",
    "modal.citePlaceholder": "Search for the source to cite: author, title, year… (or paste a DOI, an ISBN, a web address)",
    "modal.instrCite": "cite",
    "modal.instrCitePage": "cite with a page",
    "modal.instrClose": "close",
    "modal.noSourceFound": "No source found.",
    "modal.addAndCite": "Add and cite: {what}",
    "modal.addAndCiteHint": "fetches the details and creates the source",
    "modal.addSourceTitle": "Add a source",
    "modal.addSourceIntro": "Paste the address of the web page, the DOI of an article or the ISBN of a book: the plugin fetches the details and lets you check them before saving.",
    "modal.addSourceField": "DOI, ISBN or web address",
    "modal.manualEntry": "Enter the details by hand",
    "modal.pageTitle": "Which page is it?",
    "modal.pageIntro": "“{name}”: in the PDF you are on page {page}. Citations need the number printed on the page, which is often different (cover, table of contents…).",
    "modal.printedPage": "Number printed on the page",
    "modal.pageRemember": "Applies to the whole document",
    "modal.pageRememberDesc": "The plugin remembers the difference and does not ask again for this PDF (you can change it in the source details).",
    "modal.usePdfPage": "Use the PDF page",
    "modal.confirm": "Confirm",
    "modal.pickStyle": "Choose the citation style…",
    "modal.styleCatalogItem": "Search the catalog for more styles (over 10,000)…",
    "modal.styleEditorItem": "Edit or paste a CSL style…",
    "modal.formatAuthorDate": "author-date",
    "modal.formatNumeric": "numeric",
    "modal.formatNote": "notes",
    "modal.formatLabel": "labels",
    "modal.formatAuthor": "author",
    "modal.catalogPlaceholder": "Search the Zotero styles (e.g. Chicago, Harvard, Nature, ISO 690)…",
    "modal.catalogLoading": "Loading the style catalog…",
    "modal.noStyleFound": "No style found.",
    "modal.catalogError": "Could not load the catalog: {error}",
    "modal.dependentStyle": "based on another style",
    "modal.downloadingStyle": "Downloading the style “{title}”…",
    "modal.styleSet": "Style set: {title}",
    "modal.error": "Error: {error}",
    "modal.cslTitle": "Custom CSL style",
    "modal.cslIntro": "Paste a CSL style here (for example one made with the visual editor at editor.citationstyles.org) or adjust a copy of the current style. The name of the style is the one inside <title>.",
    "modal.cslFileName": "File name",
    "modal.cslFilePlaceholder": "my-style",
    "modal.cslTestLabel": "Test with some sources from the archive:",
    "modal.cslBroken": "The style does not work: {error}",
    "modal.cslTest": "Test",
    "modal.cslSaveUse": "Save and use",
    "modal.cslDefaultName": "style",
    "modal.cslSaved": "Style saved and set: {title}",
    "modal.bibTitle": "Copy the bibliography",
    "modal.wordFromVault": "A Word file from the vault…",
    "modal.wordFromComputer": "A Word file from the computer…",
    "modal.wordNoCitations": "No citations pasted by the plugin were found in “{name}”.",
    "modal.wordOlderFields": "The citations in “{name}” were copied to Word with Bibliography 1.0.3 or earlier, and can no longer be read back. Copy the text from Obsidian to Word again.",
    "modal.wordRestored.one": "{n} source restored from the Word file into the “{library}” library.",
    "modal.wordRestored.other": "{n} sources restored from the Word file into the “{library}” library.",
    "modal.wordReadError": "Cannot read the Word file: {error}",
    "modal.bibScope": "Which sources",
    "modal.bibScopeNoteNamed": "This note ({name})",
    "modal.bibScopeNote": "This note",
    "modal.bibScopeFolder": "All the notes in a folder",
    "modal.bibScopeLibrary": "A library",
    "modal.bibScopeAll": "The whole archive",
    "modal.bibScopeWordNamed": "The citations in the Word file “{name}”",
    "modal.bibScopeWord": "The citations in a Word file…",
    "modal.folder": "Folder",
    "modal.library": "Library",
    "modal.bibFormat": "Format",
    "modal.formatWord": "For Word (italics and hanging indent)",
    "modal.formatText": "Plain text",
    "modal.formatMarkdown": "Markdown (for a note)",
    "modal.bibNoEntries": "No entries: these sources only go in footnotes (rule for their source type).",
    "modal.bibNoSources": "No sources cited.",
    "modal.bibEntries.one": "{n} entry in the style “{style}”.",
    "modal.bibEntries.other": "{n} entries in the style “{style}”.",
    "modal.bibSkipped.one": "{n} source left out because it only goes in footnotes.",
    "modal.bibSkipped.other": "{n} sources left out because they only go in footnotes.",
  },
  it: {
    "modal.pickLibrary": "Scegli una libreria…",
    "modal.topLevel": "(primo livello)",
    "modal.pickFile": "Scegli un file del vault…",
    "modal.sourceNewTitle": "Nuova fonte",
    "modal.sourceTitle": "Dati della fonte",
    "modal.sourceVerify": "Questi dati sono stati ricavati in automatico: controllali sul documento originale e poi salva.",
    "modal.fetchName": "Recupera i dati",
    "modal.fetchDesc": "Da DOI, ISBN o indirizzo web: riempie i campi qui sotto.",
    "modal.fetchButton": "Recupera",
    "modal.searching": "Cerco…",
    "modal.notFound": "Non trovato: {error}",
    "modal.sourceType": "Tipo di fonte",
    "modal.people": "Autori, curatori, traduttori",
    "modal.orgNamePlaceholder": "Nome dell'ente (es. Eurostat)",
    "modal.personNamePlaceholder": "Cognome, Nome",
    "modal.isOrg": "È un ente (organizzazione, ministero, giornale…)",
    "modal.remove": "Togli",
    "modal.addPerson": "Aggiungi persona",
    "modal.addOrg": "Aggiungi ente",
    "modal.data": "Dati",
    "modal.accessedPlaceholder": "es. 6/12/2026 (oggi se vuoto)",
    "modal.issuedPlaceholder": "es. 2005 · 14/03/2026 · marzo 2026 · s.d.",
    "modal.advanced": "Chiave, file collegati e pagine",
    "modal.key": "Chiave",
    "modal.keyDesc": "Quello che scrivi nelle note: [@chiave]. Se la cambi, il plugin la aggiorna in tutte le note.",
    "modal.keyPlaceholder": "generata in automatico",
    "modal.file": "File",
    "modal.unlink": "Scollega",
    "modal.linkFile": "Collega un file del vault",
    "modal.linkFileDesc": "PDF, Word, nota… Si apre dal pannello Librerie.",
    "modal.choose": "Scegli…",
    "modal.readingNote": "Scheda di lettura",
    "modal.readingNoteDesc": "Nota con i tuoi appunti su questa fonte.",
    "modal.notePath": "percorso della nota",
    "modal.pageOffset": "Differenza tra pagine del PDF e pagine stampate",
    "modal.pageOffsetDesc": "Pagina stampata = pagina del PDF + questo numero (es. -12). Vuoto: chiedi la prima volta.",
    "modal.previewNote": "In nota a piè di pagina:",
    "modal.previewText": "Nel testo:",
    "modal.previewBib": "In bibliografia:",
    "modal.previewNoBib": "Non va in bibliografia (regola per questo tipo di fonte).",
    "modal.previewMissing": "Mancano: {fields}",
    "modal.previewError": "Anteprima non disponibile: {error}",
    "modal.needTitleOrAuthor": "Scrivi almeno il titolo o l'autore.",
    "modal.citePlaceholder": "Cerca la fonte da citare: autore, titolo, anno… (o incolla un DOI, un ISBN, un indirizzo web)",
    "modal.instrCite": "cita",
    "modal.instrCitePage": "cita con la pagina",
    "modal.instrClose": "chiudi",
    "modal.noSourceFound": "Nessuna fonte trovata.",
    "modal.addAndCite": "Aggiungi e cita: {what}",
    "modal.addAndCiteHint": "recupera i dati e crea la fonte",
    "modal.addSourceTitle": "Aggiungi una fonte",
    "modal.addSourceIntro": "Incolla l'indirizzo della pagina web, il DOI di un articolo o l'ISBN di un libro: il plugin recupera i dati e ti fa controllare la scheda prima di salvarla.",
    "modal.addSourceField": "DOI, ISBN o indirizzo",
    "modal.manualEntry": "Scrivi i dati a mano",
    "modal.pageTitle": "Che pagina è?",
    "modal.pageIntro": "«{name}»: nel PDF sei a pagina {page}. Nelle citazioni va il numero stampato sulla pagina, che spesso è diverso (copertina, indice…).",
    "modal.printedPage": "Numero stampato sulla pagina",
    "modal.pageRemember": "Vale per tutto il documento",
    "modal.pageRememberDesc": "Il plugin ricorda la differenza e non lo chiede più per questo PDF (la puoi cambiare nella scheda della fonte).",
    "modal.usePdfPage": "Usa la pagina del PDF",
    "modal.confirm": "Conferma",
    "modal.pickStyle": "Scegli lo stile delle citazioni…",
    "modal.styleCatalogItem": "Cerca altri stili nel catalogo (oltre 10.000)…",
    "modal.styleEditorItem": "Modifica o incolla uno stile CSL…",
    "modal.formatAuthorDate": "autore-anno",
    "modal.formatNumeric": "numerico",
    "modal.formatNote": "in nota",
    "modal.formatLabel": "etichette",
    "modal.formatAuthor": "autore",
    "modal.catalogPlaceholder": "Cerca tra gli stili di Zotero (es. Chicago, Harvard, Bocconi, Nature, ISO 690)…",
    "modal.catalogLoading": "Carico il catalogo degli stili…",
    "modal.noStyleFound": "Nessuno stile trovato.",
    "modal.catalogError": "Catalogo non raggiungibile: {error}",
    "modal.dependentStyle": "derivato da un altro stile",
    "modal.downloadingStyle": "Scarico lo stile «{title}»…",
    "modal.styleSet": "Stile impostato: {title}",
    "modal.error": "Errore: {error}",
    "modal.cslTitle": "Stile CSL personale",
    "modal.cslIntro": "Qui puoi incollare uno stile CSL (per esempio creato con l'editor visuale su editor.citationstyles.org) oppure ritoccare una copia dello stile attuale. Il nome dello stile è quello dentro <title>.",
    "modal.cslFileName": "Nome del file",
    "modal.cslFilePlaceholder": "mio-stile",
    "modal.cslTestLabel": "Prova con alcune fonti dell'archivio:",
    "modal.cslBroken": "Lo stile non funziona: {error}",
    "modal.cslTest": "Prova",
    "modal.cslSaveUse": "Salva e usa",
    "modal.cslDefaultName": "stile",
    "modal.cslSaved": "Stile salvato e impostato: {title}",
    "modal.bibTitle": "Copia la bibliografia",
    "modal.wordFromVault": "Un file Word del vault…",
    "modal.wordFromComputer": "Un file Word dal computer…",
    "modal.wordNoCitations": "Nel file «{name}» non ho trovato citazioni incollate dal plugin.",
    "modal.wordOlderFields": "Le citazioni di «{name}» sono state copiate in Word con Bibliography 1.0.3 o precedente e non si possono più rileggere. Copia di nuovo il testo da Obsidian a Word.",
    "modal.wordRestored.one": "{n} fonte ripristinata dal file Word nella libreria «{library}».",
    "modal.wordRestored.other": "{n} fonti ripristinate dal file Word nella libreria «{library}».",
    "modal.wordReadError": "Non riesco a leggere il file Word: {error}",
    "modal.bibScope": "Di quali fonti",
    "modal.bibScopeNoteNamed": "Questa nota ({name})",
    "modal.bibScopeNote": "Questa nota",
    "modal.bibScopeFolder": "Tutte le note di una cartella",
    "modal.bibScopeLibrary": "Una libreria",
    "modal.bibScopeAll": "Tutto l'archivio",
    "modal.bibScopeWordNamed": "Le citazioni nel file Word «{name}»",
    "modal.bibScopeWord": "Le citazioni in un file Word…",
    "modal.folder": "Cartella",
    "modal.library": "Libreria",
    "modal.bibFormat": "Formato",
    "modal.formatWord": "Per Word (corsivi e rientro sporgente)",
    "modal.formatText": "Testo semplice",
    "modal.formatMarkdown": "Markdown (per una nota)",
    "modal.bibNoEntries": "Nessuna voce: queste fonti vanno solo in nota (regola per il loro tipo di fonte).",
    "modal.bibNoSources": "Nessuna fonte citata.",
    "modal.bibEntries.one": "{n} voce con lo stile «{style}».",
    "modal.bibEntries.other": "{n} voci con lo stile «{style}».",
    "modal.bibSkipped.one": "{n} fonte esclusa perché va solo in nota.",
    "modal.bibSkipped.other": "{n} fonti escluse perché vanno solo in nota.",
  },
  es: {
    "modal.pickLibrary": "Elige una biblioteca…",
    "modal.topLevel": "(nivel superior)",
    "modal.pickFile": "Elige un archivo de la bóveda…",
    "modal.sourceNewTitle": "Nueva fuente",
    "modal.sourceTitle": "Datos de la fuente",
    "modal.sourceVerify": "Estos datos se han obtenido automáticamente: compruébalos con el documento original y luego guarda.",
    "modal.fetchName": "Obtener los datos",
    "modal.fetchDesc": "A partir de un DOI, un ISBN o una dirección web: rellena los campos de abajo.",
    "modal.fetchButton": "Obtener",
    "modal.searching": "Buscando…",
    "modal.notFound": "No encontrado: {error}",
    "modal.sourceType": "Tipo de fuente",
    "modal.people": "Autores, editores, traductores",
    "modal.orgNamePlaceholder": "Nombre de la entidad (p. ej., Eurostat)",
    "modal.personNamePlaceholder": "Apellidos, Nombre",
    "modal.isOrg": "Es una entidad (organización, ministerio, periódico…)",
    "modal.remove": "Quitar",
    "modal.addPerson": "Añadir persona",
    "modal.addOrg": "Añadir entidad",
    "modal.data": "Datos",
    "modal.accessedPlaceholder": "p. ej., 6/12/2026 (hoy si está vacío)",
    "modal.issuedPlaceholder": "p. ej., 2005 · 14/03/2026 · marzo 2026 · s.f.",
    "modal.advanced": "Clave, archivos vinculados y páginas",
    "modal.key": "Clave",
    "modal.keyDesc": "Lo que escribes en tus notas: [@clave]. Si la cambias, el complemento la actualiza en todas las notas.",
    "modal.keyPlaceholder": "generada automáticamente",
    "modal.file": "Archivo",
    "modal.unlink": "Desvincular",
    "modal.linkFile": "Vincular un archivo de la bóveda",
    "modal.linkFileDesc": "PDF, archivo de Word, nota… Se abre desde el panel de bibliotecas.",
    "modal.choose": "Elegir…",
    "modal.readingNote": "Ficha de lectura",
    "modal.readingNoteDesc": "Nota con tus apuntes sobre esta fuente.",
    "modal.notePath": "ruta de la nota",
    "modal.pageOffset": "Diferencia entre las páginas del PDF y las páginas impresas",
    "modal.pageOffsetDesc": "Página impresa = página del PDF + este número (p. ej., -12). Vacío: se pregunta la primera vez.",
    "modal.previewNote": "En nota al pie:",
    "modal.previewText": "En el texto:",
    "modal.previewBib": "En la bibliografía:",
    "modal.previewNoBib": "No va en la bibliografía (regla para este tipo de fuente).",
    "modal.previewMissing": "Faltan: {fields}",
    "modal.previewError": "Vista previa no disponible: {error}",
    "modal.needTitleOrAuthor": "Escribe al menos el título o el autor.",
    "modal.citePlaceholder": "Busca la fuente que quieres citar: autor, título, año… (o pega un DOI, un ISBN, una dirección web)",
    "modal.instrCite": "citar",
    "modal.instrCitePage": "citar con la página",
    "modal.instrClose": "cerrar",
    "modal.noSourceFound": "No se ha encontrado ninguna fuente.",
    "modal.addAndCite": "Añadir y citar: {what}",
    "modal.addAndCiteHint": "obtiene los datos y crea la fuente",
    "modal.addSourceTitle": "Añadir una fuente",
    "modal.addSourceIntro": "Pega la dirección de la página web, el DOI de un artículo o el ISBN de un libro: el complemento obtiene los datos y te deja revisarlos antes de guardarlos.",
    "modal.addSourceField": "DOI, ISBN o dirección web",
    "modal.manualEntry": "Escribir los datos a mano",
    "modal.pageTitle": "¿Qué página es?",
    "modal.pageIntro": "«{name}»: en el PDF estás en la página {page}. En las citas va el número impreso en la página, que a menudo es distinto (portada, índice…).",
    "modal.printedPage": "Número impreso en la página",
    "modal.pageRemember": "Vale para todo el documento",
    "modal.pageRememberDesc": "El complemento recuerda la diferencia y no vuelve a preguntar para este PDF (puedes cambiarla en los datos de la fuente).",
    "modal.usePdfPage": "Usar la página del PDF",
    "modal.confirm": "Confirmar",
    "modal.pickStyle": "Elige el estilo de citas…",
    "modal.styleCatalogItem": "Buscar más estilos en el catálogo (más de 10.000)…",
    "modal.styleEditorItem": "Editar o pegar un estilo CSL…",
    "modal.formatAuthorDate": "autor-fecha",
    "modal.formatNumeric": "numérico",
    "modal.formatNote": "en nota",
    "modal.formatLabel": "etiquetas",
    "modal.formatAuthor": "autor",
    "modal.catalogPlaceholder": "Busca entre los estilos de Zotero (p. ej., Chicago, Harvard, Nature, ISO 690)…",
    "modal.catalogLoading": "Cargando el catálogo de estilos…",
    "modal.noStyleFound": "No se ha encontrado ningún estilo.",
    "modal.catalogError": "No se pudo cargar el catálogo: {error}",
    "modal.dependentStyle": "basado en otro estilo",
    "modal.downloadingStyle": "Descargando el estilo «{title}»…",
    "modal.styleSet": "Estilo establecido: {title}",
    "modal.error": "Error: {error}",
    "modal.cslTitle": "Estilo CSL personalizado",
    "modal.cslIntro": "Aquí puedes pegar un estilo CSL (por ejemplo, creado con el editor visual de editor.citationstyles.org) o retocar una copia del estilo actual. El nombre del estilo es el que figura en <title>.",
    "modal.cslFileName": "Nombre del archivo",
    "modal.cslFilePlaceholder": "mi-estilo",
    "modal.cslTestLabel": "Prueba con algunas fuentes del archivo:",
    "modal.cslBroken": "El estilo no funciona: {error}",
    "modal.cslTest": "Probar",
    "modal.cslSaveUse": "Guardar y usar",
    "modal.cslDefaultName": "estilo",
    "modal.cslSaved": "Estilo guardado y establecido: {title}",
    "modal.bibTitle": "Copiar la bibliografía",
    "modal.wordFromVault": "Un archivo de Word de la bóveda…",
    "modal.wordFromComputer": "Un archivo de Word del ordenador…",
    "modal.wordNoCitations": "No se han encontrado citas pegadas por el complemento en «{name}».",
    "modal.wordOlderFields": "Las citas de «{name}» se copiaron a Word con Bibliography 1.0.3 o anterior y ya no se pueden leer. Vuelve a copiar el texto de Obsidian a Word.",
    "modal.wordRestored.one": "{n} fuente restaurada desde el archivo de Word en la biblioteca «{library}».",
    "modal.wordRestored.other": "{n} fuentes restauradas desde el archivo de Word en la biblioteca «{library}».",
    "modal.wordReadError": "No se puede leer el archivo de Word: {error}",
    "modal.bibScope": "De qué fuentes",
    "modal.bibScopeNoteNamed": "Esta nota ({name})",
    "modal.bibScopeNote": "Esta nota",
    "modal.bibScopeFolder": "Todas las notas de una carpeta",
    "modal.bibScopeLibrary": "Una biblioteca",
    "modal.bibScopeAll": "Todo el archivo",
    "modal.bibScopeWordNamed": "Las citas del archivo de Word «{name}»",
    "modal.bibScopeWord": "Las citas de un archivo de Word…",
    "modal.folder": "Carpeta",
    "modal.library": "Biblioteca",
    "modal.bibFormat": "Formato",
    "modal.formatWord": "Para Word (cursivas y sangría francesa)",
    "modal.formatText": "Texto sin formato",
    "modal.formatMarkdown": "Markdown (para una nota)",
    "modal.bibNoEntries": "Ninguna entrada: estas fuentes solo van en nota al pie (regla para su tipo de fuente).",
    "modal.bibNoSources": "Ninguna fuente citada.",
    "modal.bibEntries.one": "{n} entrada con el estilo «{style}».",
    "modal.bibEntries.other": "{n} entradas con el estilo «{style}».",
    "modal.bibSkipped.one": "{n} fuente excluida porque solo va en nota al pie.",
    "modal.bibSkipped.other": "{n} fuentes excluidas porque solo van en nota al pie.",
  },
  fr: {
    "modal.pickLibrary": "Choisissez une bibliothèque…",
    "modal.topLevel": "(premier niveau)",
    "modal.pickFile": "Choisissez un fichier du coffre…",
    "modal.sourceNewTitle": "Nouvelle source",
    "modal.sourceTitle": "Détails de la source",
    "modal.sourceVerify": "Ces données ont été obtenues automatiquement\u00a0: vérifiez-les sur le document original, puis enregistrez.",
    "modal.fetchName": "Récupérer les données",
    "modal.fetchDesc": "À partir d'un DOI, d'un ISBN ou d'une adresse web\u00a0: remplit les champs ci-dessous.",
    "modal.fetchButton": "Récupérer",
    "modal.searching": "Recherche…",
    "modal.notFound": "Introuvable\u00a0: {error}",
    "modal.sourceType": "Type de source",
    "modal.people": "Auteurs, directeurs de publication, traducteurs",
    "modal.orgNamePlaceholder": "Nom de l'organisme (p. ex. Eurostat)",
    "modal.personNamePlaceholder": "Nom, Prénom",
    "modal.isOrg": "C'est un organisme (organisation, ministère, journal…)",
    "modal.remove": "Retirer",
    "modal.addPerson": "Ajouter une personne",
    "modal.addOrg": "Ajouter un organisme",
    "modal.data": "Données",
    "modal.accessedPlaceholder": "p. ex. 6/12/2026 (aujourd'hui si vide)",
    "modal.issuedPlaceholder": "p. ex. 2005 · 14/03/2026 · mars 2026 · s.d.",
    "modal.advanced": "Clé, fichiers liés et pages",
    "modal.key": "Clé",
    "modal.keyDesc": "Ce que vous écrivez dans vos notes\u00a0: [@clé]. Si vous la modifiez, le module la met à jour dans toutes les notes.",
    "modal.keyPlaceholder": "générée automatiquement",
    "modal.file": "Fichier",
    "modal.unlink": "Délier",
    "modal.linkFile": "Lier un fichier du coffre",
    "modal.linkFileDesc": "PDF, fichier Word, note… Il s'ouvre depuis le panneau des bibliothèques.",
    "modal.choose": "Choisir…",
    "modal.readingNote": "Fiche de lecture",
    "modal.readingNoteDesc": "Note contenant vos remarques sur cette source.",
    "modal.notePath": "chemin de la note",
    "modal.pageOffset": "Écart entre les pages du PDF et les pages imprimées",
    "modal.pageOffsetDesc": "Page imprimée = page du PDF + ce nombre (p. ex. -12). Vide\u00a0: demander la première fois.",
    "modal.previewNote": "En note de bas de page\u00a0:",
    "modal.previewText": "Dans le texte\u00a0:",
    "modal.previewBib": "Dans la bibliographie\u00a0:",
    "modal.previewNoBib": "N'apparaît pas dans la bibliographie (règle pour ce type de source).",
    "modal.previewMissing": "Manquant\u00a0: {fields}",
    "modal.previewError": "Aperçu indisponible\u00a0: {error}",
    "modal.needTitleOrAuthor": "Indiquez au moins le titre ou l'auteur.",
    "modal.citePlaceholder": "Recherchez la source à citer\u00a0: auteur, titre, année… (ou collez un DOI, un ISBN, une adresse web)",
    "modal.instrCite": "citer",
    "modal.instrCitePage": "citer avec la page",
    "modal.instrClose": "fermer",
    "modal.noSourceFound": "Aucune source trouvée.",
    "modal.addAndCite": "Ajouter et citer\u00a0: {what}",
    "modal.addAndCiteHint": "récupère les données et crée la source",
    "modal.addSourceTitle": "Ajouter une source",
    "modal.addSourceIntro": "Collez l'adresse de la page web, le DOI d'un article ou l'ISBN d'un livre\u00a0: le module récupère les données et vous permet de les vérifier avant de les enregistrer.",
    "modal.addSourceField": "DOI, ISBN ou adresse web",
    "modal.manualEntry": "Saisir les données à la main",
    "modal.pageTitle": "De quelle page s'agit-il\u00a0?",
    "modal.pageIntro": "«\u00a0{name}\u00a0»\u00a0: dans le PDF, vous êtes à la page {page}. Les citations doivent indiquer le numéro imprimé sur la page, qui est souvent différent (couverture, sommaire…).",
    "modal.printedPage": "Numéro imprimé sur la page",
    "modal.pageRemember": "Valable pour tout le document",
    "modal.pageRememberDesc": "Le module mémorise l'écart et ne le demande plus pour ce PDF (vous pouvez le modifier dans les détails de la source).",
    "modal.usePdfPage": "Utiliser la page du PDF",
    "modal.confirm": "Confirmer",
    "modal.pickStyle": "Choisissez le style de citation…",
    "modal.styleCatalogItem": "Chercher d'autres styles dans le catalogue (plus de 10\u00a0000)…",
    "modal.styleEditorItem": "Modifier ou coller un style CSL…",
    "modal.formatAuthorDate": "auteur-date",
    "modal.formatNumeric": "numérique",
    "modal.formatNote": "en note",
    "modal.formatLabel": "étiquettes",
    "modal.formatAuthor": "auteur",
    "modal.catalogPlaceholder": "Cherchez parmi les styles de Zotero (p. ex. Chicago, Harvard, Nature, ISO 690)…",
    "modal.catalogLoading": "Chargement du catalogue des styles…",
    "modal.noStyleFound": "Aucun style trouvé.",
    "modal.catalogError": "Impossible de charger le catalogue\u00a0: {error}",
    "modal.dependentStyle": "dérivé d'un autre style",
    "modal.downloadingStyle": "Téléchargement du style «\u00a0{title}\u00a0»…",
    "modal.styleSet": "Style appliqué\u00a0: {title}",
    "modal.error": "Erreur\u00a0: {error}",
    "modal.cslTitle": "Style CSL personnalisé",
    "modal.cslIntro": "Vous pouvez coller ici un style CSL (par exemple créé avec l'éditeur visuel sur editor.citationstyles.org) ou retoucher une copie du style actuel. Le nom du style est celui indiqué dans <title>.",
    "modal.cslFileName": "Nom du fichier",
    "modal.cslFilePlaceholder": "mon-style",
    "modal.cslTestLabel": "Essai avec quelques sources de l'archive\u00a0:",
    "modal.cslBroken": "Le style ne fonctionne pas\u00a0: {error}",
    "modal.cslTest": "Tester",
    "modal.cslSaveUse": "Enregistrer et utiliser",
    "modal.cslDefaultName": "style",
    "modal.cslSaved": "Style enregistré et appliqué\u00a0: {title}",
    "modal.bibTitle": "Copier la bibliographie",
    "modal.wordFromVault": "Un fichier Word du coffre…",
    "modal.wordFromComputer": "Un fichier Word de l'ordinateur…",
    "modal.wordNoCitations": "Aucune citation collée par le module n'a été trouvée dans «\u00a0{name}\u00a0».",
    "modal.wordOlderFields": "Les citations de «\u00a0{name}\u00a0» ont été copiées dans Word avec Bibliography 1.0.3 ou antérieur et ne peuvent plus être relues. Copiez à nouveau le texte d'Obsidian vers Word.",
    "modal.wordRestored.one": "{n} source restaurée depuis le fichier Word dans la bibliothèque «\u00a0{library}\u00a0».",
    "modal.wordRestored.other": "{n} sources restaurées depuis le fichier Word dans la bibliothèque «\u00a0{library}\u00a0».",
    "modal.wordReadError": "Impossible de lire le fichier Word\u00a0: {error}",
    "modal.bibScope": "Quelles sources",
    "modal.bibScopeNoteNamed": "Cette note ({name})",
    "modal.bibScopeNote": "Cette note",
    "modal.bibScopeFolder": "Toutes les notes d'un dossier",
    "modal.bibScopeLibrary": "Une bibliothèque",
    "modal.bibScopeAll": "Toute l'archive",
    "modal.bibScopeWordNamed": "Les citations du fichier Word «\u00a0{name}\u00a0»",
    "modal.bibScopeWord": "Les citations d'un fichier Word…",
    "modal.folder": "Dossier",
    "modal.library": "Bibliothèque",
    "modal.bibFormat": "Format",
    "modal.formatWord": "Pour Word (italiques et retrait négatif)",
    "modal.formatText": "Texte brut",
    "modal.formatMarkdown": "Markdown (pour une note)",
    "modal.bibNoEntries": "Aucune entrée\u00a0: ces sources ne vont qu'en note de bas de page (règle pour leur type de source).",
    "modal.bibNoSources": "Aucune source citée.",
    "modal.bibEntries.one": "{n} entrée avec le style «\u00a0{style}\u00a0».",
    "modal.bibEntries.other": "{n} entrées avec le style «\u00a0{style}\u00a0».",
    "modal.bibSkipped.one": "{n} source exclue car elle ne va qu'en note de bas de page.",
    "modal.bibSkipped.other": "{n} sources exclues car elles ne vont qu'en note de bas de page.",
  },
  de: {
    "modal.pickLibrary": "Bibliothek auswählen…",
    "modal.topLevel": "(oberste Ebene)",
    "modal.pickFile": "Datei aus dem Tresor auswählen…",
    "modal.sourceNewTitle": "Neue Quelle",
    "modal.sourceTitle": "Angaben zur Quelle",
    "modal.sourceVerify": "Diese Angaben wurden automatisch ermittelt: Prüfe sie am Originaldokument und speichere dann.",
    "modal.fetchName": "Angaben abrufen",
    "modal.fetchDesc": "Aus DOI, ISBN oder Webadresse: füllt die Felder unten aus.",
    "modal.fetchButton": "Abrufen",
    "modal.searching": "Suche…",
    "modal.notFound": "Nicht gefunden: {error}",
    "modal.sourceType": "Art der Quelle",
    "modal.people": "Autoren, Herausgeber, Übersetzer",
    "modal.orgNamePlaceholder": "Name der Institution (z. B. Eurostat)",
    "modal.personNamePlaceholder": "Nachname, Vorname",
    "modal.isOrg": "Ist eine Institution (Organisation, Ministerium, Zeitung…)",
    "modal.remove": "Entfernen",
    "modal.addPerson": "Person hinzufügen",
    "modal.addOrg": "Institution hinzufügen",
    "modal.data": "Angaben",
    "modal.accessedPlaceholder": "z. B. 6.12.2026 (heute, wenn leer)",
    "modal.issuedPlaceholder": "z. B. 2005 · 14.03.2026 · März 2026 · o. J.",
    "modal.advanced": "Schlüssel, verknüpfte Dateien und Seiten",
    "modal.key": "Schlüssel",
    "modal.keyDesc": "Das, was du in deine Notizen schreibst: [@schlüssel]. Wenn du ihn änderst, aktualisiert das Plugin ihn in allen Notizen.",
    "modal.keyPlaceholder": "wird automatisch erzeugt",
    "modal.file": "Datei",
    "modal.unlink": "Verknüpfung lösen",
    "modal.linkFile": "Datei aus dem Tresor verknüpfen",
    "modal.linkFileDesc": "PDF, Word-Datei, Notiz… Sie wird im Bibliotheksbereich geöffnet.",
    "modal.choose": "Auswählen…",
    "modal.readingNote": "Lesenotiz",
    "modal.readingNoteDesc": "Notiz mit deinen Aufzeichnungen zu dieser Quelle.",
    "modal.notePath": "Pfad der Notiz",
    "modal.pageOffset": "Unterschied zwischen PDF-Seiten und gedruckten Seitenzahlen",
    "modal.pageOffsetDesc": "Gedruckte Seite = PDF-Seite + diese Zahl (z. B. -12). Leer: beim ersten Mal nachfragen.",
    "modal.previewNote": "In einer Fußnote:",
    "modal.previewText": "Im Text:",
    "modal.previewBib": "Im Literaturverzeichnis:",
    "modal.previewNoBib": "Erscheint nicht im Literaturverzeichnis (Regel für diese Art von Quelle).",
    "modal.previewMissing": "Es fehlen: {fields}",
    "modal.previewError": "Vorschau nicht verfügbar: {error}",
    "modal.needTitleOrAuthor": "Gib mindestens den Titel oder den Autor an.",
    "modal.citePlaceholder": "Quelle zum Zitieren suchen: Autor, Titel, Jahr… (oder DOI, ISBN, Webadresse einfügen)",
    "modal.instrCite": "zitieren",
    "modal.instrCitePage": "mit Seitenzahl zitieren",
    "modal.instrClose": "schließen",
    "modal.noSourceFound": "Keine Quelle gefunden.",
    "modal.addAndCite": "Hinzufügen und zitieren: {what}",
    "modal.addAndCiteHint": "ruft die Angaben ab und legt die Quelle an",
    "modal.addSourceTitle": "Quelle hinzufügen",
    "modal.addSourceIntro": "Füge die Adresse der Webseite, die DOI eines Artikels oder die ISBN eines Buches ein: Das Plugin ruft die Angaben ab und lässt dich sie vor dem Speichern prüfen.",
    "modal.addSourceField": "DOI, ISBN oder Webadresse",
    "modal.manualEntry": "Angaben von Hand eingeben",
    "modal.pageTitle": "Welche Seite ist das?",
    "modal.pageIntro": "„{name}“: Im PDF bist du auf Seite {page}. In Zitationen gehört die auf der Seite gedruckte Zahl, die oft abweicht (Umschlag, Inhaltsverzeichnis…).",
    "modal.printedPage": "Auf der Seite gedruckte Zahl",
    "modal.pageRemember": "Gilt für das ganze Dokument",
    "modal.pageRememberDesc": "Das Plugin merkt sich den Unterschied und fragt bei diesem PDF nicht mehr nach (du kannst ihn in den Angaben zur Quelle ändern).",
    "modal.usePdfPage": "PDF-Seite verwenden",
    "modal.confirm": "Bestätigen",
    "modal.pickStyle": "Zitierstil auswählen…",
    "modal.styleCatalogItem": "Weitere Stile im Katalog suchen (über 10.000)…",
    "modal.styleEditorItem": "CSL-Stil bearbeiten oder einfügen…",
    "modal.formatAuthorDate": "Autor-Jahr",
    "modal.formatNumeric": "numerisch",
    "modal.formatNote": "Fußnoten",
    "modal.formatLabel": "Kürzel",
    "modal.formatAuthor": "Autor",
    "modal.catalogPlaceholder": "In den Zotero-Stilen suchen (z. B. Chicago, Harvard, Nature, ISO 690)…",
    "modal.catalogLoading": "Stilkatalog wird geladen…",
    "modal.noStyleFound": "Kein Stil gefunden.",
    "modal.catalogError": "Katalog konnte nicht geladen werden: {error}",
    "modal.dependentStyle": "von einem anderen Stil abgeleitet",
    "modal.downloadingStyle": "Stil „{title}“ wird heruntergeladen…",
    "modal.styleSet": "Stil festgelegt: {title}",
    "modal.error": "Fehler: {error}",
    "modal.cslTitle": "Eigener CSL-Stil",
    "modal.cslIntro": "Hier kannst du einen CSL-Stil einfügen (zum Beispiel mit dem visuellen Editor auf editor.citationstyles.org erstellt) oder eine Kopie des aktuellen Stils anpassen. Der Name des Stils ist der in <title>.",
    "modal.cslFileName": "Dateiname",
    "modal.cslFilePlaceholder": "mein-stil",
    "modal.cslTestLabel": "Test mit einigen Quellen aus dem Archiv:",
    "modal.cslBroken": "Der Stil funktioniert nicht: {error}",
    "modal.cslTest": "Testen",
    "modal.cslSaveUse": "Speichern und verwenden",
    "modal.cslDefaultName": "stil",
    "modal.cslSaved": "Stil gespeichert und festgelegt: {title}",
    "modal.bibTitle": "Literaturverzeichnis kopieren",
    "modal.wordFromVault": "Eine Word-Datei aus dem Tresor…",
    "modal.wordFromComputer": "Eine Word-Datei vom Computer…",
    "modal.wordNoCitations": "In „{name}“ wurden keine vom Plugin eingefügten Zitationen gefunden.",
    "modal.wordOlderFields": "Die Zitationen in „{name}“ wurden mit Bibliography 1.0.3 oder älter nach Word kopiert und lassen sich nicht mehr auslesen. Kopiere den Text erneut aus Obsidian nach Word.",
    "modal.wordRestored.one": "{n} Quelle aus der Word-Datei in der Bibliothek „{library}“ wiederhergestellt.",
    "modal.wordRestored.other": "{n} Quellen aus der Word-Datei in der Bibliothek „{library}“ wiederhergestellt.",
    "modal.wordReadError": "Die Word-Datei kann nicht gelesen werden: {error}",
    "modal.bibScope": "Welche Quellen",
    "modal.bibScopeNoteNamed": "Diese Notiz ({name})",
    "modal.bibScopeNote": "Diese Notiz",
    "modal.bibScopeFolder": "Alle Notizen eines Ordners",
    "modal.bibScopeLibrary": "Eine Bibliothek",
    "modal.bibScopeAll": "Das ganze Archiv",
    "modal.bibScopeWordNamed": "Die Zitationen in der Word-Datei „{name}“",
    "modal.bibScopeWord": "Die Zitationen in einer Word-Datei…",
    "modal.folder": "Ordner",
    "modal.library": "Bibliothek",
    "modal.bibFormat": "Format",
    "modal.formatWord": "Für Word (Kursivschrift und hängender Einzug)",
    "modal.formatText": "Nur Text",
    "modal.formatMarkdown": "Markdown (für eine Notiz)",
    "modal.bibNoEntries": "Keine Einträge: Diese Quellen stehen nur in Fußnoten (Regel für ihre Art von Quelle).",
    "modal.bibNoSources": "Keine Quellen zitiert.",
    "modal.bibEntries.one": "{n} Eintrag im Stil „{style}“.",
    "modal.bibEntries.other": "{n} Einträge im Stil „{style}“.",
    "modal.bibSkipped.one": "{n} Quelle ausgelassen, weil sie nur in Fußnoten steht.",
    "modal.bibSkipped.other": "{n} Quellen ausgelassen, weil sie nur in Fußnoten stehen.",
  },
});

class TextPromptModal extends Modal {
  constructor(app, title, label, value, resolve) {
    super(app);
    this.title = title; this.label = label; this.value = value || ""; this.resolve = resolve; this.done = false;
  }
  onOpen() {
    this.titleEl.setText(this.title);
    let input;
    new Setting(this.contentEl).setName(this.label).addText((tc) => {
      input = tc;
      tc.setValue(this.value);
      tc.inputEl.addClass("cit-input-wide");
      tc.inputEl.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); this.finish(tc.getValue()); } });
    });
    new Setting(this.contentEl)
      .addButton((b) => b.setButtonText(t("common.cancel")).onClick(() => this.close()))
      .addButton((b) => b.setButtonText(t("common.ok")).setCta().onClick(() => this.finish(input.getValue())));
    window.setTimeout(() => { input.inputEl.focus(); input.inputEl.select(); }, 20);
  }
  finish(v) { this.done = true; this.resolve(v); this.close(); }
  onClose() { this.contentEl.empty(); if (!this.done) this.resolve(null); }
}
function askText(app, title, label, value) {
  return new Promise((res) => new TextPromptModal(app, title, label, value, res).open());
}

class ConfirmModal extends Modal {
  constructor(app, title, message, ok, resolve) {
    super(app);
    this.heading = title; this.message = message; this.ok = ok; this.resolve = resolve; this.done = false;
  }
  onOpen() {
    this.titleEl.setText(this.heading);
    this.contentEl.createEl("p", { text: this.message });
    new Setting(this.contentEl)
      .addButton((b) => b.setButtonText(t("common.cancel")).onClick(() => this.close()))
      .addButton((b) => b.setButtonText(this.ok || t("common.ok")).setWarning().onClick(() => { this.done = true; this.resolve(true); this.close(); }));
  }
  onClose() { this.contentEl.empty(); if (!this.done) this.resolve(false); }
}
function askConfirm(app, title, message, ok) {
  return new Promise((res) => new ConfirmModal(app, title, message, ok, res).open());
}

class LibraryPickModal extends FuzzySuggestModal {
  constructor(app, archive, placeholder, opts, resolve) {
    super(app);
    this.archive = archive; this.opts = opts || {}; this.resolve = resolve; this.done = false;
    this.setPlaceholder(placeholder || t("modal.pickLibrary"));
  }
  path(l) {
    const parts = [];
    for (let x = l; x; x = this.archive.lib(x.parent)) parts.unshift(x.name);
    return parts.join(" › ");
  }
  getItems() {
    const out = this.archive.libraries.filter((l) => {
      if (!this.opts.exclude) return true;
      for (let x = l; x; x = this.archive.lib(x.parent)) if (x.id === this.opts.exclude) return false;
      return true;
    });
    if (this.opts.allowRoot) out.unshift({ id: null, name: t("modal.topLevel") });
    return out;
  }
  getItemText(l) { return l.id ? this.path(l) : l.name; }
  onChooseItem(l) { this.done = true; this.resolve(l.id ? l : null); }
  onClose() { super.onClose(); window.setTimeout(() => { if (!this.done) this.resolve(undefined); }, 0); }
}
function pickLibrary(app, archive, placeholder, opts) {
  return new Promise((res) => new LibraryPickModal(app, archive, placeholder, opts, res).open());
}

class FilePickModal extends FuzzySuggestModal {
  constructor(app, exts, resolve) {
    super(app);
    this.exts = exts; this.resolve = resolve; this.done = false;
    this.setPlaceholder(t("modal.pickFile"));
  }
  getItems() { return this.app.vault.getFiles().filter((f) => this.exts.includes(f.extension)); }
  getItemText(f) { return f.path; }
  onChooseItem(f) { this.done = true; this.resolve(f); }
  onClose() { super.onClose(); window.setTimeout(() => { if (!this.done) this.resolve(null); }, 0); }
}
function pickFile(app, exts) {
  return new Promise((res) => new FilePickModal(app, exts, res).open());
}

// ── the details of a source ──
class SourceModal extends Modal {
  constructor(plugin, item, opts, resolve) {
    super(plugin.app);
    this.plugin = plugin;
    this.item = deepClone(item || {});
    if (!this.item.type) this.item.type = "book";
    this.opts = opts || {};
    this.resolve = resolve;
    this.done = false;
    this.previewSoon = debounceFn(() => this.updatePreview(), 350);
  }
  onOpen() {
    this.modalEl.addClass("cit-source-modal");
    this.titleEl.setText(this.opts.heading || (this.opts.isNew ? t("modal.sourceNewTitle") : t("modal.sourceTitle")));
    this.render();
  }
  onClose() {
    this.previewSoon.cancel();
    this.contentEl.empty();
    if (!this.done) this.resolve(null);
  }

  render() {
    const c = this.contentEl;
    c.empty();
    const it = this.item;
    if (this.opts.note) c.createDiv({ cls: "cit-modal-note", text: this.opts.note });
    if (it._verify) c.createDiv({ cls: "cit-modal-note", text: t("modal.sourceVerify") });

    let idInput;
    new Setting(c).setName(t("modal.fetchName")).setDesc(t("modal.fetchDesc"))
      .addText((tc) => {
        idInput = tc;
        tc.setPlaceholder("10.2307/… · 978… · https://…");
        tc.setValue(it.DOI || it.ISBN || it.URL || "");
      })
      .addButton((b) => b.setButtonText(t("modal.fetchButton")).onClick(async () => {
        const q = idInput.getValue().trim();
        if (!q) return;
        b.setDisabled(true); b.setButtonText(t("modal.searching"));
        try {
          const got = await fetchByIdentifier(q);
          const keep = {};
          for (const [k, v] of Object.entries(it)) if (k.startsWith("_") || k === "id") keep[k] = v;
          this.item = { ...got, ...keep };
          if (/^https?:/i.test(q) && !this.item.accessed) this.item.accessed = todayDate();
          this.render();
        } catch (e) {
          new Notice(t("modal.notFound", { error: e.message }));
          b.setDisabled(false); b.setButtonText(t("modal.fetchButton"));
        }
      }));

    new Setting(c).setName(t("modal.sourceType")).addDropdown((d) => {
      for (const k of TYPE_ORDER) d.addOption(k, typeLabel(k));
      if (!TYPE_ORDER.includes(it.type)) d.addOption(it.type, it.type);
      d.setValue(it.type);
      d.onChange((v) => { it.type = v; this.render(); });
    });

    c.createEl("h4", { text: t("modal.people"), cls: "cit-modal-h" });
    const people = [];
    for (const role of CREATOR_ROLES) for (const n of it[role] || []) people.push({ role, n });
    const writePeople = () => {
      for (const role of CREATOR_ROLES) delete it[role];
      for (const p of people) if (p.n && (p.n.family || p.n.literal || p.n.given)) (it[p.role] = it[p.role] || []).push(p.n);
      this.previewSoon();
    };
    const peopleBox = c.createDiv({ cls: "cit-people" });
    const drawPeople = () => {
      peopleBox.empty();
      people.forEach((p, i) => {
        const s = new Setting(peopleBox);
        s.settingEl.addClass("cit-person");
        s.addDropdown((d) => {
          for (const r of CREATOR_ROLES) d.addOption(r, roleLabel(r));
          d.setValue(p.role);
          d.onChange((v) => { p.role = v; writePeople(); });
        });
        s.addText((tc) => {
          tc.setPlaceholder(p.org ? t("modal.orgNamePlaceholder") : t("modal.personNamePlaceholder"));
          tc.setValue(nameToInput(p.n));
          tc.inputEl.addClass("cit-person-name");
          tc.onChange((v) => { p.n = p.org ? (v.trim() ? { literal: v.trim() } : null) : (v.includes(",") ? parseName(v) : (v.trim() ? parseName(v) : null)); writePeople(); });
        });
        s.addToggle((tg) => {
          tg.setValue(!!(p.n && p.n.literal));
          tg.setTooltip(t("modal.isOrg"));
          tg.onChange((v) => { p.org = v; const txt = nameToInput(p.n); p.n = v ? (txt ? { literal: txt } : null) : parseName(txt); writePeople(); drawPeople(); });
        });
        s.addExtraButton((b) => b.setIcon("x").setTooltip(t("modal.remove")).onClick(() => { people.splice(i, 1); writePeople(); drawPeople(); }));
      });
      new Setting(peopleBox)
        .addButton((b) => b.setButtonText(t("modal.addPerson")).onClick(() => { people.push({ role: "author", n: null }); drawPeople(); }))
        .addButton((b) => b.setButtonText(t("modal.addOrg")).onClick(() => { people.push({ role: "author", n: null, org: true }); drawPeople(); }));
    };
    people.forEach((p) => { p.org = !!(p.n && p.n.literal); });
    drawPeople();

    c.createEl("h4", { text: t("modal.data"), cls: "cit-modal-h" });
    const fields = TYPE_FIELDS[it.type] || DEFAULT_FIELDS;
    for (const f of fields) {
      const isDate = f === "issued" || f === "accessed";
      new Setting(c).setName(fieldLabel(f, it.type)).addText((tc) => {
        if (isDate) {
          tc.setPlaceholder(f === "accessed" ? t("modal.accessedPlaceholder") : t("modal.issuedPlaceholder"));
          tc.setValue(dateToInput(it[f]));
          tc.onChange((v) => { const d = parseDateInput(v); if (d) it[f] = d; else delete it[f]; this.previewSoon(); });
        } else {
          tc.setValue(it[f] == null ? "" : String(it[f]));
          tc.onChange((v) => { if (v.trim()) it[f] = f === "URL" ? cleanUrl(v.trim()) : v.trim(); else delete it[f]; this.previewSoon(); });
        }
        tc.inputEl.addClass("cit-field");
      });
    }

    const adv = c.createEl("details", { cls: "cit-adv" });
    adv.createEl("summary", { text: t("modal.advanced") });
    new Setting(adv).setName(t("modal.key")).setDesc(t("modal.keyDesc"))
      .addText((tc) => { tc.setPlaceholder(t("modal.keyPlaceholder")); tc.setValue(it.id || ""); tc.onChange((v) => { it.id = v.trim().replace(/\s+/g, "") || undefined; }); });
    const filesBox = adv.createDiv();
    const drawFiles = () => {
      filesBox.empty();
      (it._files || []).forEach((p, i) => {
        new Setting(filesBox).setName(t("modal.file")).setDesc(p).addExtraButton((b) => b.setIcon("x").setTooltip(t("modal.unlink")).onClick(() => { it._files.splice(i, 1); drawFiles(); }));
      });
      new Setting(filesBox).setName(t("modal.linkFile")).setDesc(t("modal.linkFileDesc"))
        .addButton((b) => b.setButtonText(t("modal.choose")).onClick(async () => {
          const f = await pickFile(this.app, SOURCE_EXTS);
          if (f) { it._files = (it._files || []).concat(f.path); drawFiles(); }
        }));
    };
    drawFiles();
    new Setting(adv).setName(t("modal.readingNote")).setDesc(t("modal.readingNoteDesc"))
      .addText((tc) => { tc.setPlaceholder(t("modal.notePath")); tc.setValue(it._note || ""); tc.onChange((v) => { if (v.trim()) it._note = v.trim(); else delete it._note; }); })
      .addButton((b) => b.setButtonText(t("modal.choose")).onClick(async () => {
        const f = await pickFile(this.app, ["md"]);
        if (f) { it._note = f.path; this.render(); }
      }));
    new Setting(adv).setName(t("modal.pageOffset"))
      .setDesc(t("modal.pageOffsetDesc"))
      .addText((tc) => {
        tc.setValue(it._pageOffset == null ? "" : String(it._pageOffset));
        tc.onChange((v) => { const n = Number(v); if (v.trim() !== "" && !isNaN(n)) it._pageOffset = n; else delete it._pageOffset; });
      });

    this.previewEl = c.createDiv({ cls: "cit-preview" });
    this.updatePreview();

    const btns = new Setting(c);
    if (this.opts.onDelete) btns.addButton((b) => b.setButtonText(t("common.delete")).setWarning().onClick(() => { this.close(); this.opts.onDelete(); }));
    btns.addButton((b) => b.setButtonText(t("common.cancel")).onClick(() => this.close()));
    btns.addButton((b) => b.setButtonText(t("common.save")).setCta().onClick(() => this.save()));
  }

  updatePreview() {
    const el = this.previewEl;
    if (!el) return;
    el.empty();
    try {
      const p = this.plugin.previewItem(this.item);
      if (!p) return;
      el.createDiv({ cls: "cit-preview-label", text: p.note ? t("modal.previewNote") : t("modal.previewText") });
      setSafeHtml(el.createDiv({ cls: "cit-preview-cite" }), p.cit);
      if (p.bib) {
        el.createDiv({ cls: "cit-preview-label", text: t("modal.previewBib") });
        setSafeHtml(el.createDiv({ cls: "cit-preview-bib" }), p.bib);
      } else if (p.note) el.createDiv({ cls: "cit-preview-label", text: t("modal.previewNoBib") });
      const miss = this.plugin.archive.missingFields(this.item);
      if (miss.length) el.createDiv({ cls: "cit-preview-miss", text: t("modal.previewMissing", { fields: miss.join(", ") }) });
    } catch (e) {
      el.createDiv({ cls: "cit-preview-miss", text: t("modal.previewError", { error: e.message }) });
    }
  }

  save() {
    const it = this.item;
    if (!it.title && !(it.author && it.author.length) && !it.URL) {
      new Notice(t("modal.needTitleOrAuthor"));
      return;
    }
    delete it._verify;
    if ((NOTE_TYPES.includes(it.type)) && it.URL && !it.accessed) it.accessed = todayDate();
    this.done = true;
    this.resolve(it);
    this.close();
  }
}

// ── search and cite ──
class CiteModal extends SuggestModal {
  constructor(plugin, onChoose) {
    super(plugin.app);
    this.plugin = plugin;
    this.onChoose = onChoose;
    this.limit = 80;
    this.setPlaceholder(t("modal.citePlaceholder"));
    this.setInstructions([
      { command: "↵", purpose: t("modal.instrCite") },
      { command: "shift ↵", purpose: t("modal.instrCitePage") },
      { command: "esc", purpose: t("modal.instrClose") },
    ]);
    this.emptyStateText = t("modal.noSourceFound");
    this.scope.register(["Shift"], "Enter", (e) => {
      if (this.chooser && this.chooser.useSelectedItem) { this.chooser.useSelectedItem(e); return false; }
      return true;
    });
  }
  getSuggestions(q) {
    const a = this.plugin.archive;
    const query = q.trim();
    const res = query ? a.search(query, this.limit) : this.plugin.recentItems(this.limit);
    if (/^(https?:\/\/|www\.|10\.\d{4,}\/|(97[89])?[\d-]{9,}[\dxX]$)/i.test(query)) res.unshift({ _add: query });
    return res;
  }
  renderSuggestion(it, el) {
    el.addClass("cit-sug");
    if (it._add) {
      el.createDiv({ cls: "cit-sug-title", text: t("modal.addAndCite", { what: truncate(it._add, 80) }) });
      el.createDiv({ cls: "cit-sug-key", text: t("modal.addAndCiteHint") });
      return;
    }
    const a = this.plugin.archive;
    el.createDiv({ cls: "cit-sug-title", text: `${a.label(it)} — ${truncate(it.title || t("common.untitled"), 100)}` });
    el.createDiv({ cls: "cit-sug-key", text: `@${it.id} · ${typeLabel(it.type)}` });
  }
  onChooseSuggestion(it, evt) {
    if (it._add) {
      this.plugin.addFromIdentifier(it._add, { onDone: (item) => this.onChoose(item, evt) });
      return;
    }
    this.onChoose(it, evt);
  }
}

// ── add a source from a DOI, an ISBN or a web address ──
class AddSourceModal extends Modal {
  constructor(plugin, opts) {
    super(plugin.app);
    this.plugin = plugin;
    this.opts = opts || {};
  }
  onOpen() {
    this.titleEl.setText(t("modal.addSourceTitle"));
    const c = this.contentEl;
    c.createEl("p", { text: t("modal.addSourceIntro") });
    let input;
    const go = async (btn) => {
      const q = input.getValue().trim();
      if (!q) return;
      if (btn) { btn.setDisabled(true); btn.setButtonText(t("modal.searching")); }
      this.close();
      await this.plugin.addFromIdentifier(q, this.opts);
    };
    new Setting(c).setName(t("modal.addSourceField")).addText((tc) => {
      input = tc;
      tc.setPlaceholder("https://… · 10.1000/182 · 978-3-16-148410-0");
      tc.inputEl.addClass("cit-input-wide");
      tc.inputEl.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); go(); } });
    });
    new Setting(c)
      .addButton((b) => b.setButtonText(t("modal.manualEntry")).onClick(() => { this.close(); this.plugin.newManualSource(this.opts); }))
      .addButton((b) => b.setButtonText(t("modal.fetchButton")).setCta().onClick(() => go(b)));
    window.setTimeout(() => input.inputEl.focus(), 20);
  }
  onClose() { this.contentEl.empty(); }
}

// ── the printed page number ──
class PageModal extends Modal {
  constructor(app, opts, resolve) {
    super(app);
    this.opts = opts; this.resolve = resolve; this.done = false;
  }
  onOpen() {
    const o = this.opts;
    this.titleEl.setText(t("modal.pageTitle"));
    const c = this.contentEl;
    const range = o.endPage && o.endPage !== o.page ? `${o.page}-${o.endPage}` : String(o.page);
    c.createEl("p", { text: t("modal.pageIntro", { name: o.name, page: range }) });
    let input, remember = true;
    new Setting(c).setName(t("modal.printedPage")).addText((tc) => {
      input = tc;
      tc.setValue(range);
      tc.inputEl.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); this.finish(tc.getValue(), remember); } });
    });
    new Setting(c).setName(t("modal.pageRemember")).setDesc(t("modal.pageRememberDesc"))
      .addToggle((tg) => tg.setValue(true).onChange((v) => { remember = v; }));
    new Setting(c)
      .addButton((b) => b.setButtonText(t("modal.usePdfPage")).onClick(() => this.finish(range, remember)))
      .addButton((b) => b.setButtonText(t("modal.confirm")).setCta().onClick(() => this.finish(input.getValue(), remember)));
    window.setTimeout(() => { input.inputEl.focus(); input.inputEl.select(); }, 20);
  }
  finish(v, remember) { this.done = true; this.resolve({ printed: String(v || "").trim(), remember }); this.close(); }
  onClose() { this.contentEl.empty(); if (!this.done) this.resolve(null); }
}

// ── citation styles ──
class StylePickModal extends FuzzySuggestModal {
  constructor(plugin) {
    super(plugin.app);
    this.plugin = plugin;
    this.setPlaceholder(t("modal.pickStyle"));
  }
  getItems() {
    return this.plugin.styles.list()
      .filter((s) => s.id !== this.plugin.settings.noteStyle)
      .concat([{ id: "__catalog", title: t("modal.styleCatalogItem") }, { id: "__editor", title: t("modal.styleEditorItem") }]);
  }
  getItemText(s) { return (s.id === this.plugin.settings.style ? "✓ " : "") + (s.title || s.id); }
  onChooseItem(s) {
    if (s.id === "__catalog") this.plugin.openStyleCatalog();
    else if (s.id === "__editor") this.plugin.openCslEditor();
    else this.plugin.setStyle(s.id);
  }
}

// Kind of citations of a style in the Zotero catalog ("author-date", "numeric", "note"…).
function styleFormatLabel(fmt) {
  switch (fmt) {
    case "author-date": return t("modal.formatAuthorDate");
    case "numeric": return t("modal.formatNumeric");
    case "note": return t("modal.formatNote");
    case "label": return t("modal.formatLabel");
    case "author": return t("modal.formatAuthor");
    default: return fmt || "";
  }
}

class StyleCatalogModal extends SuggestModal {
  constructor(plugin) {
    super(plugin.app);
    this.plugin = plugin;
    this.catalog = null;
    this.limit = 100;
    this.setPlaceholder(t("modal.catalogPlaceholder"));
    this.emptyStateText = t("modal.catalogLoading");
  }
  onOpen() {
    super.onOpen();
    this.plugin.styles.fetchCatalog().then((cat) => {
      this.catalog = Array.isArray(cat) ? cat : [];
      this.emptyStateText = t("modal.noStyleFound");
      this.inputEl.dispatchEvent(new Event("input"));
    }).catch((e) => {
      this.emptyStateText = t("modal.catalogError", { error: e.message });
      this.inputEl.dispatchEvent(new Event("input"));
    });
  }
  getSuggestions(q) {
    if (!this.catalog) return [];
    const words = asciiFold(q).split(/\s+/).filter(Boolean);
    const out = [];
    for (const s of this.catalog) {
      const hay = asciiFold(`${s.title} ${s.titleShort || ""} ${s.name}`);
      if (words.every((w) => hay.includes(w))) { out.push(s); if (out.length >= this.limit) break; }
    }
    return out;
  }
  renderSuggestion(s, el) {
    el.addClass("cit-sug");
    el.createDiv({ cls: "cit-sug-title", text: s.title });
    const fmt = s.categories && s.categories.format;
    el.createDiv({ cls: "cit-sug-key", text: `${styleFormatLabel(fmt)}${s.dependent ? " · " + t("modal.dependentStyle") : ""} · ${s.name}` });
  }
  async onChooseSuggestion(s) {
    const n = new Notice(t("modal.downloadingStyle", { title: s.title }), 0);
    try {
      const st = await this.plugin.styles.downloadStyle(s.name);
      if (st) { await this.plugin.setStyle(st.id); new Notice(t("modal.styleSet", { title: st.title })); }
    } catch (e) {
      new Notice(t("modal.error", { error: e.message }));
    } finally {
      n.hide();
    }
  }
}

class CslEditorModal extends Modal {
  constructor(plugin, xml, name) {
    super(plugin.app);
    this.plugin = plugin; this.xml = xml || ""; this.name = name || "";
  }
  onOpen() {
    this.modalEl.addClass("cit-csl-modal");
    this.titleEl.setText(t("modal.cslTitle"));
    const c = this.contentEl;
    c.createEl("p", { text: t("modal.cslIntro") });
    const ta = c.createEl("textarea", { cls: "cit-csl-text" });
    ta.value = this.xml;
    const out = c.createDiv({ cls: "cit-preview" });
    let name = this.name;
    new Setting(c).setName(t("modal.cslFileName")).addText((tc) => { tc.setPlaceholder(t("modal.cslFilePlaceholder")); tc.setValue(name); tc.onChange((v) => { name = v; }); });
    const test = () => {
      out.empty();
      try {
        const r = this.plugin.testStyle(ta.value);
        out.createDiv({ cls: "cit-preview-label", text: t("modal.cslTestLabel") });
        for (const line of r.cites) setSafeHtml(out.createDiv({ cls: "cit-preview-cite" }), line);
        for (const line of r.bib) setSafeHtml(out.createDiv({ cls: "cit-preview-bib" }), line);
        return true;
      } catch (e) {
        out.createDiv({ cls: "cit-preview-miss", text: t("modal.cslBroken", { error: e.message }) });
        return false;
      }
    };
    new Setting(c)
      .addButton((b) => b.setButtonText(t("modal.cslTest")).onClick(() => test()))
      .addButton((b) => b.setButtonText(t("modal.cslSaveUse")).setCta().onClick(async () => {
        if (!test()) return;
        const st = await this.plugin.styles.saveUserStyle(name || this.plugin.styles.parseInfo(ta.value).title || t("modal.cslDefaultName"), ta.value);
        this.plugin.engine.forget(st.id);
        await this.plugin.setStyle(st.id);
        new Notice(t("modal.cslSaved", { title: st.title }));
        this.close();
      }));
  }
  onClose() { this.contentEl.empty(); }
}

// ── copy a bibliography ──
// Scopes: "note" (the last note), "folder", "library", "all" (the whole archive), "word" (the citations in a Word file).
class BibliographyModal extends Modal {
  constructor(plugin, opts) {
    super(plugin.app);
    this.plugin = plugin;
    this.opts = opts || {};
    this.scope0 = this.opts.scope || "note";
    this.format = "word";
    this.folder = null;
    this.libId = null;
    this.wordKeys = null;
    this.wordName = "";
  }
  onOpen() {
    this.modalEl.addClass("cit-bib-modal");
    this.titleEl.setText(t("modal.bibTitle"));
    this.render();
    // Once open() is over: a menu shown while the window is still opening is closed at once.
    if (this.scope0 === "word") window.setTimeout(() => this.chooseWord(), 0);
  }
  onClose() { this.contentEl.empty(); }

  // Folders that contain notes with citations (and their parent folders).
  folders() {
    const set = new Set();
    for (const [path, keys] of this.plugin.usage) if (keys.length) {
      let d = dirName(path);
      while (d) { set.add(d); d = dirName(d); }
    }
    return Array.from(set).sort();
  }

  keys() {
    const p = this.plugin, a = p.archive;
    switch (this.scope0) {
      case "note": { const f = p.lastNoteFile(); return f ? p.keysInNote(f.path) : []; }
      case "folder": {
        const out = new Set();
        for (const [path, keys] of p.usage) if (this.folder && (path.startsWith(this.folder + "/"))) keys.forEach((k) => out.add(k));
        return Array.from(out);
      }
      case "library": {
        const lib = a.lib(this.libId);
        if (!lib) return [];
        const out = new Set(lib.members);
        const visit = (l) => { for (const c of a.childLibs(l.id)) { c.members.forEach((k) => out.add(k)); visit(c); } };
        visit(lib);
        return Array.from(out);
      }
      case "all": return a.all().map((x) => x.id);
      case "word": return this.wordKeys || [];
      default: return [];
    }
  }

  async chooseWord() {
    const p = this.plugin;
    const fromVault = await new Promise((res) => {
      const m = new Menu();
      m.addItem((i) => i.setTitle(t("modal.wordFromVault")).setIcon("vault").onClick(() => res("vault")));
      if (Platform.isDesktopApp) m.addItem((i) => i.setTitle(t("modal.wordFromComputer")).setIcon("hard-drive").onClick(() => res("pc")));
      m.onHide(() => window.setTimeout(() => res(null), 50));
      const r = this.contentEl.getBoundingClientRect();
      m.showAtPosition({ x: r.left + 40, y: r.top + 60 });
    });
    let buf = null;
    if (fromVault === "vault") {
      const f = await pickFile(this.app, ["docx"]);
      if (f) { buf = await this.app.vault.readBinary(f); this.wordName = f.name; }
    } else if (fromVault === "pc") {
      const file = await new Promise((res) => {
        const inp = document.createElement("input");
        inp.type = "file";
        inp.accept = ".docx";
        inp.onchange = () => res(inp.files && inp.files[0]);
        inp.click();
      });
      if (file) { buf = await file.arrayBuffer(); this.wordName = file.name; }
    }
    if (!buf) { if (!this.wordKeys) { this.scope0 = "note"; this.render(); } return; }
    try {
      const { payloads, older } = await scanDocxCitations(buf);
      const keys = new Set();
      let restored = 0;
      for (const pl of payloads) {
        for (const c of pl.c || []) {
          keys.add(c.id);
          if (!p.archive.has(c.id) && pl.d && pl.d[c.id]) { p.archive.add({ ...pl.d[c.id], id: c.id }, { inbox: true }); restored++; }
        }
      }
      this.wordKeys = Array.from(keys);
      this.scope0 = "word";
      if (!payloads.length) new Notice(t(older ? "modal.wordOlderFields" : "modal.wordNoCitations", { name: this.wordName }), older ? 15000 : undefined);
      if (restored) new Notice(tn("modal.wordRestored", restored, { library: p.archive.inbox().name }));
    } catch (e) {
      new Notice(t("modal.wordReadError", { error: e.message }));
    }
    this.render();
  }

  render() {
    const c = this.contentEl;
    c.empty();
    const p = this.plugin;
    new Setting(c).setName(t("modal.bibScope")).addDropdown((d) => {
      const f = p.lastNoteFile();
      d.addOption("note", f ? t("modal.bibScopeNoteNamed", { name: f.basename }) : t("modal.bibScopeNote"));
      d.addOption("folder", t("modal.bibScopeFolder"));
      d.addOption("library", t("modal.bibScopeLibrary"));
      d.addOption("all", t("modal.bibScopeAll"));
      d.addOption("word", this.wordName ? t("modal.bibScopeWordNamed", { name: this.wordName }) : t("modal.bibScopeWord"));
      d.setValue(this.scope0);
      d.onChange((v) => {
        this.scope0 = v;
        if (v === "word") { this.chooseWord(); return; }
        this.render();
      });
    });
    if (this.scope0 === "folder") {
      const folders = this.folders();
      if (!this.folder) {
        // By default the folder of the last note, if it has notes with citations.
        const f = p.lastNoteFile();
        const here = f ? dirName(f.path) : "";
        this.folder = (here && folders.includes(here) ? here : folders[0]) || null;
      }
      new Setting(c).setName(t("modal.folder")).addDropdown((d) => {
        for (const f of folders) d.addOption(f, f);
        if (this.folder) d.setValue(this.folder);
        d.onChange((v) => { this.folder = v; this.render(); });
      });
    }
    if (this.scope0 === "library") {
      const libs = p.archive.libraries;
      if (!this.libId && libs[0]) this.libId = libs[0].id;
      new Setting(c).setName(t("modal.library")).addDropdown((d) => {
        for (const l of libs) d.addOption(l.id, l.name);
        if (this.libId) d.setValue(this.libId);
        d.onChange((v) => { this.libId = v; this.render(); });
      });
    }
    // The values are those of plugin.copyBibliography().
    new Setting(c).setName(t("modal.bibFormat")).addDropdown((d) => {
      d.addOption("word", t("modal.formatWord"));
      d.addOption("text", t("modal.formatText"));
      d.addOption("markdown", t("modal.formatMarkdown"));
      d.setValue(this.format);
      d.onChange((v) => { this.format = v; });
    });
    const keys = this.keys();
    const bib = p.bibliographyFor(keys);
    const box = c.createDiv({ cls: "cit-bib-preview" });
    if (!bib.entries.length) box.createDiv({ cls: "cit-empty", text: keys.length ? t("modal.bibNoEntries") : t("modal.bibNoSources") });
    for (const e of bib.entries) setSafeHtml(box.createDiv({ cls: "cit-bib-entry" }), e.html);
    const info = c.createDiv({ cls: "cit-modal-note" });
    info.setText(tn("modal.bibEntries", bib.entries.length, { style: p.styles.displayName(p.settings.style) })
      + (bib.skipped ? " " + tn("modal.bibSkipped", bib.skipped) : ""));
    new Setting(c)
      .addButton((b) => b.setButtonText(t("common.close")).onClick(() => this.close()))
      .addButton((b) => b.setButtonText(t("common.copy")).setCta().setDisabled(!bib.entries.length).onClick(async () => {
        await p.copyBibliography(keys, null, this.format);
        this.close();
      }));
  }
}
