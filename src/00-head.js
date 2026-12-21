/* Bibliography — citations and bibliographies for Obsidian, from a local library of PDFs, Word files, web pages
 * and notes. Plain JavaScript: build.js (npm run build) or build.py joins the files of src/ (in alphabetical order)
 * into main.js.
 *
 * - Citations in notes with the Pandoc syntax: [@key], [@key, p. 98], [@a; @b], @key [p. 5], [-@key].
 * - Any CSL style (the standard used by Zotero and Mendeley), rendered by citeproc-js: change the style and every
 *   citation, footnote and bibliography updates.
 * - Rules by source type: e.g. web pages and interviews as footnotes and out of the bibliography.
 * - At the bottom of each note the plugin writes (and rewrites) the note's footnotes and bibliography.
 * - Smart paste: from a website (the page address comes with the clipboard on Windows and the page metadata is
 *   downloaded), from a PDF or Word file (open in Obsidian or elsewhere: the passage is looked up in the text of the
 *   documents), from a source note.
 * - Copy to Word: formatted citations, real footnotes and hidden field codes that let the plugin rebuild the
 *   bibliography from the Word file.
 * - "Libraries" side panel: collections of PDFs, Word files and web pages; "Cite this" puts the citation on the
 *   sentence of the note you came from.
 *
 * The sources live in a JSON file in the vault (CSL-JSON plus the plugin's "_" fields), so any sync method
 * carries them; conflict copies made by sync tools are merged automatically.
 */

const obsidian = require("obsidian");
const {
  Plugin, PluginSettingTab, Setting, Notice, Menu, Modal, SuggestModal, FuzzySuggestModal, TFile, TFolder,
  MarkdownView, ItemView, Platform, requestUrl, htmlToMarkdown, MarkdownRenderer, Component, normalizePath,
  setIcon, loadPdfJs, EditorSuggest, editorLivePreviewField, editorInfoField, Events, Scope,
} = obsidian;
const setTooltipSafe = (el, text) => {
  try { if (obsidian.setTooltip) obsidian.setTooltip(el, text, { delay: 300 }); else el.setAttribute("aria-label", text); }
  catch (e) { el.setAttribute("aria-label", text); }
};
const { ViewPlugin, Decoration, WidgetType, EditorView } = require("@codemirror/view");
const { StateEffect, Transaction, Annotation } = require("@codemirror/state");

const PLUGIN_NAME = "Bibliography";
const VIEW_LIBRARY = "bibliography-libraries";
const VIEW_DOCX = "bibliography-docx";
// The block at the bottom of a note. Only the start of the first marker matters when reading a note.
const BLOCK_START = "%% bibliography:start";
const BLOCK_END = "%% bibliography:end %%";
const BLOCK_CALLOUT = "bibliography";
const PENDING_PREFIX = "pending-";
const WORD_FIELD = "OBSIDIANBIB";
const lsKey = (name) => `bibliography-${name}`;

// Messages of the plugin start with its name, so it is clear where they come from.
const notify = (text, timeout) => new Notice(`${PLUGIN_NAME}: ${text}`, timeout);
const logError = (...args) => console.error(`${PLUGIN_NAME}:`, ...args);
const blockStartFull = () => `${BLOCK_START} — ${td("block.marker")} %%`;
