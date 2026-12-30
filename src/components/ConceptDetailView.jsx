import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FlaskConical,
  Share2,
  Sparkles,
  Target,
} from 'lucide-react';
import BiliConceptVideo from './BiliConceptVideo';
import { getConceptExtra } from '../data/conceptExtras';
import { getConceptVideo } from '../data/biliVideos';
import { getConceptPriority, renderStarsText } from '../data/examMeta';
import { chemHtml as html, useKatexReady } from '../utils/katex';
import '../styles/concept-card.css';

function formatIntervalDays(days) {
  const n = Math.max(1, Math.round(Number(days) || 1));
  return `${n} 天`;
}

/**
 * 独立概念卡详情界面（层级：总览 → 章节列表 → 卡片详情）
 * - 左上角明确「← 返回」按钮回到章节列表（并恢复离开时的滚动位置）；
 * - 完整内容：概念讲解、避坑批注、记忆口诀、B 站名师讲解（站内播/全屏/倍速）、
 *   遮盖回忆 + 三档自评（忘了/模糊/记住，直连 FSRS 记忆调度）、本节核心公式与「练这道」直跳；
 * - 上一张/下一张切换（按钮 + 触摸左右滑动 + 键盘左右方向键），不改变返回目标；
 * - 直达链接可分享（URL Hash），刷新不丢位置。
 */
