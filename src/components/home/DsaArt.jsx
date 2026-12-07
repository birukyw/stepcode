// Pixel art for the data-structures course cards: a graph lit up by BFS (Python) and bars being sorted (Java).
// Pure SVG + stepped CSS animation, so it matches the pixel style and costs nothing to load.

const NODES = [[40, 90], [100, 40], [100, 140], [170, 30], [170, 90], [170, 150], [240, 60], [240, 130], [300, 95]];
const EDGES = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 5], [3, 6], [4, 6], [4, 7], [5, 7], [6, 8], [7, 8]];
const LAYER = [0, 1, 1, 2, 2, 2, 3, 3, 4]; // BFS distance from node 0

function GraphArt() {
  return (
    <svg className="dsa-art" viewBox="0 0 340 180" aria-hidden="true">
      {EDGES.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} className="dsa-art__edge" style={{ '--d': `${Math.max(LAYER[a], LAYER[b]) * 0.7}s` }} />
      ))}
      {NODES.map(([x, y], i) => (
        <rect key={i} x={x - 11} y={y - 11} width="22" height="22" className="dsa-art__node" style={{ '--d': `${LAYER[i] * 0.7}s` }} />
      ))}
    </svg>
  );
}

const BARS = [5, 9, 3, 7, 2, 8, 4, 6, 1, 10];
function BarsArt() {
  const sorted = [...BARS].sort((a, b) => a - b);
  return (
    <svg className="dsa-art" viewBox="0 0 340 180" aria-hidden="true">
      {BARS.map((h, i) => (
        <rect key={i} x={30 + i * 29} y={30} width="22" height={130} className="dsa-art__bar"
          style={{ '--from': h / 10, '--to': sorted[i] / 10, '--d': `${i * 0.15}s` }} />
      ))}
      <rect x="20" y="162" width="300" height="4" className="dsa-art__floor" />
    </svg>
  );
}

export default function DsaArt({ kind }) {
  return <div className="dsa-art__wrap">{kind === 'bars' ? <BarsArt /> : <GraphArt />}</div>;
}
