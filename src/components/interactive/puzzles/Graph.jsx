// A small graph drawing. nodes: { id: [x, y] } in a 0..100 box; edges: [[a, b, weight?]].
// marks: { nodeId: 'pick' | 'done' | 'gone' | 'new' }, tags: { nodeId: 'text under the node' },
// edgeMarks: { 'a-b': 'on' | 'off' }, directed draws arrowheads. onPick(id) makes nodes clickable.

export default function Graph({ nodes, edges, marks = {}, tags = {}, edgeMarks = {}, directed = false, onPick }) {
  const P = (id) => ({ x: 20 + nodes[id][0] * 3, y: 20 + nodes[id][1] * 1.6 });
  return (
    <svg className="graph" viewBox="0 0 340 215" role="img" aria-label="Graph">
      <defs><marker id="graph-head" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" /></marker></defs>
      {edges.map(([a, b, w]) => {
        const p = P(a); const q = P(b);
        const dx = q.x - p.x; const dy = q.y - p.y; const len = Math.hypot(dx, dy) || 1;
        const end = directed ? { x: q.x - (dx / len) * 19, y: q.y - (dy / len) * 19 } : q;
        const key = `${a}-${b}`;
        return (
          <g key={key} className={`graph__edge ${edgeMarks[key] ? `is-${edgeMarks[key]}` : ''}`}>
            <line x1={p.x} y1={p.y} x2={end.x} y2={end.y} markerEnd={directed ? 'url(#graph-head)' : undefined} />
            {w !== undefined && <text x={(p.x + q.x) / 2} y={(p.y + q.y) / 2 - 5}>{w}</text>}
          </g>
        );
      })}
      {Object.keys(nodes).map((id) => {
        const p = P(id);
        return (
          <g key={id} className={`graph__node ${marks[id] ? `is-${marks[id]}` : ''} ${onPick ? 'is-click' : ''}`} transform={`translate(${p.x} ${p.y})`} onClick={onPick ? () => onPick(id) : undefined}>
            <rect x="-15" y="-15" width="30" height="30" />
            <text dy="5">{id}</text>
            {tags[id] !== undefined && <text className="graph__tag" dy="29">{tags[id]}</text>}
          </g>
        );
      })}
    </svg>
  );
}
