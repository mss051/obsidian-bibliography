// ───────────────────────────── "Libraries" panel and viewer for Word files ─────────────────────────────

addStrings({
  en: {
    "view.title": "Libraries",
    "view.styleTooltip": "Citation style: changing it updates every note",
    "view.moreStyles": "More styles…",
    "view.addTooltip": "Add a source or a library",
    "view.copyBibTooltip": "Copy the bibliography (for Word)",
    "view.moreTooltip": "More",
    "view.searchPlaceholder": "Search by author, title, year…",
    "view.sources.one": "{n} source",
    "view.sources.other": "{n} sources",
    "view.reading": "reading documents {done}/{total}: {file}",
    "view.indexed.one": "{n} indexed document",
    "view.indexed.other": "{n} indexed documents",
    "view.loading": "Loading the source archive…",
    "view.results": "Results: {n}",
    "view.noResults": "No source found.",
    "view.inThisNote": "In this note",
    "view.noCitationsIn": "No citations in “{note}”.",
    "view.missingKey": "@{key}: not in the archive — click to create it",
    "view.newSourceHeading": "New source @{key}",
    "view.noLibraries": "No libraries. Use + to create one or to add sources.",
    "view.allSources": "All sources",
    "view.emptyLibrary": "Empty: drag sources here, or files from the file explorer.",
    "view.missingFields": "Missing: {fields}",
    "view.autoData": "Data found automatically: check them against the original",
    "view.fileNotFound": "File not found: {path}",
    "view.editHint": "(right-click → Edit the data)",
    "view.citeTooltip": "Cite in the note, at the sentence where you left off",
    "view.filesAdded.one": "{n} file added to “{library}”.",
    "view.filesAdded.other": "{n} files added to “{library}”.",
    "view.menuFromWeb": "From a web address, DOI or ISBN…",
    "view.menuFromOpenFile": "From the open file",
    "view.menuManual": "Enter by hand…",
    "view.menuNewLibrary": "New library…",
    "view.newLibraryTitle": "New library",
    "view.libraryName": "Library name",
    "view.menuCopyBib": "Copy bibliography…",
    "view.menuCopyBibWord": "Copy bibliography from a Word file…",
    "view.menuChangeStyle": "Change style…",
    "view.menuRefreshAll": "Update footnotes and bibliographies in every note",
    "view.menuReindex": "Read the documents again (index)",
    "view.menuImportFolders": "Add libraries from the source folders",
    "view.menuSettings": "Settings",
    "view.menuAddSourceHere": "Add a source here…",
    "view.menuNewSublibrary": "New sub-library…",
    "view.newSublibraryTitle": "New sub-library",
    "view.name": "Name",
    "view.menuRename": "Rename…",
    "view.renameLibraryTitle": "Rename library",
    "view.menuMoveTo": "Move to…",
    "view.moveInside": "Move inside…",
    "view.menuCopyLibBib": "Copy the library's bibliography",
    "view.menuDeleteLibrary": "Delete the library",
    "view.deleteLibraryTitle": "Delete the library?",
    "view.deleteLibraryText": "The library “{name}” disappears; its sources stay in the archive and in the other libraries. Its sub-libraries move up one level.",
    "view.menuCite": "Cite in the note",
    "view.menuCiteWithPage": "Cite with page…",
    "view.pageTitle": "Page to cite",
    "view.pageLabel": "Page or pages (e.g. 98 or 98-101)",
    "view.menuEditData": "Edit the data…",
    "view.menuCopyEntry": "Copy the bibliography entry",
    "view.menuCopyKey": "Copy the citation [@key]",
    "view.copied": "Copied: {text}",
    "view.menuAddToLibrary": "Add to a library…",
    "view.addTo": "Add to…",
    "view.menuRemoveFrom": "Remove from “{name}”",
    "view.menuOpenNote": "Open the reading note",
    "view.menuReveal": "Show the file in the vault",
    "view.menuOpenDefault": "Open with the default app",
    "view.menuOpenBrowser": "Open in the browser",
    "view.menuDeleteSource": "Delete the source…",
    "view.deleteSourceTitle": "Delete the source?",
    "view.deleteSourceUsed.one": "@{key} is cited in {n} note ({list}): the citation will stay there but turn red.",
    "view.deleteSourceUsed.other": "@{key} is cited in {n} notes ({list}): the citations will stay there but turn red.",
    "view.deleteSourceUnused": "The source @{key} disappears from the archive and from the libraries. The files in the vault are not touched.",
    "view.docxTitle": "Word document",
    "view.openInWord": "Open in Word",
    "view.docxCite": "Cite this (visible page or selected text)",
    "view.opening": "Opening the document…",
    "view.approxPages": "Approximate page numbers: the file does not contain the page breaks computed by Word.",
    "view.cannotOpen": "Cannot open the document: {error}",
    "view.welcomeTitle": "Getting started",
    "view.welcomeText": "Gather your PDFs, Word files and web pages in libraries and cite them in your notes, in any citation style. Footnotes and bibliography are written at the bottom of each note.",
    "view.welcomeFolder": "Choose a folder with your PDFs and Word files",
    "view.welcomeAdd": "Add a source by DOI, ISBN or web address",
    "view.welcomeHint": "To cite, write [@key] in a note, or open a PDF or web page and press “Cite this”. Text you paste from your sources gets its citation by itself.",
  },
  it: {
    "view.title": "Librerie",
    "view.styleTooltip": "Stile delle citazioni: cambiandolo si aggiornano tutte le note",
    "view.moreStyles": "Altri stili…",
    "view.addTooltip": "Aggiungi una fonte o una libreria",
    "view.copyBibTooltip": "Copia la bibliografia (per Word)",
    "view.moreTooltip": "Altro",
    "view.searchPlaceholder": "Cerca per autore, titolo, anno…",
    "view.sources.one": "{n} fonte",
    "view.sources.other": "{n} fonti",
    "view.reading": "leggo i documenti {done}/{total}: {file}",
    "view.indexed.one": "{n} documento letto",
    "view.indexed.other": "{n} documenti letti",
    "view.loading": "Carico l'archivio delle fonti…",
    "view.results": "Risultati: {n}",
    "view.noResults": "Nessuna fonte trovata.",
    "view.inThisNote": "In questa nota",
    "view.noCitationsIn": "Nessuna citazione in «{note}».",
    "view.missingKey": "@{key}: non è nell'archivio — clic per crearla",
    "view.newSourceHeading": "Nuova fonte @{key}",
    "view.noLibraries": "Nessuna libreria. Usa + per crearne una o per aggiungere fonti.",
    "view.allSources": "Tutte le fonti",
    "view.emptyLibrary": "Vuota: trascina qui fonti o file dal pannello dei file.",
    "view.missingFields": "Mancano: {fields}",
    "view.autoData": "Dati ricavati in automatico: controllali sull'originale",
    "view.fileNotFound": "File non trovato: {path}",
    "view.editHint": "(clic destro → Modifica i dati)",
    "view.citeTooltip": "Cita nella nota, sulla frase dove eri rimasto",
    "view.filesAdded.one": "{n} file aggiunto a «{library}».",
    "view.filesAdded.other": "{n} file aggiunti a «{library}».",
    "view.menuFromWeb": "Da indirizzo web, DOI o ISBN…",
    "view.menuFromOpenFile": "Dal file aperto",
    "view.menuManual": "Scritta a mano…",
    "view.menuNewLibrary": "Nuova libreria…",
    "view.newLibraryTitle": "Nuova libreria",
    "view.libraryName": "Nome della libreria",
    "view.menuCopyBib": "Copia bibliografia…",
    "view.menuCopyBibWord": "Copia bibliografia da un file Word…",
    "view.menuChangeStyle": "Cambia stile…",
    "view.menuRefreshAll": "Aggiorna note e bibliografie in tutte le note",
    "view.menuReindex": "Rileggi i documenti (indice)",
    "view.menuImportFolders": "Aggiungi le librerie dalle cartelle delle fonti",
    "view.menuSettings": "Impostazioni",
    "view.menuAddSourceHere": "Aggiungi una fonte qui…",
    "view.menuNewSublibrary": "Nuova sottolibreria…",
    "view.newSublibraryTitle": "Nuova sottolibreria",
    "view.name": "Nome",
    "view.menuRename": "Rinomina…",
    "view.renameLibraryTitle": "Rinomina libreria",
    "view.menuMoveTo": "Sposta in…",
    "view.moveInside": "Sposta dentro…",
    "view.menuCopyLibBib": "Copia bibliografia della libreria",
    "view.menuDeleteLibrary": "Elimina la libreria",
    "view.deleteLibraryTitle": "Eliminare la libreria?",
    "view.deleteLibraryText": "La libreria «{name}» sparisce; le fonti restano nell'archivio e nelle altre librerie. Le sottolibrerie salgono di un livello.",
    "view.menuCite": "Cita nella nota",
    "view.menuCiteWithPage": "Cita con pagina…",
    "view.pageTitle": "Pagina da citare",
    "view.pageLabel": "Pagina o pagine (es. 98 oppure 98-101)",
    "view.menuEditData": "Modifica i dati…",
    "view.menuCopyEntry": "Copia la voce di bibliografia",
    "view.menuCopyKey": "Copia la citazione [@chiave]",
    "view.copied": "Copiato: {text}",
    "view.menuAddToLibrary": "Aggiungi a una libreria…",
    "view.addTo": "Aggiungi a…",
    "view.menuRemoveFrom": "Togli da «{name}»",
    "view.menuOpenNote": "Apri la scheda di lettura",
    "view.menuReveal": "Mostra il file nel vault",
    "view.menuOpenDefault": "Apri con l'app predefinita",
    "view.menuOpenBrowser": "Apri nel browser",
    "view.menuDeleteSource": "Elimina la fonte…",
    "view.deleteSourceTitle": "Eliminare la fonte?",
    "view.deleteSourceUsed.one": "@{key} è citata in {n} nota ({list}): lì la citazione resterà ma diventerà rossa.",
    "view.deleteSourceUsed.other": "@{key} è citata in {n} note ({list}): lì la citazione resterà ma diventerà rossa.",
    "view.deleteSourceUnused": "La fonte @{key} sparisce dall'archivio e dalle librerie. I file nel vault non vengono toccati.",
    "view.docxTitle": "Documento Word",
    "view.openInWord": "Apri in Word",
    "view.docxCite": "Cita questo (pagina visibile o testo selezionato)",
    "view.opening": "Apro il documento…",
    "view.approxPages": "Numeri di pagina approssimativi: il file non contiene le interruzioni di pagina calcolate da Word.",
    "view.cannotOpen": "Impossibile aprire il documento: {error}",
    "view.welcomeTitle": "Per cominciare",
    "view.welcomeText": "Raccogli PDF, file Word e pagine web in librerie e citali nelle note, in qualunque stile. Note a piè di pagina e bibliografia vengono scritte in fondo a ogni nota.",
    "view.welcomeFolder": "Scegli una cartella con i tuoi PDF e file Word",
    "view.welcomeAdd": "Aggiungi una fonte da DOI, ISBN o indirizzo web",
    "view.welcomeHint": "Per citare scrivi [@chiave] in una nota, oppure apri un PDF o una pagina web e premi «Cita questo». Il testo che incolli dalle tue fonti riceve da solo la citazione.",
  },
  es: {
    "view.title": "Bibliotecas",
    "view.styleTooltip": "Estilo de citas: al cambiarlo se actualizan todas las notas",
    "view.moreStyles": "Más estilos…",
    "view.addTooltip": "Añadir una fuente o una biblioteca",
    "view.copyBibTooltip": "Copiar la bibliografía (para Word)",
    "view.moreTooltip": "Más",
    "view.searchPlaceholder": "Buscar por autor, título, año…",
    "view.sources.one": "{n} fuente",
    "view.sources.other": "{n} fuentes",
    "view.reading": "leyendo documentos {done}/{total}: {file}",
    "view.indexed.one": "{n} documento leído",
    "view.indexed.other": "{n} documentos leídos",
    "view.loading": "Cargando el archivo de fuentes…",
    "view.results": "Resultados: {n}",
    "view.noResults": "No se ha encontrado ninguna fuente.",
    "view.inThisNote": "En esta nota",
    "view.noCitationsIn": "No hay citas en «{note}».",
    "view.missingKey": "@{key}: no está en el archivo — haz clic para crearla",
    "view.newSourceHeading": "Nueva fuente @{key}",
    "view.noLibraries": "No hay bibliotecas. Usa + para crear una o para añadir fuentes.",
    "view.allSources": "Todas las fuentes",
    "view.emptyLibrary": "Vacía: arrastra aquí fuentes, o archivos desde el explorador de archivos.",
    "view.missingFields": "Faltan: {fields}",
    "view.autoData": "Datos obtenidos automáticamente: compruébalos con el original",
    "view.fileNotFound": "Archivo no encontrado: {path}",
    "view.editHint": "(clic derecho → Editar los datos)",
    "view.citeTooltip": "Citar en la nota, en la frase donde te quedaste",
    "view.filesAdded.one": "{n} archivo añadido a «{library}».",
    "view.filesAdded.other": "{n} archivos añadidos a «{library}».",
    "view.menuFromWeb": "Desde una dirección web, DOI o ISBN…",
    "view.menuFromOpenFile": "Desde el archivo abierto",
    "view.menuManual": "Introducir a mano…",
    "view.menuNewLibrary": "Nueva biblioteca…",
    "view.newLibraryTitle": "Nueva biblioteca",
    "view.libraryName": "Nombre de la biblioteca",
    "view.menuCopyBib": "Copiar bibliografía…",
    "view.menuCopyBibWord": "Copiar bibliografía de un archivo de Word…",
    "view.menuChangeStyle": "Cambiar estilo…",
    "view.menuRefreshAll": "Actualizar notas al pie y bibliografías en todas las notas",
    "view.menuReindex": "Volver a leer los documentos (índice)",
    "view.menuImportFolders": "Añadir bibliotecas desde las carpetas de fuentes",
    "view.menuSettings": "Ajustes",
    "view.menuAddSourceHere": "Añadir una fuente aquí…",
    "view.menuNewSublibrary": "Nueva subbiblioteca…",
    "view.newSublibraryTitle": "Nueva subbiblioteca",
    "view.name": "Nombre",
    "view.menuRename": "Cambiar nombre…",
    "view.renameLibraryTitle": "Cambiar el nombre de la biblioteca",
    "view.menuMoveTo": "Mover a…",
    "view.moveInside": "Mover dentro de…",
    "view.menuCopyLibBib": "Copiar la bibliografía de la biblioteca",
    "view.menuDeleteLibrary": "Eliminar la biblioteca",
    "view.deleteLibraryTitle": "¿Eliminar la biblioteca?",
    "view.deleteLibraryText": "La biblioteca «{name}» desaparece; sus fuentes siguen en el archivo y en las demás bibliotecas. Sus subbibliotecas suben un nivel.",
    "view.menuCite": "Citar en la nota",
    "view.menuCiteWithPage": "Citar con página…",
    "view.pageTitle": "Página que citar",
    "view.pageLabel": "Página o páginas (p. ej., 98 o 98-101)",
    "view.menuEditData": "Editar los datos…",
    "view.menuCopyEntry": "Copiar la entrada bibliográfica",
    "view.menuCopyKey": "Copiar la cita [@clave]",
    "view.copied": "Copiado: {text}",
    "view.menuAddToLibrary": "Añadir a una biblioteca…",
    "view.addTo": "Añadir a…",
    "view.menuRemoveFrom": "Quitar de «{name}»",
    "view.menuOpenNote": "Abrir la ficha de lectura",
    "view.menuReveal": "Mostrar el archivo en la bóveda",
    "view.menuOpenDefault": "Abrir con la aplicación predeterminada",
    "view.menuOpenBrowser": "Abrir en el navegador",
    "view.menuDeleteSource": "Eliminar la fuente…",
    "view.deleteSourceTitle": "¿Eliminar la fuente?",
    "view.deleteSourceUsed.one": "@{key} está citada en {n} nota ({list}): la cita seguirá ahí, pero en rojo.",
    "view.deleteSourceUsed.other": "@{key} está citada en {n} notas ({list}): las citas seguirán ahí, pero en rojo.",
    "view.deleteSourceUnused": "La fuente @{key} desaparece del archivo y de las bibliotecas. Los archivos de la bóveda no se modifican.",
    "view.docxTitle": "Documento de Word",
    "view.openInWord": "Abrir en Word",
    "view.docxCite": "Citar esto (página visible o texto seleccionado)",
    "view.opening": "Abriendo el documento…",
    "view.approxPages": "Números de página aproximados: el archivo no contiene los saltos de página calculados por Word.",
    "view.cannotOpen": "No se puede abrir el documento: {error}",
    "view.welcomeTitle": "Para empezar",
    "view.welcomeText": "Reúne tus PDF, archivos de Word y páginas web en bibliotecas y cítalos en tus notas, con cualquier estilo de citas. Las notas al pie y la bibliografía se escriben al final de cada nota.",
    "view.welcomeFolder": "Elegir una carpeta con tus PDF y archivos de Word",
    "view.welcomeAdd": "Añadir una fuente por DOI, ISBN o dirección web",
    "view.welcomeHint": "Para citar, escribe [@clave] en una nota, o abre un PDF o una página web y pulsa «Citar esto». El texto que pegues de tus fuentes recibe la cita automáticamente.",
  },
  fr: {
    "view.title": "Bibliothèques",
    "view.styleTooltip": "Style de citation\u00a0: le changer met à jour toutes les notes",
    "view.moreStyles": "Autres styles…",
    "view.addTooltip": "Ajouter une source ou une bibliothèque",
    "view.copyBibTooltip": "Copier la bibliographie (pour Word)",
    "view.moreTooltip": "Plus",
    "view.searchPlaceholder": "Rechercher par auteur, titre, année…",
    "view.sources.one": "{n} source",
    "view.sources.other": "{n} sources",
    "view.reading": "lecture des documents {done}/{total}\u00a0: {file}",
    "view.indexed.one": "{n} document lu",
    "view.indexed.other": "{n} documents lus",
    "view.loading": "Chargement de l'archive des sources…",
    "view.results": "Résultats\u00a0: {n}",
    "view.noResults": "Aucune source trouvée.",
    "view.inThisNote": "Dans cette note",
    "view.noCitationsIn": "Aucune citation dans «\u00a0{note}\u00a0».",
    "view.missingKey": "@{key}\u00a0: absente de l'archive — cliquez pour la créer",
    "view.newSourceHeading": "Nouvelle source @{key}",
    "view.noLibraries": "Aucune bibliothèque. Utilisez + pour en créer une ou pour ajouter des sources.",
    "view.allSources": "Toutes les sources",
    "view.emptyLibrary": "Vide\u00a0: faites glisser ici des sources, ou des fichiers depuis l'explorateur de fichiers.",
    "view.missingFields": "Manquant\u00a0: {fields}",
    "view.autoData": "Données trouvées automatiquement\u00a0: vérifiez-les sur l'original",
    "view.fileNotFound": "Fichier introuvable\u00a0: {path}",
    "view.editHint": "(clic droit → Modifier les données)",
    "view.citeTooltip": "Citer dans la note, à la phrase où vous en étiez",
    "view.filesAdded.one": "{n} fichier ajouté à «\u00a0{library}\u00a0».",
    "view.filesAdded.other": "{n} fichiers ajoutés à «\u00a0{library}\u00a0».",
    "view.menuFromWeb": "Depuis une adresse web, un DOI ou un ISBN…",
    "view.menuFromOpenFile": "Depuis le fichier ouvert",
    "view.menuManual": "Saisir à la main…",
    "view.menuNewLibrary": "Nouvelle bibliothèque…",
    "view.newLibraryTitle": "Nouvelle bibliothèque",
    "view.libraryName": "Nom de la bibliothèque",
    "view.menuCopyBib": "Copier la bibliographie…",
    "view.menuCopyBibWord": "Copier la bibliographie d'un fichier Word…",
    "view.menuChangeStyle": "Changer de style…",
    "view.menuRefreshAll": "Mettre à jour les notes de bas de page et les bibliographies de toutes les notes",
    "view.menuReindex": "Relire les documents (index)",
    "view.menuImportFolders": "Ajouter des bibliothèques depuis les dossiers de sources",
    "view.menuSettings": "Paramètres",
    "view.menuAddSourceHere": "Ajouter une source ici…",
    "view.menuNewSublibrary": "Nouvelle sous-bibliothèque…",
    "view.newSublibraryTitle": "Nouvelle sous-bibliothèque",
    "view.name": "Nom",
    "view.menuRename": "Renommer…",
    "view.renameLibraryTitle": "Renommer la bibliothèque",
    "view.menuMoveTo": "Déplacer vers…",
    "view.moveInside": "Déplacer dans…",
    "view.menuCopyLibBib": "Copier la bibliographie de la bibliothèque",
    "view.menuDeleteLibrary": "Supprimer la bibliothèque",
    "view.deleteLibraryTitle": "Supprimer la bibliothèque\u00a0?",
    "view.deleteLibraryText": "La bibliothèque «\u00a0{name}\u00a0» disparaît\u00a0; ses sources restent dans l'archive et dans les autres bibliothèques. Ses sous-bibliothèques remontent d'un niveau.",
    "view.menuCite": "Citer dans la note",
    "view.menuCiteWithPage": "Citer avec la page…",
    "view.pageTitle": "Page à citer",
    "view.pageLabel": "Page ou pages (p. ex. 98 ou 98-101)",
    "view.menuEditData": "Modifier les données…",
    "view.menuCopyEntry": "Copier l'entrée bibliographique",
    "view.menuCopyKey": "Copier la citation [@clé]",
    "view.copied": "Copié\u00a0: {text}",
    "view.menuAddToLibrary": "Ajouter à une bibliothèque…",
    "view.addTo": "Ajouter à…",
    "view.menuRemoveFrom": "Retirer de «\u00a0{name}\u00a0»",
    "view.menuOpenNote": "Ouvrir la fiche de lecture",
    "view.menuReveal": "Afficher le fichier dans le coffre",
    "view.menuOpenDefault": "Ouvrir avec l'application par défaut",
    "view.menuOpenBrowser": "Ouvrir dans le navigateur",
    "view.menuDeleteSource": "Supprimer la source…",
    "view.deleteSourceTitle": "Supprimer la source\u00a0?",
    "view.deleteSourceUsed.one": "@{key} est citée dans {n} note ({list})\u00a0: la citation y restera, mais en rouge.",
    "view.deleteSourceUsed.other": "@{key} est citée dans {n} notes ({list})\u00a0: les citations y resteront, mais en rouge.",
    "view.deleteSourceUnused": "La source @{key} disparaît de l'archive et des bibliothèques. Les fichiers du coffre ne sont pas modifiés.",
    "view.docxTitle": "Document Word",
    "view.openInWord": "Ouvrir dans Word",
    "view.docxCite": "Citer ceci (page visible ou texte sélectionné)",
    "view.opening": "Ouverture du document…",
    "view.approxPages": "Numéros de page approximatifs\u00a0: le fichier ne contient pas les sauts de page calculés par Word.",
    "view.cannotOpen": "Impossible d'ouvrir le document\u00a0: {error}",
    "view.welcomeTitle": "Pour commencer",
    "view.welcomeText": "Rassemblez vos PDF, fichiers Word et pages web dans des bibliothèques et citez-les dans vos notes, dans n'importe quel style de citation. Les notes de bas de page et la bibliographie sont écrites à la fin de chaque note.",
    "view.welcomeFolder": "Choisir un dossier avec vos PDF et fichiers Word",
    "view.welcomeAdd": "Ajouter une source par DOI, ISBN ou adresse web",
    "view.welcomeHint": "Pour citer, écrivez [@clé] dans une note, ou ouvrez un PDF ou une page web et cliquez sur «\u00a0Citer ceci\u00a0». Le texte que vous collez depuis vos sources reçoit sa citation automatiquement.",
  },
  de: {
    "view.title": "Bibliotheken",
    "view.styleTooltip": "Zitierstil: Eine Änderung aktualisiert alle Notizen",
    "view.moreStyles": "Weitere Stile…",
    "view.addTooltip": "Quelle oder Bibliothek hinzufügen",
    "view.copyBibTooltip": "Literaturverzeichnis kopieren (für Word)",
    "view.moreTooltip": "Mehr",
    "view.searchPlaceholder": "Nach Autor, Titel, Jahr suchen…",
    "view.sources.one": "{n} Quelle",
    "view.sources.other": "{n} Quellen",
    "view.reading": "Dokumente werden gelesen {done}/{total}: {file}",
    "view.indexed.one": "{n} gelesenes Dokument",
    "view.indexed.other": "{n} gelesene Dokumente",
    "view.loading": "Quellenarchiv wird geladen…",
    "view.results": "Ergebnisse: {n}",
    "view.noResults": "Keine Quelle gefunden.",
    "view.inThisNote": "In dieser Notiz",
    "view.noCitationsIn": "Keine Zitationen in „{note}“.",
    "view.missingKey": "@{key}: nicht im Archiv – klicke, um sie anzulegen",
    "view.newSourceHeading": "Neue Quelle @{key}",
    "view.noLibraries": "Keine Bibliotheken. Mit + legst du eine an oder fügst Quellen hinzu.",
    "view.allSources": "Alle Quellen",
    "view.emptyLibrary": "Leer: Ziehe Quellen hierher oder Dateien aus dem Datei-Explorer.",
    "view.missingFields": "Es fehlen: {fields}",
    "view.autoData": "Automatisch ermittelte Daten: prüfe sie am Original",
    "view.fileNotFound": "Datei nicht gefunden: {path}",
    "view.editHint": "(Rechtsklick → Daten bearbeiten)",
    "view.citeTooltip": "In der Notiz zitieren, bei dem Satz, an dem du warst",
    "view.filesAdded.one": "{n} Datei zu „{library}“ hinzugefügt.",
    "view.filesAdded.other": "{n} Dateien zu „{library}“ hinzugefügt.",
    "view.menuFromWeb": "Aus Webadresse, DOI oder ISBN…",
    "view.menuFromOpenFile": "Aus der geöffneten Datei",
    "view.menuManual": "Von Hand eingeben…",
    "view.menuNewLibrary": "Neue Bibliothek…",
    "view.newLibraryTitle": "Neue Bibliothek",
    "view.libraryName": "Name der Bibliothek",
    "view.menuCopyBib": "Literaturverzeichnis kopieren…",
    "view.menuCopyBibWord": "Literaturverzeichnis aus einer Word-Datei kopieren…",
    "view.menuChangeStyle": "Stil ändern…",
    "view.menuRefreshAll": "Fußnoten und Literaturverzeichnisse in allen Notizen aktualisieren",
    "view.menuReindex": "Dokumente neu einlesen (Index)",
    "view.menuImportFolders": "Bibliotheken aus den Quellordnern hinzufügen",
    "view.menuSettings": "Einstellungen",
    "view.menuAddSourceHere": "Hier eine Quelle hinzufügen…",
    "view.menuNewSublibrary": "Neue Unterbibliothek…",
    "view.newSublibraryTitle": "Neue Unterbibliothek",
    "view.name": "Name",
    "view.menuRename": "Umbenennen…",
    "view.renameLibraryTitle": "Bibliothek umbenennen",
    "view.menuMoveTo": "Verschieben nach…",
    "view.moveInside": "Verschieben in…",
    "view.menuCopyLibBib": "Literaturverzeichnis der Bibliothek kopieren",
    "view.menuDeleteLibrary": "Bibliothek löschen",
    "view.deleteLibraryTitle": "Bibliothek löschen?",
    "view.deleteLibraryText": "Die Bibliothek „{name}“ verschwindet; ihre Quellen bleiben im Archiv und in den anderen Bibliotheken. Ihre Unterbibliotheken rücken eine Ebene nach oben.",
    "view.menuCite": "In der Notiz zitieren",
    "view.menuCiteWithPage": "Mit Seitenangabe zitieren…",
    "view.pageTitle": "Zu zitierende Seite",
    "view.pageLabel": "Seite oder Seiten (z. B. 98 oder 98-101)",
    "view.menuEditData": "Daten bearbeiten…",
    "view.menuCopyEntry": "Literaturangabe kopieren",
    "view.menuCopyKey": "Zitation [@Schlüssel] kopieren",
    "view.copied": "Kopiert: {text}",
    "view.menuAddToLibrary": "Zu einer Bibliothek hinzufügen…",
    "view.addTo": "Hinzufügen zu…",
    "view.menuRemoveFrom": "Aus „{name}“ entfernen",
    "view.menuOpenNote": "Lesenotiz öffnen",
    "view.menuReveal": "Datei im Tresor anzeigen",
    "view.menuOpenDefault": "Mit der Standard-App öffnen",
    "view.menuOpenBrowser": "Im Browser öffnen",
    "view.menuDeleteSource": "Quelle löschen…",
    "view.deleteSourceTitle": "Quelle löschen?",
    "view.deleteSourceUsed.one": "@{key} wird in {n} Notiz zitiert ({list}): Die Zitation bleibt dort, wird aber rot.",
    "view.deleteSourceUsed.other": "@{key} wird in {n} Notizen zitiert ({list}): Die Zitationen bleiben dort, werden aber rot.",
    "view.deleteSourceUnused": "Die Quelle @{key} verschwindet aus dem Archiv und aus den Bibliotheken. Die Dateien im Tresor bleiben unverändert.",
    "view.docxTitle": "Word-Dokument",
    "view.openInWord": "In Word öffnen",
    "view.docxCite": "Dies zitieren (sichtbare Seite oder markierter Text)",
    "view.opening": "Dokument wird geöffnet…",
    "view.approxPages": "Ungefähre Seitenzahlen: Die Datei enthält nicht die von Word berechneten Seitenumbrüche.",
    "view.cannotOpen": "Das Dokument lässt sich nicht öffnen: {error}",
    "view.welcomeTitle": "Erste Schritte",
    "view.welcomeText": "Sammle deine PDFs, Word-Dateien und Webseiten in Bibliotheken und zitiere sie in deinen Notizen, in jedem Zitierstil. Fußnoten und Literaturverzeichnis werden ans Ende jeder Notiz geschrieben.",
    "view.welcomeFolder": "Ordner mit deinen PDFs und Word-Dateien wählen",
    "view.welcomeAdd": "Quelle per DOI, ISBN oder Webadresse hinzufügen",
    "view.welcomeHint": "Zum Zitieren schreibe [@Schlüssel] in eine Notiz oder öffne ein PDF oder eine Webseite und klicke auf „Dies zitieren“. Text, den du aus deinen Quellen einfügst, erhält seine Zitation automatisch.",
  },
});

