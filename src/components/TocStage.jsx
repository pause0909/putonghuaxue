import { useCallback, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Brain,
  Check,
  Eye,
  EyeOff,
  FlaskConical,
  Layers,
  Play,
  Sparkles,
  Target,
  Tv,
} from 'lucide-react';
import { FollowButton, KeyPressButton, TiltCard } from './dawnui';
import BiliConceptVideo from './BiliConceptVideo';
import { getConceptExtra } from '../data/conceptExtras';
import { getConceptVideo, getSectionVideoList } from '../data/biliVideos';
import { getMastery } from '../utils/storage';
import { chemHtml as html, useKatexReady } from '../utils/katex';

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
  // 同屏最多只展开 1 个 B 站内嵌播放器，切换自动释放上一个 iframe
  const [openVideoId, setOpenVideoId] = useState(null);
  // 卡内回忆题答案揭晓状态（key: recallId）
  const [revealedRecalls, setRevealedRecalls] = useState({});

  const handleOpenVideo = useCallback((conceptId) => {
    setOpenVideoId(conceptId);
  }, []);

  const handleCloseVideo = useCallback(() => {
    setOpenVideoId(null);
  }, []);

  const handleJumpSectionVideo = useCallback((conceptId) => {
    setOpenVideoId(conceptId);
    if (typeof document !== 'undefined') {
      const el = document.getElementById(`concept-card-${conceptId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, []);

  const toggleRecall = useCallback((recallId) => {
    setRevealedRecalls((prev) => ({
      ...prev,
      [recallId]: !prev[recallId],
    }));
  }, []);

  return (
    <div className="rb-page-enter">
      <div className="toc-cards-stack">
        {chapter.tocSections.map((sec) => {
          const done = Boolean(state.tocDone?.[sec.id]);
          const subs = (sec.subsections || [])
            .map((s) => `${s.code} ${s.title}（${s.page}）`)
            .join(' · ');
          const linked = sec.linkedExercises || [];
          const sectionVideos = getSectionVideoList(sec);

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
                  {sectionVideos.length > 0 && (
                    <div className="section-bili-index" data-section-bili-index={sec.id}>
                      <div className="section-bili-index-head">
                        <Tv size={14} strokeWidth={2.2} />
                        <span>
                          {sec.code} 小节知识点 B 站讲解（{sectionVideos.length}/{sec.concepts.length} 节已配，点击直达）
                        </span>
                      </div>
                      <div className="section-bili-pills">
                        {sectionVideos.map((item) => (
                          <button
                            key={item.conceptId}
                            type="button"
                            className={`section-bili-pill ${openVideoId === item.conceptId ? 'is-active' : ''}`}
                            data-section-bili-pill={item.conceptId}
                            onClick={() => handleJumpSectionVideo(item.conceptId)}
                          >
                            <Play size={11} strokeWidth={2.4} fill="currentColor" />
                            <span
                              className="section-bili-pill-term"
                              dangerouslySetInnerHTML={html(item.term)}
                            />
                            <span className="section-bili-pill-time">{item.video.durationText}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="note-section-label">
                    <BookOpen size={15} strokeWidth={2} />
                    <span>写题前必懂的核心概念（含口诀、B站名师讲解与即时回忆题）</span>
                  </div>
                  <div className="concept-list">
                    {sec.concepts.map((c, idx) => {
                      const conceptId = `${sec.id}_c${idx}`;
                      const extra = getConceptExtra(conceptId);
                      const video = getConceptVideo(conceptId);
                      const isMastered = Boolean(state.conceptMastered?.[conceptId]);
                      const targetExId = extra?.exerciseId || linked[0] || null;
                      const recalls = extra?.recalls || [];

                      return (
                        <div
                          className={`concept-item ${isMastered ? 'is-concept-mastered' : ''} ${highlightedConceptId === conceptId ? 'is-concept-highlight' : ''}`}
                          id={`concept-card-${conceptId}`}
                          key={conceptId}
                        >
                          {/* 1. 概念标题与文字 */}
                          <div className="concept-item-head">
                            <div
                              className="concept-term"
                              dangerouslySetInnerHTML={html(c.term)}
                            />
                            <div className="concept-head-actions">
                              {isMastered && (
                                <span className="concept-mastered-pill">
                                  <Check size={12} strokeWidth={2.8} />
                                  <span>已掌握</span>
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="concept-explain" dangerouslySetInnerHTML={html(c.explain)} />

                          {c.pitfall && (
                            <div className="concept-pitfall">
                              <strong>避坑批注：</strong>
                              <span dangerouslySetInnerHTML={html(c.pitfall)} />
                            </div>
                          )}

                          {/* 2. 记忆口诀 */}
                          {extra?.mnemonic && (
                            <div className="concept-mnemonic-row">
                              <Sparkles size={14} strokeWidth={2.2} />
                              <div>
                                <strong>记忆口诀：</strong>
                                <span dangerouslySetInnerHTML={html(extra.mnemonic)} />
                              </div>
                            </div>
                          )}

                          {/* 3. B 站名师讲解（挂在子目录小节 → 知识点级；原有 49 条保留 + 补全 26 条 2021+ 清晰视频） */}
                          {video ? (
                            <BiliConceptVideo
                              conceptId={conceptId}
                              secCode={sec.code}
                              video={video}
                              isOpen={openVideoId === conceptId}
                              onOpen={handleOpenVideo}
                              onClose={handleCloseVideo}
                            />
                          ) : (
                            <div className="bili-empty-box" data-bili-empty={conceptId}>
                              <span className="bili-badge is-muted">B站讲解</span>
                              <span className="bili-empty-text">暂无匹配讲解（仅收录 2021 年后清晰对口视频，不塞模糊录屏凑数）</span>
                            </div>
                          )}

                          {/* 4. 卡内回忆题（遮盖答案先思考，点击揭晓） */}
                          {recalls.length > 0 && (
                            <div className="concept-recall-box" data-recall-box={conceptId}>
                              <div className="concept-recall-head">
                                <span className="concept-recall-badge">
                                  <Brain size={13} strokeWidth={2.2} />
                                  <span>即时回忆自测（先想再揭晓）</span>
                                </span>
                              </div>
                              <div className="concept-recall-list">
                                {recalls.map((r) => {
                                  const shown = Boolean(revealedRecalls[r.id]);
                                  return (
                                    <div className="concept-recall-item" key={r.id}>
                                      <div
                                        className="concept-recall-q"
                                        dangerouslySetInnerHTML={html(`问：${r.q}`)}
                                      />
                                      <button
                                        type="button"
                                        className="concept-recall-toggle"
                                        data-recall-toggle={r.id}
                                        aria-expanded={shown}
                                        onClick={() => toggleRecall(r.id)}
                                      >
                                        {shown ? (
                                          <>
                                            <EyeOff size={12} strokeWidth={2.2} />
                                            <span>收起答案</span>
                                          </>
                                        ) : (
                                          <>
                                            <Eye size={12} strokeWidth={2.2} />
                                            <span>揭晓答案</span>
                                          </>
                                        )}
                                      </button>
                                      {shown && (
                                        <div
                                          className="concept-recall-a"
                                          data-recall-ans={r.id}
                                          dangerouslySetInnerHTML={html(`答：${r.a}`)}
                                        />
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          )}

                          {/* 5. 卡片底部：「练这道」直达对应习题 */}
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
