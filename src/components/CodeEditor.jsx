import { useEffect, useRef } from 'react';
import { Compartment } from '@codemirror/state';
import { EditorView, basicSetup } from 'codemirror';
import { keymap } from '@codemirror/view';
import { indentWithTab } from '@codemirror/commands';
import { indentUnit, HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { tags as t } from '@lezer/highlight';
import { java } from '@codemirror/lang-java';
import { python } from '@codemirror/lang-python';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { javascript } from '@codemirror/lang-javascript';
import { oneDark } from '@codemirror/theme-one-dark';
import { useSettings } from './Settings';

// The cream theme's editor: warm paper, dark-brown ink, orange accents (no purple, no dark panels).
const creamView = EditorView.theme({
  '&': { color: '#3b2f1c', backgroundColor: '#fff8ec' },
  '.cm-content': { caretColor: '#e0731a' },
  '.cm-cursor, .cm-dropCursor': { borderLeftColor: '#e0731a', borderLeftWidth: '2px' },
  '&.cm-focused .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection': { backgroundColor: '#fbd9b4' },
  '.cm-gutters': { backgroundColor: '#f8ead0', color: '#a8916a', border: 'none', borderRight: '2px solid #ead7b0' },
  '.cm-activeLine': { backgroundColor: '#fdf0dc' },
  '.cm-activeLineGutter': { backgroundColor: '#f6e2bf', color: '#6b5a3d' },
  '.cm-matchingBracket, .cm-nonmatchingBracket': { backgroundColor: '#fbd9b4', outline: 'none' },
}, { dark: false });
const creamHighlight = HighlightStyle.define([
  { tag: [t.keyword, t.controlKeyword, t.operatorKeyword, t.definitionKeyword, t.modifier], color: '#c2410c', fontWeight: '600' },
  { tag: [t.string, t.special(t.string)], color: '#4d7c0f' },
  { tag: [t.number, t.bool, t.null, t.atom], color: '#b45309' },
  { tag: [t.function(t.variableName), t.function(t.propertyName)], color: '#9a3412' },
  { tag: [t.definition(t.variableName), t.className, t.typeName], color: '#7c2d12', fontWeight: '600' },
  { tag: [t.comment, t.lineComment, t.blockComment], color: '#a8916a', fontStyle: 'italic' },
  { tag: [t.operator, t.punctuation, t.bracket], color: '#6b5a3d' },
  { tag: [t.propertyName, t.attributeName], color: '#8a4b14' },
  { tag: t.variableName, color: '#3b2f1c' },
]);
const cream = [creamView, syntaxHighlighting(creamHighlight)];

// html, css and javascript are the three files of a web lesson (IdePanel passes the file's mode).
const LANGS = { python, java, html, css, javascript };
const TWO_SPACES = new Set(['html', 'css', 'javascript']);

export default function CodeEditor({ code, language = 'python', onChange }) {
  const hostRef = useRef(null);
  const viewRef = useRef(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const themeSlot = useRef(new Compartment());
  const { settings } = useSettings() || { settings: { theme: 'dark' } };
  const look = settings.theme === 'light' ? cream : oneDark;
  const lookRef = useRef(look);
  lookRef.current = look;

  useEffect(() => {
    const view = new EditorView({
      doc: code || '',
      parent: hostRef.current,
      extensions: [
        basicSetup,
        keymap.of([indentWithTab]),          // Tab indents instead of leaving the editor
        indentUnit.of(TWO_SPACES.has(language) ? '  ' : '    '), // four spaces for Python/Java, two for web files
        (LANGS[language] || python)(),
        themeSlot.current.of(lookRef.current),
        EditorView.updateListener.of((u) => {
          if (u.docChanged) onChangeRef.current?.(u.state.doc.toString());
        }),
      ],
    });
    viewRef.current = view;
    return () => view.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  useEffect(() => {
    viewRef.current?.dispatch({ effects: themeSlot.current.reconfigure(look) });
  }, [look]);

  useEffect(() => {
    const view = viewRef.current;
    if (!view || code === undefined) return;
    const current = view.state.doc.toString();
    if (current !== code) view.dispatch({ changes: { from: 0, to: current.length, insert: code } });
  }, [code]);

  return <div className="editor-host" ref={hostRef} />;
}
