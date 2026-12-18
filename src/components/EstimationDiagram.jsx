// src/components/EstimationDiagram.jsx
// Estimation-bond SVG diagram with non-overlapping labels and generous viewBox.

export default function EstimationDiagram({ roundedA, roundedB, estimate, missing = 'none', animated = false }) {
  const isMissing = (slot) => missing === slot;
  const display = (val, slot) => (isMissing(slot) ? '?' : val);
  const fillFor = (slot) => (isMissing(slot) ? '#FEF08A' : slot === 'estimate' ? '#38BDF8' : '#FB923C');
  const strokeFor = (slot) => (isMissing(slot) ? '#F59E0B' : slot === 'estimate' ? '#0284C7' : '#EA580C');
  const dashFor = (slot) => (isMissing(slot) ? '6 4' : 'none');

  return (
    <svg
      viewBox="0 0 280 245"
      className={`estimation-diagram${animated ? ' animated' : ''}`}
      role="img"
      aria-label={`Estimation bond: ${roundedA} and ${roundedB} estimate to ${estimate}`}
    >
      {/* Branch lines */}
      <line x1="140" y1="96" x2="75"  y2="160" stroke="#A78BFA" strokeWidth="3" />
      <line x1="140" y1="96" x2="205" y2="160" stroke="#A78BFA" strokeWidth="3" />

      {/* Estimate — top label cleanly above circle */}
      <text x="140" y="16" textAnchor="middle" className="diagram-label">Estimate</text>
      <circle
        cx="140"
        cy="66"
        r="40"
        fill={fillFor('estimate')}
        stroke={strokeFor('estimate')}
        strokeWidth="3"
        strokeDasharray={dashFor('estimate')}
      />
      <text x="140" y="73" textAnchor="middle" className="diagram-num">{display(estimate, 'estimate')}</text>

      {/* Rounded A — bottom-left */}
      <circle
        cx="75"
        cy="184"
        r="35"
        fill={fillFor('roundedA')}
        stroke={strokeFor('roundedA')}
        strokeWidth="3"
        strokeDasharray={dashFor('roundedA')}
      />
      <text x="75" y="191" textAnchor="middle" className="diagram-num">{display(roundedA, 'roundedA')}</text>
      <text x="75" y="236" textAnchor="middle" className="diagram-label">Round A</text>

      {/* Rounded B — bottom-right */}
      <circle
        cx="205"
        cy="184"
        r="35"
        fill={fillFor('roundedB')}
        stroke={strokeFor('roundedB')}
        strokeWidth="3"
        strokeDasharray={dashFor('roundedB')}
      />
      <text x="205" y="191" textAnchor="middle" className="diagram-num">{display(roundedB, 'roundedB')}</text>
      <text x="205" y="236" textAnchor="middle" className="diagram-label">Round B</text>
    </svg>
  );
}