const KIND_ICONS = { pdf: "file-text", docx: "file-type", note: "sticky-note", file: "file", web: "globe", none: "book-open" };

// Small values kept on this device only (open/closed libraries, scroll positions…).
function loadLocal(app, key, def) {
  try {
    const v = app.loadLocalStorage ? app.loadLocalStorage(key) : window.localStorage.getItem(key);
    if (v == null) return def;
    return typeof v === "string" ? JSON.parse(v) : v;
  } catch (e) { return def; }
}
function saveLocal(app, key, value) {
  try {
    if (app.saveLocalStorage) app.saveLocalStorage(key, JSON.stringify(value));
    else window.localStorage.setItem(key, JSON.stringify(value));
  } catch (e) { /* storage not available: nothing to keep */ }
}

function iconButton(parent, icon, tip, onClick) {
  const b = parent.createDiv({ cls: "clickable-icon cit-icon-btn" });
  setIcon(b, icon);
  setTooltipSafe(b, tip);
  b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); onClick(e); });
  return b;
}

class LibraryView extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.query = "";
    this.collapsed = new Set(loadLocal(plugin.app, lsKey("collapsed"), ["__all"]));
    this.renderSoon = debounceFn(() => this.renderBody(), 120);
  }
  getViewType() { return VIEW_LIBRARY; }
  getDisplayText() { return t("view.title"); }
  getIcon() { return "library"; }

  async onOpen() {
    this.contentEl.addClass("cit-lib");
    this.registerEvent(this.plugin.archive.on("changed", () => this.renderSoon()));
    this.registerEvent(this.plugin.events.on("usage", () => this.renderSoon()));
    this.registerEvent(this.plugin.events.on("style", () => { this.renderHeader(); this.renderSoon(); }));
    this.registerEvent(this.plugin.events.on("target", () => this.renderSoon()));
    // the interface language changed: every text of the panel changes
    this.registerEvent(this.plugin.events.on("language", () => {
      this.renderSoon.cancel();
      this.render();
      if (this.leaf.updateHeader) this.leaf.updateHeader();
    }));
    this.registerEvent(this.plugin.index.on("status", () => this.renderStatus()));
    this.registerEvent(this.app.workspace.on("active-leaf-change", () => this.renderSoon()));
    this.render();
  }
  async onClose() { this.renderSoon.cancel(); }

  render() {
    const el = this.contentEl;
    el.empty();
    this.headEl = el.createDiv({ cls: "cit-lib-head" });
    this.bodyEl = el.createDiv({ cls: "cit-lib-body" });
    this.statusEl = el.createDiv({ cls: "cit-lib-status" });
    this.renderHeader();
    this.renderBody();
    this.renderStatus();
  }

  renderHeader() {
    const head = this.headEl;
    if (!head) return;
    head.empty();
    const row = head.createDiv({ cls: "cit-lib-row" });
    const sel = row.createEl("select", { cls: "dropdown cit-lib-style" });
    setTooltipSafe(sel, t("view.styleTooltip"));
    for (const st of this.plugin.styles.list()) {
      if (st.id === this.plugin.settings.noteStyle && st.id !== this.plugin.settings.style) continue;
      const o = sel.createEl("option", { text: st.title || st.id, value: st.id });
      o.title = st.title;
    }
    sel.createEl("option", { text: t("view.moreStyles"), value: "__more" });
    sel.value = this.plugin.settings.style;
    sel.addEventListener("change", async () => {
      if (sel.value === "__more") {
        sel.value = this.plugin.settings.style;
        this.plugin.openStyleCatalog();
        return;
      }
      await this.plugin.setStyle(sel.value);
    });
    const btns = row.createDiv({ cls: "cit-lib-buttons" });
    iconButton(btns, "plus", t("view.addTooltip"), (e) => this.addMenu(e));
    iconButton(btns, "clipboard-copy", t("view.copyBibTooltip"), () => this.plugin.openBibliography());
    iconButton(btns, "more-vertical", t("view.moreTooltip"), (e) => this.moreMenu(e));

    const search = head.createDiv({ cls: "cit-lib-search" });
    const input = search.createEl("input", { type: "search", placeholder: t("view.searchPlaceholder") });
    input.value = this.query;
    const go = debounceFn(() => { this.query = input.value; this.renderBody(); }, 150);
    input.addEventListener("input", go);
    input.addEventListener("keydown", (e) => { if (e.key === "Escape") { input.value = ""; go(); go.flush(); } });
  }

  renderStatus() {
    const el = this.statusEl;
    if (!el) return;
    el.empty();
    const a = this.plugin.archive;
    const st = this.plugin.index.status;
    let text = tn("view.sources", a.items.size);
    if (st.current) text += " · " + t("view.reading", { done: st.done + 1, total: st.total, file: baseName(st.current) });
    else text += " · " + tn("view.indexed", this.plugin.index.docs.size);
    el.setText(text);
  }

  toggle(id) {
    if (this.collapsed.has(id)) this.collapsed.delete(id); else this.collapsed.add(id);
    saveLocal(this.app, lsKey("collapsed"), Array.from(this.collapsed));
    this.renderBody();
  }

  section(parent, id, title, icon, count) {
    const wrap = parent.createDiv({ cls: "cit-lib-node" });
    const h = wrap.createDiv({ cls: "cit-lib-lib cit-lib-section" });
    const closed = this.collapsed.has(id);
    setIcon(h.createSpan({ cls: "cit-lib-arrow" }), closed ? "chevron-right" : "chevron-down");
    setIcon(h.createSpan({ cls: "cit-lib-icon" }), icon);
    h.createSpan({ cls: "cit-lib-name", text: title });
    if (count != null) h.createSpan({ cls: "cit-lib-count", text: String(count) });
    h.addEventListener("click", () => this.toggle(id));
    return closed ? null : wrap.createDiv({ cls: "cit-lib-children" });
  }

  // First start: no source folders and no sources yet.
  needsWelcome() {
    const folders = this.plugin.settings.sourceFolders;
    return !(Array.isArray(folders) && folders.length) && this.plugin.archive.items.size === 0;
  }

  renderWelcome(parent) {
    const plugin = this.plugin;
    const box = parent.createDiv({ cls: "cit-welcome" });
    box.createDiv({ cls: "cit-welcome-title", text: t("view.welcomeTitle") });
    box.createDiv({ cls: "cit-welcome-text", text: t("view.welcomeText") });
    const btns = box.createDiv({ cls: "cit-welcome-buttons" });
    const folderBtn = btns.createEl("button", { cls: "mod-cta", text: t("view.welcomeFolder") });
    folderBtn.addEventListener("click", () => {
      if (typeof FolderPickModal === "function") {
        new FolderPickModal(this.app, (path) => plugin.addSourceFolder(path).then(() => this.renderSoon())).open();
      } else plugin.openSettings();
    });
    const addBtn = btns.createEl("button", { text: t("view.welcomeAdd") });
    addBtn.addEventListener("click", () => plugin.openAddSource({}));
    box.createDiv({ cls: "cit-welcome-hint", text: t("view.welcomeHint") });
  }

  renderBody() {
    const body = this.bodyEl;
    if (!body) return;
    const scroll = body.scrollTop;
    body.empty();
    const a = this.plugin.archive;
    if (!a.loaded) { body.createDiv({ cls: "cit-empty", text: t("view.loading") }); return; }
    this.renderStatus();

    if (this.query.trim()) {
      const res = a.search(this.query);
      const sec = body.createDiv({ cls: "cit-lib-children" });
      sec.createDiv({ cls: "cit-lib-subtitle", text: t("view.results", { n: res.length }) });
      for (const it of res) this.itemRow(sec, it, null, 0);
      if (!res.length) sec.createDiv({ cls: "cit-empty", text: t("view.noResults") });
      return;
    }

    const welcome = this.needsWelcome();
    if (welcome) this.renderWelcome(body);

    const note = this.plugin.lastNoteFile();
    if (note) {
      const keys = this.plugin.keysInNote(note.path);
      const sec = this.section(body, "__note", t("view.inThisNote"), "file-pen-line", keys.length);
      if (sec) {
        if (!keys.length) sec.createDiv({ cls: "cit-empty", text: t("view.noCitationsIn", { note: note.basename }) });
        for (const k of keys) {
          const it = a.get(k);
          if (it) this.itemRow(sec, it, null, 1);
          else if (!k.startsWith(PENDING_PREFIX)) {
            const row = sec.createDiv({ cls: "cit-lib-item cit-lib-missing" });
            row.setCssProps({ "--cit-indent": "36px" });
            setIcon(row.createSpan({ cls: "cit-lib-item-icon" }), "alert-triangle");
            row.createDiv({ cls: "cit-lib-item-text", text: t("view.missingKey", { key: k }) });
            row.addEventListener("click", () => this.plugin.editSource({ id: k, type: "book" }, { isNew: true, heading: t("view.newSourceHeading", { key: k }) }).then((it2) => { if (it2) a.add(it2, { inbox: true }); }));
          }
        }
      }
    }

    const roots = a.childLibs(null).sort((x, y) => (y.inbox ? 1 : 0) - (x.inbox ? 1 : 0) || x.name.localeCompare(y.name));
    for (const lib of roots) {
      if (lib.inbox && !lib.members.length && !a.childLibs(lib.id).length) continue;
      this.libNode(body, lib, 0);
    }
    if (!roots.length && !welcome) body.createDiv({ cls: "cit-empty", text: t("view.noLibraries") });
    const all = a.all().sort((x, y) => a.sortKey(x).localeCompare(a.sortKey(y)));
    const sec = this.section(body, "__all", t("view.allSources"), "library", all.length);
    if (sec) for (const it of all) this.itemRow(sec, it, null, 1);
    body.scrollTop = scroll;
  }

  countDeep(lib) {
    const a = this.plugin.archive;
    const keys = new Set(lib.members);
    const visit = (l) => { for (const c of a.childLibs(l.id)) { c.members.forEach((k) => keys.add(k)); visit(c); } };
    visit(lib);
    return Array.from(keys).filter((k) => a.has(k)).length;
  }

  libNode(parent, lib, depth) {
    const a = this.plugin.archive;
    const wrap = parent.createDiv({ cls: "cit-lib-node" });
    const h = wrap.createDiv({ cls: "cit-lib-lib" });
    h.setCssProps({ "--cit-indent": `${depth * 14 + 4}px` });
    const closed = this.collapsed.has(lib.id);
    setIcon(h.createSpan({ cls: "cit-lib-arrow" }), closed ? "chevron-right" : "chevron-down");
    setIcon(h.createSpan({ cls: "cit-lib-icon" }), lib.inbox ? "inbox" : "folder");
    h.createSpan({ cls: "cit-lib-name", text: lib.name });
    h.createSpan({ cls: "cit-lib-count", text: String(this.countDeep(lib)) });
    h.addEventListener("click", () => this.toggle(lib.id));
    h.addEventListener("contextmenu", (e) => { e.preventDefault(); this.libMenu(e, lib); });
    h.addEventListener("dragover", (e) => { e.preventDefault(); h.addClass("is-drop"); });
    h.addEventListener("dragleave", () => h.removeClass("is-drop"));
    h.addEventListener("drop", (e) => { h.removeClass("is-drop"); this.onDrop(e, lib); });
    if (closed) return;
    const kids = wrap.createDiv({ cls: "cit-lib-children" });
    for (const child of a.childLibs(lib.id).sort((x, y) => x.name.localeCompare(y.name))) this.libNode(kids, child, depth + 1);
    const items = lib.members.map((k) => a.get(k)).filter(Boolean).sort((x, y) => a.sortKey(x).localeCompare(a.sortKey(y)));
    for (const it of items) this.itemRow(kids, it, lib, depth + 1);
    if (!items.length && !a.childLibs(lib.id).length) {
      const e = kids.createDiv({ cls: "cit-empty", text: t("view.emptyLibrary") });
      e.setCssProps({ "--cit-indent": `${depth * 14 + 26}px` });
    }
  }

  itemRow(parent, it, lib, depth) {
    const plugin = this.plugin, a = plugin.archive;
    const row = parent.createDiv({ cls: "cit-lib-item" });
    row.setCssProps({ "--cit-indent": `${depth * 14 + 22}px` });
    row.draggable = true;
    const kind = a.kindOf(it);
    setIcon(row.createSpan({ cls: "cit-lib-item-icon" }), KIND_ICONS[kind] || "file");
    const txt = row.createDiv({ cls: "cit-lib-item-text" });
    txt.createDiv({ cls: "cit-lib-item-label", text: a.label(it) });
    txt.createDiv({ cls: "cit-lib-item-title", text: it.title || t("common.untitled") });
    const problems = [];
    const miss = a.missingFields(it);
    if (miss.length) problems.push(t("view.missingFields", { fields: miss.join(", ") }));
    if (it._verify) problems.push(t("view.autoData"));
    for (const p of it._files || []) if (!this.app.vault.getAbstractFileByPath(p)) problems.push(t("view.fileNotFound", { path: p }));
    if (problems.length) {
      const w = row.createSpan({ cls: "cit-lib-warn" });
      setIcon(w, "alert-triangle");
      setTooltipSafe(w, problems.join("\n") + "\n" + t("view.editHint"));
    }
    const cite = row.createSpan({ cls: "clickable-icon cit-lib-cite" });
    setIcon(cite, "quote");
    setTooltipSafe(cite, t("view.citeTooltip"));
    cite.addEventListener("click", (e) => { e.stopPropagation(); plugin.citeAtTarget([{ key: it.id }]); });
    row.addEventListener("click", (e) => plugin.openSource(it, { newTab: e.ctrlKey || e.metaKey }));
    row.addEventListener("contextmenu", (e) => { e.preventDefault(); this.itemMenu(e, it, lib); });
    row.addEventListener("mouseenter", () => {
      if (row.title) return;
      try {
        const b = plugin.engine.bibliography([it.id]);
        row.title = (b[0] ? b[0].text : a.label(it) + " " + (it.title || "")) + `\n@${it.id}`;
      } catch (e) { row.title = `@${it.id}`; }
    });
    row.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/plain", `[@${it.id}]`);
      e.dataTransfer.setData("application/x-bibliography-key", it.id);
      if (lib) e.dataTransfer.setData("application/x-bibliography-from", lib.id);
      e.dataTransfer.effectAllowed = "copyMove";
    });
  }

  onDrop(e, lib) {
    e.preventDefault();
    const plugin = this.plugin, a = plugin.archive;
    const key = e.dataTransfer.getData("application/x-bibliography-key");
    if (key) {
      a.addToLib(lib.id, key);
      const from = e.dataTransfer.getData("application/x-bibliography-from");
      if (from && from !== lib.id && !(e.ctrlKey || e.metaKey)) a.removeFromLib(from, key);
      return;
    }
    const dm = this.app.dragManager && this.app.dragManager.draggable;
    let files = [];
    if (dm) {
      if (dm.type === "file" && dm.file) files = [dm.file];
      else if (dm.type === "files" && dm.files) files = dm.files;
      else if (dm.type === "folder" && dm.file) {
        const walk = (f) => { for (const c of f.children) { if (c instanceof TFile) files.push(c); else if (c instanceof TFolder) walk(c); } };
        walk(dm.file);
      }
    }
    files = files.filter((f) => f instanceof TFile && SOURCE_EXTS.includes(f.extension));
    if (files.length) {
      (async () => {
        for (const f of files) {
          const it = plugin.itemForPath(f.path) || await plugin.addFileSource(f.path, { library: lib.id, auto: true });
          if (it) a.addToLib(lib.id, it.id);
        }
        notify(tn("view.filesAdded", files.length, { library: lib.name }));
      })();
      return;
    }
    const uri = (e.dataTransfer.getData("text/uri-list") || e.dataTransfer.getData("text/plain") || "").split("\n")[0].trim();
    if (/^https?:\/\//i.test(uri)) plugin.addFromIdentifier(uri, { library: lib.id });
  }

  addMenu(e) {
    const plugin = this.plugin;
    const m = new Menu();
    m.addItem((i) => i.setTitle(t("view.menuFromWeb")).setIcon("globe").onClick(() => plugin.openAddSource({})));
    m.addItem((i) => i.setTitle(t("view.menuFromOpenFile")).setIcon("file-plus").onClick(() => plugin.addActiveFile()));
    m.addItem((i) => i.setTitle(t("view.menuManual")).setIcon("pencil").onClick(() => plugin.newManualSource({})));
    m.addSeparator();
    m.addItem((i) => i.setTitle(t("view.menuNewLibrary")).setIcon("folder-plus").onClick(async () => {
      const name = await askText(this.app, t("view.newLibraryTitle"), t("view.libraryName"), "");
      if (name) plugin.archive.addLib(name, null);
    }));
    m.showAtMouseEvent(e);
  }

  moreMenu(e) {
    const plugin = this.plugin;
    const m = new Menu();
    m.addItem((i) => i.setTitle(t("view.menuCopyBib")).setIcon("clipboard-copy").onClick(() => plugin.openBibliography()));
    m.addItem((i) => i.setTitle(t("view.menuCopyBibWord")).setIcon("file-type").onClick(() => plugin.openBibliography({ scope: "word" })));
    m.addItem((i) => i.setTitle(t("view.menuChangeStyle")).setIcon("palette").onClick(() => plugin.openStylePicker()));
    m.addSeparator();
    m.addItem((i) => i.setTitle(t("view.menuRefreshAll")).setIcon("refresh-cw").onClick(() => plugin.refreshAllNotes(true)));
    m.addItem((i) => i.setTitle(t("view.menuReindex")).setIcon("scan-text").onClick(() => plugin.rebuildIndex()));
    m.addItem((i) => i.setTitle(t("view.menuImportFolders")).setIcon("folder-sync").onClick(() => plugin.importFolders(true)));
    m.addSeparator();
    m.addItem((i) => i.setTitle(t("view.menuSettings")).setIcon("settings").onClick(() => plugin.openSettings()));
    m.showAtMouseEvent(e);
  }

  libMenu(e, lib) {
    const plugin = this.plugin, a = plugin.archive;
    const m = new Menu();
    m.addItem((i) => i.setTitle(t("view.menuAddSourceHere")).setIcon("plus").onClick(() => plugin.openAddSource({ library: lib.id })));
    m.addItem((i) => i.setTitle(t("view.menuNewSublibrary")).setIcon("folder-plus").onClick(async () => {
      const name = await askText(this.app, t("view.newSublibraryTitle"), t("view.name"), "");
      if (name) a.addLib(name, lib.id);
    }));
    m.addItem((i) => i.setTitle(t("view.menuRename")).setIcon("pencil").onClick(async () => {
      const name = await askText(this.app, t("view.renameLibraryTitle"), t("view.name"), lib.name);
      if (name) a.renameLib(lib.id, name);
    }));
    m.addItem((i) => i.setTitle(t("view.menuMoveTo")).setIcon("folder-input").onClick(async () => {
      const dest = await pickLibrary(this.app, a, t("view.moveInside"), { allowRoot: true, exclude: lib.id });
      if (dest !== undefined) a.setLibParent(lib.id, dest ? dest.id : null);
    }));
    m.addItem((i) => i.setTitle(t("view.menuCopyLibBib")).setIcon("clipboard-copy").onClick(() => {
      const keys = new Set(lib.members);
      const visit = (l) => { for (const c of a.childLibs(l.id)) { c.members.forEach((k) => keys.add(k)); visit(c); } };
      visit(lib);
      // the label is the library's name: copyBibliography builds its own sentence around it
      plugin.copyBibliography(Array.from(keys), lib.name);
    }));
    m.addSeparator();
    m.addItem((i) => i.setTitle(t("view.menuDeleteLibrary")).setIcon("trash").onClick(async () => {
      const ok = await askConfirm(this.app, t("view.deleteLibraryTitle"), t("view.deleteLibraryText", { name: lib.name }), t("common.delete"));
      if (ok) a.removeLib(lib.id);
    }));
    m.showAtMouseEvent(e);
  }

  itemMenu(e, it, lib) {
    const plugin = this.plugin, a = plugin.archive;
    const m = new Menu();
    m.addItem((i) => i.setTitle(t("common.open")).setIcon("book-open").onClick(() => plugin.openSource(it, {})));
    m.addItem((i) => i.setTitle(t("view.menuCite")).setIcon("quote").onClick(() => plugin.citeAtTarget([{ key: it.id }])));
    m.addItem((i) => i.setTitle(t("view.menuCiteWithPage")).setIcon("hash").onClick(async () => {
      const loc = await askText(this.app, t("view.pageTitle"), t("view.pageLabel"), "");
      if (loc != null) plugin.citeAtTarget([{ key: it.id, locator: loc.trim() || null, label: loc.trim() ? "page" : null }]);
    }));
    m.addItem((i) => i.setTitle(t("view.menuEditData")).setIcon("pencil").onClick(() => plugin.editExisting(it.id)));
    m.addSeparator();
    m.addItem((i) => i.setTitle(t("view.menuCopyEntry")).setIcon("clipboard-copy").onClick(() => plugin.copyBibliography([it.id], null)));
    m.addItem((i) => i.setTitle(t("view.menuCopyKey")).setIcon("at-sign").onClick(() => {
      navigator.clipboard.writeText(`[@${it.id}]`);
      new Notice(t("view.copied", { text: `[@${it.id}]` }));
    }));
    m.addItem((i) => i.setTitle(t("view.menuAddToLibrary")).setIcon("folder-plus").onClick(async () => {
      const dest = await pickLibrary(this.app, a, t("view.addTo"), {});
      if (dest) a.addToLib(dest.id, it.id);
    }));
    if (lib) m.addItem((i) => i.setTitle(t("view.menuRemoveFrom", { name: lib.name })).setIcon("folder-minus").onClick(() => a.removeFromLib(lib.id, it.id)));
    if (it._note) m.addItem((i) => i.setTitle(t("view.menuOpenNote")).setIcon("sticky-note").onClick(() => this.app.workspace.openLinkText(it._note, "", true)));
    if ((it._files || [])[0]) {
      m.addItem((i) => i.setTitle(t("view.menuReveal")).setIcon("folder-open").onClick(() => {
        const f = this.app.vault.getAbstractFileByPath(it._files[0]);
        const fe = this.app.internalPlugins && this.app.internalPlugins.getPluginById("file-explorer");
        if (f && fe && fe.instance && fe.instance.revealInFolder) fe.instance.revealInFolder(f);
      }));
      m.addItem((i) => i.setTitle(t("view.menuOpenDefault")).setIcon("external-link").onClick(() => this.app.openWithDefaultApp(it._files[0])));
    }
    if (it.URL) m.addItem((i) => i.setTitle(t("view.menuOpenBrowser")).setIcon("globe").onClick(() => window.open(it.URL)));
    m.addSeparator();
    m.addItem((i) => i.setTitle(t("view.menuDeleteSource")).setIcon("trash").onClick(async () => {
      const uses = plugin.notesCiting(it.id);
      const list = uses.slice(0, 3).map((p) => baseName(p)).join(", ") + (uses.length > 3 ? "…" : "");
      const msg = uses.length
        ? tn("view.deleteSourceUsed", uses.length, { key: it.id, list })
        : t("view.deleteSourceUnused", { key: it.id });
      const ok = await askConfirm(this.app, t("view.deleteSourceTitle"), msg, t("common.delete"));
      if (ok) a.remove(it.id);
    }));
    m.showAtMouseEvent(e);
  }
}

