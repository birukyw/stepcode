// A slow, endless strip of the topics CodeTemar teaches. Pauses on hover; static for reduced motion.
const TOPICS = [
  'print()', 'variables', 'if / else', 'loops', 'functions', 'lists', 'dictionaries', 'recursion', 'Big-O',
  'two pointers', 'linked lists', 'stacks', 'queues', 'binary trees', 'heaps', 'graphs', 'dynamic programming',
  'classes', 'objects', 'interfaces', 'HashMap', 'ArrayList', 'exceptions', 'generics', 'files',
];

export default function TopicTicker() {
  const row = TOPICS.map((t, i) => <span key={`${t}-${i}`} className="ticker__item">{t}</span>);
  return (
    <section className="ticker" aria-label="Topics covered">
      <div className="ticker__track">
        <div className="ticker__row">{row}</div>
        <div className="ticker__row" aria-hidden="true">{row}</div>
      </div>
    </section>
  );
}
