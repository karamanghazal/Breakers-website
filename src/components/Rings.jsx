// The orbit rings from the brand guideline, slowly turning.
const rings = [[96, 7, 'red'], [84, 190, 'white'], [72, 300, 'red'], [60, 100, 'white'], [48, 230, 'red']];
export default function Rings({ className = '' }) {
  return (
    <svg className={`rings ${className}`} viewBox="-100 -100 200 200" aria-hidden="true">
      {rings.map(([r, a, c], i) => (
        <g key={r} className="ring" style={{ animationDuration: `${60 + i * 22}s`, animationDirection: i % 2 ? 'reverse' : 'normal' }}>
          <circle r={r} />
          <g transform={`rotate(${a})`}><circle cx={r} r="2.6" className={`dot ${c}`} /></g>
          <g transform={`rotate(${a + 165})`}><circle cx={r} r="1.6" className="dot white" /></g>
        </g>
      ))}
    </svg>
  );
}
