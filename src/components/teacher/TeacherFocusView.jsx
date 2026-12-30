import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  Award,
  BarChart3,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Database,
  Lightbulb,
  Sparkles,
  X,
} from 'lucide-react';
import { TEACHER_SECTORS, TEACHER_SECTOR_MAP, TEACHER_TOTAL_PAGES } from './teacherSectors';
import { TEACHER_FOCUS_CARDS } from './teacherFocusData';
import { getTeacherCardPriority, renderStarsText } from '../../data/examMeta';
import { chemHtml as html, stripChemToPlain, useKatexReady } from '../../utils/katex';
import './teacher.css';

const BAR_GRADIENTS = {
  indigo: 'linear-gradient(90deg, #4f46e5, #818cf8)',
  violet: 'linear-gradient(90deg, #7c3aed, #a78bfa)',
  rose: 'linear-gradient(90deg, #e11d48, #fb7185)',
  cyan: 'linear-gradient(90deg, #0284c7, #38bdf8)',
  amber: 'linear-gradient(90deg, #d97706, #fbbf24)',
  emerald: 'linear-gradient(90deg, #059669, #34d399)',
  pink: 'linear-gradient(90deg, #db2777, #f472b6)',
};

export default function TeacherFocusView({
  teacherState,
  activeCardId = null,
  onOpenCardDetail,
  onSwitchCardDetail,
  onBackFromDetail,
  onUpdateTeacher,
  onJumpExercise,
  onOpenOrbitalLab,
  onOpenHybridPredictor,
  onOpenAppendix,
  onJumpLibraryBank,
  onJumpLibraryNotes,
  onJumpLibraryGlossary,
}) {
  useKatexReady();

  const sectorFilter = teacherState?.sector || 'all';
  const sortMode = teacherState?.sort || 'score'; // 'score' | 'page'
  const masteredMap = teacherState?.mastered || {};
  const tfAnswers = teacherState?.tfAnswers || {};
  const savedIdx = typeof teacherState?.activeIdx === 'number' ? teacherState.activeIdx : 0;

  const [slideDir, setSlideDir] = useState('none');
  const [chartCollapsed, setChartCollapsed] = useState(false);
  const swipeRef = useRef(null);

  const visibleCards = useMemo(() => {
    let list = TEACHER_FOCUS_CARDS;
    if (sectorFilter !== 'all') {
      list = list.filter(
        (c) => c.sector === sectorFilter || (c.relatedSectors || []).includes(sectorFilter)
      );
    }
    const copy = [...list];
    if (sortMode === 'score') {
      copy.sort((a, b) => a.scoreOrder - b.scoreOrder);
    } else {
      copy.sort((a, b) => a.page - b.page);
    }
    return copy;
  }, [sectorFilter, sortMode]);

  const detailIdx = useMemo(() => {
    if (!activeCardId) return -1;
    const idx = visibleCards.findIndex((c) => c.id === activeCardId);
    return idx;
  }, [activeCardId, visibleCards]);

  const safeIdx =
    detailIdx >= 0
      ? detailIdx
      : visibleCards.length
        ? Math.max(0, Math.min(visibleCards.length - 1, savedIdx))
        : 0;
  const activeCard =
    (activeCardId && TEACHER_FOCUS_CARDS.find((c) => c.id === activeCardId)) ||
    visibleCards[safeIdx] ||
    TEACHER_FOCUS_CARDS[0];

  const isDetailMode = Boolean(activeCardId);

  const totalMastered = useMemo(
    () => TEACHER_FOCUS_CARDS.filter((c) => Boolean(masteredMap[c.id])).length,
    [masteredMap]
  );

  const masteredRatio = TEACHER_TOTAL_PAGES ? totalMastered / TEACHER_TOTAL_PAGES : 0;

  const sectorMasteredCounts = useMemo(() => {
    const out = {};
    TEACHER_SECTORS.forEach((sec) => {
      const cards = TEACHER_FOCUS_CARDS.filter(
        (c) => c.sector === sec.id || (c.relatedSectors || []).includes(sec.id)
      );
      const done = cards.filter((c) => Boolean(masteredMap[c.id])).length;
      out[sec.id] = { done, total: cards.length };
    });
    return out;
  }, [masteredMap]);

  const goToIdx = useCallback(
    (nextIdx) => {
      if (!visibleCards.length) return;
      const clamped = Math.max(0, Math.min(visibleCards.length - 1, nextIdx));
      if (clamped === safeIdx) return;
      setSlideDir(clamped > safeIdx ? 'next' : 'prev');
      onUpdateTeacher?.({ activeIdx: clamped });
      if (isDetailMode) {
        onSwitchCardDetail?.(visibleCards[clamped].id);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [visibleCards, safeIdx, onUpdateTeacher, isDetailMode, onSwitchCardDetail]
  );

  const selectSector = useCallback(
    (nextSector) => {
      setSlideDir('none');
      onUpdateTeacher?.({ sector: nextSector, activeIdx: 0 });
    },
    [onUpdateTeacher]
  );

  const selectSort = useCallback(
    (nextSort) => {
      setSlideDir('none');
      onUpdateTeacher?.({ sort: nextSort, activeIdx: 0 });
    },
    [onUpdateTeacher]
  );

  const toggleMastered = useCallback(
    (cardId) => {
      onUpdateTeacher?.((prev) => ({
        ...prev,
        mastered: {
          ...(prev.mastered || {}),
          [cardId]: !prev.mastered?.[cardId],
        },
      }));
    },
    [onUpdateTeacher]
  );

  const answerCheck = useCallback(
    (checkId, chosenBool) => {
      onUpdateTeacher?.((prev) => {
        if (prev.tfAnswers?.[checkId] !== undefined) return prev;
        return {
          ...prev,
          tfAnswers: {
            ...(prev.tfAnswers || {}),
            [checkId]: chosenBool,
          },
        };
      });
    },
    [onUpdateTeacher]
  );

  const resetCardChecks = useCallback(
    (card) => {
      onUpdateTeacher?.((prev) => {
        const nextTf = { ...(prev.tfAnswers || {}) };
        (card.checks || []).forEach((q) => {
          delete nextTf[q.id];
        });
        return { ...prev, tfAnswers: nextTf };
      });
    },
    [onUpdateTeacher]
  );

  // 键盘左右键切卡
  useEffect(() => {
    if (visibleCards.length <= 1) return undefined;
    const onKey = (e) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable) return;
      if (e.key === 'ArrowLeft') goToIdx(safeIdx - 1);
      else if (e.key === 'ArrowRight') goToIdx(safeIdx + 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [visibleCards.length, safeIdx, goToIdx]);

  // 触摸左右滑动切卡
  const onTouchStart = (e) => {
    if (visibleCards.length <= 1 || e.touches.length !== 1) {
      swipeRef.current = null;
      return;
    }
    if (e.target?.closest?.('.katex-display, .tf-formula-box')) {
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
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0) goToIdx(safeIdx + 1);
      else goToIdx(safeIdx - 1);
    }
  };

  const isMastered = Boolean(masteredMap[activeCard.id]);
  const sectorMeta = TEACHER_SECTOR_MAP[activeCard.sector];
  const anyCheckAnswered = (activeCard.checks || []).some(
    (q) => tfAnswers[q.id] !== undefined
  );

  // 列表模式：七大板块分值版图 + 筛选排序 + 重点卡片列表（点击进入独立详情页）
  if (!isDetailMode) {
    return (
      <div className="tf-page rb-page-enter" id="teacherFocusPage">
        <section className="u-card tf-header-card">
          <div className="tf-header-top">
            <div className="tf-header-titles">
              <span className="u-kicker">老师《无机化学复习重点》· 30 页逐页精讲</span>
              <h1 className="t-h1">老师重点与命题分值版图</h1>
            </div>
            <button
              type="button"
              className="tf-toggle-chart-btn"
              onClick={() => setChartCollapsed((v) => !v)}
            >
              <BarChart3 size={16} strokeWidth={1.75} />
              <span>{chartCollapsed ? '展开分值版图' : '收起版图'}</span>
            </button>
          </div>

          <div className="tf-mastery-bar-wrap">
            <div className="tf-mastery-meta">
              <span>
                总掌握进度 <strong className="num-tab">{totalMastered}</strong> / {TEACHER_TOTAL_PAGES} 页
              </span>
              <strong className="num-tab tf-mastery-pct">{Math.round(masteredRatio * 100)}%</strong>
            </div>
            <div className="quiz-track" aria-hidden="true">
              <div className="quiz-fill" style={{ transform: `scaleX(${masteredRatio})` }} />
            </div>
          </div>

          {!chartCollapsed && (
            <div className="tf-score-chart" id="teacherScoreChart" role="region" aria-label="七大板块命题分值版图">
              <div className="tf-chart-head">
                <span>七大板块按命题分值排序（点击筛选对应卡片）</span>
                <span className="tf-chart-note">热力学 + 电化学为双核心</span>
              </div>
              <div className="tf-chart-rows">
                {TEACHER_SECTORS.map((sec, idx) => {
                  const stat = sectorMasteredCounts[sec.id] || { done: 0, total: 0 };
                  const active = sectorFilter === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      id={`tfSectorBar-${sec.id}`}
                      className={`tf-bar-row ${active ? 'is-active' : ''}`}
                      onClick={() => selectSector(active ? 'all' : sec.id)}
                    >
                      <div className="tf-bar-label">
                        <span className="tf-bar-rank num-tab">{idx + 1}</span>
                        <span className="tf-bar-name">{sec.name}</span>
                        <span className={`tf-tier-tag tier-${sec.tierLevel}`}>{sec.tier}</span>
                      </div>
                      <div className="tf-bar-track-wrap">
                        <div className="tf-bar-track">
                          <div
                            className="tf-bar-fill"
                            style={{
                              width: `${sec.barPercent}%`,
                              background: BAR_GRADIENTS[sec.colorKey] || BAR_GRADIENTS.indigo,
                            }}
                          />
                        </div>
                        <span className="tf-bar-stat num-tab">
                          {stat.done}/{stat.total}页
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="tf-filter-toolbar">
            <div className="tf-sector-pills" role="tablist" aria-label="板块筛选">
              <button
                type="button"
                role="tab"
                aria-selected={sectorFilter === 'all'}
                className={`tf-pill ${sectorFilter === 'all' ? 'is-active' : ''}`}
                onClick={() => selectSector('all')}
              >
                全部 30 页
              </button>
              {TEACHER_SECTORS.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  role="tab"
                  aria-selected={sectorFilter === sec.id}
                  className={`tf-pill ${sectorFilter === sec.id ? 'is-active' : ''}`}
                  onClick={() => selectSector(sec.id)}
                >
                  {sec.shortName}
                </button>
              ))}
            </div>

            <div className="tf-sort-group" role="group" aria-label="排序方式">
              <button
                type="button"
                className={`tf-sort-btn ${sortMode === 'score' ? 'is-active' : ''}`}
                onClick={() => selectSort('score')}
              >
                按分值排序
              </button>
              <button
                type="button"
                className={`tf-sort-btn ${sortMode === 'page' ? 'is-active' : ''}`}
                onClick={() => selectSort('page')}
              >
                按 PDF 页码
              </button>
            </div>
          </div>
        </section>

        {/* 老师重点卡片精简列表（点击进入独立详情页） */}
        <section className="u-card" style={{ padding: 16 }}>
          <div className="home-block-head" style={{ marginBottom: 12 }}>
            <h2 className="t-h3">重点精讲卡片列表（共 {visibleCards.length} 页 · 点卡片进独立详情）</h2>
          </div>
          <div className="concept-list-cards" id="teacherCardList">
            {visibleCards.map((card, idx) => {
              const mastered = Boolean(masteredMap[card.id]);
              const pri = getTeacherCardPriority(card.id);
              const secInfo = TEACHER_SECTOR_MAP[card.sector];
              const preview = card.mnemonic
                ? stripChemToPlain(card.mnemonic)
                : stripChemToPlain(card.takeaway || '').slice(0, 52);
              return (
                <button
                  key={card.id}
                  type="button"
                  id={`teacher-row-${card.id}`}
                  className={`concept-list-card ${mastered ? 'is-mastered' : ''}`}
                  onClick={() => {
                    onUpdateTeacher?.({ activeIdx: idx });
                    onOpenCardDetail?.(card.id);
                  }}
                >
                  <span className={`concept-row-status ${mastered ? 'is-mastered' : ''}`}>
                    {mastered ? (
                      <Check size={14} strokeWidth={1.75} />
                    ) : (
                      <span className="num-tab" style={{ fontSize: 11, fontWeight: 800 }}>
                        P{String(card.page).padStart(2, '0')}
                      </span>
                    )}
                  </span>
                  <div className="concept-row-body">
                    <div className="concept-row-top">
                      <span className="concept-row-title">{stripChemToPlain(card.title)}</span>
                      <div className="concept-row-badges">
                        {secInfo && <span className="tf-sector-badge">{secInfo.shortName}</span>}
                        <span className={`priority-star-badge ${pri.stars >= 5 ? 'is-top' : ''}`}>
                          {renderStarsText(pri.stars)}
                        </span>
                        {mastered && <span className="concept-row-done-pill">已掌握</span>}
                      </div>
                    </div>
                    <div className="concept-row-preview">
                      <Sparkles size={14} strokeWidth={1.75} />
                      <span>{preview}</span>
                    </div>
                  </div>
                  <ChevronRight size={18} strokeWidth={1.75} className="concept-row-arrow" />
                </button>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // 独立详情页模式（顶部返回栏 + 完整卡片精讲 + 上一张/下一张切换）
  return (
    <div className="tf-page detail-page-root rb-page-enter" id="teacherFocusDetailPage">
      <div className="detail-topbar-sticky">
        <button
          type="button"
          id="btnDetailBack"
          className="detail-back-btn"
          onClick={onBackFromDetail}
        >
          <ArrowLeft size={18} strokeWidth={1.75} />
          <span>返回</span>
        </button>
        <div className="detail-topbar-mid">
          <span className="detail-topbar-crumb">
            老师重点 · PDF 第 {String(activeCard.page).padStart(2, '0')} 页
          </span>
          <span className="detail-topbar-progress num-tab" id="teacherCardProgress">
            {safeIdx + 1} / {visibleCards.length}
          </span>
        </div>
      </div>

      {/* 单卡聚焦区（一次只显示一张，上一张/下一张 + 进度 x/总数 + 左右滑动） */}
      <section
        className={`u-card tf-focus-card ${isMastered ? 'is-mastered' : ''} tf-slide-${slideDir}`}
        key={`${activeCard.id}-${safeIdx}`}
        id="teacherActiveCard"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* 卡片顶部进度条与导航 */}
        <div className="tf-card-nav-top">
          <div className="tf-card-badges">
            <span className="tf-pdf-page-pill num-tab">
              PDF 第 {String(activeCard.page).padStart(2, '0')} / 30 页
            </span>
            {sectorMeta && <span className="tf-sector-badge">{sectorMeta.name}</span>}
            {(() => {
              const pri = getTeacherCardPriority(activeCard.id);
              return (
                <>
                  <span className={`priority-star-badge ${pri.stars >= 5 ? 'is-top' : ''}`}>
                    {renderStarsText(pri.stars)}
                  </span>
                  {pri.note && <span className="priority-low-badge">{pri.note}</span>}
                </>
              );
            })()}
          </div>

          <button
            type="button"
            id="btnToggleTeacherMastered"
            className={`tf-master-btn ${isMastered ? 'is-done' : ''}`}
            onClick={() => toggleMastered(activeCard.id)}
          >
            {isMastered ? <CheckCircle2 size={16} strokeWidth={1.75} /> : <Check size={16} strokeWidth={1.75} />}
            <span>{isMastered ? '已掌握' : '标记已掌握'}</span>
          </button>
        </div>

        {/* 标题与结论先行一句话 */}
        <div className="tf-card-heading">
          <span className="tf-card-kicker">{activeCard.kicker}</span>
          <h2 className="t-h2 tf-card-title" dangerouslySetInnerHTML={html(activeCard.title)} />
        </div>

        <div className="tf-takeaway-box">
          <div className="tf-box-label">
            <Sparkles size={14} strokeWidth={1.75} />
            <span>结论先行</span>
          </div>
          <p className="tf-takeaway-text" dangerouslySetInnerHTML={html(activeCard.takeaway)} />
        </div>

        {/* 核心公式（KaTeX 印刷版渲染） */}
        {activeCard.formulas && activeCard.formulas.length > 0 && (
          <div className="tf-section-block">
            <div className="tf-block-title">核心公式</div>
            <div className="tf-formula-list">
              {activeCard.formulas.map((f, idx) => (
                <div key={idx} className="tf-formula-box">
                  <span className="tf-formula-name">{f.label}</span>
                  <div className="tf-formula-expr" dangerouslySetInnerHTML={html(f.expr)} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PDF 原页核心要点 */}
        {activeCard.keyPoints && activeCard.keyPoints.length > 0 && (
          <div className="tf-section-block">
            <div className="tf-block-title">老师 PDF 本页要点</div>
            <ul className="tf-points-list">
              {activeCard.keyPoints.map((pt, idx) => (
                <li key={idx} dangerouslySetInnerHTML={html(pt)} />
              ))}
            </ul>
          </div>
        )}

        {/* 易错判断（对/错辨析，选对绿/选错红，自动留存） */}
        {activeCard.checks && activeCard.checks.length > 0 && (
          <div className="tf-section-block">
            <div className="tf-block-title-row">
              <span className="tf-block-title">易错判断（对 / 错辨析）</span>
              {anyCheckAnswered && (
                <button
                  type="button"
                  className="tf-reset-check-btn"
                  onClick={() => resetCardChecks(activeCard)}
                >
                  重测本页
                </button>
              )}
            </div>
            <div className="tf-checks-list">
              {activeCard.checks.map((q) => {
                const chosen = tfAnswers[q.id];
                const answered = chosen !== undefined;
                const isRight = answered && chosen === q.isTrue;
                return (
                  <div key={q.id} className="tf-check-item">
                    <div className="tf-check-stmt" dangerouslySetInnerHTML={html(q.statement)} />
                    <div className="tf-check-actions">
                      {[
                        { val: true, label: '对（正确）' },
                        { val: false, label: '错（误区）' },
                      ].map((opt) => {
                        let cls = 'tf-tf-btn';
                        if (answered) {
                          if (opt.val === q.isTrue) cls += ' is-ok';
                          else if (opt.val === chosen) cls += ' is-err';
                          else cls += ' is-dim';
                        }
                        return (
                          <button
                            key={String(opt.val)}
                            type="button"
                            disabled={answered}
                            className={cls}
                            onClick={() => answerCheck(q.id, opt.val)}
                          >
                            {answered && opt.val === q.isTrue && <Check size={14} strokeWidth={1.75} />}
                            {answered && opt.val === chosen && opt.val !== q.isTrue && (
                              <X size={14} strokeWidth={1.75} />
                            )}
                            <span>{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <div className={`tf-check-explain ${isRight ? 'is-ok' : 'is-err'}`}>
                        <strong>{isRight ? '判断正确：' : '判断有误：'}</strong>
                        <span dangerouslySetInnerHTML={html(q.explain)} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 口诀 */}
        {activeCard.mnemonic && (
          <div className="tf-mnemonic-box">
            <div className="tf-box-label">
              <Lightbulb size={14} strokeWidth={1.75} />
              <span>速记口诀</span>
            </div>
            <p className="tf-mnemonic-text" dangerouslySetInnerHTML={html(activeCard.mnemonic)} />
          </div>
        )}

        {/* 对应站内习题与交互实验室入口 */}
        <div className="tf-links-row">
          {(activeCard.exercises || []).map((ex) => (
            <button
              key={`${ex.chapterId}-${ex.exerciseId}`}
              type="button"
              className="tf-link-chip"
              onClick={() => onJumpExercise?.(ex.chapterId, ex.sectionId, ex.exerciseId)}
            >
              <BookOpen size={14} strokeWidth={1.75} />
              <span>练题：{ex.label}</span>
              <ArrowRight size={14} strokeWidth={1.75} />
            </button>
          ))}

          {activeCard.labLink === 'orbital3d' && (
            <button
              type="button"
              className="tf-link-chip is-lab"
              onClick={() => onOpenOrbitalLab?.()}
            >
              <Atom size={14} strokeWidth={1.75} />
              <span>打开 3D 电子云实验室</span>
              <ArrowRight size={14} strokeWidth={1.75} />
            </button>
          )}

          {activeCard.labLink === 'hybrid' && (
            <button
              type="button"
              className="tf-link-chip is-lab"
              onClick={() => onOpenHybridPredictor?.()}
            >
              <Award size={14} strokeWidth={1.75} />
              <span>打开杂化速判器</span>
              <ArrowRight size={14} strokeWidth={1.75} />
            </button>
          )}

          {activeCard.labLink === 'appendix' && (
            <button
              type="button"
              className="tf-link-chip is-lab"
              onClick={() => onOpenAppendix?.()}
            >
              <Database size={14} strokeWidth={1.75} />
              <span>查教材附录常数</span>
              <ArrowRight size={14} strokeWidth={1.75} />
            </button>
          )}

          {onJumpLibraryBank && (
            <button
              type="button"
              className="tf-link-chip is-lab"
              onClick={() =>
                onJumpLibraryBank(
                  TEACHER_SECTOR_MAP[activeCard.sector]?.chapterId || 'ch1'
                )
              }
            >
              <Sparkles size={14} strokeWidth={1.75} />
              <span>刷本板块题库</span>
              <ArrowRight size={14} strokeWidth={1.75} />
            </button>
          )}

          {onJumpLibraryNotes && (
            <button
              type="button"
              className="tf-link-chip"
              onClick={() =>
                onJumpLibraryNotes(
                  TEACHER_SECTOR_MAP[activeCard.sector]?.chapterId || 'ch1'
                )
              }
            >
              <BookOpen size={14} strokeWidth={1.75} />
              <span>本板块知识点卡</span>
              <ArrowRight size={14} strokeWidth={1.75} />
            </button>
          )}

          {onJumpLibraryGlossary && (
            <button
              type="button"
              className="tf-link-chip"
              onClick={() =>
                onJumpLibraryGlossary(
                  TEACHER_SECTOR_MAP[activeCard.sector]?.chapterId || 'ch1'
                )
              }
            >
              <Lightbulb size={14} strokeWidth={1.75} />
              <span>背本板块名词</span>
              <ArrowRight size={14} strokeWidth={1.75} />
            </button>
          )}
        </div>

        {/* 底部上一张 / 下一张导航（支持左右滑动提示） */}
        <div className="tf-card-pager">
          <button
            type="button"
            id="btnTeacherPrev"
            className="tf-pager-btn"
            disabled={safeIdx <= 0}
            onClick={() => goToIdx(safeIdx - 1)}
          >
            <ChevronLeft size={18} strokeWidth={1.75} />
            <span>上一张</span>
          </button>

          <div className="tf-pager-center">
            <span className="num-tab">
              {safeIdx + 1} / {visibleCards.length}
            </span>
            <small>支持左右滑动或方向键切卡</small>
          </div>

          <button
            type="button"
            id="btnTeacherNext"
            className="tf-pager-btn is-primary"
            disabled={safeIdx >= visibleCards.length - 1}
            onClick={() => goToIdx(safeIdx + 1)}
          >
            <span>下一张</span>
            <ChevronRight size={18} strokeWidth={1.75} />
          </button>
        </div>
      </section>
    </div>
  );
}
