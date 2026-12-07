// A binary tree drawn from a level-order array (heap numbering: children of i are 2i+1 and 2i+2; null = no node).
// marks: { index: 'pick' | 'done' | 'gone' | 'new' }, tags: { index: 'small text under the node' }.

export default function Tree({ nodes, marks = {}, tags = {}, width = 340 }) {
  const depth = Math.max(1, Math.floor(Math.log2(nodes.length)) + 1);
  const H = 28 + (depth - 1) * 58 + 30;
  const pos = (i) => {
    const d = Math.floor(Math.log2(i + 1));
    const k = i - (2 ** d - 1);
    return { x: ((k + 0.5) / 2 ** d) * width, y: 24 + d * 58 };
  };
  const real = nodes.map((v, i) => (v === null || v === undefined ? null : i)).filter((i) => i !== null);
  return (
    <svg className="tree" viewBox={`0 0 ${width} ${H}`} role="img" aria-label="Tree">
      {real.filter((i) => i > 0).map((i) => {
        const a = pos(i); const b = pos(Math.floor((i - 1) / 2));
        return <line key={`e${i}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={`tree__edge ${marks[i] === 'gone' ? 'is-gone' : ''}`} />;
      })}
      {real.map((i) => {
        const p = pos(i);
        return (
          <g key={i} className={`tree__node ${marks[i] ? `is-${marks[i]}` : ''}`} transform={`translate(${p.x} ${p.y})`}>
            <rect x="-16" y="-16" width="32" height="32" />
            <text dy="5">{nodes[i]}</text>
            {tags[i] !== undefined && <text className="tree__tag" dy="30">{tags[i]}</text>}
          </g>
        );
      })}
    </svg>
  );
}
