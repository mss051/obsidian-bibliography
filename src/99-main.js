// ───────────────────────────── the plugin ─────────────────────────────

addStrings({
  en: {
    "cmd.openLibraries": "Open the libraries panel",
    "cmd.insertCitation": "Insert a citation…",
    "cmd.citeThis": "Cite this (open document or web page)",
    "cmd.addSource": "Add a source from a web address, DOI or ISBN…",
    "cmd.addOpenFile": "Add the open file to the sources",
    "cmd.editSourceAtCursor": "Edit the source of the citation under the cursor",
    "cmd.changeStyle": "Change the citation style…",
    "cmd.findStyle": "Find a style in the Zotero catalog…",
    "cmd.copyBibliography": "Copy a bibliography…",
    "cmd.copyBibliographyFromWord": "Copy the bibliography of the citations in a Word file…",
    "cmd.copyForWord": "Copy the note (or the selection) for Word",
    "cmd.pasteWithoutCitation": "Paste without citation",
    "cmd.updateAllNotes": "Update footnotes and bibliographies in all notes",
    "cmd.reindexDocuments": "Read the source documents again",
    "main.statusTip": "Citation style: click to change it",
    "main.stylesFailed": "the citation styles could not be loaded ({error}).",
    "main.styleChanged": "style “{name}”. Updating the notes…",
    "main.myVersion": "{title} (my version)",
    "main.styleCopySuffix": "custom",
    "main.citePdfAction": "Cite this (visible page or selected text)",
    "main.citeWebAction": "Cite this web page",
    "main.fileMissing": "the file is no longer there: {path}",
    "main.cannotOpen": "cannot open “{path}” on this device.",
    "main.deleteSourceTitle": "Delete the source?",
    "main.deleteSourceCited.one": "@{key} is cited in {n} note: the citation will stay there but turn red.",
    "main.deleteSourceCited.other": "@{key} is cited in {n} notes: the citations will stay there but turn red.",
    "main.deleteSourceUnused": "The source @{key} disappears from the archive and the libraries. The files in the vault are not touched.",
    "main.newSource": "New source",
    "main.newSourceKey": "New source @{key}",
    "main.sourceAdded": "Source added: {label}",
    "main.alreadyInArchive": "Already in the archive: {label}",
    "main.searchingData": "looking up the data…",
    "main.checkAndSave": "Check the data and save",
    "main.notFoundAuto": "The data could not be found automatically ({problem}): fill them in by hand.",
    "main.readingFile": "reading “{name}”…",
    "main.fileData": "Data of “{name}”",
    "main.checkFileData": "Check the document's data (the bibliography needs them): they were taken from the file and from the internet.",
    "main.document": "document",
    "main.clickNoteFirst": "first click in a note, where you want the citation.",
    "main.notePreview": "footnote: {text}",
    "main.citationAdded": "Citation added to “{note}”",
    "main.citationAddedShown": "Citation added to “{note}”: {shown}",
    "main.pageToCite": "Page to cite",
    "main.pagePrompt": "Page or pages (e.g. 98 or 98-101)",
    "main.noWebAddress": "this page has no web address to cite.",
    "main.readingPage": "reading the page data…",
    "main.completeWebData": "Complete the web page data",
    "main.missingFields": "Missing: {fields}.",
    "main.tipNote": "Note {n}: {text}",
    "main.tipMissing": "@{key}: not in the source archive (right-click to create it)",
    "main.tipPending": "Completing the source data…",
    "main.menuOpen": "Open: {label}",
    "main.menuEdit": "Edit the data: {label}",
    "main.menuCreate": "Create the source @{key}",
    "main.menuShowLibraries": "Show the libraries",
    "main.notesUpdated.one": "{n} note updated.",
    "main.notesUpdated.other": "{n} notes updated.",
    "main.keyRenamed.one": "key changed in {n} note (@{from} → @{to}).",
    "main.keyRenamed.other": "key changed in {n} notes (@{from} → @{to}).",
    "main.newSourceIn": "new source “{name}” in “{library}”.",
    "main.indexOffMobile": "Reading documents is turned off on mobile (see the settings).",
    "main.reindexing": "reading the source documents again in the background…",
    "main.docsIndexed.one": "{n} document read.",
    "main.docsIndexed.other": "{n} documents read.",
    "main.importing": "preparing the libraries from the source folders…",
    "main.importDone": "{libraries}, {sources}.",
    "main.librariesCreated.one": "{n} library created",
    "main.librariesCreated.other": "{n} libraries created",
    "main.sourcesAdded.one": "{n} source added",
    "main.sourcesAdded.other": "{n} sources added",
    "main.importVerify": "The data taken from the files need checking (yellow triangle).",
    "main.sampleTitle": "Title of the book",
    "main.samplePublisher": "Publisher",
    "main.sampleFamily": "Smith",
    "main.sampleGiven": "Jane",
    "main.nothingToCopy": "no entries to copy.",
    "main.entriesCopiedWord.one": "{n} entry copied. Paste it into Word.",
    "main.entriesCopiedWord.other": "{n} entries copied. Paste them into Word.",
    "main.entriesCopied.one": "{n} entry copied.",
    "main.entriesCopied.other": "{n} entries copied.",
    "main.clipboardFailed": "cannot write to the clipboard ({error}).",
    "main.noteCopied": "text copied with citations and footnotes. Paste it into Word.",
  },
  it: {
    "cmd.openLibraries": "Apri il pannello Librerie",
    "cmd.insertCitation": "Inserisci una citazione…",
    "cmd.citeThis": "Cita questo (documento o pagina web aperti)",
    "cmd.addSource": "Aggiungi una fonte da indirizzo web, DOI o ISBN…",
    "cmd.addOpenFile": "Aggiungi il file aperto alle fonti",
    "cmd.editSourceAtCursor": "Modifica la fonte della citazione sotto il cursore",
    "cmd.changeStyle": "Cambia lo stile delle citazioni…",
    "cmd.findStyle": "Cerca uno stile nel catalogo di Zotero…",
    "cmd.copyBibliography": "Copia la bibliografia…",
    "cmd.copyBibliographyFromWord": "Copia la bibliografia delle citazioni in un file Word…",
    "cmd.copyForWord": "Copia la nota (o la selezione) per Word",
    "cmd.pasteWithoutCitation": "Incolla senza citazione",
    "cmd.updateAllNotes": "Aggiorna note e bibliografie in tutte le note",
    "cmd.reindexDocuments": "Rileggi i documenti delle fonti",
    "main.statusTip": "Stile delle citazioni: clic per cambiarlo",
    "main.stylesFailed": "non riesco a caricare gli stili delle citazioni ({error}).",
    "main.styleChanged": "stile «{name}». Aggiorno le note…",
    "main.myVersion": "{title} (mia versione)",
    "main.styleCopySuffix": "mio",
    "main.citePdfAction": "Cita questo (pagina visibile o testo selezionato)",
    "main.citeWebAction": "Cita questa pagina web",
    "main.fileMissing": "il file non si trova più: {path}",
    "main.cannotOpen": "non riesco ad aprire «{path}» su questo dispositivo.",
    "main.deleteSourceTitle": "Eliminare la fonte?",
    "main.deleteSourceCited.one": "@{key} è citata in {n} nota: lì la citazione resterà ma diventerà rossa.",
    "main.deleteSourceCited.other": "@{key} è citata in {n} note: lì le citazioni resteranno ma diventeranno rosse.",
    "main.deleteSourceUnused": "La fonte @{key} sparisce dall'archivio e dalle librerie. I file nel vault non vengono toccati.",
    "main.newSource": "Nuova fonte",
    "main.newSourceKey": "Nuova fonte @{key}",
    "main.sourceAdded": "Fonte aggiunta: {label}",
    "main.alreadyInArchive": "È già nell'archivio: {label}",
    "main.searchingData": "cerco i dati…",
    "main.checkAndSave": "Controlla i dati e salva",
    "main.notFoundAuto": "Non ho trovato i dati in automatico ({problem}): completali a mano.",
    "main.readingFile": "leggo «{name}»…",
    "main.fileData": "Dati di «{name}»",
    "main.checkFileData": "Controlla i dati del documento (servono per la bibliografia): li ho ricavati dal file e da internet.",
    "main.document": "documento",
    "main.clickNoteFirst": "prima clicca in una nota, nel punto dove vuoi la citazione.",
    "main.notePreview": "nota: {text}",
    "main.citationAdded": "Citazione aggiunta in «{note}»",
    "main.citationAddedShown": "Citazione aggiunta in «{note}»: {shown}",
    "main.pageToCite": "Pagina da citare",
    "main.pagePrompt": "Pagina o pagine (es. 98 oppure 98-101)",
    "main.noWebAddress": "questa pagina non ha un indirizzo web da citare.",
    "main.readingPage": "leggo i dati della pagina…",
    "main.completeWebData": "Completa i dati della pagina web",
    "main.missingFields": "Mancano: {fields}.",
    "main.tipNote": "Nota {n}: {text}",
    "main.tipMissing": "@{key}: non è nell'archivio delle fonti (clic destro per crearla)",
    "main.tipPending": "Sto completando i dati della fonte…",
    "main.menuOpen": "Apri: {label}",
    "main.menuEdit": "Modifica i dati: {label}",
    "main.menuCreate": "Crea la fonte @{key}",
    "main.menuShowLibraries": "Mostra le librerie",
    "main.notesUpdated.one": "aggiornata {n} nota.",
    "main.notesUpdated.other": "aggiornate {n} note.",
    "main.keyRenamed.one": "chiave cambiata in {n} nota (@{from} → @{to}).",
    "main.keyRenamed.other": "chiave cambiata in {n} note (@{from} → @{to}).",
    "main.newSourceIn": "nuova fonte «{name}» in «{library}».",
    "main.indexOffMobile": "Sul telefono la lettura dei documenti è spenta (vedi impostazioni).",
    "main.reindexing": "rileggo i documenti delle fonti in sottofondo…",
    "main.docsIndexed.one": "{n} documento letto.",
    "main.docsIndexed.other": "{n} documenti letti.",
    "main.importing": "preparo le librerie dalle cartelle delle fonti…",
    "main.importDone": "{libraries}, {sources}.",
    "main.librariesCreated.one": "{n} libreria creata",
    "main.librariesCreated.other": "{n} librerie create",
    "main.sourcesAdded.one": "{n} fonte aggiunta",
    "main.sourcesAdded.other": "{n} fonti aggiunte",
    "main.importVerify": "I dati ricavati dai file sono da controllare (triangolo giallo).",
    "main.sampleTitle": "Titolo del libro",
    "main.samplePublisher": "Editore",
    "main.sampleFamily": "Rossi",
    "main.sampleGiven": "Mario",
    "main.nothingToCopy": "nessuna voce da copiare.",
    "main.entriesCopiedWord.one": "copiata {n} voce. Incollala in Word.",
    "main.entriesCopiedWord.other": "copiate {n} voci. Incollale in Word.",
    "main.entriesCopied.one": "copiata {n} voce.",
    "main.entriesCopied.other": "copiate {n} voci.",
    "main.clipboardFailed": "non riesco a scrivere negli appunti ({error}).",
    "main.noteCopied": "testo copiato con citazioni e note a piè di pagina. Incollalo in Word.",
  },
  es: {
    "cmd.openLibraries": "Abrir el panel de bibliotecas",
    "cmd.insertCitation": "Insertar una cita…",
    "cmd.citeThis": "Citar esto (documento o página web abiertos)",
    "cmd.addSource": "Añadir una fuente desde una dirección web, un DOI o un ISBN…",
    "cmd.addOpenFile": "Añadir el archivo abierto a las fuentes",
    "cmd.editSourceAtCursor": "Editar la fuente de la cita bajo el cursor",
    "cmd.changeStyle": "Cambiar el estilo de citas…",
    "cmd.findStyle": "Buscar un estilo en el catálogo de Zotero…",
    "cmd.copyBibliography": "Copiar una bibliografía…",
    "cmd.copyBibliographyFromWord": "Copiar la bibliografía de las citas de un archivo de Word…",
    "cmd.copyForWord": "Copiar la nota (o la selección) para Word",
    "cmd.pasteWithoutCitation": "Pegar sin cita",
    "cmd.updateAllNotes": "Actualizar las notas al pie y las bibliografías de todas las notas",
    "cmd.reindexDocuments": "Volver a leer los documentos de las fuentes",
    "main.statusTip": "Estilo de citas: haz clic para cambiarlo",
    "main.stylesFailed": "no se pudieron cargar los estilos de citas ({error}).",
    "main.styleChanged": "estilo «{name}». Actualizando las notas…",
    "main.myVersion": "{title} (mi versión)",
    "main.styleCopySuffix": "propio",
    "main.citePdfAction": "Citar esto (página visible o texto seleccionado)",
    "main.citeWebAction": "Citar esta página web",
    "main.fileMissing": "el archivo ya no está: {path}",
    "main.cannotOpen": "no se puede abrir «{path}» en este dispositivo.",
    "main.deleteSourceTitle": "¿Eliminar la fuente?",
    "main.deleteSourceCited.one": "@{key} se cita en {n} nota: allí la cita seguirá, pero en rojo.",
    "main.deleteSourceCited.other": "@{key} se cita en {n} notas: allí las citas seguirán, pero en rojo.",
    "main.deleteSourceUnused": "La fuente @{key} desaparece del archivo y de las bibliotecas. Los archivos de la bóveda no se tocan.",
    "main.newSource": "Nueva fuente",
    "main.newSourceKey": "Nueva fuente @{key}",
    "main.sourceAdded": "Fuente añadida: {label}",
    "main.alreadyInArchive": "Ya está en el archivo: {label}",
    "main.searchingData": "buscando los datos…",
    "main.checkAndSave": "Comprueba los datos y guarda",
    "main.notFoundAuto": "No se encontraron los datos automáticamente ({problem}): complétalos a mano.",
    "main.readingFile": "leyendo «{name}»…",
    "main.fileData": "Datos de «{name}»",
    "main.checkFileData": "Comprueba los datos del documento (los necesita la bibliografía): se han obtenido del archivo y de internet.",
    "main.document": "documento",
    "main.clickNoteFirst": "primero haz clic en una nota, donde quieras la cita.",
    "main.notePreview": "nota: {text}",
    "main.citationAdded": "Cita añadida en «{note}»",
    "main.citationAddedShown": "Cita añadida en «{note}»: {shown}",
    "main.pageToCite": "Página que citar",
    "main.pagePrompt": "Página o páginas (p. ej., 98 o 98-101)",
    "main.noWebAddress": "esta página no tiene una dirección web que citar.",
    "main.readingPage": "leyendo los datos de la página…",
    "main.completeWebData": "Completa los datos de la página web",
    "main.missingFields": "Datos que faltan: {fields}.",
    "main.tipNote": "Nota {n}: {text}",
    "main.tipMissing": "@{key}: no está en el archivo de fuentes (clic derecho para crearla)",
    "main.tipPending": "Completando los datos de la fuente…",
    "main.menuOpen": "Abrir: {label}",
    "main.menuEdit": "Editar los datos: {label}",
    "main.menuCreate": "Crear la fuente @{key}",
    "main.menuShowLibraries": "Mostrar las bibliotecas",
    "main.notesUpdated.one": "{n} nota actualizada.",
    "main.notesUpdated.other": "{n} notas actualizadas.",
    "main.keyRenamed.one": "clave cambiada en {n} nota (@{from} → @{to}).",
    "main.keyRenamed.other": "clave cambiada en {n} notas (@{from} → @{to}).",
    "main.newSourceIn": "nueva fuente «{name}» en «{library}».",
    "main.indexOffMobile": "En el móvil la lectura de documentos está desactivada (consulta los ajustes).",
    "main.reindexing": "volviendo a leer los documentos de las fuentes en segundo plano…",
    "main.docsIndexed.one": "{n} documento leído.",
    "main.docsIndexed.other": "{n} documentos leídos.",
    "main.importing": "preparando las bibliotecas a partir de las carpetas de fuentes…",
    "main.importDone": "{libraries}, {sources}.",
    "main.librariesCreated.one": "{n} biblioteca creada",
    "main.librariesCreated.other": "{n} bibliotecas creadas",
    "main.sourcesAdded.one": "{n} fuente añadida",
    "main.sourcesAdded.other": "{n} fuentes añadidas",
    "main.importVerify": "Hay que comprobar los datos obtenidos de los archivos (triángulo amarillo).",
    "main.sampleTitle": "Título del libro",
    "main.samplePublisher": "Editorial",
    "main.sampleFamily": "López",
    "main.sampleGiven": "María",
    "main.nothingToCopy": "no hay entradas que copiar.",
    "main.entriesCopiedWord.one": "{n} entrada copiada. Pégala en Word.",
    "main.entriesCopiedWord.other": "{n} entradas copiadas. Pégalas en Word.",
    "main.entriesCopied.one": "{n} entrada copiada.",
    "main.entriesCopied.other": "{n} entradas copiadas.",
    "main.clipboardFailed": "no se puede escribir en el portapapeles ({error}).",
    "main.noteCopied": "texto copiado con citas y notas al pie. Pégalo en Word.",
  },
  fr: {
    "cmd.openLibraries": "Ouvrir le panneau des bibliothèques",
    "cmd.insertCitation": "Insérer une citation…",
    "cmd.citeThis": "Citer ceci (document ou page web ouverts)",
    "cmd.addSource": "Ajouter une source à partir d'une adresse web, d'un DOI ou d'un ISBN…",
    "cmd.addOpenFile": "Ajouter le fichier ouvert aux sources",
    "cmd.editSourceAtCursor": "Modifier la source de la citation sous le curseur",
    "cmd.changeStyle": "Changer le style de citation…",
    "cmd.findStyle": "Chercher un style dans le catalogue de Zotero…",
    "cmd.copyBibliography": "Copier une bibliographie…",
    "cmd.copyBibliographyFromWord": "Copier la bibliographie des citations d'un fichier Word…",
    "cmd.copyForWord": "Copier la note (ou la sélection) pour Word",
    "cmd.pasteWithoutCitation": "Coller sans citation",
    "cmd.updateAllNotes": "Mettre à jour les notes de bas de page et les bibliographies de toutes les notes",
    "cmd.reindexDocuments": "Relire les documents des sources",
    "main.statusTip": "Style de citation\u00a0: cliquez pour le changer",
    "main.stylesFailed": "impossible de charger les styles de citation ({error}).",
    "main.styleChanged": "style «\u00a0{name}\u00a0». Mise à jour des notes…",
    "main.myVersion": "{title} (ma version)",
    "main.styleCopySuffix": "perso",
    "main.citePdfAction": "Citer ceci (page visible ou texte sélectionné)",
    "main.citeWebAction": "Citer cette page web",
    "main.fileMissing": "le fichier est introuvable\u00a0: {path}",
    "main.cannotOpen": "impossible d'ouvrir «\u00a0{path}\u00a0» sur cet appareil.",
    "main.deleteSourceTitle": "Supprimer la source\u00a0?",
    "main.deleteSourceCited.one": "@{key} est citée dans {n} note\u00a0: la citation y restera, mais en rouge.",
    "main.deleteSourceCited.other": "@{key} est citée dans {n} notes\u00a0: les citations y resteront, mais en rouge.",
    "main.deleteSourceUnused": "La source @{key} disparaît de l'archive et des bibliothèques. Les fichiers du coffre ne sont pas modifiés.",
    "main.newSource": "Nouvelle source",
    "main.newSourceKey": "Nouvelle source @{key}",
    "main.sourceAdded": "Source ajoutée\u00a0: {label}",
    "main.alreadyInArchive": "Déjà dans l'archive\u00a0: {label}",
    "main.searchingData": "recherche des données…",
    "main.checkAndSave": "Vérifiez les données et enregistrez",
    "main.notFoundAuto": "Les données n'ont pas été trouvées automatiquement ({problem})\u00a0: complétez-les à la main.",
    "main.readingFile": "lecture de «\u00a0{name}\u00a0»…",
    "main.fileData": "Données de «\u00a0{name}\u00a0»",
    "main.checkFileData": "Vérifiez les données du document (la bibliographie en a besoin)\u00a0: elles proviennent du fichier et d'internet.",
    "main.document": "document",
    "main.clickNoteFirst": "cliquez d'abord dans une note, à l'endroit où vous voulez la citation.",
    "main.notePreview": "note\u00a0: {text}",
    "main.citationAdded": "Citation ajoutée dans «\u00a0{note}\u00a0»",
    "main.citationAddedShown": "Citation ajoutée dans «\u00a0{note}\u00a0»\u00a0: {shown}",
    "main.pageToCite": "Page à citer",
    "main.pagePrompt": "Page ou pages (p. ex. 98 ou 98-101)",
    "main.noWebAddress": "cette page n'a pas d'adresse web à citer.",
    "main.readingPage": "lecture des données de la page…",
    "main.completeWebData": "Complétez les données de la page web",
    "main.missingFields": "Données manquantes\u00a0: {fields}.",
    "main.tipNote": "Note {n}\u00a0: {text}",
    "main.tipMissing": "@{key}\u00a0: absente de l'archive des sources (clic droit pour la créer)",
    "main.tipPending": "Complétion des données de la source…",
    "main.menuOpen": "Ouvrir\u00a0: {label}",
    "main.menuEdit": "Modifier les données\u00a0: {label}",
    "main.menuCreate": "Créer la source @{key}",
    "main.menuShowLibraries": "Afficher les bibliothèques",
    "main.notesUpdated.one": "{n} note mise à jour.",
    "main.notesUpdated.other": "{n} notes mises à jour.",
    "main.keyRenamed.one": "clé modifiée dans {n} note (@{from} → @{to}).",
    "main.keyRenamed.other": "clé modifiée dans {n} notes (@{from} → @{to}).",
    "main.newSourceIn": "nouvelle source «\u00a0{name}\u00a0» dans «\u00a0{library}\u00a0».",
    "main.indexOffMobile": "Sur mobile, la lecture des documents est désactivée (voir les paramètres).",
    "main.reindexing": "relecture des documents des sources en arrière-plan…",
    "main.docsIndexed.one": "{n} document lu.",
    "main.docsIndexed.other": "{n} documents lus.",
    "main.importing": "préparation des bibliothèques à partir des dossiers de sources…",
    "main.importDone": "{libraries}, {sources}.",
    "main.librariesCreated.one": "{n} bibliothèque créée",
    "main.librariesCreated.other": "{n} bibliothèques créées",
    "main.sourcesAdded.one": "{n} source ajoutée",
    "main.sourcesAdded.other": "{n} sources ajoutées",
    "main.importVerify": "Les données tirées des fichiers sont à vérifier (triangle jaune).",
    "main.sampleTitle": "Titre du livre",
    "main.samplePublisher": "Éditeur",
    "main.sampleFamily": "Dupont",
    "main.sampleGiven": "Jean",
    "main.nothingToCopy": "aucune entrée à copier.",
    "main.entriesCopiedWord.one": "{n} entrée copiée. Collez-la dans Word.",
    "main.entriesCopiedWord.other": "{n} entrées copiées. Collez-les dans Word.",
    "main.entriesCopied.one": "{n} entrée copiée.",
    "main.entriesCopied.other": "{n} entrées copiées.",
    "main.clipboardFailed": "impossible d'écrire dans le presse-papiers ({error}).",
    "main.noteCopied": "texte copié avec les citations et les notes de bas de page. Collez-le dans Word.",
  },
  de: {
    "cmd.openLibraries": "Bibliotheksbereich öffnen",
    "cmd.insertCitation": "Zitation einfügen…",
    "cmd.citeThis": "Dies zitieren (geöffnetes Dokument oder geöffnete Webseite)",
    "cmd.addSource": "Quelle über Webadresse, DOI oder ISBN hinzufügen…",
    "cmd.addOpenFile": "Geöffnete Datei zu den Quellen hinzufügen",
    "cmd.editSourceAtCursor": "Quelle der Zitation unter dem Cursor bearbeiten",
    "cmd.changeStyle": "Zitierstil ändern…",
    "cmd.findStyle": "Stil im Zotero-Katalog suchen…",
    "cmd.copyBibliography": "Literaturverzeichnis kopieren…",
    "cmd.copyBibliographyFromWord": "Literaturverzeichnis der Zitationen in einer Word-Datei kopieren…",
    "cmd.copyForWord": "Notiz (oder Auswahl) für Word kopieren",
    "cmd.pasteWithoutCitation": "Ohne Zitation einfügen",
    "cmd.updateAllNotes": "Fußnoten und Literaturverzeichnisse in allen Notizen aktualisieren",
    "cmd.reindexDocuments": "Quelldokumente neu einlesen",
    "main.statusTip": "Zitierstil: zum Ändern klicken",
    "main.stylesFailed": "die Zitierstile konnten nicht geladen werden ({error}).",
    "main.styleChanged": "Stil „{name}“. Die Notizen werden aktualisiert …",
    "main.myVersion": "{title} (meine Version)",
    "main.styleCopySuffix": "eigen",
    "main.citePdfAction": "Dies zitieren (sichtbare Seite oder markierter Text)",
    "main.citeWebAction": "Diese Webseite zitieren",
    "main.fileMissing": "die Datei ist nicht mehr da: {path}",
    "main.cannotOpen": "„{path}“ kann auf diesem Gerät nicht geöffnet werden.",
    "main.deleteSourceTitle": "Quelle löschen?",
    "main.deleteSourceCited.one": "@{key} wird in {n} Notiz zitiert: Die Zitation bleibt dort, wird aber rot.",
    "main.deleteSourceCited.other": "@{key} wird in {n} Notizen zitiert: Die Zitationen bleiben dort, werden aber rot.",
    "main.deleteSourceUnused": "Die Quelle @{key} verschwindet aus dem Archiv und den Bibliotheken. Die Dateien im Tresor bleiben unverändert.",
    "main.newSource": "Neue Quelle",
    "main.newSourceKey": "Neue Quelle @{key}",
    "main.sourceAdded": "Quelle hinzugefügt: {label}",
    "main.alreadyInArchive": "Schon im Archiv: {label}",
    "main.searchingData": "Daten werden gesucht …",
    "main.checkAndSave": "Prüfe die Daten und speichere",
    "main.notFoundAuto": "Die Daten wurden nicht automatisch gefunden ({problem}): Ergänze sie von Hand.",
    "main.readingFile": "„{name}“ wird gelesen …",
    "main.fileData": "Daten von „{name}“",
    "main.checkFileData": "Prüfe die Daten des Dokuments (das Literaturverzeichnis braucht sie): Sie stammen aus der Datei und aus dem Internet.",
    "main.document": "Dokument",
    "main.clickNoteFirst": "klicke zuerst in eine Notiz, an die Stelle, an der die Zitation stehen soll.",
    "main.notePreview": "Fußnote: {text}",
    "main.citationAdded": "Zitation in „{note}“ eingefügt",
    "main.citationAddedShown": "Zitation in „{note}“ eingefügt: {shown}",
    "main.pageToCite": "Zu zitierende Seite",
    "main.pagePrompt": "Seite oder Seiten (z. B. 98 oder 98-101)",
    "main.noWebAddress": "diese Seite hat keine Webadresse, die sich zitieren ließe.",
    "main.readingPage": "Seitendaten werden gelesen …",
    "main.completeWebData": "Ergänze die Daten der Webseite",
    "main.missingFields": "Fehlende Angaben: {fields}.",
    "main.tipNote": "Fußnote {n}: {text}",
    "main.tipMissing": "@{key}: nicht im Quellenarchiv (Rechtsklick zum Anlegen)",
    "main.tipPending": "Die Quelldaten werden ergänzt …",
    "main.menuOpen": "Öffnen: {label}",
    "main.menuEdit": "Daten bearbeiten: {label}",
    "main.menuCreate": "Quelle @{key} anlegen",
    "main.menuShowLibraries": "Bibliotheken anzeigen",
    "main.notesUpdated.one": "{n} Notiz aktualisiert.",
    "main.notesUpdated.other": "{n} Notizen aktualisiert.",
    "main.keyRenamed.one": "Schlüssel in {n} Notiz geändert (@{from} → @{to}).",
    "main.keyRenamed.other": "Schlüssel in {n} Notizen geändert (@{from} → @{to}).",
    "main.newSourceIn": "neue Quelle „{name}“ in „{library}“.",
    "main.indexOffMobile": "Auf dem Handy ist das Einlesen von Dokumenten ausgeschaltet (siehe Einstellungen).",
    "main.reindexing": "Quelldokumente werden im Hintergrund neu eingelesen …",
    "main.docsIndexed.one": "{n} Dokument eingelesen.",
    "main.docsIndexed.other": "{n} Dokumente eingelesen.",
    "main.importing": "Bibliotheken werden aus den Quellordnern erstellt …",
    "main.importDone": "{libraries}, {sources}.",
    "main.librariesCreated.one": "{n} Bibliothek erstellt",
    "main.librariesCreated.other": "{n} Bibliotheken erstellt",
    "main.sourcesAdded.one": "{n} Quelle hinzugefügt",
    "main.sourcesAdded.other": "{n} Quellen hinzugefügt",
    "main.importVerify": "Die aus den Dateien gewonnenen Daten müssen geprüft werden (gelbes Dreieck).",
    "main.sampleTitle": "Titel des Buches",
    "main.samplePublisher": "Verlag",
    "main.sampleFamily": "Schmidt",
    "main.sampleGiven": "Anna",
    "main.nothingToCopy": "keine Einträge zum Kopieren.",
    "main.entriesCopiedWord.one": "{n} Eintrag kopiert. Füge ihn in Word ein.",
    "main.entriesCopiedWord.other": "{n} Einträge kopiert. Füge sie in Word ein.",
    "main.entriesCopied.one": "{n} Eintrag kopiert.",
    "main.entriesCopied.other": "{n} Einträge kopiert.",
    "main.clipboardFailed": "die Zwischenablage kann nicht beschrieben werden ({error}).",
    "main.noteCopied": "Text mit Zitationen und Fußnoten kopiert. Füge ihn in Word ein.",
  },
});

