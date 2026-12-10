// Learn Web, module w1-1: TRY THIS configs (see registry.js). The pictures are drawn with plain JSX, so they
// look the same in both themes and never run learner code.

// A tiny browser window showing how the café page renders for the chosen tags.
function MiniPage({ open, close, para }) {
  const headingOk = open === 'h1' && close === 'h1';
  const swallowed = open === 'h1' && close && close !== 'h1'; // the heading never closes: everything turns big
  const big = { fontSize: 22, fontWeight: 800, margin: '4px 0' };
  const normal = { fontSize: 14, margin: '4px 0' };
  return (
    <div className="pz-browser" style={{ border: '1.5px solid var(--edge)', background: '#fff', color: '#111', maxWidth: 360 }}>
      <div style={{ background: 'var(--surface-2)', color: 'var(--text)', fontSize: 11, padding: '4px 8px' }}>index.html</div>
      <div style={{ padding: '8px 12px', fontFamily: 'Georgia, serif' }}>
        {!open || !close ? <p style={{ ...normal, color: '#888' }}>Fill the blanks to see the page.</p> : (
          <>
            <p style={headingOk || swallowed ? big : normal}>Abebe&apos;s Coffee</p>
            <p style={swallowed ? big : normal}>Fresh buna every morning.</p>
            {para && para !== 'p' && <p style={{ ...normal, color: '#b42318' }}>(the paragraph never closes)</p>}
          </>
        )}
      </div>
    </div>
  );
}

export default {
  'w1.1.3': {
    engine: 'slots',
    kind: 'Fill the tags',
    title: 'Label the café page',
    goal: 'Make "Abebe\'s Coffee" the main heading and "Fresh buna every morning." a normal paragraph, with every tag closed.',
    prompt: 'Click a blank, then a tag name. The little browser shows the page as it would really look.',
    hint: 'The main heading of a page is h1. An opening tag and its closing tag use the same name; the closing one has the slash.',
    win: 'That is a real page. <h1> labels the main heading, <p> a paragraph, and each closing tag repeats the name with a slash.',
    outLabel: 'Page',
    lines: ['<{a}>Abebe\'s Coffee</{b}>', '<p>Fresh buna every morning.</{c}>'],
    slots: { a: ['h1', 'p', 'title'], b: ['h1', 'p', 'h2'], c: ['p', 'h1', 'br'] },
    solution: { a: 'h1', b: 'h1', c: 'p' },
    evaluate: (ch) => {
      const solved = ch.a === 'h1' && ch.b === 'h1' && ch.c === 'p';
      const note = ch.a === 'title' ? '<title> is the text on the browser tab, not a heading on the page.'
        : ch.a === 'p' ? 'A <p> is a normal paragraph. The café name should be the main heading.'
          : ch.b !== ch.a ? 'The closing tag must repeat the opening tag\'s name, or the heading never ends.'
            : ch.c !== 'p' ? 'The paragraph opens with <p>, so it must close with </p>.' : 'Every tag is labelled and closed.';
      return { output: solved ? 'A big heading, then a normal paragraph.' : 'Not quite the page we want yet.', solved, note, tone: solved ? 'good' : 'mid' };
    },
    visual: (ch) => <MiniPage open={ch.a} close={ch.b} para={ch.c} />,
  },
};
