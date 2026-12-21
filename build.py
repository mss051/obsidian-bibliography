#!/usr/bin/env python3
"""Builds main.js, the only script Obsidian installs for a plugin.

main.js = citeproc-js + the bundled CSL styles and locales + every file of src/ in alphabetical order.
No dependencies: Python 3.8 or later is enough. build.js (`npm run build`) makes the same file byte for byte, so that
the plugin directory can rebuild main.js from source with Node.js; keep the two scripts in step.

    python build.py                      build main.js
    python build.py --check              also check the translations: every key used in src/ must exist in
                                         English, and every English key in the other languages
    python build.py --out FILE           write the bundle to FILE instead of main.js
    python build.py --check --only a.js,b.js   check only the keys used in these files of src/
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent


def read(rel):
    return (ROOT / rel).read_text(encoding="utf-8")


def slim_xml(xml):
    # drop comments and indentation: the CSL files get about 20% smaller, their meaning does not change
    xml = re.sub(r"<!--.*?-->", "", xml, flags=re.S)
    return re.sub(r"\n[ \t]+", "\n", xml).strip()


def arg(name):
    return sys.argv[sys.argv.index(name) + 1] if name in sys.argv and sys.argv.index(name) + 1 < len(sys.argv) else None


def main():
    manifest = json.loads(read("manifest.json"))
    styles = {p.stem: slim_xml(p.read_text(encoding="utf-8")) for p in sorted((ROOT / "csl/styles").glob("*.csl"))}
    locales = {p.stem[len("locales-"):]: slim_xml(p.read_text(encoding="utf-8"))
               for p in sorted((ROOT / "csl/locales").glob("locales-*.xml"))}
    sources = sorted((ROOT / "src").glob("*.js"))

    out = [
        f"/*\n * {manifest['name']} {manifest['version']} for Obsidian — {manifest.get('authorUrl') or manifest['author']}\n"
        " * GENERATED FILE: edit the files in src/ and run `npm run build` (or `python build.py`).\n"
        " * License: AGPL-3.0-or-later. Bundles citeproc-js (CPAL-1.0 / AGPL-3.0, Frank Bennett) and CSL styles\n"
        " * and locales from the Citation Style Language project (CC BY-SA 3.0). See THIRD_PARTY_NOTICES.md.\n */\n",
        # citeproc-js runs outside strict mode, as its authors intend
        "const BUNDLE_CITEPROC = function (module, exports) {\n",
        read("lib/citeproc.js"),
        "\n};\n",
        "const BUNDLE_STYLES = " + json.dumps(styles, ensure_ascii=False) + ";\n",
        "const BUNDLE_LOCALES = " + json.dumps(locales, ensure_ascii=False) + ";\n",
        "(function () {\n\"use strict\";\n",
    ]
    for f in sources:
        out.append(f"\n// ===== {f.name} =====\n")
        out.append(f.read_text(encoding="utf-8"))
    out.append("\n})();\n")
    target = pathlib.Path(arg("--out")) if arg("--out") else ROOT / "main.js"
    target.write_text("".join(out), encoding="utf-8", newline="\n")
    size = target.stat().st_size
    print(f"{target.name}: {size / 1024:.0f} KB ({len(styles)} styles, {len(locales)} locales, {len(sources)} source files)")

    if "--check" in sys.argv:
        only = [x.strip() for x in (arg("--only") or "").split(",") if x.strip()]
        check_translations(sources, only)


def check_translations(sources, only=()):
    scanned = [f for f in sources if not only or f.name in only]
    code = "\n".join(f.read_text(encoding="utf-8") for f in scanned)
    used = set(re.findall(r"""\bt[dnp]?\(\s*["']([a-zA-Z0-9_.\-]+)["']""", code))
    defined = {}
    for f in sources:
        for lang, body in re.findall(r"""^\s*(en|it|es|fr|de):\s*\{(.*?)^\s*\},?\s*$""", f.read_text(encoding="utf-8"), flags=re.S | re.M):
            defined.setdefault(lang, set()).update(re.findall(r"""^\s*["']([a-zA-Z0-9_.\-]+)["']\s*:""", body, flags=re.M))
    ok = True
    for lang in ("en", "it", "es", "fr", "de"):
        keys = defined.get(lang, set())
        base = {k.rsplit(".", 1)[0] if k.endswith((".one", ".other", ".many")) else k for k in keys}
        missing = sorted(k for k in used if k not in keys and k not in base)
        if missing:
            ok = False
            print(f"[{lang}] {len(missing)} missing: {', '.join(missing[:40])}{' …' if len(missing) > 40 else ''}")
    for lang in ("it", "es", "fr", "de"):
        untranslated = sorted(defined.get("en", set()) - defined.get(lang, set()))
        if untranslated:
            ok = False
            print(f"[{lang}] {len(untranslated)} English keys without translation: {', '.join(untranslated[:40])}{' …' if len(untranslated) > 40 else ''}")
    if only:
        print("translations: ok" if ok else "translations: INCOMPLETE")
        if not ok:
            sys.exit(1)
        return
    extra = sorted(defined.get("en", set()) - used - {k for k in defined.get("en", set()) if k.endswith((".one", ".other", ".many"))})
    if extra:
        print(f"[en] {len(extra)} keys defined but not used (may be built dynamically): {', '.join(extra[:30])}")
    print("translations: ok" if ok else "translations: INCOMPLETE")
    if not ok:
        sys.exit(1)


if __name__ == "__main__":
    main()
