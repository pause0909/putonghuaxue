import SpotlightCard from './reactbits/SpotlightCard';
import { getMastery } from '../utils/storage';

const html = (str) => ({ __html: str || '' });

export default function TocStage({
  chapter,
  state,
  highlightedSecId,
  onToggleToc,
  onJumpExercise,
  onNextToExamples,
}) {
  return (
    <>
      <div className="toc-cards-stack">
        {chapter.tocSections.map((sec) => {
          const done = Boolean(state.tocDone?.[sec.id]);
          const subs = (sec.subsections || [])
            .map((s) => `${s.code} ${s.title}（${s.page}）`)
            .join('　/　');
          const linked = sec.linkedExercises || [];

          return (
            <SpotlightCard
              as="article"
              key={sec.id}
              id={`sec-card-${sec.id}`}
              className={`toc-note-card ${highlightedSecId === sec.id ? 'is-highlighted' : ''}`}
              spotlightColor="rgba(35, 77, 123, 0.07)"
            >
              <div className="toc-card-head">
                <div className="toc-card-title-wrap">
                  <h2>
                    <span dangerouslySetInnerHTML={html(`${sec.code} ${sec.title}`)} />{' '}
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 13,
                        color: 'var(--ink-3)',
                        fontWeight: 400,
                      }}
                    >
                      {sec.page}
                    </span>
                  </h2>
                  {subs && <div className="toc-card-sub">{subs}</div>}
                  <div
                    className="toc-card-note-tag"
                    dangerouslySetInnerHTML={html(`目录批注：${sec.annotationTitle}`)}
                  />
                </div>
                <button
                  type="button"
                  className={`btn-done-toggle ${done ? 'is-done' : ''}`}
                  onClick={() => onToggleToc(sec.id)}
                >
                  {done ? '已吃透本节概念与公式' : '标记为已弄懂'}
                </button>
              </div>

              {(sec.concepts || []).length > 0 && (
                <>
                  <div className="note-section-label">写题前必懂的核心概念与易错辨析</div>
                  <div className="concept-list">
                    {sec.concepts.map((c, idx) => (
                      <div className="concept-item" key={idx}>
                        <div className="concept-term" dangerouslySetInnerHTML={html(c.term)} />
                        <div className="concept-explain" dangerouslySetInnerHTML={html(c.explain)} />
                        {c.pitfall && (
                          <div className="concept-pitfall">
                            <strong>避坑批注：</strong>
                            <span dangerouslySetInnerHTML={html(c.pitfall)} />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </>
              )}

              {(sec.formulas || []).length > 0 && (
                <>
                  <div className="note-section-label is-formula">必背公式卡片（含单位与使用边界）</div>
                  <div className="formula-list">
                    {sec.formulas.map((f, idx) => (
                      <div className="formula-strip" key={idx}>
                        <div className="formula-head">
                          <span className="formula-name" dangerouslySetInnerHTML={html(f.name)} />
                        </div>
                        <div className="formula-expr" dangerouslySetInnerHTML={html(f.expr)} />
                        <div className="formula-meta">
                          <span>
                            <strong>符号与单位：</strong>
                            <span dangerouslySetInnerHTML={html(f.vars)} />
                          </span>
                          <span>
                            <strong>适用条件：</strong>
                            <span dangerouslySetInnerHTML={html(f.condition)} />
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {(sec.questionPatterns || []).length > 0 && (
                <>
                  <div className="note-section-label">课后习题常见设问方式</div>
                  <ul className="pattern-list">
                    {sec.questionPatterns.map((p, idx) => (
                      <li key={idx} dangerouslySetInnerHTML={html(p)} />
                    ))}
                  </ul>
                </>
              )}

              <div className="linked-ex-row">
                <span className="linked-label">弄懂本节后可攻克的课后习题：</span>
                {linked.length > 0 ? (
                  linked.map((exId) => {
                    const exObj = chapter.exercises.find((e) => e.id === exId);
                    const st = getMastery(state, exId);
                    const stLabel = st === 'mastered' ? ' ✓' : st === 'stuck' ? ' !' : '';
                    return (
                      <button
                        key={exId}
                        type="button"
                        className={`ex-jump-pill st-${st}`}
                        onClick={() => onJumpExercise(chapter.id, exId)}
                      >
                        第 {exObj ? exObj.num : exId} 题{stLabel}
                      </button>
                    );
                  })
                ) : (
                  <span style={{ fontSize: 13, color: 'var(--ink-3)' }}>
                    本节侧重背景理解，无单独计算题
                  </span>
                )}
              </div>
            </SpotlightCard>
          );
        })}
      </div>

      <div className="stage-footer-cta">
        <button type="button" className="btn-primary" onClick={onNextToExamples}>
          概念与公式过了一遍，进入阶段二典型例题带做
        </button>
      </div>
    </>
  );
}