// Viewer for .docx files (not a replacement for Word: it is for reading, copying and "Cite this").
class DocxView extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.file = null;
    this.model = null;
    this.saveScroll = debounceFn(() => {
      if (!this.file) return;
      const pos = loadLocal(this.app, lsKey("docx-scroll"), {});
      pos[this.file.path] = this.contentEl.scrollTop;
      saveLocal(this.app, lsKey("docx-scroll"), pos);
    }, 500);
  }
  getViewType() { return VIEW_DOCX; }
  getDisplayText() { return this.file ? this.file.basename : t("view.docxTitle"); }
  getIcon() { return "file-type"; }
  getState() { return { file: this.file ? this.file.path : null }; }
  async setState(state, result) {
    if (state && state.file && (!this.file || this.file.path !== state.file)) await this.loadFile(state.file);
    return super.setState(state, result);
  }
  async onOpen() {
    this.wordAction = this.addAction("external-link", t("view.openInWord"), () => { if (this.file) this.app.openWithDefaultApp(this.file.path); });
    this.citeAction = this.addAction("quote", t("view.docxCite"), () => this.plugin.citeFromDocx(this));
    this.contentEl.addClass("cit-docx");
    this.registerDomEvent(this.contentEl, "scroll", () => this.saveScroll());
    this.registerEvent(this.plugin.events.on("language", () => this.relabel()));
  }
  // The interface language changed: new tooltips for the header buttons, new title.
  relabel() {
    if (this.wordAction) setTooltipSafe(this.wordAction, t("view.openInWord"));
    if (this.citeAction) setTooltipSafe(this.citeAction, t("view.docxCite"));
    if (this.leaf.updateHeader) this.leaf.updateHeader();
  }
  async loadFile(path) {
    const f = this.app.vault.getAbstractFileByPath(path);
    this.contentEl.empty();
    if (!(f instanceof TFile)) { this.contentEl.createDiv({ cls: "cit-empty", text: t("view.fileNotFound", { path }) }); return; }
    this.file = f;
    this.contentEl.createDiv({ cls: "cit-empty", text: t("view.opening") });
    try {
      this.model = await parseDocx(await this.app.vault.readBinary(f));
      const page = this.contentEl.createDiv({ cls: "cit-docx-paper" });
      this.contentEl.firstChild.remove();
      renderDocxModel(this.model, page);
      if (this.model.approximatePages) {
        const note = this.contentEl.createDiv({ cls: "cit-docx-note" });
        note.setText(t("view.approxPages"));
        this.contentEl.prepend(note);
      }
      const pos = loadLocal(this.app, lsKey("docx-scroll"), {});
      if (pos[f.path]) window.setTimeout(() => { this.contentEl.scrollTop = pos[f.path]; }, 30);
    } catch (e) {
      this.contentEl.empty();
      this.contentEl.createDiv({ cls: "cit-empty", text: t("view.cannotOpen", { error: e.message }) });
    }
    if (this.leaf.updateHeader) this.leaf.updateHeader();
  }
  pageRange() {
    const sel = window.getSelection();
    const pageOf = (n) => {
      const el = n && (n.nodeType === 3 ? n.parentElement : n);
      const pg = el && el.closest("[data-page]");
      return pg ? Number(pg.dataset.page) : null;
    };
    if (sel && !sel.isCollapsed && this.contentEl.contains(sel.anchorNode)) {
      const a = pageOf(sel.anchorNode), b = pageOf(sel.focusNode) || a;
      if (a) return [Math.min(a, b), Math.max(a, b)];
    }
    const top = this.contentEl.getBoundingClientRect().top + 40;
    for (const el of Array.from(this.contentEl.querySelectorAll("[data-page]"))) {
      if (el.getBoundingClientRect().bottom > top) { const p = Number(el.dataset.page); return [p, p]; }
    }
    return [1, 1];
  }
}
