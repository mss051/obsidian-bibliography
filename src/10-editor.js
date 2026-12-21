// ───────────────────────────── editor: rendered citations, block at the bottom, completion ─────────────────────────────

addStrings({
  en: {
    "editor.insertCitation": "to insert the citation",
    "editor.dismiss": "to dismiss",
    "editor.addNewSource": "Add a new source…",
    "editor.addNewSourceHint": "from a web address, DOI or ISBN, or by hand",
  },
  it: {
    "editor.insertCitation": "inserisci la citazione",
    "editor.dismiss": "chiudi",
    "editor.addNewSource": "Aggiungi una nuova fonte…",
    "editor.addNewSourceHint": "da indirizzo web, DOI, ISBN o a mano",
  },
  es: {
    "editor.insertCitation": "para insertar la cita",
    "editor.dismiss": "para cerrar",
    "editor.addNewSource": "Añadir una fuente nueva…",
    "editor.addNewSourceHint": "desde una dirección web, DOI o ISBN, o a mano",
  },
  fr: {
    "editor.insertCitation": "pour insérer la citation",
    "editor.dismiss": "pour fermer",
    "editor.addNewSource": "Ajouter une nouvelle source…",
    "editor.addNewSourceHint": "depuis une adresse web, un DOI ou un ISBN, ou à la main",
  },
  de: {
    "editor.insertCitation": "um die Zitation einzufügen",
    "editor.dismiss": "zum Schließen",
    "editor.addNewSource": "Neue Quelle hinzufügen…",
    "editor.addNewSourceHint": "aus Webadresse, DOI oder ISBN oder von Hand",
  },
});

const citRefresh = StateEffect.define();
const citOwnChange = Annotation.define();

class CitationWidget extends WidgetType {
  constructor(plugin, data) {
    super();
    this.plugin = plugin;
    this.data = data;
  }
  eq(other) { return other.data.sig === this.data.sig && other.data.lead === this.data.lead; }
  toDOM(view) {
    const span = this.plugin.renderCitationEl(this.data);
    span.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      let pos;
      try { pos = view.posAtDOM(span); } catch (err) { return; }
      view.dispatch({ selection: { anchor: Math.min(view.state.doc.length, pos + this.data.lead + 2) } });
      view.focus();
    });
    return span;
  }
  ignoreEvent() { return true; }
}

function citationEditorExtension(plugin) {
  const decorator = ViewPlugin.fromClass(class {
    constructor(view) {
      this.text = "";
      this.doc = null;
      this.clusters = [];
      this.decorations = Decoration.none;
      this.compute(view, true);
      // note just opened: the block at the bottom may be out of date (note written elsewhere, style changed…)
      if (this.clusters.length || this.text.includes(BLOCK_START)) plugin.scheduleBlockUpdate(view, 1500);
    }
    update(u) {
      const refresh = u.transactions.some((t) => t.effects.some((e) => e.is(citRefresh)));
      const lp = u.state.field(editorLivePreviewField, false) !== u.startState.field(editorLivePreviewField, false);
      if (u.docChanged || refresh || lp) this.compute(u.view, true);
      else if (u.selectionSet || u.focusChanged) this.compute(u.view, false);
      if (u.docChanged && !u.transactions.every((t) => t.annotation(citOwnChange))) plugin.scheduleBlockUpdate(u.view);
      if (refresh && !u.docChanged) plugin.scheduleBlockUpdate(u.view, 300);
    }
    compute(view, reparse) {
      const state = view.state;
      if (reparse || this.doc !== state.doc) {
        this.doc = state.doc;
        this.text = state.doc.toString();
        this.clusters = this.text.includes("@") ? parseCitations(this.text, { knownKey: (k) => plugin.archive.has(k) }) : [];
      }
      const out = [];
      // the block written by the plugin: no spell checking, quieter markers
      const blk = this.text.includes(BLOCK_START) ? blockRange(this.text) : null;
      if (blk) {
        out.push(Decoration.mark({ class: "cit-block", attributes: { spellcheck: "false" } }).range(blk.from, blk.to));
        const l1 = state.doc.lineAt(blk.from), l2 = state.doc.lineAt(blk.to);
        out.push(Decoration.mark({ class: "cit-block-marker" }).range(l1.from, l1.to));
        if (l2.from > l1.to) out.push(Decoration.mark({ class: "cit-block-marker" }).range(l2.from, l2.to));
      }
      if (!this.clusters.length) { this.decorations = Decoration.set(out, true); return; }
      const isLP = !!state.field(editorLivePreviewField, false);
      const res = plugin.engine.isReady()
        ? plugin.engine.process(this.clusters.map((c) => ({ items: c.items, narrative: c.narrative })))
        : null;
      const sel = state.selection.ranges;
      this.clusters.forEach((c, i) => {
        const rc = res && res.clusters[i];
        const touching = sel.some((r) => r.from <= c.to && r.to >= c.from);
        if (!isLP || touching || !rc) {
          const bad = rc && rc.missing.length;
          const pend = rc ? rc.pending.length : c.items.some((it) => it.key.startsWith(PENDING_PREFIX));
          out.push(Decoration.mark({ class: "cit-raw" + (bad ? " cit-raw-missing" : "") + (pend ? " cit-raw-pending" : "") }).range(c.from, c.to));
          return;
        }
        let from = c.from, lead = 0;
        if (rc.parts.length && rc.parts.every((p) => p.kind === "note") && !rc.missing.length && !rc.pending.length && this.text[from - 1] === " ") {
          from--;
          lead = 1;
        }
        const data = plugin.citationData(c, rc, res);
        data.lead = lead;
        out.push(Decoration.replace({ widget: new CitationWidget(plugin, data) }).range(from, c.to));
        // CodeMirror puts empty images next to widgets and the browser may break the line there
        // ("Smith (1995)⏎, the role"): the word attached before and the punctuation after stay on the same line
        let s = from, e = c.to;
        if (!/\s/.test(this.text[from - 1] || " ")) {
          const lineStart = state.doc.lineAt(from).from;
          while (s > lineStart && from - s < 40 && !/\s/.test(this.text[s - 1])) s--;
        }
        while (e < this.text.length && e - c.to < 4 && /[.,;:!?)\]»”’"'…]/.test(this.text[e])) e++;
        if (s < from || e > c.to) out.push(Decoration.mark({ class: "cit-nobreak" }).range(s, e));
      });
      this.decorations = Decoration.set(out, true);
    }
  }, { decorations: (v) => v.decorations });

  const tracker = EditorView.updateListener.of((u) => {
    const t = plugin.target;
    if (t && t.view === u.view && u.docChanged) {
      t.from = u.changes.mapPos(t.from, -1);
      t.to = u.changes.mapPos(t.to, 1);
    }
    if ((u.selectionSet || u.docChanged || u.focusChanged) && u.view.hasFocus) plugin.rememberTarget(u.view);
  });

  return [decorator, tracker];
}

