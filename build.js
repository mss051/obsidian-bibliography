/*
 * Builds main.js, the only script Obsidian installs for a plugin: `npm run build` (or `node build.js`).
 *
 * main.js = citeproc-js + the bundled CSL styles and locales + every file of src/ in alphabetical order.
 * The result is the same, byte for byte, as `python build.py`, which also checks the translations: the release
 * workflow builds with both and stops if they differ. No dependencies: Node.js 16 or later is enough.
 *
 *     node build.js               build main.js
 *     node build.js --out FILE    write the bundle to FILE instead of main.js
 */
"use strict";
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;

// Text as Python's read_text() gives it: UTF-8, with every line ending turned into "\n".
const read = (file) => fs.readFileSync(file, "utf8").replace(/\r\n?/g, "\n");

// Python's str.strip(), with the same set of white-space characters.
const PY_SPACE = "[\\t\\n\\x0b\\x0c\\r\\x1c-\\x1f \\x85\\xa0\\u1680\\u2000-\\u200a\\u2028\\u2029\\u202f\\u205f\\u3000]";
const PY_STRIP = new RegExp(`^${PY_SPACE}+|${PY_SPACE}+$`, "g");
const pyStrip = (s) => s.replace(PY_STRIP, "");

// Drops comments and indentation: the CSL files get about 20% smaller, their meaning does not change.
const slimXml = (xml) => pyStrip(xml.replace(/<!--[\s\S]*?-->/g, "").replace(/\n[ \t]+/g, "\n"));

// Python's json.dumps(dict, ensure_ascii=False) of [key, value] pairs, in their order: ", " and ": " between the parts,
// strings escaped as in JSON.stringify. (Pairs, not an object: an object would put keys like "10" first.)
const pyJsonDict = (pairs) => "{" + pairs.map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(", ") + "}";

// The files of a folder whose name matches, in the order of Python's sorted().
const filesIn = (dir, re) => fs.readdirSync(path.join(ROOT, dir)).filter((name) => re.test(name)).sort();

function build(target) {
  const manifest = JSON.parse(read(path.join(ROOT, "manifest.json")));
  const styles = filesIn("csl/styles", /\.csl$/)
    .map((name) => [name.slice(0, -".csl".length), slimXml(read(path.join(ROOT, "csl/styles", name)))]);
  const locales = filesIn("csl/locales", /^locales-.*\.xml$/)
    .map((name) => [name.slice("locales-".length, -".xml".length), slimXml(read(path.join(ROOT, "csl/locales", name)))]);
  const sources = filesIn("src", /\.js$/);

  const out = [
    `/*\n * ${manifest.name} ${manifest.version} for Obsidian — ${manifest.authorUrl || manifest.author}\n` +
      " * GENERATED FILE: edit the files in src/ and run `npm run build` (or `python build.py`).\n" +
      " * License: AGPL-3.0-or-later. Bundles citeproc-js (CPAL-1.0 / AGPL-3.0, Frank Bennett) and CSL styles\n" +
      " * and locales from the Citation Style Language project (CC BY-SA 3.0). See THIRD_PARTY_NOTICES.md.\n */\n",
    // citeproc-js runs outside strict mode, as its authors intend
    "const BUNDLE_CITEPROC = function (module, exports) {\n",
    read(path.join(ROOT, "lib/citeproc.js")),
    "\n};\n",
    "const BUNDLE_STYLES = " + pyJsonDict(styles) + ";\n",
    "const BUNDLE_LOCALES = " + pyJsonDict(locales) + ";\n",
    '(function () {\n"use strict";\n',
  ];
  for (const name of sources) {
    out.push(`\n// ===== ${name} =====\n`);
    out.push(read(path.join(ROOT, "src", name)));
  }
  out.push("\n})();\n");
  fs.writeFileSync(target, out.join(""), "utf8");
  const size = fs.statSync(target).size;
  return `${path.basename(target)}: ${Math.round(size / 1024)} KB (${styles.length} styles, ${locales.length} locales, ${sources.length} source files)`;
}

module.exports = { build };

if (require.main === module) {
  const i = process.argv.indexOf("--out");
  const target = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(ROOT, "main.js");
  console.log(build(target));
}
