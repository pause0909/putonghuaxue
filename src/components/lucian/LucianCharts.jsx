/* Lucian UX/UI Prompt #095 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#095 */
/* Lucian UX/UI Prompt #154 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#154 */
/* Lucian UX/UI Prompt #372 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#372 */
/* Lucian UX/UI Prompt #386 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#386 */

/**
 * #154 Lucian Overlapping Skill Radar (ported for 5-chapter exam score report)
 * Lazy-loaded inside ExamScoreReport; zero external chart library overhead.
 */
export function LucianChapterRadar({ chapters = [], chapterScores = {} }) {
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
    <div className="ux u154-wrap">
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
            stroke="var(--ux-line-2)"
            strokeWidth="1"
            strokeDasharray={r < 1 ? '3 3' : undefined}
          />
        ))}

        {/* 80% 优良基准多边形（#154 双层对照特征） */}
        <polygon
          points={targetPts.map((p) => p.join(',')).join(' ')}
          fill="none"
          stroke="var(--ux-ink-3)"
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
              <line x1={cx} y1={cy} x2={x2} y2={y2} stroke="var(--ux-line)" strokeWidth="1" />
              <text x={lx} y={ly - 4} textAnchor="middle" fill="var(--ux-ink)" fontSize="11.5" fontWeight="700">
                {ch.name.replace(/^第\d章\s*/, '')}
              </text>
              <text
                x={lx}
                y={ly + 11}
                textAnchor="middle"
                fill="var(--ux-accent)"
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
          fill="var(--ux-accent-soft)"
          stroke="var(--ux-accent)"
          strokeWidth="2.2"
        />
        {dataPts.map(([x, y], idx) => (
          <circle
            key={idx}
            cx={x}
            cy={y}
            r="3.8"
            fill="var(--ux-accent)"
            stroke="var(--ux-surface)"
            strokeWidth="1.6"
          />
        ))}
      </svg>
    </div>
  );
}

/**
 * #095 Lucian Interactive Bar Chart (ported for teacher focus score map)
 */
export function LucianScoreBarList({ items = [], activeId, onSelect }) {
  const maxVal = Math.max(1, ...items.map((it) => Number(it.value) || 0));
  return (
    <div className="ux u095-list" role="list" aria-label="分值版图条形图">
      {items.map((it) => {
        const pct = Math.max(6, Math.round(((Number(it.value) || 0) / maxVal) * 100));
        const active = it.id === activeId;
        return (
          <button
            key={it.id}
            type="button"
            className={`u095-row ${active ? 'is-active' : ''}`}
            onClick={() => onSelect?.(it.id)}
          >
            <span className="u095-row-label">{it.label}</span>
            <span className="u095-row-track" aria-hidden="true">
              <span className="u095-row-fill" style={{ transform: `scaleX(${pct / 100})` }} />
            </span>
            <span className="u095-row-val num-tab">{it.valueText || `${it.value}分`}</span>
          </button>
        );
      })}
    </div>
  );
}