export default function ConceptDetailView({
  chapter,
  conceptId,
  state,
  memoryState,
  onBack,
  onSwitchConcept,
  onToggleConceptMastered,
  onRateConceptMemory,
  onPracticeConcept,
  onJumpExercise,
  onNotify,
}) {
  useKatexReady(true);

  // 展平本章所有概念卡，支持整章顺滑上一张/下一张切换（同时保留每张卡所属小节信息）
  const flatCards = useMemo(() => {
    if (!chapter?.tocSections) return [];
    const list = [];
    chapter.tocSections.forEach((sec) => {
      (sec.concepts || []).forEach((concept, idx) => {
        const cid = `${sec.id}_c${idx}`;
        list.push({
          conceptId: cid,
          sec,
          concept,
          localIdx: idx,
          localTotal: sec.concepts.length,
        });
      });
    });
    return list;
  }, [chapter]);

  const currentIdx = useMemo(() => {
    if (!flatCards.length) return 0;
    const found = flatCards.findIndex((c) => c.conceptId === conceptId);
    return found >= 0 ? found : 0;
  }, [flatCards, conceptId]);

  const entry = flatCards[currentIdx] || null;
  const total = flatCards.length;

  const [slideDir, setSlideDir] = useState('none');
  const [openVideoId, setOpenVideoId] = useState(null);
  const [revealedRecalls, setRevealedRecalls] = useState({});
  const [ratedInSession, setRatedInSession] = useState({});
  const swipeRef = useRef(null);

  // 切换卡片时自动关闭上一个 B 站播放器并滚回详情顶部
  useEffect(() => {
    setOpenVideoId(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [conceptId]);

  const goByOffset = useCallback(
    (delta) => {
      if (!total) return;
      const nextIdx = Math.max(0, Math.min(total - 1, currentIdx + delta));
      if (nextIdx === currentIdx) return;
      setSlideDir(delta > 0 ? 'next' : 'prev');
      onSwitchConcept?.(flatCards[nextIdx].conceptId);
    },
    [total, currentIdx, flatCards, onSwitchConcept]
  );

  // 键盘左右方向键切卡（全屏播放视频或输入时不拦截）
  useEffect(() => {
    if (total <= 1) return undefined;
    const onKeyDown = (e) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) return;
      if (document.querySelector('.bili-fs-overlay')) return;
      if (e.key === 'ArrowLeft') goByOffset(-1);
      else if (e.key === 'ArrowRight') goByOffset(1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [total, goByOffset]);

  // 触摸左右滑动切卡（避开公式横滚与视频区）
  const onTouchStart = (e) => {
    if (total <= 1 || e.touches.length !== 1) {
      swipeRef.current = null;
      return;
    }
    if (e.target?.closest?.('.bili-player-wrap, .bili-fs-overlay, .katex-display, iframe')) {
      swipeRef.current = null;
      return;
    }
    const t = e.touches[0];
    swipeRef.current = { x: t.clientX, y: t.clientY, time: Date.now() };
  };

  const onTouchEnd = (e) => {
    const start = swipeRef.current;
    swipeRef.current = null;
    if (!start || !e.changedTouches?.length) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Date.now() - start.time > 900) return;
    if (Math.abs(dx) >= 52 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      if (dx < 0) goByOffset(1);
      else goByOffset(-1);
    }
  };

  const handleCopyShareLink = async () => {
    try {
      const url = window.location.href;
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
      } else {
        const ta = document.createElement('textarea');
        ta.value = url;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      onNotify?.('已复制本概念卡直达链接，可分享或收藏', 'success');
    } catch {
      onNotify?.('可直接在浏览器地址栏复制本卡链接', 'info');
    }
  };

  if (!chapter || !entry) {
    return (
      <div className="layered-page rb-page-enter">
        <div className="detail-topbar-sticky">
          <button type="button" id="btnDetailBack" className="detail-back-btn" onClick={onBack}>
            <ArrowLeft size={18} strokeWidth={1.75} />
            <span>返回</span>
          </button>
        </div>
        <div className="lazy-view-loader">正在加载概念卡详情…</div>
      </div>
    );
  }

  const { sec, concept, conceptId: activeCid } = entry;
  const conceptPri = getConceptPriority(activeCid);
  const extra = getConceptExtra(activeCid);
  const video = getConceptVideo(activeCid);
  const isMastered = Boolean(state.conceptMastered?.[activeCid]);
  const linked = sec.linkedExercises || [];
  const formulas = sec.formulas || [];
  const targetExId = extra?.exerciseId || linked[0] || null;
  const recalls = extra?.recalls || [];
  const memCard = memoryState?.cards?.[activeCid] || null;
  const lastRating = ratedInSession[activeCid] || null;

  const handleRateMemory = (rating) => {
    const nextInterval = onRateConceptMemory?.(activeCid, rating, {
      chapterId: chapter.id,
      sectionId: sec.id,
      term: concept.term,
      mnemonic: extra?.mnemonic || '',
      recall: recalls[0] || null,
    });
    setRatedInSession((prev) => ({
      ...prev,
      [activeCid]: { rating, nextInterval },
    }));
  };

  return (
    <div
      className="layered-page detail-page-root rb-page-enter"
      id="conceptDetailView"
      data-concept-detail={activeCid}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* 顶部独立详情返回栏（明确返回按钮 + 进度 x/总数 + 分享链接） */}
      <div className="detail-topbar-sticky">
        <button
          type="button"
          id="btnDetailBack"
          className="detail-back-btn"
          onClick={onBack}
          aria-label={`返回${chapter.title}列表`}
        >
          <ArrowLeft size={18} strokeWidth={1.75} />
          <span>返回</span>
        </button>

        <div className="detail-topbar-mid">
          <span className="detail-topbar-crumb">
            第 {chapter.number} 章 · {sec.code} {sec.title}
          </span>
          <span className="detail-topbar-progress num-tab" id="conceptDetailProgress">
            {currentIdx + 1} / {total}
          </span>
        </div>

        <button
          type="button"
          className="detail-share-btn"
          onClick={handleCopyShareLink}
          title="复制本卡片直达链接"
          aria-label="复制直达链接"
        >
          <Share2 size={16} strokeWidth={1.75} />
        </button>
      </div>

      {/* 顶部进度条 */}
      <div
        className="concept-deck-bar detail-progress-bar"
        role="progressbar"
        aria-valuenow={currentIdx + 1}
        aria-valuemin={1}
        aria-valuemax={total}
      >
        <div
          className="concept-deck-bar-fill"
          style={{ width: `${((currentIdx + 1) / Math.max(1, total)) * 100}%` }}
        />
      </div>

      {/* 卡片主体 */}
      <article
        key={activeCid}
        id={`concept-card-${activeCid}`}
        data-concept-card={activeCid}
        className={`u-card detail-card-surface concept-item-focused${
          slideDir === 'next' ? ' is-slide-next' : slideDir === 'prev' ? ' is-slide-prev' : ''
        } ${isMastered ? 'is-concept-mastered' : ''}`}
      >
        {/* 1. 概念标题 + 星级 + 掌握状态 */}
        <div className="concept-item-head">
          <h1 className="detail-concept-title" dangerouslySetInnerHTML={html(concept.term)} />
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

        {/* 2. 概念完整讲解 + 避坑批注（点击任意符号弹出五段详情） */}
        <div className="concept-explain" dangerouslySetInnerHTML={html(concept.explain)} />

        {concept.pitfall && (
          <div className="concept-pitfall">
            <strong>避坑批注：</strong>
            <span dangerouslySetInnerHTML={html(concept.pitfall)} />
          </div>
        )}

        {/* 3. 记忆口诀 */}
        {extra?.mnemonic && (
          <div className="concept-mnemonic-row">
            <Sparkles size={16} strokeWidth={1.75} />
            <div>
              <strong>记忆口诀：</strong>
              <span dangerouslySetInnerHTML={html(extra.mnemonic)} />
            </div>
          </div>
        )}

        {/* 4. B 站名师讲解（站内播 / 站内横屏全屏 / 站内倍速） */}
        {video ? (
          <BiliConceptVideo
            conceptId={activeCid}
            secCode={sec.code}
            video={video}
            isOpen={openVideoId === activeCid}
            onOpen={(id) => setOpenVideoId(id)}
            onClose={() => setOpenVideoId(null)}
          />
        ) : (
          <div className="bili-empty-box" data-bili-empty={activeCid}>
            <span className="bili-badge is-muted">B站讲解</span>
            <span className="bili-empty-text">暂无匹配讲解（仅收录 2021 年后清晰对口视频）</span>
          </div>
        )}

        {/* 5. 遮盖回忆 + 三档自评（忘了 / 模糊 / 记住，直连 FSRS 记忆调度） */}
        {recalls.length > 0 && (
          <div className="concept-recall-box" data-recall-box={activeCid}>
            <div className="concept-recall-head">
              <span className="concept-recall-badge">
                <Brain size={14} strokeWidth={1.75} />
                <span>遮盖回忆 · 三档自评（接入 FSRS 间隔复习）</span>
              </span>
              {memCard?.interval > 0 && (
                <span className="detail-mem-due-pill">
                  下次复习：{formatIntervalDays(memCard.interval)}
                </span>
              )}
            </div>
            <div className="concept-recall-list">
              {recalls.map((r) => {
                const shown = Boolean(revealedRecalls[r.id]);
                return (
                  <div className="concept-recall-item" key={r.id}>
                    <div className="concept-recall-q" dangerouslySetInnerHTML={html(`问：${r.q}`)} />
                    <button
                      type="button"
                      className="concept-recall-toggle"
                      data-recall-toggle={r.id}
                      aria-expanded={shown}
                      onClick={() =>
                        setRevealedRecalls((prev) => ({ ...prev, [r.id]: !prev[r.id] }))
                      }
                    >
                      {shown ? (
                        <>
                          <EyeOff size={14} strokeWidth={1.75} />
                          <span>收起答案</span>
                        </>
                      ) : (
                        <>
                          <Eye size={14} strokeWidth={1.75} />
                          <span>先想再点 · 揭晓答案</span>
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

            {/* 三档自评按钮（揭晓至少一题后高亮可评，随时可评） */}
            <div className="detail-fsrs-rate-row">
              <span className="detail-fsrs-rate-label">自评掌握度（自动排期复习）：</span>
              <div className="detail-fsrs-btns">
                <button
                  type="button"
                  className={`detail-fsrs-btn is-forgot ${lastRating?.rating === 'forgot' ? 'is-picked' : ''}`}
                  onClick={() => handleRateMemory('forgot')}
                >
                  忘了（明天再练）
                </button>
                <button
                  type="button"
                  className={`detail-fsrs-btn is-fuzzy ${lastRating?.rating === 'fuzzy' ? 'is-picked' : ''}`}
                  onClick={() => handleRateMemory('fuzzy')}
                >
                  模糊（近期巩固）
                </button>
                <button
                  type="button"
                  className={`detail-fsrs-btn is-good ${lastRating?.rating === 'good' ? 'is-picked' : ''}`}
                  onClick={() => handleRateMemory('good')}
                >
                  记住（拉长间隔）
                </button>
              </div>
              {lastRating && (
                <p className="detail-fsrs-feedback">
                  已记录自评，FSRS 已自动安排下次复习（约 {formatIntervalDays(lastRating.nextInterval || 1)} 后）。
                </p>
              )}
            </div>
          </div>
        )}

        {/* 6. 本节必背公式速查（点击公式内任意符号即可弹出五段符号详情） */}
        {formulas.length > 0 && (
          <div className="detail-formulas-sec">
            <div className="note-section-label is-formula">
              <FlaskConical size={16} strokeWidth={1.75} />
              <span>本节核心公式（点击公式内任意符号查详情）</span>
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
          </div>
        )}

        {/* 7. 卡片底部操作：标已掌握 / 练这道 / 关联习题 */}
        <div className="concept-card-footer">
          <button
            type="button"
            id="btnToggleDetailMastered"
            className={`concept-ghost-btn ${isMastered ? 'is-active' : ''}`}
            onClick={() => onToggleConceptMastered?.(activeCid)}
          >
            <Check size={14} strokeWidth={1.75} />
            <span>{isMastered ? '已掌握（点击取消）' : '标为已掌握'}</span>
          </button>

          {targetExId && (
            <button
              type="button"
              className="concept-practice-btn"
              data-practice-btn={activeCid}
              onClick={() =>
                onPracticeConcept?.({
                  chapterId: chapter.id,
                  sectionId: sec.id,
                  conceptId: activeCid,
                  exerciseId: targetExId,
                  conceptTerm: concept.term,
                })
              }
            >
              <Target size={14} strokeWidth={1.75} />
              <span>练这道（第 {targetExId} 题）</span>
              <ArrowRight size={14} strokeWidth={1.75} />
            </button>
          )}
        </div>

        {linked.length > 1 && (
          <div className="linked-ex-row" style={{ marginTop: 12 }}>
            <span className="linked-label">本节关联习题：</span>
            {linked.map((exId) => (
              <button
                key={exId}
                type="button"
                className="ex-jump-pill"
                onClick={() => onJumpExercise?.(chapter.id, exId, sec.id)}
              >
                <BookOpen size={14} strokeWidth={1.75} />
                <span>第 {exId} 题</span>
              </button>
            ))}
          </div>
        )}
      </article>

      {/* 底部上一张 / 下一张切换条（切卡用 replaceState，返回仍回章节列表） */}
      {total > 1 && (
        <div className="concept-deck-nav detail-bottom-nav" id="conceptDetailNav">
          <button
            type="button"
            id="btnDetailPrevCard"
            className="concept-nav-btn"
            disabled={currentIdx <= 0}
            onClick={() => goByOffset(-1)}
          >
            <ChevronLeft size={16} strokeWidth={1.75} />
            <span>上一张</span>
          </button>

          <span className="concept-nav-index num-tab">
            第 {currentIdx + 1} / {total} 张
          </span>

          <button
            type="button"
            id="btnDetailNextCard"
            className="concept-nav-btn is-next"
            disabled={currentIdx >= total - 1}
            onClick={() => goByOffset(1)}
          >
            <span>下一张</span>
            <ChevronRight size={16} strokeWidth={1.75} />
          </button>
        </div>
      )}
    </div>
  );
}
