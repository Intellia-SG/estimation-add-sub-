// src/features/play/QuestionCard.jsx
import React from 'react';
import HintBubble from '../../components/HintBubble.jsx';
import EstimationDiagram from '../../components/EstimationDiagram.jsx';
import NumberLineDiagram from '../../components/NumberLineDiagram.jsx';

function NumberLineOption({ pairStr, onClick, cls }) {
  const [lo, hi] = pairStr.split('-').map(Number);
  return (
    <button className={`number-line-btn${cls ? ' ' + cls : ''}`} onClick={onClick}>
      <NumberLineDiagram lower={lo} upper={hi} value={lo} showValue={false} compact />
      <span className="number-line-label">{lo}–{hi}</span>
    </button>
  );
}

/**
 * Renders a single question card with topic badge, visual aid,
 * question text, option grid, optional hint, and mascot row.
 */
export default function QuestionCard({
  question,
  selected,
  confirmed,
  onSelect,
  showHint,
  worldAccent,
}) {
  const { type, questionText, visual, options, correctAnswer, explanation,
    roundedA, roundedB, estimate, missingSlot, lineValue, lineLower, lineUpper } = question;

  const topicLabel = type.replace(/_/g, ' ');

  return (
    <div className="question-card glass-card">
      {/* Topic badge */}
      <div className="topic-badge" style={{ borderColor: `${worldAccent}66`, color: worldAccent }}>
        {topicLabel}
      </div>

      {/* Question text */}
      <p className="question-text">{questionText}</p>

      {/* Visual aid */}
      {visual === 'diagram' && (
        <div className="question-visual">
          <EstimationDiagram roundedA={roundedA} roundedB={roundedB} estimate={estimate} missing={missingSlot || 'none'} animated />
        </div>
      )}
      {visual === 'numberline' && (
        <div className="question-visual">
          <NumberLineDiagram value={lineValue} lower={lineLower} upper={lineUpper} />
        </div>
      )}

      {/* Hint */}
      {showHint && !confirmed && (
        <HintBubble>{question.hint1}</HintBubble>
      )}

      {/* Options */}
      {type === 'bracket_match' ? (
        <div className="number-line-options">
          {options.map((opt) => {
            let cls = '';
            if (confirmed) {
              if (opt === correctAnswer) cls = 'correct';
              else if (opt === selected) cls = 'wrong';
              else cls = 'disabled';
            } else if (selected === opt) cls = 'selected';
            return (
              <NumberLineOption key={opt} pairStr={opt} cls={cls} onClick={() => !confirmed && onSelect(opt)} />
            );
          })}
        </div>
      ) : (
        <div className="options-grid">
          {options.map((opt) => {
            let cls = 'option-btn';
            if (confirmed) {
              if (opt === correctAnswer) cls += ' correct';
              else if (opt === selected) cls += ' wrong';
              else cls += ' disabled';
            } else if (selected === opt) {
              cls += ' selected';
            }
            return (
              <button key={opt} className={cls} onClick={() => onSelect(opt)} disabled={confirmed}>
                {opt}
              </button>
            );
          })}
        </div>
      )}

      {/* Explanation shown after confirmation */}
      {confirmed && explanation && (
        <div style={{
          marginTop: 14,
          padding: '10px 14px',
          background: 'rgba(255,255,255,0.05)',
          borderRadius: 'var(--radius-md)',
          fontSize: '0.9rem',
          color: 'rgba(255,255,255,0.8)',
        }}>
          💡 {explanation}
        </div>
      )}

      {/* Mascot */}
      <div className="mascot-container" style={{ marginTop: 16 }}>
        <span className="mascot" aria-hidden="true">🦉</span>
        <div className="speech-bubble">
          {confirmed
            ? selected === correctAnswer
              ? "Brilliant! You got it! 🎉"
              : "Keep trying! You'll get it! 💪"
            : "Round first, then estimate…"}
        </div>
      </div>
    </div>
  );
}
