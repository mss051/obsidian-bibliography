# Bibliography

Cite your PDFs, Word files and web pages in Obsidian, in any citation style, from a library that lives in your vault.

- **Any style.** APA, Chicago, MLA, Harvard, IEEE, Nature and the 10,000+ styles of the Zotero catalog
  ([CSL](https://citationstyles.org/)). Change the style and every citation, footnote and bibliography in the vault updates.
- **A library of your own files.** Folders of PDFs and Word documents become libraries in a side panel; web pages can be
  added too. No Zotero or other reference manager needed.
- **"Cite this".** Write a sentence, open the source from the panel, select the passage (or just go to the page) and press
  *Cite this*: the citation, with the page, lands on the sentence you were writing.
- **Smart paste.** Paste a passage copied from a PDF, a Word file or a website and it arrives as a quotation with its citation
  already attached, page number included.
- **Footnotes and bibliography in the note.** At the end of each note the plugin keeps a box with the note's numbered footnotes
  and its bibliography, written into the file so it travels with it.
- **Copy to Word.** Copy a note and paste it into Word: citations come formatted, footnotes become real Word footnotes, and the
  plugin can later rebuild the bibliography from the Word file.
- **Five languages.** English, Italiano, Español, Français, Deutsch, for the interface and for the citations.

## Getting started

1. Install and enable the plugin, then open the **Libraries** panel (book icon in the ribbon, or the command
   *Open the libraries panel*).
2. Click **Choose a folder with your PDFs and Word files**. Each folder becomes a library and every file a source. The plugin
   reads titles, authors and dates from the files (and from DOIs and ISBNs it finds in them); sources whose data were guessed
   are marked *to verify*: open them from the panel and check them against the original.
3. Cite. Three ways:
   - type `[@` in a note and pick a source;
   - open a source from the panel, select a passage or scroll to the page, and press **Cite this**;
   - copy a passage from a source and paste it into a note.
4. Pick your style in the settings (or from the status bar). Rules by source type let you send, for example, web pages and
   interviews to footnotes and keep them out of the bibliography.

To read web pages inside Obsidian, turn on the core plugin **Web viewer**; otherwise they open in your browser.

## Citation syntax

Citations are plain text in the [Pandoc](https://pandoc.org/MANUAL.html#citation-syntax) syntax, so notes stay readable and
portable:

| You write | You get (APA) |
|---|---|
| `[@smith2020]` | (Smith, 2020) |
| `[@smith2020, p. 98]` | (Smith, 2020, p. 98) |
| `[see @smith2020, pp. 3-5]` | (see Smith, 2020, pp. 3–5) |
| `[@smith2020; @rossi2019]` | (Rossi, 2019; Smith, 2020) |
| `@smith2020 [p. 12]` | Smith (2020, p. 12) |
| `[-@smith2020]` | (2020) |

Locators are recognized in all five languages (`p.`, `pp.`, `S.`, `chap.`, `cap.`, `vol.`, `Bd.`…). With a note style
(e.g. Chicago notes and bibliography) every citation becomes a numbered footnote.

## Libraries

The Libraries panel shows *In this note* (the sources cited in the open note), your libraries and an *Unsorted* inbox for new
sources. Drag sources between libraries, nest libraries, filter, open a source beside the note (PDFs open at the last page you
read), edit its data, copy the bibliography of a whole library. New files dropped into a source folder join its library by
themselves.

All sources are kept in one JSON file in the vault (`Bibliography/library.json` by default, CSL-JSON with a few extra fields),
so they sync with the rest of the vault. Copies made by sync conflicts are merged automatically.

## Smart paste

- **From a PDF or Word file open in Obsidian:** the plugin knows the file and the page.
- **From a PDF or Word file open in another app:** the passage is looked up in the text of the documents in your source
  folders, so the citation and the page are found anyway.
- **From a website:** on Windows the browser puts the page address on the clipboard together with the text; the plugin reads
  the page's metadata (title, author, date, site) and adds it as a source with today's date as *accessed*. On macOS and
  Linux the clipboard does not carry the address: open the page in Obsidian's Web viewer and use *Cite this* instead.
- Short text (a name, a number) is pasted as usual; long passages become block quotations. Chat assistants, translators and
  email sites are ignored. **Ctrl+Shift+V** (⌘⇧V) pastes without citation.

## Word

*Copy the note (or the selection) for Word*, then paste into Word: in-text citations are formatted with your style, footnote
citations become real Word footnotes and each citation carries a hidden field. *Copy the bibliography of the citations in a
Word file* reads those fields back from a `.docx` and builds the bibliography of exactly what the document cites.

## Settings worth knowing

- **Interface language** and **citation language** are separate: you can use the interface in English and cite in Italian.
- **Rules by source type:** in the text or in a footnote, in the bibliography or not.
- **Adjustments to the style:** "and" instead of "&", no serial comma, *et al.* threshold.
- **Edit the style:** paste a CSL style or adjust a copy of the current one; added styles are `.csl` files you can keep in the
  vault.
- **Quotation marks** follow the citation language by default (“…”, «…», « … », „…“).

## Network use

The plugin works offline. It connects to the internet only for what you ask it to do:

| When | Service |
|---|---|
| Looking up a DOI | `doi.org` (metadata from Crossref, DataCite and other agencies) |
| Looking up an ISBN | Google Books API (`googleapis.com`), Open Library (`openlibrary.org`) |
| Adding a web page as a source | the page itself |
| Browsing or downloading styles | Zotero style repository (`zotero.org/styles`) |
| A citation language that is not bundled | CSL locales on GitHub (`raw.githubusercontent.com`) |

No account, no telemetry, no analytics. Nothing about your notes or your library is sent anywhere.

## Files and clipboard

What the plugin reads and writes, and why (the automated review of the plugin directory lists these accesses too):

- **Notes.** It goes through the notes of the vault to know which sources each note cites: the *In this note* section, the
  notes that cite a source, renaming a citation key everywhere. It writes to a note when you cite, paste or rename a key,
  and to keep the footnotes and bibliography box at the end of the note up to date.
- **Source folders.** It lists the PDF and Word files of the folders you turn into libraries and reads their metadata and
  text. The text goes into an index kept on this computer, used to find where a passage you paste comes from.
- **Files outside the vault.** Only a Word document you pick yourself, to build the bibliography of the citations it
  contains (*Copy the bibliography of the citations in a Word file…*). It never writes outside the vault.
- **Clipboard.** Read when you paste into a note (to recognize a passage copied from a source and, on Windows, the address
  of the web page it comes from) and when you use *Paste without citation*. Written when you copy with the plugin: a
  citation, a bibliography, a note for Word. Never read in the background.

## Desktop only

The plugin runs on Obsidian for Windows, macOS and Linux, not on phones and tablets. Two features need Electron, the desktop
layer of Obsidian, which the plugin directory allows only in desktop plugins: reading the address of the page that copied
web text comes from (Windows only), and putting real footnotes and citation fields on the clipboard for Word. Notes stay
readable on a phone, because the footnotes and bibliography box is written into the file.

## Translations

The interface is translated into English, Italian, Spanish, French and German. Each source file of `src/` holds its own
strings in an `addStrings({ en, it, es, fr, de })` block; corrections and new languages are welcome as pull requests.

## Building

`main.js` is generated: it joins citeproc-js, the bundled styles and locales and the files of `src/`. There are no
dependencies to install, and two equivalent ways to build it:

- `npm run build` (Node.js 16 or later), the build the plugin directory repeats to check each release;
- `python build.py` (Python 3.8 or later); `python build.py --check` also checks that every string exists in every language.

Both give the same file, byte for byte. Pushing a tag equal to the version in `manifest.json` builds and publishes a release
(see `.github/workflows/release.yml`). The release files carry a signed attestation of the commit and workflow that built
them:

```
gh attestation verify main.js --repo mss051/obsidian-bibliography
```

See [CONTRIBUTING.md](CONTRIBUTING.md) to work on the plugin.

## Support

Bibliography is free and open source. If you find it useful, you can [buy me a coffee on PayPal](https://paypal.me/massimosabba).

## License

[AGPL-3.0-or-later](LICENSE). The plugin bundles [citeproc-js](https://github.com/Juris-M/citeproc-js) by Frank Bennett
(CPAL-1.0 or AGPL-3.0) and styles and locales of the [Citation Style Language](https://citationstyles.org/) project
(CC BY-SA 3.0); see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
