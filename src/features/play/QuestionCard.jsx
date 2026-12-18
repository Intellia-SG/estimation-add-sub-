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
      <span className="number-line-label">{lo} – {hi}</span>
    </button>
  );
}

/**
 * Scroll-free, high-readability question card.
 * Places visual diagrams beside the options grid on medium+ screens so the entire
 * question, options, mascot tip, and Check Answer button fit in one viewport.
 */
export default function QuestionCard({
  question,
  selected,
  confirmed,
  onSelect,
  showHint,
  worldAccent,
  actionSlot,
}) {
  const {
    type, questionText, visual, options, correctAnswer, explanation,
    roundedA, roundedB, estimate, missingSlot, lineValue, lineLower, lineUpper,
  } = question;

  const topicLabel = type.replace(/_/g, ' ');
  const hasSideVisual = visual === 'diagram' || visual === 'numberline';

  const optionsBlock = type === 'bracket_match' ? (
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
  );

  return (
    <div className="question-card glass-card flex flex-col justify-between gap-2.5">
      {/* Top Row: Topic badge + Inline Hint */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="topic-badge" style={{ borderColor: `${worldAccent}77`, color: worldAccent }}>
          {topicLabel}
        </div>
        {showHint && !confirmed && (
          <div className="text-sm sm:text-base font-bold text-purple-200 bg-purple-950/70 border border-purple-400/40 rounded-full px-3.5 py-1 flex items-center gap-1.5">
            <span>💡</span>
            <span>{question.hint1}</span>
          </div>
        )}
      </div>

      {/* Question text */}
      <p className="question-text !mb-1">{questionText}</p>

      {/* Main Content: Side-by-side when visual diagram is present, otherwise full-width */}
      {hasSideVisual ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div className="md:col-span-5 bg-[#120728]/80 border border-white/10 rounded-2xl p-2 flex items-center justify-center">
            {visual === 'diagram' && (
              <EstimationDiagram
                roundedA={roundedA}
                roundedB={roundedB}
                estimate={estimate}
                missing={missingSlot || 'none'}
                animated
              />
            )}
            {visual === 'numberline' && (
              <NumberLineDiagram value={lineValue} lower={lineLower} upper={lineUpper} />
            )}
          </div>
          <div className="md:col-span-7 flex flex-col justify-center">
            {optionsBlock}
          </div>
        </div>
      ) : (
        <div>{optionsBlock}</div>
      )}

      {/* Explanation shown after confirmation */}
      {confirmed && explanation && (
        <div className="px-4 py-2 bg-white/10 border border-white/15 rounded-xl text-sm sm:text-base font-bold text-slate-100">
          💡 {explanation}
        </div>
      )}

      {/* Bottom Footer: Mascot Bubble + Check Answer CTA side-by-side */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
        <div className="mascot-container">
          <span className="mascot" aria-hidden="true">🦉</span>
          <div className="speech-bubble">
            {confirmed
              ? selected === correctAnswer
                ? 'Brilliant! You got it! 🎉'
                : "Keep trying! You'll get it! 💪"
              : 'Round first, then estimate…'}
          </div>
        </div>
        {actionSlot && <div className="shrink-0 ml-auto">{actionSlot}</div>}
      </div>
    </div>
  );
}
