import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Brain,
  CheckCircle2,
  Eye,
  Flame,
  Layers,
  ListOrdered,
  Play,
  PlusCircle,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Target,
} from 'lucide-react';
import { LucianButton, LucianCard, LucianOdometer, LucianPillTabs } from '../components/lucian';
import { buildConceptRecallCards } from '../data/conceptExtras';
import { courseSummary } from '../data/courseLoader';
import {
  formatIntervalLabel,
  getMemoryCardStatus,
  previewFSRSIntervals,
} from './fsrs';
import {
  buildTodayReviewQueue,
  DEFAULT_CUSTOM_MEMORY_CONFIG,
  drawCustomMemoryDeck,
  filterCustomMemoryCards,
  getMemorySummary,
  isCardUnremembered,
  normalizeCustomConfig,
} from './memoryStore';
import { chemHtml as html, useKatexReady } from '../utils/katex';
import './memory.css';

const STATUS_META = {
  new: { label: '新卡', cls: 'st-new' },
  learning: { label: '学习中', cls: 'st-learning' },
  due: { label: '到期复习', cls: 'st-due' },
  mastered: { label: '已掌握', cls: 'st-mastered' },
};

const STATUS_FILTERS = [
  { id: 'all', label: '全部' },
  { id: 'due', label: '到期' },
  { id: 'learning', label: '学习中' },
  { id: 'mastered', label: '已掌握' },
  { id: 'new', label: '新卡' },
  { id: 'wrong', label: '错题卡' },
];

const COUNT_OPTIONS = [
  { id: 10, label: '10 张' },
  { id: 20, label: '20 张' },
  { id: 'all', label: '全部' },
];

