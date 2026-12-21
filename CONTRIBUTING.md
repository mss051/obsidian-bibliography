# Contributing

Bug reports, corrections, translations and pull requests are welcome.

## Reporting a bug

Open an [issue](https://github.com/mss051/obsidian-bibliography/issues) and say:

- your Obsidian version, operating system and plugin version;
- what you did, what you expected and what happened instead;
- any error shown in the developer console (Ctrl+Shift+I, or ⌘⌥I on macOS);
- for a citation that looks wrong: the style, and the data of the source (*Edit* in the Libraries panel shows them).

Leave out anything private: the text of your notes is rarely needed.

## Working on the code

The plugin is plain JavaScript with no dependencies:

- `src/` holds the plugin's code, one file per area; `main.js` joins them in alphabetical order;
- `lib/citeproc.js` is [citeproc-js](https://github.com/Juris-M/citeproc-js), unmodified;
- `csl/` holds the bundled citation styles and locales.

To try a change:

1. Use a test vault, not the one with your real notes: the plugin writes the footnotes and bibliography box into notes.
2. Clone the repository into the vault's `.obsidian/plugins/bibliography` folder (or link it there).
3. Build `main.js` with `npm run build` (Node.js 16 or later) or `python build.py` (Python 3.8 or later).
4. Turn the plugin off and on again in *Settings → Community plugins* to load the new `main.js`.

## Before opening a pull request

- Run `python build.py --check`: every string used in the code must exist in all five languages. Interface text goes into
  the `addStrings({ en, it, es, fr, de })` block of the file that uses it. If you cannot translate a string, copy the
  English text into the other languages and say so in the pull request.
- If you change how `main.js` is put together, change `build.js` and `build.py` in the same way: both must give the same
  file, byte for byte. GitHub Actions builds with both and compares them on every pull request.
- Follow the style of the code around your change: no new dependencies, and comments that say why, not what.
- Test the change in Obsidian. For copying to Word, paste the result into Word and check the citations and footnotes.

## Translations

Corrections are welcome as pull requests. A new language needs more than the interface strings (the words for page and
chapter in citations, quotation marks, a CSL locale): open an issue first, so we can go through it together. The terms in
the citations themselves (such as "edited by" or "accessed") come from the CSL locales of the
[Citation Style Language project](https://github.com/citation-style-language/locales): corrections to those belong there.

## License

Contributions are licensed under the [AGPL-3.0-or-later](LICENSE), like the rest of the plugin.
