import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Brain,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FlaskConical,
  Layers,
  Sparkles,
  Target,
} from 'lucide-react';
import { LeiBoxButton, LeiBoxCard, LeiBoxTogglePill } from './leibox';
import BiliConceptVideo from './BiliConceptVideo';
import { getConceptExtra } from '../data/conceptExtras';
import { getConceptVideo } from '../data/biliVideos';
import { getConceptPriority, renderStarsText } from '../data/examMeta';
import { getMastery } from '../utils/storage';
import { chemHtml as html, useKatexReady } from '../utils/katex';
import '../styles/concept-card.css';

function SingleSectionCard({
  chapter,
  sec,
  state,
  highlightedSecId,
  highlightedConceptId,
  onToggleToc,
  onToggleConceptMastered,
  onChangeConceptIndex,
  onPracticeConcept,
  onJumpExercise,
}) {
  const concepts = sec.concepts || [];
  const total = concepts.length;
  const done = Boolean(state.tocDone?.[sec.id]);
  const subs = (sec.subsections || [])
    .map((s) => `${s.code} ${s.title}（${s.page}）`)
    .join(' · ');
  const linked = sec.linkedExercises || [];
  const formulas = sec.formulas || [];
  const questionPatterns = sec.questionPatterns || [];
  const hasRefExtras = formulas.length > 0 || questionPatterns.length > 0 || linked.length > 0;

  const savedRaw = state.activeConceptBySec?.[sec.id];
  const initialIdx =
    typeof savedRaw === 'number' && savedRaw >= 0 && savedRaw < total ? savedRaw : 0;

  const [activeIdx, setActiveIdx] = useState(initialIdx);
  const [slideDir, setSlideDir] = useState('none');
  // 同屏最多只展开 1 个 B 站内嵌播放器，切卡自动释放上一个 iframe
  const [openVideoId, setOpenVideoId] = useState(null);
  // 卡内回忆题答案揭晓状态（key: recallId）
  const [revealedRecalls, setRevealedRecalls] = useState({});
  // 辅助参考区（公式 / 设问 / 关联习题）默认折叠，保持单卡学习界面纯净不拥挤
  const [refsExpanded, setRefsExpanded] = useState(false);

  const swipeStartRef = useRef(null);

  // 同步不同小节切换或外部存档变化时的索引边界
  useEffect(() => {
    const next =
      typeof savedRaw === 'number' && savedRaw >= 0 && savedRaw < total ? savedRaw : 0;
    setActiveIdx(next);
    setOpenVideoId(null);
  }, [sec.id, total]); // eslint-disable-line react-hooks/exhaustive-deps

  // 外部通过搜索 / 记忆复习 / 练完返回定位到某张概念卡时，自动切到该卡
  useEffect(() => {
    if (!highlightedConceptId || total === 0) return;
    const prefix = `${sec.id}_c`;
    if (!highlightedConceptId.startsWith(prefix)) return;
    const targetIdx = Number.parseInt(highlightedConceptId.slice(prefix.length), 10);
    if (!Number.isNaN(targetIdx) && targetIdx >= 0 && targetIdx < total) {
      setSlideDir('none');
      setActiveIdx(targetIdx);
      setOpenVideoId(null);
      onChangeConceptIndex?.(sec.id, targetIdx);
    }
  }, [highlightedConceptId, sec.id, total, onChangeConceptIndex]);

  const goToCard = useCallback(
    (nextIdx) => {
      if (total <= 0) return;
      const clamped = Math.max(0, Math.min(total - 1, nextIdx));
      if (clamped === activeIdx) return;
      setSlideDir(clamped > activeIdx ? 'next' : 'prev');
      setActiveIdx(clamped);
      setOpenVideoId(null);
      onChangeConceptIndex?.(sec.id, clamped);
    },
    [activeIdx, total, sec.id, onChangeConceptIndex]
  );

  // 桌面端键盘左右方向键切卡（输入中或全屏看视频时不拦截）
  useEffect(() => {
    if (total <= 1) return undefined;
    const onKeyDown = (e) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) {
        return;
      }
      if (document.querySelector('.bili-fs-overlay')) return;
      if (e.key === 'ArrowLeft') {
        goToCard(activeIdx - 1);
      } else if (e.key === 'ArrowRight') {
        goToCard(activeIdx + 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIdx, total, goToCard]);

  const handleOpenVideo = useCallback((conceptId) => {
    setOpenVideoId(conceptId);
  }, []);

  const handleCloseVideo = useCallback(() => {
    setOpenVideoId(null);
  }, []);

  const toggleRecall = useCallback((recallId) => {
    setRevealedRecalls((prev) => ({
      ...prev,
      [recallId]: !prev[recallId],
    }));
  }, []);

  // 左右滑动切换概念卡（避开横向滚动公式块与视频播放区）
  const handleTouchStart = (e) => {
    if (total <= 1 || e.touches.length !== 1) {
      swipeStartRef.current = null;
      return;
    }
    if (e.target?.closest?.('.bili-player-wrap, .bili-fs-overlay, .katex-display, iframe')) {
      swipeStartRef.current = null;
      return;
    }
    const t = e.touches[0];
    swipeStartRef.current = { x: t.clientX, y: t.clientY, time: Date.now() };
  };

  const handleTouchEnd = (e) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    if (!start || !e.changedTouches?.length) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    const elapsed = Date.now() - start.time;
    if (elapsed > 900) return;
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0) goToCard(activeIdx + 1);
      else goToCard(activeIdx - 1);
    }
  };

  const safeIdx = total > 0 ? Math.min(activeIdx, total - 1) : 0;
  const currentConcept = total > 0 ? concepts[safeIdx] : null;
  const masteredInSec = concepts.reduce(
    (acc, _c, i) => acc + (state.conceptMastered?.[`${sec.id}_c${i}`] ? 1 : 0),
    0
  );

  const conceptId = currentConcept ? `${sec.id}_c${safeIdx}` : null;
  const conceptPri = conceptId ? getConceptPriority(conceptId) : { stars: 3 };
  const extra = conceptId ? getConceptExtra(conceptId) : null;
  const video = conceptId ? getConceptVideo(conceptId) : null;
  const isMastered = conceptId ? Boolean(state.conceptMastered?.[conceptId]) : false;
  const targetExId = extra?.exerciseId || linked[0] || null;
  const recalls = extra?.recalls || [];

  return (
    <LeiBoxCard
      as="article"
      id={`sec-card-${sec.id}`}
      tiltStrength={1.5}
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
        <LeiBoxTogglePill
          active={done}
          offLabel="标记为已弄懂"
          onLabel="已吃透本节"
          onClick={() => onToggleToc(sec.id)}
        />
      </div>

      {currentConcept && (
        <div
          className="concept-deck"
          data-concept-deck={sec.id}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* 顶部进度区：第几张/共几张 + 进度条 + 快速切换点 */}
          <div className="concept-deck-topbar">
            <div className="concept-deck-status">
              <span className="concept-deck-counter" data-concept-progress={sec.id}>
                <BookOpen size={14} strokeWidth={1.75} />
                <span>
                  第 <strong>{safeIdx + 1}</strong> / {total} 张
                </span>
              </span>
              <span className="concept-deck-mastered-count">
                已掌握 {masteredInSec}/{total}
              </span>
            </div>
            {total > 1 && <span className="concept-deck-swipe-hint">左右滑动或按键切卡</span>}
          </div>

          <div
            className="concept-deck-bar"
            role="progressbar"
            aria-valuenow={safeIdx + 1}
            aria-valuemin={1}
            aria-valuemax={total}
            aria-label={`概念卡进度 第 ${safeIdx + 1} 张，共 ${total} 张`}
          >
            <div
              className="concept-deck-bar-fill"
              style={{ width: `${((safeIdx + 1) / total) * 100}%` }}
            />
          </div>

          {total > 1 && (
            <div className="concept-deck-dots" role="tablist" aria-label="切换概念卡">
              {concepts.map((item, i) => {
                const cid = `${sec.id}_c${i}`;
                const dotMastered = Boolean(state.conceptMastered?.[cid]);
                const isCurrent = i === safeIdx;
                return (
                  <button
                    key={cid}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`第 ${i + 1} 张概念卡`}
                    className={`concept-deck-dot${isCurrent ? ' is-current' : ''}${dotMastered ? ' is-mastered' : ''}`}
                    onClick={() => goToCard(i)}
                  />
                );
              })}
            </div>
          )}

          {/* 单张概念卡主舞台：一次仅渲染当前学到的这一张 */}
          <div
            key={conceptId}
            className={`concept-item concept-item-focused${slideDir === 'next' ? ' is-slide-next' : slideDir === 'prev' ? ' is-slide-prev' : ''} ${isMastered ? 'is-concept-mastered' : ''} ${highlightedConceptId === conceptId ? 'is-concept-highlight' : ''}`}
            id={`concept-card-${conceptId}`}
            data-concept-card={conceptId}
          >
            {/* 1. 概念标题与文字 */}
            <div className="concept-item-head">
              <div className="concept-term" dangerouslySetInnerHTML={html(currentConcept.term)} />
              <div className="concept-head-actions">
                {conceptPri.lowPriority ? (
                  <span className="priority-low-badge">{conceptPri.reason || '了解即可/非重点'}</span>
                ) : (
                  <span className={`priority-star-badge ${conceptPri.stars >= 5 ? 'is-top' : ''}`}>
                    {renderStarsText(conceptPri.stars)}
                    {conceptPri.ref ? ` · ${conceptPri.ref}` : ''}
                  </span>
                )}
                {isMastered && (
                  <span className="concept-mastered-pill">
                    <Check size={14} strokeWidth={1.75} />
                    <span>已掌握</span>
                  </span>
                )}
              </div>
            </div>

            <div
              className="concept-explain"
              dangerouslySetInnerHTML={html(currentConcept.explain)}
            />

            {currentConcept.pitfall && (
              <div className="concept-pitfall">
                <strong>避坑批注：</strong>
                <span dangerouslySetInnerHTML={html(currentConcept.pitfall)} />
              </div>
            )}

            {/* 2. 记忆口诀 */}
            {extra?.mnemonic && (
              <div className="concept-mnemonic-row">
                <Sparkles size={14} strokeWidth={1.75} />
                <div>
                  <strong>记忆口诀：</strong>
                  <span dangerouslySetInnerHTML={html(extra.mnemonic)} />
                </div>
              </div>
            )}

            {/* 3. B 站名师讲解（站内直接横屏全屏播放） */}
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
                <span className="bili-empty-text">
                  暂无匹配讲解（仅收录 2021 年后清晰对口视频，不塞模糊录屏凑数）
                </span>
              </div>
            )}

            {/* 4. 卡内回忆题（遮盖答案先思考，点击揭晓） */}
            {recalls.length > 0 && (
              <div className="concept-recall-box" data-recall-box={conceptId}>
                <div className="concept-recall-head">
                  <span className="concept-recall-badge">
                    <Brain size={14} strokeWidth={1.75} />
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
                              <EyeOff size={14} strokeWidth={1.75} />
                              <span>收起答案</span>
                            </>
                          ) : (
                            <>
                              <Eye size={14} strokeWidth={1.75} />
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

            {/* 5. 卡片底部：标已掌握 / 练这道 */}
            <div className="concept-card-footer">
              <button
                type="button"
                className="concept-ghost-btn"
                onClick={() => onToggleConceptMastered?.(conceptId)}
              >
                <Check size={14} strokeWidth={1.75} />
                <span>{isMastered ? '取消已掌握' : '标为已掌握'}</span>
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
                      conceptTerm: currentConcept.term,
                    })
                  }
                >
                  <Target size={14} strokeWidth={1.75} />
                  <span>练这道（第 {targetExId} 题）</span>
                  <ArrowRight size={14} strokeWidth={1.75} />
                </button>
              )}
            </div>
          </div>

          {/* 上一张 / 下一张切换控制条 */}
          {total > 1 && (
            <div className="concept-deck-nav" data-concept-nav={sec.id}>
              <button
                type="button"
                className="concept-nav-btn"
                data-concept-prev={sec.id}
                disabled={safeIdx <= 0}
                onClick={() => goToCard(safeIdx - 1)}
              >
                <ChevronLeft size={16} strokeWidth={1.75} />
                <span>上一张</span>
              </button>

              <span className="concept-nav-index">
                {safeIdx + 1} / {total}
              </span>

              <button
                type="button"
                className="concept-nav-btn is-next"
                data-concept-next={sec.id}
                disabled={safeIdx >= total - 1}
                onClick={() => goToCard(safeIdx + 1)}
              >
                <span>下一张</span>
                <ChevronRight size={16} strokeWidth={1.75} />
              </button>
            </div>
          )}
        </div>
      )}

      {/* 本节公式、设问与关联习题折叠收起，避免塞满概念卡页面 */}
      {hasRefExtras && (
        <div className="concept-sec-refs">
          <button
            type="button"
            className="concept-refs-toggle"
            aria-expanded={refsExpanded}
            onClick={() => setRefsExpanded((v) => !v)}
          >
            <span className="concept-refs-toggle-left">
              <FlaskConical size={14} strokeWidth={1.75} />
              <span>
                本节公式与配套习题
                {formulas.length > 0 ? ` · ${formulas.length} 条公式` : ''}
                {linked.length > 0 ? ` · ${linked.length} 道题` : ''}
              </span>
            </span>
            <ChevronDown
              size={16}
              strokeWidth={1.75}
              className={`concept-refs-chevron${refsExpanded ? ' is-open' : ''}`}
            />
          </button>

          {refsExpanded && (
            <div className="concept-refs-body">
              {formulas.length > 0 && (
                <>
                  <div className="note-section-label is-formula">
                    <FlaskConical size={16} strokeWidth={1.75} />
                    <span>必背公式卡片（含单位与使用边界）</span>
                  </div>
                  <div className="formula-list">
                    {formulas.map((f, idx) => (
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

              {questionPatterns.length > 0 && (
                <>
                  <div className="note-section-label">
                    <Layers size={16} strokeWidth={1.75} />
                    <span>课后习题常见设问方式</span>
                  </div>
                  <ul className="pattern-list">
                    {questionPatterns.map((p, idx) => (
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
                        {st === 'mastered' && <Check size={14} strokeWidth={1.75} />}
                        {st === 'stuck' && <AlertCircle size={14} strokeWidth={1.75} />}
                      </button>
                    );
                  })
                ) : (
                  <span style={{ fontSize: 13, color: 'var(--ink-3)' }}>
                    本节侧重背景理解，无单独计算题
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </LeiBoxCard>
  );
}

export default function TocStage({
  chapter,
  state,
  highlightedSecId,
  highlightedConceptId,
  onToggleToc,
  onToggleConceptMastered,
  onChangeConceptIndex,
  onPracticeConcept,
  onJumpExercise,
  onNextToExamples,
}) {
  useKatexReady();

  return (
    <div className="rb-page-enter">
      <div className="toc-cards-stack">
        {chapter.tocSections.map((sec) => (
          <SingleSectionCard
            key={sec.id}
            chapter={chapter}
            sec={sec}
            state={state}
            highlightedSecId={highlightedSecId}
            highlightedConceptId={highlightedConceptId}
            onToggleToc={onToggleToc}
            onToggleConceptMastered={onToggleConceptMastered}
            onChangeConceptIndex={onChangeConceptIndex}
            onPracticeConcept={onPracticeConcept}
            onJumpExercise={onJumpExercise}
          />
        ))}
      </div>

      <div className="stage-footer-cta">
        <LeiBoxButton variant="primary" weight="light" onClick={onNextToExamples}>
          <Sparkles size={16} strokeWidth={1.75} />
          <span>概念与公式过了一遍，进入典型母题带做</span>
          <ArrowRight size={16} strokeWidth={1.75} />
        </LeiBoxButton>
      </div>
    </div>
  );
}