// Completion after @ (also inside [ ]).
class CiteSuggest extends EditorSuggest {
  constructor(plugin) {
    super(plugin.app);
    this.plugin = plugin;
    this.limit = 40;
    this.setLabels();
  }
  // Key hints under the list, in the current interface language.
  setLabels() {
    this.labelsLang = LANG;
    this.setInstructions([
      { command: "↵", purpose: t("editor.insertCitation") },
      { command: "esc", purpose: t("editor.dismiss") },
    ]);
  }
  onTrigger(cursor, editor) {
    if (!this.plugin.settings.autocomplete || !this.plugin.archive.loaded) return null;
    const before = editor.getLine(cursor.line).slice(0, cursor.ch);
    const m = /(^|[\s\[;(])(-?)@([\p{L}\p{N}_:.#$%&\-+?<>~/]*)$/u.exec(before);
    if (!m) return null;
    if ((before.match(/`/g) || []).length % 2 === 1) return null;
    if (this.labelsLang !== LANG) this.setLabels();
    return { start: { line: cursor.line, ch: cursor.ch - m[3].length }, end: cursor, query: m[3] };
  }
  getSuggestions(ctx) {
    const a = this.plugin.archive;
    const list = ctx.query ? a.search(ctx.query, this.limit) : this.plugin.recentItems(this.limit);
    return list.concat([{ _new: true }]);
  }
  renderSuggestion(it, el) {
    if (it._new) {
      el.addClass("cit-sug");
      el.createDiv({ cls: "cit-sug-title", text: t("editor.addNewSource") });
      el.createDiv({ cls: "cit-sug-key", text: t("editor.addNewSourceHint") });
      return;
    }
    const a = this.plugin.archive;
    el.addClass("cit-sug");
    el.createDiv({ cls: "cit-sug-title", text: `${a.label(it)} — ${truncate(it.title || t("common.untitled"), 90)}` });
    el.createDiv({ cls: "cit-sug-key", text: `@${it.id} · ${typeLabel(it.type)}` });
  }
  selectSuggestion(it) {
    const ctx = this.context;
    if (!ctx) return;
    const editor = ctx.editor;
    const insertKey = (key) => {
      const line = editor.getLine(ctx.start.line);
      const before = line.slice(0, ctx.start.ch);
      const after = line.slice(ctx.end.ch);
      const inBracket = before.lastIndexOf("[") > before.lastIndexOf("]");
      const needClose = inBracket && !/^[^\[]*\]/.test(after);
      editor.replaceRange(key + (needClose ? "]" : ""), ctx.start, ctx.end);
      editor.setCursor({ line: ctx.start.line, ch: ctx.start.ch + key.length });
    };
    if (it._new) {
      this.close();
      this.plugin.openAddSource({ onDone: (item) => insertKey(item.id) });
      return;
    }
    insertKey(it.id);
    this.plugin.markUsed(it.id);
  }
}
