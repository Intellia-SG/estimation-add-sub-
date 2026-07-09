// src/components/EstimationDiagram.jsx
// Estimation-bond equivalent of the reference's EqualGroupsDiagram.
// Same SVG structure/prop contract, relabelled for round-then-add/subtract.

export default function EstimationDiagram({ roundedA, roundedB, estimate, missing = 'none', animated = false }) {
  const isMissing = (slot) => missing === slot;
  const display = (val, slot) => isMissing(slot) ? '?' : val;
  const fillFor = (slot) => isMissing(slot) ? '#FFF9C4' : (slot === 'estimate' ? '#4A90D9' : '#FF8A50');
  const strokeFor = (slot) => isMissing(slot) ? '#FFB300' : (slot === 'estimate' ? '#2E5C8A' : '#E65C00');
  const dashFor = (slot) => isMissing(slot) ? '6 4' : 'none';

  return (
    <svg
      viewBox="0 0 280 230"
      className={`estimation-diagram${animated ? ' animated' : ''}`}
      role="img"
      aria-label={`Estimation bond: ${roundedA} and ${roundedB} estimate to ${estimate}`}
    >
      {/* Branch lines */}
      <line x1="140" y1="78" x2="75"  y2="152" stroke="#9B8AC4" strokeWidth="3" />
      <line x1="140" y1="78" x2="205" y2="152" stroke="#9B8AC4" strokeWidth="3" />

      {/* Estimate — top circle */}
      <circle cx="140" cy="52" r="44" fill={fillFor('estimate')} stroke={strokeFor('estimate')}
        strokeWidth="3" strokeDasharray={dashFor('estimate')} />
      <text x="140" y="59" textAnchor="middle" className="diagram-num">{display(estimate, 'estimate')}</text>
      <text x="140" y="18" textAnchor="middle" className="diagram-label">Estimate</text>

      {/* Rounded A — bottom-left */}
      <circle cx="75" cy="178" r="36" fill={fillFor('roundedA')} stroke={strokeFor('roundedA')}
        strokeWidth="3" strokeDasharray={dashFor('roundedA')} />
      <text x="75" y="185" textAnchor="middle" className="diagram-num">{display(roundedA, 'roundedA')}</text>
      <text x="75" y="224" textAnchor="middle" className="diagram-label">Round A</text>

      {/* Rounded B — bottom-right */}
      <circle cx="205" cy="178" r="36" fill={fillFor('roundedB')} stroke={strokeFor('roundedB')}
        strokeWidth="3" strokeDasharray={dashFor('roundedB')} />
      <text x="205" y="185" textAnchor="middle" className="diagram-num">{display(roundedB, 'roundedB')}</text>
      <text x="205" y="224" textAnchor="middle" className="diagram-label">Round B</text>
    </svg>
  );
}
