import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  FlaskConical,
  Layers,
  Play,
  Sparkles,
  Target,
} from 'lucide-react';
import { FollowButton, KeyPressButton, TiltCard } from './dawnui';
import ConceptAnimator from './animations/ConceptAnimator';
import { getConceptExtra } from '../data/conceptExtras';
import { getMastery } from '../utils/storage';
import { chemHtml as html, useKatexReady } from '../utils/katex';
import './animations/animations.css';

export default function TocStage({
  chapter,
  state,
  highlightedSecId,
  highlightedConceptId,
  onToggleToc,
  onToggleConceptMastered,
  onPracticeConcept,
  onJumpExercise,
  onNextToExamples,
}) {
  useKatexReady();
  const [openAnimId, setOpenAnimId] = useState(null);

  // 同屏最多展开并运行 1 个概念动画，避免多动画叠加掉帧
  const toggleAnim = (conceptId) => {
    setOpenAnimId((prev) => (prev === conceptId ? null : conceptId));
  };

  return (
    <div className="rb-page-enter">
      <div className="toc-cards-stack">
        {chapter.tocSections.map((sec) => {
          const done = Boolean(state.tocDone?.[sec.id]);
          const subs = (sec.subsections || [])
            .map((s) => `${s.code} ${s.title}（${s.page}）`)
            .join(' · ');
          const linked = sec.linkedExercises || [];

          return (
            <TiltCard
              key={sec.id}
              as="article"
              id={`sec-card-${sec.id}`}
              tiltStrength={2.5}
              className={`toc-note-card ${highlightedSecId === sec.id ? 'is-highlighted' : ''}`}
              glareColor="rgba(129, 140, 248, 0.14)"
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
                        fontWeight: 500,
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
                <FollowButton
                  active={done}
                  offLabel="标记为已弄懂"
                  onLabel="已吃透本节概念与公式"
                  onClick={() => onToggleToc(sec.id)}
                />
              </div>

              {(sec.concepts || []).length > 0 && (
                <>
                  <div className="note-section-label">
                    <BookOpen size={15} strokeWidth={2} />
                    <span>写题前必懂的核心概念（点「动画演示」先看原理再看字）</span>
                  </div>
                  <div className="concept-list">
                    {sec.concepts.map((c, idx) => {
                      const conceptId = `${sec.id}_c${idx}`;
                      const extra = getConceptExtra(conceptId);
                      const animOpen = openAnimId === conceptId;
                      const isMastered = Boolean(state.conceptMastered?.[conceptId]);
                      const targetExId = extra?.exerciseId || linked[0] || null;

                      return (
                        <div
                          className={`concept-item ${isMastered ? 'is-concept-mastered' : ''} ${highlightedConceptId === conceptId ? 'is-concept-highlight' : ''}`}
                          id={`concept-card-${conceptId}`}
                          key={conceptId}
                        >
                          <div className="concept-item-head">
                            <div
                              className="concept-term"
                              style={{ cursor: extra ? 'pointer' : 'default' }}
                              onClick={() => extra && toggleAnim(conceptId)}
                              dangerouslySetInnerHTML={html(c.term)}
                            />
                            <div className="concept-head-actions">
                              {isMastered && (
                                <span className="concept-mastered-pill">
                                  <Check size={12} strokeWidth={2.8} />
                                  <span>已掌握</span>
                                </span>
                              )}
                              {extra && (
                                <button
                                  type="button"
                                  className={`concept-anim-toggle ${animOpen ? 'is-open' : ''}`}
                                  data-concept-anim-btn={conceptId}
                                  aria-expanded={animOpen}
                                  onClick={() => toggleAnim(conceptId)}
                                >
                                  <Play size={12} strokeWidth={2.4} />
                                  <span>{animOpen ? '收起动画' : '动画演示'}</span>
                                  {animOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                                </button>
                              )}
                            </div>
                          </div>

                          {/* 先看动画，再看文字（展开且滚入视口才初始化，离开自动暂停） */}
                          {extra && animOpen && (
                            <ConceptAnimator config={extra} conceptTerm={c.term} />
                          )}

                          <div className="concept-explain" dangerouslySetInnerHTML={html(c.explain)} />

                          {c.pitfall && (
                            <div className="concept-pitfall">
                              <strong>避坑批注：</strong>
                              <span dangerouslySetInnerHTML={html(c.pitfall)} />
                            </div>
                          )}

                          {/* 一行记忆口诀 / 谐音钩子 */}
                          {extra?.mnemonic && (
                            <div className="concept-mnemonic-row">
                              <Sparkles size={14} strokeWidth={2.2} />
                              <div>
                                <strong>记忆口诀：</strong>
                                <span dangerouslySetInnerHTML={html(extra.mnemonic)} />
                              </div>
                            </div>
                          )}

                          {/* 卡片底部：练这道 → 做完回卡片标已掌握 */}
                          <div className="concept-card-footer">
                            <button
                              type="button"
                              className="concept-ghost-btn"
                              onClick={() => onToggleConceptMastered?.(conceptId)}
                            >
                              <Check size={13} strokeWidth={2.3} />
                              <span>{isMastered ? '取消已掌握' : '直接标为已掌握'}</span>
                            </button>

                            {targetExId && (
                              <button
                                type="button"
                                className="concept-practice-btn"
                                data-practice-btn={conceptId}
                                onClick={() =>
                                  onPracticeConcept?.({
                                    chapterId: chapter.id,
                                    sectionId: sec.id,
                                    conceptId,
                                    exerciseId: targetExId,
                                    conceptTerm: c.term,
                                  })
                                }
                              >
                                <Target size={13} strokeWidth={2.3} />
                                <span>练这道（第 {targetExId} 题）</span>
                                <ArrowRight size={13} strokeWidth={2.2} />
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              {(sec.formulas || []).length > 0 && (
                <>
                  <div className="note-section-label is-formula">
                    <FlaskConical size={15} strokeWidth={2} />
                    <span>必背公式卡片（含单位与使用边界）</span>
                  </div>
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
                  <div className="note-section-label">
                    <Layers size={15} strokeWidth={2} />
                    <span>课后习题常见设问方式</span>
                  </div>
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
                    return (
                      <button
                        key={exId}
                        type="button"
                        className={`ex-jump-pill st-${st}`}
                        onClick={() => onJumpExercise(chapter.id, exId)}
                      >
                        <span>第 {exObj ? exObj.num : exId} 题</span>
                        {st === 'mastered' && <Check size={13} strokeWidth={2.5} />}
                        {st === 'stuck' && <AlertCircle size={13} strokeWidth={2.2} />}
                      </button>
                    );
                  })
                ) : (
                  <span style={{ fontSize: 13, color: 'var(--ink-3)' }}>
                    本节侧重背景理解，无单独计算题
                  </span>
                )}
              </div>
            </TiltCard>
          );
        })}
      </div>

      <div className="stage-footer-cta">
        <KeyPressButton variant="primary" weight="light" onClick={onNextToExamples}>
          <Sparkles size={16} strokeWidth={2} />
          <span>概念与公式过了一遍，进入典型母题带做</span>
          <ArrowRight size={16} strokeWidth={2} />
        </KeyPressButton>
      </div>
    </div>
  );
}