export default function MemoryReviewView({
  memoryState,
  onReviewCard,
  onAddNewBatch,
  onUpdateCustomConfig,
  onRateCustomCard,
  onJumpToConcept,
  onJumpToExercise,
}) {
  useKatexReady();
  const [tab, setTab] = useState('custom'); // 'custom' 自选记忆 | 'recall' 今日FSRS复习 | 'overview' 全部状态
  const [statusFilter, setStatusFilter] = useState('all');
  const [revealed, setRevealed] = useState(false);

  // 今日 FSRS 队列状态（与自选记忆完全隔离）
  const [sessionDoneCount, setSessionDoneCount] = useState(0);
  const [requeueIds, setRequeueIds] = useState([]);

  // 自选记忆会话状态（与 FSRS 队列互不影响）
  const [customSession, setCustomSession] = useState(null);
  // customSession = { queue: Card[], initialTotal: number, doneCount: number, stats: {1:0,2:0,3:0}, summaryLabel: string }

  const conceptCards = useMemo(() => buildConceptRecallCards(courseSummary), []);

  const customConfig = useMemo(
    () => normalizeCustomConfig(memoryState?.customConfig || DEFAULT_CUSTOM_MEMORY_CONFIG),
    [memoryState?.customConfig]
  );

  const summary = useMemo(
    () => getMemorySummary(memoryState, conceptCards.length),
    [memoryState, conceptCards.length]
  );

  // ===== 今日 FSRS 复习队列（保持不变） =====
  const todayQueue = useMemo(() => {
    const base = buildTodayReviewQueue(memoryState, conceptCards);
    if (!requeueIds.length) return base;
    const existingIds = new Set(base.map((c) => c.cardId));
    const allMap = new Map(
      [...Object.values(memoryState?.wrongCards || {}), ...conceptCards].map((c) => [c.cardId, c])
    );
    const extras = requeueIds
      .filter((id) => !existingIds.has(id) && allMap.has(id))
      .map((id) => ({
        ...allMap.get(id),
        record: memoryState?.records?.[id] || null,
        status: 'due',
        isRetryInSession: true,
      }));
    return [...base, ...extras];
  }, [memoryState, conceptCards, requeueIds]);

  const currentFsrsCard = todayQueue[0] || null;
  const currentCustomCard = customSession?.queue?.[0] || null;
  const activeCard = tab === 'recall' ? currentFsrsCard : tab === 'custom' ? currentCustomCard : null;

  const intervalPreview = useMemo(
    () => (currentFsrsCard ? previewFSRSIntervals(currentFsrsCard.record) : { 1: 1, 2: 1, 3: 1 }),
    [currentFsrsCard]
  );

  // ===== 自选记忆统计数据 =====
  const allCombinedCards = useMemo(() => {
    const wrongList = Object.values(memoryState?.wrongCards || {});
    return [...wrongList, ...conceptCards];
  }, [memoryState?.wrongCards, conceptCards]);

  const scopeCounts = useMemo(() => {
    let wrong = 0;
    let unremembered = 0;
    allCombinedCards.forEach((c) => {
      if (c.kind === 'wrong') wrong += 1;
      if (isCardUnremembered(memoryState, c.cardId)) unremembered += 1;
    });
    return {
      all: allCombinedCards.length,
      wrong,
      unremembered,
    };
  }, [allCombinedCards, memoryState]);

  // 作用域过滤后的卡池（用于展示各章节与小节当前可选张数）
  const scopeFilteredCards = useMemo(
    () =>
      filterCustomMemoryCards(memoryState, conceptCards, {
        ...customConfig,
        chapterIds: [],
        sectionIds: [],
      }),
    [memoryState, conceptCards, customConfig]
  );

  const chapterCountMap = useMemo(() => {
    const map = {};
    scopeFilteredCards.forEach((c) => {
      map[c.chapterId] = (map[c.chapterId] || 0) + 1;
    });
    return map;
  }, [scopeFilteredCards]);

  // 当前已选章节下的全部小节列表（若未选章节则显示全部 5 章小节）
  const visibleSections = useMemo(() => {
    const selectedChSet = customConfig.chapterIds.length ? new Set(customConfig.chapterIds) : null;
    const secCountMap = {};
    scopeFilteredCards.forEach((c) => {
      if (selectedChSet && !selectedChSet.has(c.chapterId)) return;
      secCountMap[c.sectionId] = (secCountMap[c.sectionId] || 0) + 1;
    });

    const list = [];
    courseSummary.forEach((ch) => {
      if (selectedChSet && !selectedChSet.has(ch.id)) return;
      (ch.tocSections || []).forEach((s) => {
        list.push({
          id: s.id,
          chapterId: ch.id,
          code: s.code,
          title: s.title,
          count: secCountMap[s.id] || 0,
        });
      });
    });
    return list;
  }, [customConfig.chapterIds, scopeFilteredCards]);

  // 最终匹配卡池
  const customMatchedPool = useMemo(
    () => filterCustomMemoryCards(memoryState, conceptCards, customConfig),
    [memoryState, conceptCards, customConfig]
  );

  const plannedDrawCount = useMemo(() => {
    if (customConfig.count === 'all') return customMatchedPool.length;
    return Math.min(customMatchedPool.length, Number(customConfig.count) || 10);
  }, [customMatchedPool.length, customConfig.count]);

  const updateConfig = useCallback(
    (patchOrUpdater) => {
      onUpdateCustomConfig?.(patchOrUpdater);
    },
    [onUpdateCustomConfig]
  );

  const handleToggleChapter = useCallback(
    (chId) => {
      updateConfig((prev) => {
        const exists = prev.chapterIds.includes(chId);
        const nextCh = exists
          ? prev.chapterIds.filter((id) => id !== chId)
          : [...prev.chapterIds, chId];
        // 清理已不在所选章节内的小节
        const allowedSecs = new Set();
        courseSummary.forEach((ch) => {
          if (nextCh.length === 0 || nextCh.includes(ch.id)) {
            (ch.tocSections || []).forEach((s) => allowedSecs.add(s.id));
          }
        });
        const nextSecs = prev.sectionIds.filter((sid) => allowedSecs.has(sid));
        return { ...prev, chapterIds: nextCh, sectionIds: nextSecs };
      });
    },
    [updateConfig]
  );

  const handleToggleSection = useCallback(
    (secId) => {
      updateConfig((prev) => {
        const exists = prev.sectionIds.includes(secId);
        const nextSecs = exists
          ? prev.sectionIds.filter((id) => id !== secId)
          : [...prev.sectionIds, secId];
        return { ...prev, sectionIds: nextSecs };
      });
    },
    [updateConfig]
  );

  const handleStartCustomSession = useCallback(() => {
    const deck = drawCustomMemoryDeck(customMatchedPool, customConfig);
    if (!deck.length) return;
    const scopeLabel =
      customConfig.scope === 'wrong'
        ? '只看错题'
        : customConfig.scope === 'unremembered'
          ? '没记住(忘了/模糊)'
          : '全部卡片';
    const chLabel =
      customConfig.chapterIds.length === 0
        ? '全部章节'
        : customConfig.chapterIds
            .map((id) => courseSummary.find((c) => c.id === id)?.num || id)
            .join('、');
    const secLabel =
      customConfig.sectionIds.length > 0 ? ` · ${customConfig.sectionIds.length}个小节` : '';
    const orderLabel = customConfig.order === 'random' ? '随机抽选' : '按顺序';

    setRevealed(false);
    setCustomSession({
      queue: deck.map((c) => ({ ...c, isRetryInSession: false })),
      initialTotal: deck.length,
      doneCount: 0,
      stats: { 1: 0, 2: 0, 3: 0 },
      summaryLabel: `${chLabel}${secLabel} · ${scopeLabel} · ${orderLabel}`,
    });
  }, [customMatchedPool, customConfig]);

  // ===== 评分处理（FSRS 与 自选记忆严格分离） =====
  const handleRateFsrs = useCallback(
    (rating) => {
      if (!currentFsrsCard) return;
      const cid = currentFsrsCard.cardId;
      onReviewCard(cid, rating);
      setRevealed(false);
      setSessionDoneCount((n) => n + 1);
      if (rating === 1) {
        setRequeueIds((prev) => [...prev.filter((id) => id !== cid), cid]);
      } else {
        setRequeueIds((prev) => prev.filter((id) => id !== cid));
      }
    },
    [currentFsrsCard, onReviewCard]
  );

  const handleRateCustom = useCallback(
    (rating) => {
      if (!currentCustomCard) return;
      const cid = currentCustomCard.cardId;
      onRateCustomCard?.(cid, rating);
      setRevealed(false);
      setCustomSession((prev) => {
        if (!prev || !prev.queue.length) return prev;
        const [head, ...rest] = prev.queue;
        const nextQueue = rating === 1 ? [...rest, { ...head, isRetryInSession: true }] : rest;
        const nextDone = head.isRetryInSession ? prev.doneCount : prev.doneCount + 1;
        return {
          ...prev,
          queue: nextQueue,
          doneCount: Math.min(prev.initialTotal, nextDone),
          stats: {
            ...prev.stats,
            [rating]: (prev.stats[rating] || 0) + 1,
          },
        };
      });
    },
    [currentCustomCard, onRateCustomCard]
  );

  // 键盘快捷操作：Space 揭晓，1/2/3 自评
  useEffect(() => {
    if (!activeCard) return undefined;
    const onKey = (e) => {
      const tag = (e.target?.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || e.target?.isContentEditable) return;
      if (!revealed && (e.code === 'Space' || e.key === 'Enter')) {
        e.preventDefault();
        setRevealed(true);
      } else if (revealed && ['1', '2', '3'].includes(e.key)) {
        e.preventDefault();
        const r = Number(e.key);
        if (tab === 'recall') handleRateFsrs(r);
        else if (tab === 'custom') handleRateCustom(r);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tab, activeCard, revealed, handleRateFsrs, handleRateCustom]);

  // 全部卡片状态总览列表
  const allCardsWithStatus = useMemo(() => {
    const now = Date.now();
    return allCombinedCards.map((c) => {
      const rec = memoryState?.records?.[c.cardId] || null;
      const status = c.kind === 'wrong' && !rec ? 'due' : getMemoryCardStatus(rec, now);
      return { ...c, record: rec, status };
    });
  }, [memoryState, allCombinedCards]);

  const filteredOverview = useMemo(() => {
    if (statusFilter === 'all') return allCardsWithStatus;
    if (statusFilter === 'wrong') return allCardsWithStatus.filter((c) => c.kind === 'wrong');
    return allCardsWithStatus.filter((c) => c.status === statusFilter);
  }, [allCardsWithStatus, statusFilter]);

  const modeTabs = useMemo(
    () => [
      { id: 'custom', label: '自选记忆', icon: <SlidersHorizontal size={14} strokeWidth={1.75} /> },
      { id: 'recall', label: `今日FSRS(${todayQueue.length})`, icon: <Brain size={14} strokeWidth={1.75} /> },
      { id: 'overview', label: '全部状态', icon: <Layers size={14} strokeWidth={1.75} /> },
    ],
    [todayQueue.length]
  );

  // 渲染通用主动回忆答题卡片（支持 FSRS 与 自选记忆两种模式）
  const renderRecallCard = (card, mode) => {
    const isCustom = mode === 'custom';
    const queueRemaining = isCustom ? customSession.queue.length : todayQueue.length;
    const progressText = isCustom
      ? `第 ${Math.min(customSession.doneCount + 1, customSession.initialTotal)} / ${customSession.initialTotal} 张 · 剩余 ${queueRemaining} 张`
      : `队列剩余 ${todayQueue.length} 张 · 本次已刷 ${sessionDoneCount} 张`;

    return (
      <div className="memory-card-shell glass-card" id={isCustom ? 'memoryCustomActiveCard' : 'memoryActiveCard'}>
        {isCustom && (
          <div className="mem-custom-session-bar">
            <div className="mem-custom-session-info">
              <span className="mem-status-pill st-custom">自选记忆</span>
              <span className="mem-custom-session-label">{customSession.summaryLabel}</span>
            </div>
            <button
              type="button"
              id="btnBackCustomSetup"
              className="mem-link-btn"
              onClick={() => {
                setCustomSession(null);
                setRevealed(false);
              }}
            >
              <ArrowLeft size={14} strokeWidth={1.75} />
              <span>重选范围</span>
            </button>
          </div>
        )}

        {isCustom && (
          <div className="mem-custom-progress-track" aria-hidden="true">
            <div
              className="mem-custom-progress-fill"
              style={{
                width: `${Math.round((customSession.doneCount / Math.max(1, customSession.initialTotal)) * 100)}%`,
              }}
            />
          </div>
        )}

        <div className="memory-card-meta">
          <div className="memory-card-badges">
            {!isCustom && (
              <span className={`mem-status-pill ${STATUS_META[card.status]?.cls || 'st-new'}`}>
                {card.kind === 'wrong' ? '错题复习' : STATUS_META[card.status]?.label || '新卡'}
              </span>
            )}
            {isCustom && card.kind === 'wrong' && (
              <span className="mem-status-pill st-due">错题卡</span>
            )}
            {card.isRetryInSession && (
              <span className="mem-status-pill st-retry">本轮重测</span>
            )}
            <span className="meta-chip" data-card-chapter={card.chapterId}>
              {card.chapterTitle}
            </span>
            {card.sectionTitle && (
              <span className="meta-chip" data-card-section={card.sectionId}>
                {card.sectionTitle}
              </span>
            )}
          </div>
          <span className="memory-queue-counter num-tab">{progressText}</span>
        </div>

        {/* 问题区 */}
        <div className="memory-question-box">
          <span className="memory-q-kicker">先想一想，再揭晓答案</span>
          <div
            className="memory-question-text"
            dangerouslySetInnerHTML={html(card.question)}
          />
        </div>

        {/* 答案区 */}
        {!revealed ? (
          <div className="memory-cover-box">
            <div className="memory-cover-blur" aria-hidden="true">
              <span>标准答案与记忆口诀已遮盖</span>
              <small>尝试在脑海里口述一遍核心结论或公式</small>
            </div>
            <LucianButton
              variant="primary"
              weight="light"
              id="btnRevealMemoryAnswer"
              onClick={() => setRevealed(true)}
            >
              <Eye size={16} strokeWidth={1.75} />
              <span>揭晓答案与口诀（空格）</span>
            </LucianButton>
          </div>
        ) : (
          <div className="memory-revealed-box" id="memoryRevealedBox">
            <div className="memory-answer-panel">
              <span className="memory-a-kicker">标准答案</span>
              <div
                className="memory-answer-text"
                dangerouslySetInnerHTML={html(card.answer)}
              />
            </div>

            {card.mnemonic && (
              <div className="memory-mnemonic-strip" id="memoryMnemonicStrip">
                <Sparkles size={16} strokeWidth={1.75} />
                <div>
                  <strong>记忆口诀：</strong>
                  <span dangerouslySetInnerHTML={html(card.mnemonic)} />
                </div>
              </div>
            )}

            <div className="memory-rating-prompt">
              {isCustom
                ? '自选记忆自评（仅记录掌握标记，不影响今日 FSRS 复习队列）：'
                : '回忆感觉如何？FSRS 算法将据此安排下次复习时间：'}
            </div>
            <div className="memory-rating-grid">
              <button
                type="button"
                id="btnRateAgain"
                className="mem-rate-btn is-again"
                onClick={() => (isCustom ? handleRateCustom(1) : handleRateFsrs(1))}
              >
                <span className="mem-rate-title">忘了</span>
                <span className="mem-rate-sub">
                  {isCustom ? '记入没记住 · 队尾重测 [1]' : '明天重现 · 稍后再测 [1]'}
                </span>
              </button>
              <button
                type="button"
                id="btnRateHard"
                className="mem-rate-btn is-hard"
                onClick={() => (isCustom ? handleRateCustom(2) : handleRateFsrs(2))}
              >
                <span className="mem-rate-title">模糊</span>
                <span className="mem-rate-sub">
                  {isCustom ? '记入没记住 · 下一张 [2]' : `${formatIntervalLabel(intervalPreview[2])} [2]`}
                </span>
              </button>
              <button
                type="button"
                id="btnRateGood"
                className="mem-rate-btn is-good"
                onClick={() => (isCustom ? handleRateCustom(3) : handleRateFsrs(3))}
              >
                <span className="mem-rate-title">记住</span>
                <span className="mem-rate-sub">
                  {isCustom ? '移出没记住 · 下一张 [3]' : `${formatIntervalLabel(intervalPreview[3])} [3]`}
                </span>
              </button>
            </div>

            <div className="memory-card-links">
              {card.sectionId && (
                <button
                  type="button"
                  className="mem-link-btn"
                  onClick={() => onJumpToConcept?.(card.chapterId, card.sectionId, card.conceptId)}
                >
                  <BookOpen size={14} strokeWidth={1.75} />
                  <span>回到概念卡看讲解</span>
                </button>
              )}
              {card.exerciseId && (
                <button
                  type="button"
                  className="mem-link-btn"
                  onClick={() => onJumpToExercise?.(card.chapterId, card.sectionId, card.exerciseId)}
                >
                  <Target size={14} strokeWidth={1.75} />
                  <span>练对应习题（{card.exerciseId}）</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="layered-page rb-page-enter memory-page" id="memoryReviewPage">
      {/* 顶部仪表盘 */}
      <LucianCard
        as="section"
        className="memory-hero-card"
        tiltStrength={2}
        glareColor="rgba(167, 139, 250, 0.16)"
      >
        <div className="memory-hero-top">
          <div>
            <div className="home-eyebrow" style={{ marginBottom: 6 }}>
              <Brain size={14} strokeWidth={1.75} />
              <span>自选范围记忆 + FSRS 间隔重复 · 双轨独立互不影响</span>
            </div>
            <h1 className="ux-title-accent">主动回忆与记忆调度</h1>
            <p className="memory-hero-sub">
              可自由按章节、小节、错题或没记住的卡片定制记忆范围（支持顺序/随机切换并自动留存），也可直接刷今日 FSRS 到期队列。
            </p>
          </div>
          <LucianPillTabs
            tabs={modeTabs}
            activeId={tab}
            onChange={(next) => {
              setTab(next);
              setRevealed(false);
            }}
            ariaLabel="切换记忆模式视图"
          />
        </div>

        <div className="memory-kpi-grid">
          <button
            type="button"
            className="memory-kpi-box is-due is-clickable"
            onClick={() => {
              setTab('recall');
              setRevealed(false);
            }}
          >
            <span className="memory-kpi-label">
              <Target size={14} strokeWidth={1.75} />
              <span>今日 FSRS 待复习</span>
            </span>
            <strong className="num-tab" id="memoryDueCount">
              <LucianOdometer value={todayQueue.length} /> 张
            </strong>
            <small>到期 {summary.dueCount} · 今日新卡 {summary.todayNewCount} · 点击直达队列</small>
          </button>

          <div className="memory-kpi-box is-mastered">
            <span className="memory-kpi-label">
              <CheckCircle2 size={14} strokeWidth={1.75} />
              <span>已掌握卡片</span>
            </span>
            <strong className="num-tab" id="memoryMasteredCount">
              <LucianOdometer value={summary.masteredCount} /> / {summary.totalCards}
            </strong>
            <small>学习中 {summary.learningCount} · 没记住 {scopeCounts.unremembered} 张</small>
          </div>

          <div className="memory-kpi-box is-streak">
            <span className="memory-kpi-label">
              <Flame size={14} strokeWidth={1.75} />
              <span>连续学习天数</span>
            </span>
            <strong className="num-tab" id="memoryStreakDays">
              <LucianOdometer value={summary.streakDays} /> 天
            </strong>
            <small>今日 FSRS 完成 {summary.reviewedToday} 次 · 错题卡 {summary.wrongQueueCount} 张</small>
          </div>
        </div>
      </LucianCard>

      {/* 模式 1：自选范围记忆（与今日 FSRS 完全分开） */}
      {tab === 'custom' && (
        <section className="memory-custom-section" id="memoryCustomSection">
          {!customSession ? (
            <div className="memory-picker-card glass-card" id="memoryCustomPicker">
              <div className="mem-picker-head">
                <div>
                  <h2 className="mem-picker-title">自选记忆范围</h2>
                  <p className="mem-picker-sub">
                    所有选择会自动保存，下次打开记住你的范围；与「今日 FSRS 复习」队列完全分开，互不影响。
                  </p>
                </div>
                <button
                  type="button"
                  className="mem-link-btn"
                  onClick={() => updateConfig({ ...DEFAULT_CUSTOM_MEMORY_CONFIG })}
                >
                  <RotateCcw size={14} strokeWidth={1.75} />
                  <span>恢复默认</span>
                </button>
              </div>

              {/* 1. 卡片来源/记忆状态 */}
              <div className="mem-picker-group">
                <div className="mem-picker-label">1. 筛选卡片范围</div>
                <div className="mem-chip-row">
                  {[
                    { id: 'all', label: `全部卡片 (${scopeCounts.all})` },
                    { id: 'wrong', label: `只选错题 (${scopeCounts.wrong})` },
                    { id: 'unremembered', label: `只选没记住 · 忘了/模糊 (${scopeCounts.unremembered})` },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      id={`memScope-${item.id}`}
                      className={`mem-sel-chip ${customConfig.scope === item.id ? 'is-active' : ''}`}
                      onClick={() => updateConfig({ scope: item.id })}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. 按章节选 */}
              <div className="mem-picker-group">
                <div className="mem-picker-label">
                  <span>2. 按章节选择</span>
                  <small>可多选，不选默认全五章</small>
                </div>
                <div className="mem-chip-row">
                  <button
                    type="button"
                    id="memCh-all"
                    className={`mem-sel-chip ${customConfig.chapterIds.length === 0 ? 'is-active' : ''}`}
                    onClick={() => updateConfig({ chapterIds: [], sectionIds: [] })}
                  >
                    全部章节 ({scopeFilteredCards.length})
                  </button>
                  {courseSummary.map((ch) => {
                    const active = customConfig.chapterIds.includes(ch.id);
                    const cnt = chapterCountMap[ch.id] || 0;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        id={`memCh-${ch.id}`}
                        className={`mem-sel-chip ${active ? 'is-active' : ''}`}
                        onClick={() => handleToggleChapter(ch.id)}
                      >
                        {ch.num} {ch.title} ({cnt})
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. 按小节选 */}
              <div className="mem-picker-group">
                <div className="mem-picker-label">
                  <span>3. 按小节精细筛选（可选）</span>
                  <small>
                    {customConfig.sectionIds.length > 0
                      ? `已选 ${customConfig.sectionIds.length} 个小节`
                      : '不选默认包含所选章节的全部小节'}
                  </small>
                </div>
                <div className="mem-chip-row mem-section-chips">
                  <button
                    type="button"
                    id="memSec-all"
                    className={`mem-sel-chip is-compact ${customConfig.sectionIds.length === 0 ? 'is-active' : ''}`}
                    onClick={() => updateConfig({ sectionIds: [] })}
                  >
                    全部小节
                  </button>
                  {visibleSections.map((sec) => {
                    const active = customConfig.sectionIds.includes(sec.id);
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        id={`memSec-${sec.id}`}
                        className={`mem-sel-chip is-compact ${active ? 'is-active' : ''}`}
                        onClick={() => handleToggleSection(sec.id)}
                      >
                        {sec.code} {sec.title} ({sec.count})
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4. 顺序 / 随机 & 数量 */}
              <div className="mem-picker-two-col">
                <div className="mem-picker-group">
                  <div className="mem-picker-label">4. 出卡顺序</div>
                  <div className="mem-chip-row">
                    <button
                      type="button"
                      id="memOrder-random"
                      className={`mem-sel-chip ${customConfig.order === 'random' ? 'is-active' : ''}`}
                      onClick={() => updateConfig({ order: 'random' })}
                    >
                      <Shuffle size={14} strokeWidth={1.75} />
                      <span>随机抽选</span>
                    </button>
                    <button
                      type="button"
                      id="memOrder-sequential"
                      className={`mem-sel-chip ${customConfig.order === 'sequential' ? 'is-active' : ''}`}
                      onClick={() => updateConfig({ order: 'sequential' })}
                    >
                      <ListOrdered size={14} strokeWidth={1.75} />
                      <span>按章节顺序</span>
                    </button>
                  </div>
                </div>

                <div className="mem-picker-group">
                  <div className="mem-picker-label">5. 记忆数量</div>
                  <div className="mem-chip-row">
                    {COUNT_OPTIONS.map((opt) => (
                      <button
                        key={String(opt.id)}
                        type="button"
                        id={`memCount-${opt.id}`}
                        className={`mem-sel-chip num-tab ${customConfig.count === opt.id ? 'is-active' : ''}`}
                        onClick={() => updateConfig({ count: opt.id })}
                      >
                        {opt.id === 'all' ? `全部 (${customMatchedPool.length})` : opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 底部启动栏 */}
              <div className="mem-picker-footer">
                <div className="mem-picker-summary num-tab" id="memCustomMatchSummary">
                  当前条件匹配 <strong>{customMatchedPool.length}</strong> 张卡片
                  {customMatchedPool.length > 0 ? `，本次将抽取 ${plannedDrawCount} 张` : '，请放宽筛选条件'}
                </div>
                <LucianButton
                  variant="primary"
                  weight="light"
                  id="btnStartCustomMemory"
                  disabled={customMatchedPool.length === 0}
                  onClick={handleStartCustomSession}
                >
                  <Play size={16} strokeWidth={1.75} />
                  <span>开始记忆（{plannedDrawCount} 张）</span>
                </LucianButton>
              </div>
            </div>
          ) : currentCustomCard ? (
            renderRecallCard(currentCustomCard, 'custom')
          ) : (
            <div className="memory-done-card glass-card" id="memoryCustomComplete">
              <CheckCircle2 size={42} strokeWidth={1.75} className="memory-done-icon" />
              <h2>本轮自选记忆已完成！</h2>
              <p>
                范围：{customSession.summaryLabel}。共完成 {customSession.initialTotal} 张卡片：
                记住 {customSession.stats[3] || 0} 次 · 模糊 {customSession.stats[2] || 0} 次 · 忘了{' '}
                {customSession.stats[1] || 0} 次。今日 FSRS 队列未受影响。
              </p>
              <div className="memory-done-actions">
                <LucianButton variant="primary" weight="light" onClick={handleStartCustomSession}>
                  <RotateCcw size={16} strokeWidth={1.75} />
                  <span>按相同条件再来一轮</span>
                </LucianButton>
                <LucianButton
                  variant="secondary"
                  weight="light"
                  onClick={() => {
                    setCustomSession(null);
                    setRevealed(false);
                  }}
                >
                  <SlidersHorizontal size={16} strokeWidth={1.75} />
                  <span>调整记忆范围</span>
                </LucianButton>
              </div>
            </div>
          )}
        </section>
      )}

      {/* 模式 2：今日 FSRS 队列复习（完全保持不变） */}
      {tab === 'recall' && (
        <section className="memory-recall-section">
          {currentFsrsCard ? (
            renderRecallCard(currentFsrsCard, 'fsrs')
          ) : (
            <div className="memory-done-card glass-card" id="memoryQueueComplete">
              <CheckCircle2 size={42} strokeWidth={1.75} className="memory-done-icon" />
              <h2>今日 FSRS 复习队列已全部清空！</h2>
              <p>
                本次完成 {sessionDoneCount} 张主动回忆，当前已掌握 {summary.masteredCount} 张，连续学习{' '}
                {summary.streakDays} 天。所有间隔调度已自动保存，到期后会自动提醒。
              </p>
              <div className="memory-done-actions">
                {summary.unseenNewCount > 0 && (
                  <LucianButton variant="primary" weight="light" onClick={() => onAddNewBatch?.(5)}>
                    <PlusCircle size={16} strokeWidth={1.75} />
                    <span>再加 5 张新概念卡</span>
                  </LucianButton>
                )}
                <LucianButton variant="secondary" weight="light" onClick={() => setTab('custom')}>
                  <SlidersHorizontal size={16} strokeWidth={1.75} />
                  <span>去自选章节强化记忆</span>
                </LucianButton>
              </div>
            </div>
          )}
        </section>
      )}

      {/* 模式 3：全部卡片记忆状态总览 */}
      {tab === 'overview' && (
        <section className="memory-overview-section">
          <div className="memory-filter-bar">
            {STATUS_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`mem-filter-pill ${statusFilter === f.id ? 'is-active' : ''}`}
                onClick={() => setStatusFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="memory-deck-grid">
            {filteredOverview.map((card) => {
              const sm = STATUS_META[card.status] || STATUS_META.new;
              const dueText = !card.record
                ? '尚未学习'
                : card.status === 'due'
                  ? '今日到期'
                  : `${card.record.intervalDays} 天后复习`;
              return (
                <article key={card.cardId} className="memory-deck-item glass-card">
                  <div className="memory-deck-head">
                    <span className={`mem-status-pill ${sm.cls}`}>
                      {card.kind === 'wrong' ? '错题' : sm.label}
                    </span>
                    <span className="memory-deck-due num-tab">{dueText}</span>
                  </div>
                  <div className="memory-deck-q" dangerouslySetInnerHTML={html(card.question)} />
                  {card.mnemonic && (
                    <div className="memory-deck-mnemonic">
                      <Sparkles size={14} strokeWidth={1.75} />
                      <span dangerouslySetInnerHTML={html(card.mnemonic)} />
                    </div>
                  )}
                  <div className="memory-deck-foot">
                    <span>{card.sectionTitle || card.chapterTitle}</span>
                    {card.record && (
                      <span className="num-tab">
                        复习 {card.record.reps} 次 · S={card.record.stability}d
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
            {filteredOverview.length === 0 && (
              <div className="empty-state" style={{ gridColumn: '1 / -1' }}>
                <AlertCircle size={18} strokeWidth={1.75} style={{ marginBottom: 6 }} />
                <div>当前筛选条件下暂无记忆卡片。</div>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
