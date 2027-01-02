/* LeiBox-themed 5-Chapter Exam Score Radar (zero chart-lib dependency; lazy-loaded inside ExamScoreReport) */

export function LeiBoxChapterRadar({ chapters = [], chapterScores = {} }) {
  const cx = 150;
  const cy = 140;
  const radius = 88;
  const n = chapters.length || 5;

  const pointAt = (idx, ratio) => {
    const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / n;
    return [cx + Math.cos(angle) * radius * ratio, cy + Math.sin(angle) * radius * ratio];
  };

  const dataPts = chapters.map((ch, idx) => {
    const got = chapterScores?.[ch.id] || 0;
    const ratio = Math.max(0.08, Math.min(1, got / (ch.max || 1)));
    return pointAt(idx, ratio);
  });

  const targetPts = chapters.map((_, idx) => pointAt(idx, 0.8));
  const rings = [0.25, 0.5, 0.75, 1];

  return (
    <div className="lb lb-radar-wrap">
      <svg
        viewBox="0 0 300 280"
        width="100%"
        style={{ maxWidth: 320, height: 'auto', display: 'block', margin: '0 auto' }}
        role="img"
        aria-label="五章得分率雷达图"
      >
        {rings.map((r) => (
          <polygon
            key={r}
            points={chapters.map((_, i) => pointAt(i, r).join(',')).join(' ')}
            fill="none"
            stroke="var(--lb-line-2)"
            strokeWidth="1"
            strokeDasharray={r < 1 ? '3 3' : undefined}
          />
        ))}

        <polygon
          points={targetPts.map((p) => p.join(',')).join(' ')}
          fill="none"
          stroke="var(--lb-ink-3)"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          opacity="0.55"
        />

        {chapters.map((ch, i) => {
          const [x2, y2] = pointAt(i, 1);
          const [lx, ly] = pointAt(i, 1.24);
          const got = Math.round((chapterScores?.[ch.id] || 0) * 10) / 10;
          const pct = Math.round((got / (ch.max || 1)) * 100);
          return (
            <g key={ch.id}>
              <line x1={cx} y1={cy} x2={x2} y2={y2} stroke="var(--lb-line)" strokeWidth="1" />
              <text x={lx} y={ly - 4} textAnchor="middle" fill="var(--lb-ink)" fontSize="11.5" fontWeight="700">
                {ch.name.replace(/^第\d章\s*/, '')}
              </text>
              <text
                x={lx}
                y={ly + 11}
                textAnchor="middle"
                fill="var(--lb-accent)"
                fontSize="10.5"
                fontWeight="700"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {pct}% ({got}/{ch.max})
              </text>
            </g>
          );
        })}

        <polygon
          points={dataPts.map((p) => p.join(',')).join(' ')}
          fill="var(--lb-accent-soft)"
          stroke="var(--lb-accent)"
          strokeWidth="2.2"
        />
        {dataPts.map(([x, y], idx) => (
          <circle
            key={idx}
            cx={x}
            cy={y}
            r="3.8"
            fill="var(--lb-accent)"
            stroke="var(--lb-surface)"
            strokeWidth="1.6"
          />
        ))}
      </svg>
    </div>
  );
}