function meaningfulLabels(labels) {
  return !!labels && labels.some((l, i) => l != null && String(l).trim() !== "" && String(l).trim() !== String(i + 1));
}

// Where a citation goes: into or next to another citation (the two are merged), at the end of the selection
// (before its final punctuation), at the end of the sentence, or simply at the cursor.
function computeCiteChange(text, from, to, items, mode) {
  const merge = (ex) => {
    const parsed = parseClusterInner(ex.inner) || [];
    for (const it of items) {
      const old = parsed.find((p) => p.key === it.key);
      if (old) { if (it.locator) { old.locator = it.locator; old.label = it.label || "page"; } }
      else parsed.push({ prefix: "", suffix: "", suppressAuthor: false, ...it });
    }
    return { from: ex.from, to: ex.to, insert: formatCitationMd(parsed) };
  };
  const clusterBefore = (end) => {
    const before = text.slice(Math.max(0, end - 300), end);
    const mm = /\[([^\[\]\n]*@[^\[\]\n]*)\]\s*$/.exec(before);
    if (!mm || !parseClusterInner(mm[1])) return null;
    const cFrom = end - mm[0].length;
    return { from: cFrom, to: cFrom + mm[1].length + 2, inner: mm[1] };
  };
  let at;
  if (to > from) {
    let end = to;
    while (end > from && /\s/.test(text[end - 1])) end--;
    const ex = clusterBefore(end);
    if (ex && ex.to === end) return merge(ex);
    if (/[.!?;:,]$/.test(text.slice(from, end)) && !/(\.\.\.|…)$/.test(text.slice(from, end))) end--;
    at = end;
  } else if (mode === "cursor") {
    const cl = parseCitations(text.slice(Math.max(0, from - 400), Math.min(text.length, from + 400)));
    const off = Math.max(0, from - 400);
    const inside = cl.find((c) => !c.narrative && from > c.from + off && from < c.to + off);
    if (inside) return merge({ from: inside.from + off, to: inside.to + off, inner: inside.raw.slice(1, -1) });
    const ex = clusterBefore(from);
    if (ex && /^\s*$/.test(text.slice(ex.to, from))) return merge(ex);
    at = from;
  } else {
    const p = sentenceInsertPoint(text, from);
    if (p.existing) return merge(p.existing);
    at = p.at;
  }
  const prev = text[at - 1];
  const lead = at > 0 && prev && !/[\s(\[“«"‘]/.test(prev) ? " " : "";
  return { from: at, to: at, insert: lead + formatCitationMd(items) };
}

class BibliographyPlugin extends Plugin {
  async onload() {
    this.events = new Events();
    this.settingsVersion = 0;
    this.target = null;
    this.rendered = new Map();
    this.renderedSeq = 0;
    this.usage = new Map();
    this.labelsCache = new Map();
    this.textCache = new Map();
    this.blockTimers = new WeakMap();
    this.usageTimers = new Map();
    this.decorated = new WeakSet();
    this.actionEls = [];
    this.docLeaf = null;
    this.ready = false;
    this.recent = loadLocal(this.app, lsKey("recent"), []);
    await this.loadSettings();
    if (this.isUnloaded) return; // disabled while the settings were loading

    this.archive = new Archive(this);
    this.styles = new StyleManager(this);
    this.engine = new CiteEngine(this);
    this.index = new TextIndex(this);
    this.word = new WordExport(this);
    this.clip = new ClipboardMagic(this);

    this.registerView(VIEW_LIBRARY, (leaf) => new LibraryView(leaf, this));
    this.registerView(VIEW_DOCX, (leaf) => new DocxView(leaf, this));
    this.registerEditorExtension(citationEditorExtension(this));
    this.registerMarkdownPostProcessor(citationPostProcessor(this));
    this.registerEditorSuggest(new CiteSuggest(this));
    this.addSettingTab(new BibliographySettingTab(this.app, this));
    this.ribbonEl = this.addRibbonIcon("library", t("cmd.openLibraries"), () => this.openLibrary());
    this.statusEl = this.addStatusBarItem();
    this.statusEl.addClass("mod-clickable", "cit-status");
    this.statusEl.addEventListener("click", () => this.openStylePicker());
    setTooltipSafe(this.statusEl, t("main.statusTip"));
    this.addCommands();
    this.registerEvent(this.events.on("language", () => this.onLanguageChange()));

    this.registerEvent(this.app.workspace.on("editor-paste", (evt, editor, info) => this.clip.onPaste(evt, editor, info)));
    this.registerDomEvent(document, "copy", (e) => this.clip.onCopy(e, true), true);
    this.registerDomEvent(document, "copy", (e) => this.clip.onCopy(e, false));
    this.registerDomEvent(document, "cut", (e) => this.clip.onCopy(e, false));
    this.registerDomEvent(document, "keydown", (e) => this.clip.onKeyDown(e), true);

    this.refreshSoon = debounceFn(() => { this.refreshEditors(); this.rerenderPreviews(); }, 250);
    this.notesSoon = debounceFn((keys) => this.updateClosedNotes(keys), 2500);
    this.pendingKeys = new Set();
    this.registerEvent(this.archive.on("changed", (keys) => {
      this.textCache.clear();
      if (keys) keys.forEach((k) => this.pendingKeys.add(k)); else this.pendingKeys.add("*");
      this.refreshSoon();
      if (this.ready) this.notesSoon();
    }));

    this.app.workspace.onLayoutReady(() => { if (!this.isUnloaded) this.onLayoutReady().catch((e) => logError("startup", e)); });
  }

  onunload() {
    // Obsidian can unload the plugin before onload has finished: only clean up what exists.
    this.isUnloaded = true;
    // what was changed in the last moments is written now, and no timer writes to the notes after this point
    if (this.archive && this.archive.loaded) this.archive.saveSoon.flush();
    clearTimeout(this.archiveTimer);
    clearTimeout(this.conflictTimer);
    clearTimeout(this.indexTimer);
    for (const tm of (this.usageTimers || new Map()).values()) clearTimeout(tm);
    if (this.index) this.index.close();
    for (const el of this.actionEls || []) el.remove();
    if (this.refreshSoon) this.refreshSoon.cancel();
    if (this.notesSoon) this.notesSoon.cancel();
  }

  async onLayoutReady() {
    try { await this.archive.load(); }
    catch (e) { logError("archive", e); }
    this.templateFolders = await this.readTemplateFolders();
    try {
      await this.styles.init();
      // A style that cannot be found (its file not synced yet, unreadable) is replaced only for now:
      // the choice saved in the settings stays, and is used again at the next start.
      this.styleFallback = {};
      for (const k of ["style", "noteStyle"]) {
        if (this.styles.info(this.settings[k])) continue;
        this.styleFallback[k] = { saved: this.settings[k], shown: DEFAULT_SETTINGS[k] };
        this.settings[k] = DEFAULT_SETTINGS[k];
      }
      await this.engine.prepare();
    } catch (e) {
      logError("styles", e);
      notify(t("main.stylesFailed", { error: e.message }), 10000);
    }
    this.ready = true;
    this.updateStatus();
    this.events.trigger("style");
    this.refreshEditors();
    this.rerenderPreviews();

    this.registerEvent(this.app.vault.on("modify", (f) => this.onModify(f)));
    this.registerEvent(this.app.vault.on("rename", (f, old) => this.onRename(f, old)));
    this.registerEvent(this.app.vault.on("create", (f) => this.onCreate(f)));
    this.registerEvent(this.app.vault.on("delete", (f) => this.onDelete(f)));
    this.registerEvent(this.app.workspace.on("layout-change", () => this.decorateViews()));
    this.registerEvent(this.app.workspace.on("active-leaf-change", (leaf) => this.onActiveLeaf(leaf)));
    this.decorateViews();
    this.registerInterval(window.setInterval(() => this.savePdfPages(), 4000));

    if (!this.settings.firstRunDone) {
      await this.importFolders(false);
      this.settings.firstRunDone = true;
      await this.saveData(this.settings);
      this.openLibrary();
    }
    await this.scanUsage();
    if (Platform.isDesktopApp || this.settings.indexOnMobile) {
      await this.index.load();
      this.index.update();
    }
  }

  // ── settings ──
  async loadSettings() {
    const data = (await this.loadData()) || {};
    this.settings = Object.assign(deepClone(DEFAULT_SETTINGS), data);
    this.settings.typeRules = Object.assign({}, DEFAULT_SETTINGS.typeRules, data.typeRules || {});
    this.settings.tweaks = Object.assign({}, DEFAULT_SETTINGS.tweaks, data.tweaks || {});
    setLanguage(this.settings.language);
    setDocLanguage(this.cslLocale());
  }
  // Language of the citations: chosen in the settings, or the one that goes with the interface language.
  cslLocale() {
    const l = this.settings.locale;
    return !l || l === "auto" ? CSL_LOCALE_FOR[LANG] : l;
  }
  // The interface language changed: redraw what the plugin shows and rewrite the blocks at the bottom of the notes
  // (command names follow at the next start of the plugin).
  async applyLanguage() {
    setLanguage(this.settings.language);
    setDocLanguage(this.cslLocale());
    await this.styles.ensureLocale(this.cslLocale());
    this.archive.localizeInbox();
    this.events.trigger("language");
    await this.applyFormatChange();
  }
  // The settings are saved without the stand-in styles of onLayoutReady, unless the user chose another style since.
  async saveData(data) {
    const fb = this.styleFallback;
    if (data === this.settings && fb && Object.keys(fb).length) {
      const out = { ...data };
      for (const [k, f] of Object.entries(fb)) {
        if (data[k] === f.shown) out[k] = f.saved;
        else delete fb[k];
      }
      return super.saveData(out);
    }
    return super.saveData(data);
  }
  async saveSettings(opts = {}) {
    await this.saveData(this.settings);
    if (opts.format) await this.applyFormatChange();
  }
  async applyFormatChange() {
    setDocLanguage(this.cslLocale());
    this.settingsVersion++;
    this.textCache.clear();
    this.engine.invalidate();
    await this.engine.prepare();
    this.updateStatus();
    this.events.trigger("style");
    this.refreshEditors();
    this.rerenderPreviews();
    this.refreshAllNotes(false);
  }
  async onExternalSettingsChange() {
    const before = JSON.stringify([this.settings.language, this.settings.style, this.settings.noteStyle, this.settings.locale, this.settings.typeRules, this.settings.tweaks, this.settings.blockTitle]);
    await this.loadSettings();
    const after = JSON.stringify([this.settings.language, this.settings.style, this.settings.noteStyle, this.settings.locale, this.settings.typeRules, this.settings.tweaks, this.settings.blockTitle]);
    if (before !== after) {
      await this.styles.scan();
      await this.styles.ensureLocale(this.cslLocale());
      this.events.trigger("language");
      this.engine.ready.clear();
      await this.applyFormatChange();
    }
  }
  // Template folders (core Templates plugin, Templater): smart paste stays out of them.
  async readTemplateFolders() {
    const out = [];
    const ad = this.app.vault.adapter;
    for (const [file, key] of [["templates.json", "folder"], ["plugins/templater-obsidian/data.json", "templates_folder"]]) {
      try {
        const path = `${this.app.vault.configDir}/${file}`;
        if (!(await ad.exists(path))) continue;
        const folder = JSON.parse(await ad.read(path))[key];
        if (folder && typeof folder === "string") out.push(normalizePath(folder));
      } catch (e) { /* not configured */ }
    }
    return out;
  }

  // A vault folder with PDFs and Word files becomes a source folder: its files are read and it becomes a library.
  async addSourceFolder(path) {
    path = normalizePath(path || "");
    if (!path || path === "/") return;
    if (!this.settings.sourceFolders.includes(path)) this.settings.sourceFolders.push(path);
    await this.saveSettings();
    await this.importFolders(true);
    if (Platform.isDesktopApp || this.settings.indexOnMobile) this.index.update();
  }
  async setStyle(id) {
    if (!this.styles.info(id)) return;
    this.settings.style = id;
    this.engine.forget(id);
    await this.engine.prepare();
    if (!this.engine.ready.has(id)) return;
    await this.saveSettings({ format: true });
    notify(t("main.styleChanged", { name: this.styles.displayName(id) }));
  }
  updateStatus() {
    if (!this.statusEl) return;
    const info = this.styles.info(this.settings.style);
    this.statusEl.setText(info ? truncate(info.title || info.id, 40) : PLUGIN_NAME);
  }
  // Texts set once at start follow the interface language (command names change at the next start of the plugin).
  onLanguageChange() {
    if (this.ribbonEl) this.ribbonEl.setAttribute("aria-label", t("cmd.openLibraries"));
    if (this.statusEl) setTooltipSafe(this.statusEl, t("main.statusTip"));
    for (const el of this.actionEls) el.remove();
    this.actionEls = [];
    this.decorated = new WeakSet();
    this.decorateViews();
  }
  openSettings() {
    this.app.setting.open();
    this.app.setting.openTabById(this.manifest.id);
  }
  webviewerEnabled() {
    try {
      const p = this.app.internalPlugins.getPluginById("webviewer");
      return !!(p && p.enabled);
    } catch (e) { return false; }
  }

  // ── commands ──
  addCommands() {
    this.addCommand({ id: "open-libraries", name: t("cmd.openLibraries"), callback: () => this.openLibrary() });
    this.addCommand({ id: "insert-citation", name: t("cmd.insertCitation"), editorCallback: (editor) => this.openCiteModal(editor) });
    this.addCommand({
      id: "cite-this", name: t("cmd.citeThis"),
      checkCallback: (checking) => {
        const v = this.app.workspace.getActiveViewOfType(ItemView);
        const type = v && v.getViewType();
        const ok = type === "pdf" || type === "webviewer" || type === VIEW_DOCX || (v instanceof MarkdownView && v.file && this.itemForPath(v.file.path) && (!this.target || this.target.path !== v.file.path));
        if (checking) return !!ok;
        if (type === "pdf") this.citeFromPdf(v);
        else if (type === "webviewer") this.citeFromWeb(v);
        else if (type === VIEW_DOCX) this.citeFromDocx(v);
        else if (ok) this.citeAtTarget([{ key: this.itemForPath(v.file.path).id }]);
        return true;
      },
    });
    this.addCommand({ id: "add-source", name: t("cmd.addSource"), callback: () => this.openAddSource({}) });
    this.addCommand({
      id: "add-open-file", name: t("cmd.addOpenFile"),
      checkCallback: (checking) => {
        const f = this.app.workspace.getActiveFile();
        if (checking) return !!f;
        this.addActiveFile();
        return true;
      },
    });
    this.addCommand({
      id: "edit-source-at-cursor", name: t("cmd.editSourceAtCursor"),
      editorCheckCallback: (checking, editor) => {
        const key = this.keyAtCursor(editor);
        if (checking) return !!key;
        if (this.archive.has(key)) this.editExisting(key);
        else this.editSource({ id: key, type: "book" }, { isNew: true, heading: t("main.newSourceKey", { key }) }).then((it) => { if (it) this.archive.add({ ...it, id: it.id || key }, { inbox: true }); });
        return true;
      },
    });
    this.addCommand({ id: "change-style", name: t("cmd.changeStyle"), callback: () => this.openStylePicker() });
    this.addCommand({ id: "find-style", name: t("cmd.findStyle"), callback: () => this.openStyleCatalog() });
    this.addCommand({ id: "copy-bibliography", name: t("cmd.copyBibliography"), callback: () => this.openBibliography() });
    this.addCommand({ id: "copy-bibliography-from-word", name: t("cmd.copyBibliographyFromWord"), callback: () => this.openBibliography({ scope: "word" }) });
    this.addCommand({ id: "copy-for-word", name: t("cmd.copyForWord"), editorCallback: (editor, ctx) => this.copyNoteForWord(editor, ctx) });
    this.addCommand({
      id: "paste-without-citation", name: t("cmd.pasteWithoutCitation"),
      editorCallback: async (editor) => {
        try { editor.replaceSelection(await navigator.clipboard.readText()); }
        catch (e) { logError("paste", e); }
      },
    });
    this.addCommand({ id: "update-all-notes", name: t("cmd.updateAllNotes"), callback: () => this.refreshAllNotes(true) });
    this.addCommand({ id: "reindex-documents", name: t("cmd.reindexDocuments"), callback: () => this.rebuildIndex() });
  }

  keyAtCursor(editor) {
    const text = editor.getValue();
    const off = editor.posToOffset(editor.getCursor());
    const cl = parseCitations(text, { knownKey: (k) => this.archive.has(k) });
    const c = cl.find((x) => off >= x.from && off <= x.to);
    if (!c) return null;
    if (c.items.length === 1) return c.items[0].key;
    let best = c.items[0].key, pos = c.from;
    for (const it of c.items) {
      const i = text.indexOf("@" + it.key, pos);
      if (i >= 0 && i <= off) best = it.key;
      if (i >= 0) pos = i;
    }
    return best;
  }

  // ── views ──
  async openLibrary() {
    let leaf = this.app.workspace.getLeavesOfType(VIEW_LIBRARY)[0];
    if (!leaf) {
      leaf = this.app.workspace.getRightLeaf(false);
      if (!leaf) return;
      await leaf.setViewState({ type: VIEW_LIBRARY, active: true });
    }
    this.app.workspace.revealLeaf(leaf);
  }
  openStylePicker() { new StylePickModal(this).open(); }
  openStyleCatalog() { new StyleCatalogModal(this).open(); }
  // The CSL editor on a copy of a style (by default the one in use).
  async openCslEditor(styleId) {
    const id = styleId || this.settings.style;
    const info = this.styles.info(id);
    let xml = "";
    try { xml = info ? (await this.styles.rawXml(id)) || "" : ""; } catch (e) { xml = ""; }
    if (info && info.parent) {
      // a dependent style only points to its parent: the copy starts from the parent
      try { xml = (await this.styles.getXml(id)) || xml; } catch (e) { /* keep the dependent style */ }
    }
    if (xml) {
      xml = xml.replace(/<title>([\s\S]*?)<\/title>/, (m, title) => `<title>${t("main.myVersion", { title })}</title>`)
        .replace(/<id>[\s\S]*?<\/id>/, `<id>http://local/bibliography/${uid(6)}</id>`);
    }
    const name = info ? id.replace(/^(builtin|user)\//, "") : "";
    new CslEditorModal(this, xml, name ? `${name}-${t("main.styleCopySuffix")}` : "").open();
  }
  openBibliography(opts) { new BibliographyModal(this, opts).open(); }
  openAddSource(opts) { new AddSourceModal(this, opts || {}).open(); }

  // For diagnosis from the developer console: app.plugins.plugins.bibliography.internals
  get internals() {
    return { parseCitations, computeCiteChange, sentenceInsertPoint, metadataFromPdfBytes, metadataForFile, parseJstorCover, pdfFirstPagesText,
      fetchDoi, fetchIsbn, fetchUrlMetadata, extractFromHtml, completeFromHtml, guessFromFilename, parseDocx, scanDocxCitations, buildQuote, cleanPastedText };
  }

  lastNoteFile() {
    const v = this.app.workspace.getActiveViewOfType(MarkdownView);
    if (v && v.file) return v.file;
    if (this.target) {
      const f = this.app.vault.getAbstractFileByPath(this.target.path);
      if (f instanceof TFile) return f;
    }
    return null;
  }

  viewForNode(node) {
    if (!node) return null;
    let found = null;
    this.app.workspace.iterateAllLeaves((leaf) => {
      if (!found && leaf.view && leaf.view.containerEl && leaf.view.containerEl.contains(node)) found = leaf.view;
    });
    return found;
  }

  decorateViews() {
    this.app.workspace.iterateAllLeaves((leaf) => {
      const v = leaf.view;
      if (!v || this.decorated.has(v) || !v.addAction) return;
      const type = v.getViewType();
      if (type === "pdf") {
        this.decorated.add(v);
        this.actionEls.push(v.addAction("quote", t("main.citePdfAction"), () => this.citeFromPdf(v)));
      } else if (type === "webviewer") {
        this.decorated.add(v);
        this.actionEls.push(v.addAction("quote", t("main.citeWebAction"), () => this.citeFromWeb(v)));
      }
    });
  }

  onActiveLeaf(leaf) {
    const v = leaf && leaf.view;
    if (v && v.getViewType && v.getViewType() === "pdf" && v.file) this.pdfLabels(v).catch(() => {});
  }

  pdfCurrentPage(view) {
    try { return view.viewer.child.pdfViewer.pdfViewer.currentPageNumber || 1; } catch (e) { return 1; }
  }
  async pdfLabels(view) {
    const path = view.file && view.file.path;
    if (path && this.index.hasPrintedPages(path)) return this.index.labelsFor(path);
    try {
      const doc = view.viewer.child.pdfViewer.pdfDocument;
      if (doc) {
        const labels = await doc.getPageLabels();
        if (path) this.labelsCache.set(path, labels || null);
        return labels || null;
      }
    } catch (e) { /* PDF not loaded yet */ }
    return path ? (this.labelsCache.get(path) || this.index.labelsFor(path)) : null;
  }
  savePdfPages() {
    const pages = loadLocal(this.app, lsKey("pdf-pages"), {});
    let changed = false;
    this.app.workspace.iterateAllLeaves((leaf) => {
      const v = leaf.view;
      if (v && v.getViewType && v.getViewType() === "pdf" && v.file) {
        const p = this.pdfCurrentPage(v);
        if (p && pages[v.file.path] !== p) { pages[v.file.path] = p; changed = true; }
      }
    });
    if (changed) saveLocal(this.app, lsKey("pdf-pages"), pages);
  }
  lastPdfPage(path) {
    return loadLocal(this.app, lsKey("pdf-pages"), {})[path] || null;
  }

  leafAlive(leaf) {
    let ok = false;
    if (leaf) this.app.workspace.iterateAllLeaves((l) => { if (l === leaf) ok = true; });
    return ok;
  }
  targetLeaf() {
    let found = null, best = null;
    this.app.workspace.iterateAllLeaves((leaf) => {
      const v = leaf.view;
      if (!(v instanceof MarkdownView) || !v.file) return;
      if (this.target && v.editor && v.editor.cm === this.target.view) found = leaf;
      if (!best || (leaf.activeTime || 0) > (best.activeTime || 0)) best = leaf;
    });
    return found || best;
  }
  getDocLeaf(opts = {}) {
    const ws = this.app.workspace;
    if (opts.newTab) return ws.getLeaf("tab");
    if (this.docLeaf && this.leafAlive(this.docLeaf) && this.docLeaf.getRoot && this.docLeaf.getRoot() === ws.rootSplit) return this.docLeaf;
    const noteLeaf = this.targetLeaf();
    let leaf;
    if (Platform.isMobile || !noteLeaf) leaf = ws.getLeaf("tab");
    else leaf = ws.createLeafBySplit(noteLeaf, "vertical");
    this.docLeaf = leaf;
    return leaf;
  }

  async openSource(it, opts = {}) {
    const kind = this.archive.kindOf(it);
    if (kind === "web") return this.openWeb(it.URL, opts);
    if (kind === "none") { this.editExisting(it.id); return; }
    const path = it._files[0];
    const file = this.app.vault.getAbstractFileByPath(path);
    if (!(file instanceof TFile)) { notify(t("main.fileMissing", { path })); return; }
    const ext = file.extension;
    if (ext === "docx") {
      const leaf = this.getDocLeaf(opts);
      await leaf.setViewState({ type: VIEW_DOCX, state: { file: path }, active: true });
      return;
    }
    if (ext === "pdf" || ext === "md" || ["png", "jpg", "jpeg", "gif", "webp", "svg", "txt"].includes(ext)) {
      const leaf = this.getDocLeaf(opts);
      const page = ext === "pdf" ? this.lastPdfPage(path) : null;
      await leaf.openFile(file, { active: true, eState: page ? { subpath: `#page=${page}` } : undefined });
      return;
    }
    try { await this.app.openWithDefaultApp(path); }
    catch (e) { notify(t("main.cannotOpen", { path })); }
  }
  findWebLeaf(url) {
    const k = urlKey(url);
    let found = null;
    this.app.workspace.iterateAllLeaves((leaf) => {
      const v = leaf.view;
      if (found || !v || !v.getViewType || v.getViewType() !== "webviewer") return;
      let u = "";
      try { u = (v.webview && v.webview.getURL && v.webview.getURL()) || v.url || ""; } catch (e) { u = v.url || ""; }
      if (u && urlKey(u) === k) found = leaf;
    });
    return found;
  }
  async openWeb(url, opts = {}) {
    if (!url) return;
    if (this.settings.webInObsidian && this.webviewerEnabled()) {
      const existing = this.findWebLeaf(url);
      if (existing) { this.app.workspace.revealLeaf(existing); return; }
      const leaf = this.getDocLeaf(opts);
      await leaf.setViewState({ type: "webviewer", state: { url, navigate: true }, active: true });
      return;
    }
    window.open(url);
  }

  // ── sources ──
  itemForPath(path) {
    if (!path) return null;
    return this.archive.findByFile(path) || this.archive.findByScheda(path);
  }
  isSourceFile(path) {
    return isInFolders(path, this.settings.sourceFolders) && !isInFolders(path, this.settings.libraryExclude);
  }
  libraryForFile(path) {
    let dir = dirName(path);
    while (dir) {
      const lib = this.archive.libraries.find((l) => l.folder === dir);
      if (lib) return lib.id;
      dir = dirName(dir);
    }
    return null;
  }
  vaultPathFromFileUrl(url) {
    if (!/^file:\/\//i.test(url)) return null;
    const ad = this.app.vault.adapter;
    if (!ad.getBasePath) return null;
    let p;
    try { p = decodeURIComponent(new URL(url).pathname); } catch (e) { return null; }
    p = p.replace(/^\/([A-Za-z]:)/, "$1").replace(/\\/g, "/");
    const base = ad.getBasePath().replace(/\\/g, "/").replace(/\/+$/, "");
    if (!p.toLowerCase().startsWith(base.toLowerCase() + "/")) return null;
    const rel = p.slice(base.length + 1);
    const f = this.app.vault.getAbstractFileByPath(rel);
    return f instanceof TFile ? rel : null;
  }
  editSource(item, opts) {
    return new Promise((res) => new SourceModal(this, item, opts, res).open());
  }
  async editExisting(key) {
    const it = this.archive.get(key);
    if (!it) return;
    const edited = await this.editSource(it, {
      onDelete: async () => {
        const uses = this.notesCiting(key);
        const ok = await askConfirm(this.app, t("main.deleteSourceTitle"), uses.length
          ? tn("main.deleteSourceCited", uses.length, { key })
          : t("main.deleteSourceUnused", { key }), t("common.delete"));
        if (ok) this.archive.remove(key);
      },
    });
    if (edited) await this.archive.update(key, edited);
  }
  async newManualSource(opts = {}) {
    const ed = await this.editSource({ type: "book" }, { isNew: true, heading: t("main.newSource") });
    if (!ed) return null;
    const it = this.archive.add(ed, { library: opts.library, inbox: !opts.library });
    new Notice(t("main.sourceAdded", { label: this.archive.label(it) }));
    if (opts.onDone) opts.onDone(it);
    return it;
  }
  async webMetadata(url) {
    const leaf = this.findWebLeaf(url);
    if (leaf && leaf.view.webview && leaf.view.webview.executeJavaScript) {
      try {
        const html = await leaf.view.webview.executeJavaScript("document.documentElement.outerHTML");
        if (html && html.length > 200) return await completeFromHtml(html, url);
      } catch (e) { /* download the page instead */ }
    }
    return await fetchUrlMetadata(url);
  }
  async addFromIdentifier(q, opts = {}) {
    q = String(q || "").trim();
    const isUrl = /^(https?:\/\/|www\.)/i.test(q);
    const existing = (it) => {
      new Notice(t("main.alreadyInArchive", { label: this.archive.label(it) }));
      if (opts.library) this.archive.addToLib(opts.library, it.id);
      if (opts.onDone) opts.onDone(it);
      return it;
    };
    if (isUrl) {
      const ex = this.archive.findByUrl(cleanUrl(/^www\./i.test(q) ? "https://" + q : q));
      if (ex) return existing(ex);
    }
    const n = notify(t("main.searchingData"), 0);
    let meta = null, problem = "";
    try {
      meta = isUrl ? await this.webMetadata(cleanUrl(/^www\./i.test(q) ? "https://" + q : q)) : await fetchByIdentifier(q);
    } catch (e) {
      problem = e.message || String(e);
    } finally {
      n.hide();
    }
    if (meta && meta.DOI) { const ex = this.archive.findByDoi(meta.DOI); if (ex) return existing(ex); }
    if (!meta) meta = isUrl ? { type: "webpage", URL: cleanUrl(/^www\./i.test(q) ? "https://" + q : q), accessed: todayDate() } : { type: "book" };
    const edited = await this.editSource(meta, {
      isNew: true,
      heading: t("main.checkAndSave"),
      note: problem ? t("main.notFoundAuto", { problem }) : "",
    });
    if (!edited) return null;
    const it = this.archive.add(edited, { library: opts.library, inbox: !opts.library });
    new Notice(t("main.sourceAdded", { label: this.archive.label(it) }));
    if (opts.onDone) opts.onDone(it);
    return it;
  }
  async addActiveFile() {
    const f = this.app.workspace.getActiveFile();
    if (!f) return;
    const ex = this.itemForPath(f.path);
    if (ex) { this.editExisting(ex.id); return; }
    const it = await this.addFileSource(f.path, { ask: true });
    if (it) new Notice(t("main.sourceAdded", { label: this.archive.label(it) }));
  }
  // Same name in the same folder (e.g. article.pdf and article.doc): it is the same source.
  siblingItem(path) {
    const d = dirName(path), b = baseName(path);
    for (const it of this.archive.all()) for (const f of it._files || []) if (f !== path && dirName(f) === d && baseName(f) === b) return it;
    return null;
  }
  attachFile(it, path) {
    const files = (it._files || []).filter((f) => f !== path);
    if (fileExt(path) === "pdf") files.unshift(path); else files.push(path);
    this.archive.touch(it.id, { _files: files });
  }
  async addFileSource(path, opts = {}) {
    const ex = this.itemForPath(path);
    if (ex) { if (opts.library) this.archive.addToLib(opts.library, ex.id); return ex; }
    const sib = this.siblingItem(path);
    if (sib) { this.attachFile(sib, path); if (opts.library) this.archive.addToLib(opts.library, sib.id); return sib; }
    const file = this.app.vault.getAbstractFileByPath(path);
    if (!(file instanceof TFile)) return null;
    let meta;
    const n = opts.quiet ? null : notify(t("main.readingFile", { name: file.name }), 0);
    try { meta = await metadataForFile(this.app, file); }
    catch (e) { meta = guessFromFilename(path); }
    finally { if (n) n.hide(); }
    meta._files = [path];
    if (!meta.title) meta.title = file.basename;
    meta._verify = true;
    if (opts.ask && this.settings.askMissing) {
      const edited = await this.editSource(meta, {
        isNew: true,
        heading: t("main.fileData", { name: file.name }),
        note: t("main.checkFileData"),
      });
      if (edited) meta = edited;
    }
    const lib = opts.library || this.libraryForFile(path);
    return this.archive.add(meta, { library: lib, inbox: !lib });
  }

  // ── pages ──
  needsPageConfirm(item, src) {
    if (!this.settings.confirmPage || !src || !src.page) return false;
    if (fileExt(src.path || "") !== "pdf") return false;
    if (item && item._pageOffset != null && item._pageOffset !== "") return false;
    if (this.index.hasPrintedPages(src.path)) return false;
    const labels = src.labels || this.labelsCache.get(src.path) || this.index.labelsFor(src.path);
    // short documents (up to 5 pages) rarely have printed page numbers of their own: no question for them
    const doc = this.index.docs && this.index.docs.get(src.path);
    const count = src.pages || (doc && doc.pages) || (labels ? labels.length : 0);
    if (count && count <= 5) return false;
    return !meaningfulLabels(labels);
  }
  pageLocator(item, path, page, endPage, labels) {
    if (!page) return null;
    const L = path && this.index.hasPrintedPages(path)
      ? this.index.labelsFor(path)
      : (labels || (path ? (this.labelsCache.get(path) || this.index.labelsFor(path)) : null));
    const one = (p) => {
      if (item && item._pageOffset != null && item._pageOffset !== "" && !isNaN(Number(item._pageOffset))) return String(p + Number(item._pageOffset));
      if (meaningfulLabels(L) && L[p - 1] != null && String(L[p - 1]).trim()) return String(L[p - 1]).trim();
      return String(p);
    };
    const a = one(page);
    const b = endPage && endPage !== page ? one(endPage) : null;
    return b && b !== a ? `${a}-${b}` : a;
  }
  async confirmPage(item, src) {
    const name = baseName(src.path || "") || (item ? this.archive.label(item) : t("main.document"));
    const r = await new Promise((res) => new PageModal(this.app, { name, page: src.page, endPage: src.endPage }, res).open());
    if (!r) return null;
    const printed = r.printed.replace(/\s*[–—]\s*/g, "-").trim();
    const m = /^(\d+)(?:-(\d+))?$/.exec(printed);
    if (r.remember && m && item) this.archive.touch(item.id, { _pageOffset: Number(m[1]) - src.page });
    return printed || null;
  }

  // ── citing ──
  rememberTarget(cm) {
    const info = cm.state.field(editorInfoField, false);
    const file = info && info.file;
    if (!file || file.extension !== "md") return;
    const r = cm.state.selection.main;
    const changedNote = !this.target || this.target.path !== file.path;
    this.target = { view: cm, path: file.path, from: r.from, to: r.to, time: Date.now() };
    if (changedNote) this.events.trigger("target");
  }
  fallbackTarget() {
    const leaf = this.targetLeaf();
    if (!leaf) return null;
    const v = leaf.view;
    const cm = v.editor && v.editor.cm;
    if (!cm) return null;
    const r = cm.state.selection.main;
    return { view: cm, path: v.file.path, from: r.from, to: r.to, time: Date.now() };
  }
  cmFilePath(cm) {
    const info = cm && cm.state.field(editorInfoField, false);
    return info && info.file ? info.file.path : null;
  }
  async citeAtTarget(items) {
    let tg = this.target;
    if (!tg || !(this.app.vault.getAbstractFileByPath(tg.path) instanceof TFile)) tg = this.fallbackTarget();
    if (!tg) { notify(t("main.clickNoteFirst")); return false; }
    const file = this.app.vault.getAbstractFileByPath(tg.path);
    const view = tg.view && tg.view.dom && tg.view.dom.isConnected && this.cmFilePath(tg.view) === tg.path ? tg.view : null;
    const text = view ? view.state.doc.toString() : await this.app.vault.read(file);
    const from = Math.min(tg.from, text.length), to = Math.min(Math.max(tg.to, tg.from), text.length);
    const ch = computeCiteChange(text, from, to, items, "sentence");
    if (view) view.dispatch({ changes: ch, userEvent: "input.bibliography" });
    else await this.app.vault.process(file, (data) => (data === text ? data.slice(0, ch.from) + ch.insert + data.slice(ch.to) : (() => {
      const c2 = computeCiteChange(data, Math.min(from, data.length), Math.min(to, data.length), items, "sentence");
      return data.slice(0, c2.from) + c2.insert + data.slice(c2.to);
    })()));
    const end = ch.from + ch.insert.length;
    this.target = { view, path: tg.path, from: end, to: end, time: Date.now() };
    for (const it of items) this.markUsed(it.key);
    let shown = "";
    try {
      const res = this.engine.process([{ items: items.map((x) => ({ prefix: "", suffix: "", ...x })), narrative: false }]);
      if (res && res.clusters[0]) shown = res.clusters[0].parts.map((p) => (p.kind === "note" ? t("main.notePreview", { text: p.text }) : p.text)).join(" ");
    } catch (e) { /* preview only */ }
    new Notice(shown ? t("main.citationAddedShown", { note: file.basename, shown: truncate(shown, 140) }) : t("main.citationAdded", { note: file.basename }));
    return true;
  }
  insertAtCursor(editor, items) {
    const text = editor.getValue();
    const from = editor.posToOffset(editor.getCursor("from")), to = editor.posToOffset(editor.getCursor("to"));
    const ch = computeCiteChange(text, from, to, items, "cursor");
    editor.replaceRange(ch.insert, editor.offsetToPos(ch.from), editor.offsetToPos(ch.to));
    const end = ch.from + ch.insert.length;
    editor.setCursor(editor.offsetToPos(end));
    for (const it of items) this.markUsed(it.key);
  }
  openCiteModal(editor) {
    new CiteModal(this, async (item, evt) => {
      let locator = null;
      if (evt && evt.shiftKey) {
        const v = await askText(this.app, t("main.pageToCite"), t("main.pagePrompt"), "");
        if (v == null) return;
        locator = v.trim() || null;
      }
      this.insertAtCursor(editor, [{ key: item.id, locator, label: locator ? "page" : null }]);
    }).open();
  }
  async citeFromPdf(view) {
    const file = view.file;
    if (!file) return;
    let page = null, endPage = null;
    const sel = window.getSelection();
    const pageOf = (n) => {
      const el = n && (n.nodeType === 3 ? n.parentElement : n);
      const pg = el && el.closest && el.closest(".page[data-page-number]");
      return pg ? Number(pg.dataset.pageNumber) : null;
    };
    if (sel && !sel.isCollapsed && view.containerEl.contains(sel.anchorNode)) {
      const a = pageOf(sel.anchorNode), b = pageOf(sel.focusNode) || a;
      if (a) { page = Math.min(a, b); endPage = Math.max(a, b); }
    }
    if (!page) { page = this.pdfCurrentPage(view); endPage = page; }
    const labels = await this.pdfLabels(view);
    const item = this.itemForPath(file.path) || await this.addFileSource(file.path, { ask: true });
    if (!item) return;
    let pages = 0;
    try { pages = view.viewer.child.pdfViewer.pdfDocument.numPages || 0; } catch (e) { pages = 0; }
    const src = { path: file.path, page, endPage, labels, pages };
    let loc = this.pageLocator(item, file.path, page, endPage, labels);
    if (this.needsPageConfirm(item, src)) loc = (await this.confirmPage(item, src)) || loc;
    await this.citeAtTarget([{ key: item.id, locator: loc, label: loc ? "page" : null }]);
  }
  async citeFromDocx(view) {
    if (!view.file) return;
    const [a, b] = view.pageRange();
    const item = this.itemForPath(view.file.path) || await this.addFileSource(view.file.path, { ask: true });
    if (!item) return;
    const loc = this.pageLocator(item, view.file.path, a, b, null);
    await this.citeAtTarget([{ key: item.id, locator: loc, label: loc ? "page" : null }]);
  }
  async citeFromWeb(view) {
    let url = "";
    try { url = (view.webview && view.webview.getURL && view.webview.getURL()) || view.url || ""; } catch (e) { url = view.url || ""; }
    url = cleanUrl(url);
    if (!/^https?:/i.test(url)) { notify(t("main.noWebAddress")); return; }
    let item = this.archive.findByUrl(url);
    if (item) this.archive.touch(item.id, { accessed: todayDate() });
    else {
      const n = notify(t("main.readingPage"), 0);
      let meta;
      try { meta = await this.webMetadata(url); }
      catch (e) {
        let title = "";
        try { title = view.webview.getTitle(); } catch (e2) { title = view.title || ""; }
        meta = { type: "webpage", URL: url, title, "container-title": hostOf(url) };
      } finally { n.hide(); }
      meta.URL = url;
      meta.accessed = todayDate();
      let miss = this.archive.missingFields(meta);
      if (miss.length && this.settings.askMissing) {
        const ed = await this.editSource(meta, { isNew: true, heading: t("main.completeWebData"), note: t("main.missingFields", { fields: miss.join(", ") }) });
        if (ed) meta = ed;
        miss = this.archive.missingFields(meta);
      }
      if (miss.length) meta._verify = true;
      item = this.archive.add(meta, { inbox: true });
    }
    await this.citeAtTarget([{ key: item.id }]);
  }

  async resolvePending(file, pend, key, locator) {
    const fix = (text) => {
      const clusters = parseCitations(text);
      for (const c of clusters) {
        const idx = c.items.findIndex((it) => it.key === pend);
        if (idx < 0) continue;
        let items = c.items.map((it) => ({ ...it }));
        if (!key) items.splice(idx, 1);
        else {
          items[idx].key = key;
          if (locator !== undefined) { items[idx].locator = locator || null; items[idx].label = locator ? (items[idx].label || "page") : null; }
          const dup = items.findIndex((it, j) => j !== idx && it.key === key && !it.locator);
          if (dup >= 0) items.splice(dup, 1);
        }
        let from = c.from;
        if (!items.length) { while (from > 0 && text[from - 1] === " ") from--; return { from, to: c.to, insert: "" }; }
        return { from, to: c.to, insert: formatCitationMd(items) };
      }
      return null;
    };
    let done = false;
    this.app.workspace.iterateAllLeaves((leaf) => {
      const v = leaf.view;
      if (done || !(v instanceof MarkdownView) || !v.file || v.file.path !== file.path || !v.editor || !v.editor.cm) return;
      const cm = v.editor.cm;
      const ch = fix(cm.state.doc.toString());
      if (ch) { cm.dispatch({ changes: ch, annotations: [Transaction.addToHistory.of(false)] }); done = true; }
    });
    if (!done) {
      await this.app.vault.process(file, (data) => {
        const ch = fix(data);
        return ch ? data.slice(0, ch.from) + ch.insert + data.slice(ch.to) : data;
      });
    }
  }

  markUsed(key) {
    if (!key || key.startsWith(PENDING_PREFIX)) return;
    this.recent = [key].concat(this.recent.filter((k) => k !== key)).slice(0, 50);
    saveLocal(this.app, lsKey("recent"), this.recent);
  }
  recentItems(limit) {
    const a = this.archive;
    const seen = new Set();
    const out = [];
    for (const k of this.recent) { const it = a.get(k); if (it && !seen.has(k)) { out.push(it); seen.add(k); } }
    const rest = a.all().filter((it) => !seen.has(it.id)).sort((x, y) => (y._modified || "").localeCompare(x._modified || ""));
    return out.concat(rest).slice(0, limit);
  }

  // ── drawing the citations ──
  citationData(c, rc, res) {
    const tips = [];
    if (rc) {
      for (const p of rc.parts) if (p.kind === "note") tips.push(t("main.tipNote", { n: p.n, text: p.text }));
      for (const k of rc.keys) {
        const b = res && res.bibliography.find((x) => x.key === k);
        if (b) tips.push(b.text);
      }
      for (const k of rc.missing) tips.push(t("main.tipMissing", { key: k }));
      if (rc.pending.length) tips.push(t("main.tipPending"));
    }
    const parts = rc ? rc.parts : [];
    const missing = rc ? rc.missing : [];
    const pending = rc ? rc.pending : [];
    const sig = hashString(JSON.stringify([parts.map((p) => [p.kind, p.html, p.n]), missing, pending, tips]));
    return { sig, parts, missing, pending, tip: tips.join("\n\n"), items: c.items, narrative: c.narrative, rc, raw: c.raw, lead: 0 };
  }
  renderCitationEl(data) {
    const span = createSpan({ cls: "cit-cite" });
    if (!data.parts.length && data.missing.length) span.addClass("cit-missing");
    for (const p of data.parts) {
      if (p.kind === "text") setSafeHtml(span.createSpan({ cls: "cit-text" }), p.html);
      else span.createEl("sup", { cls: "cit-note", text: String(p.n) });
    }
    if (data.missing.length) span.createSpan({ cls: "cit-missing-key", text: (data.parts.length ? " " : "") + data.missing.map((k) => `@${k}?`).join("; ") });
    if (data.pending.length) span.createSpan({ cls: "cit-pending", text: data.parts.length ? " …" : "(…)" });
    if (data.tip) setTooltipSafe(span, data.tip);
    span.addEventListener("contextmenu", (e) => { e.preventDefault(); e.stopPropagation(); this.citationMenu(e, data); });
    return span;
  }
  citationMenu(e, data) {
    const m = new Menu();
    for (const it of data.items) {
      const item = this.archive.get(it.key);
      if (item) {
        const label = this.archive.label(item);
        m.addItem((i) => i.setTitle(t("main.menuOpen", { label })).setIcon("book-open").onClick(() => this.openSource(item, {})));
        m.addItem((i) => i.setTitle(t("main.menuEdit", { label })).setIcon("pencil").onClick(() => this.editExisting(it.key)));
      } else if (!it.key.startsWith(PENDING_PREFIX)) {
        m.addItem((i) => i.setTitle(t("main.menuCreate", { key: it.key })).setIcon("plus").onClick(async () => {
          const ed = await this.editSource({ id: it.key, type: "book" }, { isNew: true, heading: t("main.newSourceKey", { key: it.key }) });
          if (ed) this.archive.add({ ...ed, id: ed.id || it.key }, { inbox: true });
        }));
      }
    }
    m.addItem((i) => i.setTitle(t("main.menuShowLibraries")).setIcon("library").onClick(() => this.openLibrary()));
    m.showAtMouseEvent(e);
  }
  storeRendered(items, rc) {
    const id = "c" + (++this.renderedSeq);
    this.rendered.set(id, { items, rc });
    if (this.rendered.size > 3000) this.rendered.delete(this.rendered.keys().next().value);
    return id;
  }
  processText(text) {
    if (!this.engine.isReady()) return null;
    const k = `${this.archive.version}|${this.engine.version}|${this.settingsVersion}|${text.length}|${hashString(text)}`;
    if (this.textCache.has(k)) return this.textCache.get(k);
    const clusters = parseCitations(text, { knownKey: (x) => this.archive.has(x) });
    const res = this.engine.process(clusters.map((c) => ({ items: c.items, narrative: c.narrative })));
    const out = res ? { clusters, res } : null;
    if (this.textCache.size > 30) this.textCache.delete(this.textCache.keys().next().value);
    this.textCache.set(k, out);
    return out;
  }
  refreshEditors() {
    this.app.workspace.iterateAllLeaves((leaf) => {
      const v = leaf.view;
      if (v instanceof MarkdownView && v.editor && v.editor.cm) {
        try { v.editor.cm.dispatch({ effects: citRefresh.of(null) }); } catch (e) { /* editor closed */ }
      }
    });
  }
  rerenderPreviews() {
    this.app.workspace.iterateAllLeaves((leaf) => {
      const v = leaf.view;
      if (v instanceof MarkdownView && v.getMode() === "preview" && v.previewMode && v.previewMode.rerender) {
        try { v.previewMode.rerender(true); } catch (e) { /* ignore */ }
      }
    });
  }

  // ── the "Notes and bibliography" block at the bottom of the notes ──
  buildBlock(res) {
    if (!res) return "";
    const notes = res.notes, bib = res.bibliography, miss = res.missing.filter((k) => !k.startsWith(PENDING_PREFIX));
    if (!notes.length && !bib.length && !miss.length) return "";
    const L = [blockStartFull(), `> [!${BLOCK_CALLOUT}] ${this.settings.blockTitle || td("block.title")}`];
    if (notes.length) {
      L.push(`> **${td("block.notes")}**`, ">");
      for (const n of notes) L.push(`> ${n.n}. ${cslHtmlToMd(n.html)}`);
    }
    if (bib.length) {
      if (notes.length) L.push(">");
      L.push(`> **${td("block.bibliography")}**`);
      for (const b of bib) L.push(">", `> ${cslHtmlToMd(b.html)}`);
    }
    if (miss.length) L.push(">", `> ⚠ ${td("block.missing", { keys: miss.map((k) => "@" + k).join(", ") })}`);
    L.push("", BLOCK_END);
    return L.join("\n");
  }
  blockChange(text) {
    // without the archive every citation would look missing: the block is left as it is
    if (this.isUnloaded || !this.archive.loaded || !this.engine.isReady()) return null;
    const blk = blockRange(text);
    const doc = text.includes("@") ? this.processText(text) : { clusters: [], res: null };
    if (!doc) return null;
    const hasCites = doc.clusters.some((c) => c.items.some((i) => !i.key.startsWith(PENDING_PREFIX)));
    const block = hasCites && this.settings.writeBlock ? this.buildBlock(doc.res) : "";
    if (blk) {
      if (text.slice(blk.from, blk.to) === block) return null;
      if (!block) {
        let from = blk.from;
        while (from > 0 && text[from - 1] === "\n") from--;
        let to = blk.to;
        if (text[to] === "\n") to++;
        return { from, to, insert: from > 0 ? "\n" : "" };
      }
      return { from: blk.from, to: blk.to, insert: block };
    }
    if (!block) return null;
    const trailing = /\n*$/.exec(text)[0].length;
    const prefix = !text.length ? "" : trailing >= 2 ? "" : trailing === 1 ? "\n" : "\n\n";
    return { from: text.length, to: text.length, insert: prefix + block + "\n" };
  }
  scheduleBlockUpdate(cm, delay) {
    clearTimeout(this.blockTimers.get(cm));
    this.blockTimers.set(cm, setTimeout(() => this.updateBlockInView(cm), delay || 1200));
  }
  updateBlockInView(cm) {
    if (!cm.dom || !cm.dom.isConnected) return;
    const path = this.cmFilePath(cm);
    if (!path || !path.endsWith(".md")) return;
    if (cm.composing) { this.scheduleBlockUpdate(cm, 800); return; }
    const ch = this.blockChange(cm.state.doc.toString());
    if (!ch) return;
    cm.dispatch({ changes: ch, annotations: [Transaction.addToHistory.of(false), citOwnChange.of(true)] });
  }
  openEditorFor(path) {
    let cm = null;
    this.app.workspace.iterateAllLeaves((leaf) => {
      const v = leaf.view;
      if (!cm && v instanceof MarkdownView && v.file && v.file.path === path && v.editor && v.editor.cm) cm = v.editor.cm;
    });
    return cm;
  }
  async updateNoteBlock(file) {
    const cm = this.openEditorFor(file.path);
    if (cm) { this.updateBlockInView(cm); return; }
    await this.app.vault.process(file, (data) => {
      const ch = this.blockChange(data);
      return ch ? data.slice(0, ch.from) + ch.insert + data.slice(ch.to) : data;
    });
  }
  async refreshAllNotes(announce) {
    if (!this.engine.isReady()) return;
    let n = 0;
    for (const [path] of Array.from(this.usage)) {
      const f = this.app.vault.getAbstractFileByPath(path);
      if (!(f instanceof TFile)) continue;
      try { await this.updateNoteBlock(f); n++; } catch (e) { logError("update", path, e); }
      if (n % 20 === 0) await sleep(1);
    }
    if (announce) notify(tn("main.notesUpdated", n));
  }
  async updateClosedNotes() {
    const keys = this.pendingKeys;
    this.pendingKeys = new Set();
    const all = keys.has("*");
    for (const [path, list] of Array.from(this.usage)) {
      if (!all && !list.some((k) => keys.has(k))) continue;
      if (this.openEditorFor(path)) continue;
      const f = this.app.vault.getAbstractFileByPath(path);
      if (f instanceof TFile) { try { await this.updateNoteBlock(f); } catch (e) { logError(e); } }
    }
  }

  // ── who cites what ──
  setUsage(path, text) {
    const keys = text.includes("@")
      ? Array.from(new Set(parseCitations(text, { knownKey: (k) => this.archive.has(k) }).flatMap((c) => c.items.map((i) => i.key)).filter((k) => !k.startsWith(PENDING_PREFIX))))
      : [];
    if (keys.length || text.includes(BLOCK_START)) this.usage.set(path, keys);
    else this.usage.delete(path);
  }
  async scanUsage() {
    const files = this.app.vault.getMarkdownFiles();
    for (let i = 0; i < files.length; i++) {
      try { this.setUsage(files[i].path, await this.app.vault.cachedRead(files[i])); } catch (e) { /* file gone */ }
      if (i % 100 === 99) await sleep(1);
    }
    this.events.trigger("usage");
  }
  keysInNote(path) {
    const cm = this.openEditorFor(path);
    if (cm) {
      const text = cm.state.doc.toString();
      return Array.from(new Set(parseCitations(text, { knownKey: (k) => this.archive.has(k) }).flatMap((c) => c.items.map((i) => i.key)).filter((k) => !k.startsWith(PENDING_PREFIX))));
    }
    return this.usage.get(path) || [];
  }
  notesCiting(key) {
    const out = [];
    for (const [path, keys] of this.usage) if (keys.includes(key)) out.push(path);
    return out;
  }
  async renameKeyInNotes(oldKey, newKey) {
    const esc = oldKey.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`@${esc}(?![\\p{L}\\p{N}_:.#$%&\\-+?<>~/]*[\\p{L}\\p{N}_])`, "gu");
    const fix = (text) => {
      const cl = parseCitations(text, { knownKey: (k) => k === oldKey || this.archive.has(k) });
      let out = "", pos = 0, changed = false;
      for (const c of cl) {
        if (!c.items.some((i) => i.key === oldKey)) continue;
        out += text.slice(pos, c.from) + c.raw.replace(re, "@" + newKey);
        pos = c.to;
        changed = true;
      }
      return changed ? out + text.slice(pos) : null;
    };
    let n = 0;
    for (const path of this.notesCiting(oldKey)) {
      const cm = this.openEditorFor(path);
      if (cm) {
        const cur = cm.state.doc.toString();
        const nt = fix(cur);
        if (nt != null) { cm.dispatch({ changes: { from: 0, to: cur.length, insert: nt } }); n++; }
        continue;
      }
      const f = this.app.vault.getAbstractFileByPath(path);
      if (f instanceof TFile) await this.app.vault.process(f, (d) => { const nt = fix(d); if (nt != null) n++; return nt != null ? nt : d; });
    }
    if (n) notify(tn("main.keyRenamed", n, { from: oldKey, to: newKey }));
  }

  // ── file events ──
  onModify(f) {
    if (!(f instanceof TFile)) return;
    if (f.path === this.archive.path) {
      clearTimeout(this.archiveTimer);
      this.archiveTimer = setTimeout(() => this.archive.onExternalChange().catch((e) => logError(e)), 300);
      return;
    }
    if (f.extension === "md") {
      clearTimeout(this.usageTimers.get(f.path));
      this.usageTimers.set(f.path, setTimeout(async () => {
        this.usageTimers.delete(f.path);
        try {
          const before = JSON.stringify(this.usage.get(f.path) || []);
          this.setUsage(f.path, await this.app.vault.cachedRead(f));
          if (JSON.stringify(this.usage.get(f.path) || []) !== before) this.events.trigger("usage");
        } catch (e) { /* ignore */ }
      }, 1000));
    }
  }
  onRename(f, oldPath) {
    const a = this.archive;
    const move = (p) => (p === oldPath ? f.path : (p && p.startsWith(oldPath + "/") ? f.path + p.slice(oldPath.length) : p));
    const changed = [];
    for (const it of a.all()) {
      const files = (it._files || []).map(move);
      const notePath = it._note ? move(it._note) : it._note;
      if (!arrEq(files, it._files || []) || notePath !== it._note) {
        it._files = files;
        if (notePath) it._note = notePath;
        it._modified = nowISO();
        changed.push(it.id);
      }
    }
    for (const l of a.libraries) if (l.folder && move(l.folder) !== l.folder) { l.folder = move(l.folder); l._modified = nowISO(); changed.push("lib"); }
    if (changed.length) { a.saveSoon(); a.changed(changed); }
    if (this.usage.has(oldPath)) { this.usage.set(f.path, this.usage.get(oldPath)); this.usage.delete(oldPath); }
    if (this.target && this.target.path === oldPath) this.target.path = f.path;
    if (f instanceof TFile && INDEX_EXTS.includes(f.extension)) this.indexSoon();
  }
  onCreate(f) {
    if (f instanceof TFile && this.archive.isConflictCopy(f.path)) {
      clearTimeout(this.conflictTimer);
      this.conflictTimer = setTimeout(() => { if (!this.isUnloaded) this.archive.mergeConflictsNow().catch((e) => logError("archive", e)); }, 1000);
      return;
    }
    if (!(f instanceof TFile) || !this.settings.autoAddNewFiles || !Platform.isDesktopApp) return;
    if (f.extension === "md" || !SOURCE_EXTS.includes(f.extension) || !this.isSourceFile(f.path)) return;
    setTimeout(async () => {
      if (this.isUnloaded || !(this.app.vault.getAbstractFileByPath(f.path) instanceof TFile) || this.itemForPath(f.path)) return;
      const it = await this.addFileSource(f.path, { quiet: true });
      if (it) {
        const lib = this.archive.libsOf(it.id)[0];
        notify(t("main.newSourceIn", { name: f.name, library: lib ? lib.name : this.archive.inbox().name }));
      }
      this.indexSoon();
    }, 3000);
  }
  onDelete(f) {
    if (f instanceof TFile && f.extension === "md" && this.usage.delete(f.path)) this.events.trigger("usage");
  }
  indexSoon() {
    if (!(Platform.isDesktopApp || this.settings.indexOnMobile)) return;
    clearTimeout(this.indexTimer);
    this.indexTimer = setTimeout(() => this.index.update(), 4000);
  }
  async rebuildIndex() {
    if (!(Platform.isDesktopApp || this.settings.indexOnMobile)) { new Notice(t("main.indexOffMobile")); return; }
    this.index.docs.clear();
    try { await this.index.store("readwrite", (s) => s.clear()); } catch (e) { /* ignore */ }
    notify(t("main.reindexing"));
    await this.index.update();
    notify(tn("main.docsIndexed", this.index.docs.size));
  }

  // ── libraries from the source folders ──
  async importFolders(announce) {
    const s = this.settings, a = this.archive;
    let added = 0, libs = 0;
    const filesIn = (folder) => {
      const out = [];
      const walk = (f) => {
        for (const c of f.children) {
          if (c instanceof TFolder) { if (!isInFolders(c.path, s.libraryExclude)) walk(c); }
          else if (c instanceof TFile && SOURCE_EXTS.includes(c.extension) && c.extension !== "md") out.push(c);
        }
      };
      walk(folder);
      return out;
    };
    const visit = async (folder, parentId, isRoot) => {
      let libId = parentId;
      if (!isRoot) {
        if (!filesIn(folder).length) return;
        let lib = a.libraries.find((l) => l.folder === folder.path);
        if (!lib) { lib = a.addLib(folder.name, parentId, { folder: folder.path }); libs++; }
        libId = lib.id;
      }
      const rank = (f) => (f instanceof TFolder ? 9 : f.extension === "pdf" ? 0 : f.extension === "docx" ? 1 : 2);
      const children = folder.children.slice().sort((x, y) => rank(x) - rank(y) || x.name.localeCompare(y.name));
      for (const c of children) {
        if (c instanceof TFolder) {
          if (!isInFolders(c.path, s.libraryExclude)) await visit(c, libId, false);
        } else if (c instanceof TFile && SOURCE_EXTS.includes(c.extension) && c.extension !== "md") {
          let it = this.itemForPath(c.path);
          if (!it) {
            const n0 = a.items.size;
            it = await this.addFileSource(c.path, { library: libId || undefined, quiet: true });
            if (a.items.size > n0) added++;
          }
          if (it && libId) a.addToLib(libId, it.id);
        }
      }
    };
    const n = announce ? notify(t("main.importing"), 0) : null;
    try {
      for (const root of s.sourceFolders) {
        const folder = this.app.vault.getAbstractFileByPath(normalizePath(root));
        if (folder instanceof TFolder) await visit(folder, null, true);
      }
    } finally {
      if (n) n.hide();
    }
    await a.save();
    if (announce || added || libs) {
      const msg = t("main.importDone", { libraries: tn("main.librariesCreated", libs), sources: tn("main.sourcesAdded", added) });
      notify(added ? `${msg} ${t("main.importVerify")}` : msg);
    }
  }

  // ── previews and bibliographies ──
  previewItem(item) {
    const s = this.settings;
    const CSL = this.styles.CSL;
    if (!CSL || !this.engine.ready.has(s.style)) return null;
    const tmp = "__preview";
    const csl = {};
    for (const [k, v] of Object.entries(item)) if (!k.startsWith("_") && v !== "" && v != null) csl[k] = v;
    csl.id = tmp;
    if (!csl.type) csl.type = "document";
    const sys = { retrieveLocale: (l) => this.styles.retrieveLocale(l), retrieveItem: (id) => (id === tmp ? deepClone(csl) : undefined) };
    const mainIsNote = this.engine.mainIsNote();
    const note = this.engine.placement(csl, mainIsNote) === "note";
    const mainEng = new CSL.Engine(sys, this.styles.applyTweaks(this.engine.ready.get(s.style)), this.cslLocale(), true);
    let cit;
    if (note && !mainIsNote && this.engine.ready.has(s.noteStyle)) {
      const ne = new CSL.Engine(sys, this.styles.applyTweaks(this.engine.ready.get(s.noteStyle)), this.cslLocale(), true);
      ne.updateItems([tmp]);
      cit = ne.previewCitationCluster({ citationItems: [{ id: tmp }], properties: { noteIndex: 1 } }, [], [], "html");
    } else {
      mainEng.updateItems([tmp]);
      cit = mainEng.previewCitationCluster({ citationItems: [{ id: tmp }], properties: { noteIndex: note ? 1 : 0 } }, [], [], "html");
    }
    let bib = null;
    if (this.engine.inBibliography(csl)) {
      mainEng.updateItems([tmp]);
      const b = mainEng.makeBibliography();
      if (b && b[1] && b[1][0]) bib = b[1][0].replace(/^\s*<div class="csl-entry">/, "").replace(/<\/div>\s*$/, "");
    }
    return { cit, bib, note };
  }
  testStyle(xml) {
    const CSL = this.styles.CSL;
    const items = this.archive.all().filter((x) => !NOTE_TYPES.includes(x.type)).slice(0, 4);
    if (!items.length) items.push({ id: "example", type: "book", title: t("main.sampleTitle"), author: [{ family: t("main.sampleFamily"), given: t("main.sampleGiven") }], issued: dateParts(2024), publisher: t("main.samplePublisher") });
    const map = new Map(items.map((x) => [x.id, this.archive.cslItem(x.id) || x]));
    const sys = { retrieveLocale: (l) => this.styles.retrieveLocale(l), retrieveItem: (id) => deepClone(map.get(id)) };
    const eng = new CSL.Engine(sys, xml, this.cslLocale(), true);
    const cits = items.map((x, i) => ({ citationID: "t" + i, citationItems: [{ id: x.id, locator: "12", label: "page" }], properties: { noteIndex: i + 1 } }));
    const res = eng.rebuildProcessorState(cits, "html", []);
    const b = eng.makeBibliography();
    return { cites: res.map((r) => r[2]), bib: b && b[1] ? b[1] : [] };
  }
  bibliographyFor(keys) {
    const valid = Array.from(new Set(keys)).filter((k) => this.archive.has(k));
    if (!this.engine.isReady() || !valid.length) return { entries: [], skipped: 0, hanging: true };
    const res = this.engine.process([], { uncited: valid });
    const inBib = valid.filter((k) => this.engine.inBibliography(this.archive.get(k))).length;
    return { entries: res ? res.bibliography : [], skipped: valid.length - inBib, hanging: res ? res.hanging !== false : true };
  }
  // Copies the bibliography of these sources for Word (formatted), as plain text or as Markdown. The label of what
  // is copied is no longer shown, so that the message stays one translatable sentence.
  async copyBibliography(keys, label, format = "word") {
    const b = this.bibliographyFor(keys);
    let entries = b.entries;
    if (!entries.length && keys.length === 1 && this.archive.has(keys[0])) {
      const res = this.engine.process([{ items: [{ key: keys[0], prefix: "", suffix: "" }], narrative: false }]);
      const note = res && res.notes[0];
      if (note) entries = [{ key: keys[0], html: note.html, text: note.text }];
    }
    if (!entries.length) { notify(t("main.nothingToCopy")); return; }
    const text = entries.map((e) => e.text).join("\n");
    try {
      if (format === "text") await navigator.clipboard.writeText(text);
      else if (format === "markdown") await navigator.clipboard.writeText(entries.map((e) => cslHtmlToMd(e.html)).join("\n\n"));
      else await writeClipboard(OWN_COPY_MARK + this.word.bibliographyHtml(entries, b.hanging), text);
      notify(format === "markdown" || format === "text"
        ? tn("main.entriesCopied", entries.length) : tn("main.entriesCopiedWord", entries.length));
    } catch (e) {
      notify(t("main.clipboardFailed", { error: e.message }));
    }
  }
  async copyNoteForWord(editor) {
    const full = editor.getValue();
    let from = editor.posToOffset(editor.getCursor("from")), to = editor.posToOffset(editor.getCursor("to"));
    if (from === to) { from = 0; to = full.length; }
    let html = this.word.fromMarkdown(full, from, to);
    let seg = full.slice(from, to);
    const blk = blockRange(seg);
    if (blk) seg = seg.slice(0, blk.from) + seg.slice(blk.to);
    if (!html) html = OWN_COPY_MARK + mdBlocksToHtml(seg.replace(/^---\r?\n[\s\S]*?\r?\n(?:---|\.\.\.)[ \t]*(?:\r?\n|$)/, "").replace(/%%[\s\S]*?%%/g, ""), (s) => mdInlineToHtml(s));
    try {
      await writeClipboard(html, seg);
      notify(t("main.noteCopied"));
    } catch (e) {
      notify(t("main.clipboardFailed", { error: e.message }));
    }
  }
}

module.exports = BibliographyPlugin;
