// src/components/NumberLineDiagram.jsx
// Shows a number rounding between two bracket endpoints on a number line.
// Exact midpoint (5, 50, 500) rounds UP to match school half-up convention.

export default function NumberLineDiagram({ value, lower, upper, compact = false, showValue = true }) {
  const range = upper - lower || 1;
  const fraction = Math.min(1, Math.max(0, (value - lower) / range));
  const dotX = 24 + fraction * 232;
  // Strictly less-than so the exact midpoint rounds UP to upper
  const roundsToLower = (value - lower) < (upper - value);

  return (
    <svg
      viewBox="-16 0 312 118"
      className={`number-line-diagram${compact ? ' compact' : ''}`}
      role="img"
      aria-label={`Number line from ${lower} to ${upper}${showValue ? `, marking ${value}` : ''}`}
    >
      {/* baseline */}
      <line x1="24" y1="60" x2="256" y2="60" stroke="#9B8AC4" strokeWidth="3" strokeLinecap="round" />

      {/* midpoint tick */}
      <line x1="140" y1="50" x2="140" y2="70" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="3 3" />

      {/* lower endpoint */}
      <circle
        cx="24"
        cy="60"
        r={showValue && roundsToLower ? 10 : 7}
        fill={showValue && roundsToLower ? '#4ade80' : '#fb923c'}
        stroke="#fff"
        strokeWidth="2"
      />
      <text x="24" y="98" textAnchor="middle" className="numline-endpoint">{lower}</text>

      {/* upper endpoint */}
      <circle
        cx="256"
        cy="60"
        r={showValue && !roundsToLower ? 10 : 7}
        fill={showValue && !roundsToLower ? '#4ade80' : '#fb923c'}
        stroke="#fff"
        strokeWidth="2"
      />
      <text x="256" y="98" textAnchor="middle" className="numline-endpoint">{upper}</text>

      {/* value marker */}
      {showValue && (
        <>
          <line x1={dotX} y1="60" x2={roundsToLower ? 24 : 256} y2="60" stroke="#fde047" strokeWidth="3" opacity="0.9" />
          <circle cx={dotX} cy="60" r="8.5" fill="#fde047" stroke="#b45309" strokeWidth="2" />
          <text x={dotX} y="30" textAnchor="middle" className="numline-value">{value}</text>
        </>
      )}
    </svg>
  );
}
