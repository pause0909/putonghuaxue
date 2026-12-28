import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Brain,
  CheckCircle2,
  Eye,
  Flame,
  Layers,
  PlusCircle,
  RotateCcw,
  Sparkles,
  Target,
} from 'lucide-react';
import { ElasticTabs, KeyPressButton, Odometer, TiltCard } from '../components/dawnui';
import { buildConceptRecallCards } from '../data/conceptExtras';
import { courseSummary } from '../data/courseLoader';
import {
  formatIntervalLabel,
  getMemoryCardStatus,
  previewFSRSIntervals,
} from './fsrs';
import {
  buildTodayReviewQueue,
  getMemorySummary,
} from './memoryStore';
import { chemHtml as html, useKatexReady } from '../utils/katex';
import './memory.css';

const STATUS_META = {
  new: { label: '新卡', cls: 'st-new' },
  learning: { label: '学习中', cls: 'st-learning' },
  due: { label: '到期复习', cls: 'st-due' },
  mastered: { label: '已掌握', cls: 'st-mastered' },
};

const MODE_TABS = [
  { id: 'recall', label: '今日回忆复习', icon: <Brain size={14} strokeWidth={2} /> },
  { id: 'overview', label: '全部卡片状态', icon: <Layers size={14} strokeWidth={2} /> },
];

const STATUS_FILTERS = [
  { id: 'all', label: '全部' },
  { id: 'due', label: '到期' },
  { id: 'learning', label: '学习中' },
  { id: 'mastered', label: '已掌握' },
  { id: 'new', label: '新卡' },
  { id: 'wrong', label: '错题卡' },
];

export default function MemoryReviewView({
  memoryState,
  onReviewCard,
  onAddNewBatch,
  onJumpToConcept,
  onJumpToExercise,
}) {
  useKatexReady();
  const [tab, setTab] = useState('recall');
  const [statusFilter, setStatusFilter] = useState('all');
  const [revealed, setRevealed] = useState(false);
  const [sessionDoneCount, setSessionDoneCount] = useState(0);
  const [requeueIds, setRequeueIds] = useState([]); // 本轮答「忘了」的卡片会在队尾再测一次

  const conceptCards = useMemo(() => buildConceptRecallCards(courseSummary), []);

  const summary = useMemo(
    () => getMemorySummary(memoryState, conceptCards.length),
    [memoryState, conceptCards.length]
  );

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

  const currentCard = todayQueue[0] || null;

  const intervalPreview = useMemo(
    () => (currentCard ? previewFSRSIntervals(currentCard.record) : { 1: 1, 2: 1, 3: 1 }),
    [currentCard]
  );

  const handleRate = useCallback(
    (rating) => {
      if (!currentCard) return;
      const cid = currentCard.cardId;
      onReviewCard(cid, rating);
      setRevealed(false);
      setSessionDoneCount((n) => n + 1);
      if (rating === 1) {
        setRequeueIds((prev) => [...prev.filter((id) => id !== cid), cid]);
      } else {
        setRequeueIds((prev) => prev.filter((id) => id !== cid));
      }
    },
    [currentCard, onReviewCard]
  );

  // 键盘快捷操作：Space 揭晓，1/2/3 自评
  useEffect(() => {
    if (tab !== 'recall' || !currentCard) return undefined;
    const onKey = (e) => {
      const tag = (e.target?.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || e.target?.isContentEditable) return;
      if (!revealed && (e.code === 'Space' || e.key === 'Enter')) {
        e.preventDefault();
        setRevealed(true);
      } else if (revealed && ['1', '2', '3'].includes(e.key)) {
        e.preventDefault();
        handleRate(Number(e.key));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tab, currentCard, revealed, handleRate]);

  // 全部卡片状态总览列表
  const allCardsWithStatus = useMemo(() => {
    const wrongList = Object.values(memoryState?.wrongCards || {});
    const merged = [...wrongList, ...conceptCards];
    const now = Date.now();
    return merged.map((c) => {
      const rec = memoryState?.records?.[c.cardId] || null;
      const status = c.kind === 'wrong' && !rec ? 'due' : getMemoryCardStatus(rec, now);
      return { ...c, record: rec, status };
    });
  }, [memoryState, conceptCards]);

  const filteredOverview = useMemo(() => {
    if (statusFilter === 'all') return allCardsWithStatus;
    if (statusFilter === 'wrong') return allCardsWithStatus.filter((c) => c.kind === 'wrong');
    return allCardsWithStatus.filter((c) => c.status === statusFilter);
  }, [allCardsWithStatus, statusFilter]);

  return (
    <div className="layered-page rb-page-enter memory-page" id="memoryReviewPage">
      {/* 顶部仪表盘：今日待复习 / 已掌握 / 连续学习天数 */}
      <TiltCard
        as="section"
        className="memory-hero-card"
        tiltStrength={2}
        glareColor="rgba(167, 139, 250, 0.16)"
      >
        <div className="memory-hero-top">
          <div>
            <div className="home-eyebrow" style={{ marginBottom: 6 }}>
              <Brain size={14} strokeWidth={2} />
              <span>FSRS 间隔重复记忆引擎 · 与卡片 UI 解耦 · 自动留存</span>
            </div>
            <h1 className="dawn-grad-title">主动回忆与记忆调度</h1>
            <p className="memory-hero-sub">
              先看问题在脑中提取答案，再揭晓标准解析与一行记忆口诀；答对间隔拉长（1天→3天→7天→15天+），答错与做错题自动回队列。
            </p>
          </div>
          <ElasticTabs
            tabs={MODE_TABS}
            activeId={tab}
            onChange={(next) => {
              setTab(next);
              setRevealed(false);
            }}
            ariaLabel="切换记忆模式视图"
          />
        </div>

        <div className="memory-kpi-grid">
          <div className="memory-kpi-box is-due">
            <span className="memory-kpi-label">
              <Target size={14} strokeWidth={2} />
              <span>今日待复习</span>
            </span>
            <strong className="num-tab" id="memoryDueCount">
              <Odometer value={todayQueue.length} /> 张
            </strong>
            <small>到期 {summary.dueCount} · 今日新卡 {summary.todayNewCount} · 含错题 {summary.wrongQueueCount}</small>
          </div>

          <div className="memory-kpi-box is-mastered">
            <span className="memory-kpi-label">
              <CheckCircle2 size={14} strokeWidth={2} />
              <span>已掌握卡片</span>
            </span>
            <strong className="num-tab" id="memoryMasteredCount">
              <Odometer value={summary.masteredCount} /> / {summary.totalCards}
            </strong>
            <small>学习中 {summary.learningCount} · 新卡 {summary.unseenNewCount}</small>
          </div>

          <div className="memory-kpi-box is-streak">
            <span className="memory-kpi-label">
              <Flame size={14} strokeWidth={2} />
              <span>连续学习天数</span>
            </span>
            <strong className="num-tab" id="memoryStreakDays">
              <Odometer value={summary.streakDays} /> 天
            </strong>
            <small>今日已完成 {summary.reviewedToday} 次主动回忆</small>
          </div>
        </div>
      </TiltCard>

      {/* 模式 1：主动回忆答题台 */}
      {tab === 'recall' && (
        <section className="memory-recall-section">
          {currentCard ? (
            <div className="memory-card-shell glass-card" id="memoryActiveCard">
              <div className="memory-card-meta">
                <div className="memory-card-badges">
                  <span className={`mem-status-pill ${STATUS_META[currentCard.status]?.cls || 'st-new'}`}>
                    {currentCard.kind === 'wrong' ? '错题复习' : STATUS_META[currentCard.status]?.label || '新卡'}
                  </span>
                  {currentCard.isRetryInSession && (
                    <span className="mem-status-pill st-retry">本轮重测</span>
                  )}
                  <span className="meta-chip">{currentCard.chapterTitle}</span>
                  {currentCard.sectionTitle && (
                    <span className="meta-chip">{currentCard.sectionTitle}</span>
                  )}
                </div>
                <span className="memory-queue-counter num-tab">
                  队列剩余 {todayQueue.length} 张 · 本次已刷 {sessionDoneCount} 张
                </span>
              </div>

              {/* 问题区 */}
              <div className="memory-question-box">
                <span className="memory-q-kicker">先想一想，再揭晓答案</span>
                <div
                  className="memory-question-text"
                  dangerouslySetInnerHTML={html(currentCard.question)}
                />
              </div>

              {/* 答案区（遮盖 → 揭晓同时展示口诀） */}
              {!revealed ? (
                <div className="memory-cover-box">
                  <div className="memory-cover-blur" aria-hidden="true">
                    <span>标准答案与记忆口诀已遮盖</span>
                    <small>尝试在脑海里口述一遍核心结论或公式</small>
                  </div>
                  <KeyPressButton
                    variant="primary"
                    weight="light"
                    id="btnRevealMemoryAnswer"
                    onClick={() => setRevealed(true)}
                  >
                    <Eye size={16} strokeWidth={2.2} />
                    <span>揭晓答案与口诀（空格）</span>
                  </KeyPressButton>
                </div>
              ) : (
                <div className="memory-revealed-box" id="memoryRevealedBox">
                  <div className="memory-answer-panel">
                    <span className="memory-a-kicker">标准答案</span>
                    <div
                      className="memory-answer-text"
                      dangerouslySetInnerHTML={html(currentCard.answer)}
                    />
                  </div>

                  {currentCard.mnemonic && (
                    <div className="memory-mnemonic-strip" id="memoryMnemonicStrip">
                      <Sparkles size={15} strokeWidth={2.2} />
                      <div>
                        <strong>记忆口诀：</strong>
                        <span dangerouslySetInnerHTML={html(currentCard.mnemonic)} />
                      </div>
                    </div>
                  )}

                  <div className="memory-rating-prompt">回忆感觉如何？FSRS 算法将据此安排下次复习时间：</div>
                  <div className="memory-rating-grid">
                    <button
                      type="button"
                      id="btnRateAgain"
                      className="mem-rate-btn is-again"
                      onClick={() => handleRate(1)}
                    >
                      <span className="mem-rate-title">忘了</span>
                      <span className="mem-rate-sub">明天重现 · 稍后再测 [1]</span>
                    </button>
                    <button
                      type="button"
                      id="btnRateHard"
                      className="mem-rate-btn is-hard"
                      onClick={() => handleRate(2)}
                    >
                      <span className="mem-rate-title">模糊</span>
                      <span className="mem-rate-sub">{formatIntervalLabel(intervalPreview[2])} [2]</span>
                    </button>
                    <button
                      type="button"
                      id="btnRateGood"
                      className="mem-rate-btn is-good"
                      onClick={() => handleRate(3)}
                    >
                      <span className="mem-rate-title">记住</span>
                      <span className="mem-rate-sub">{formatIntervalLabel(intervalPreview[3])} [3]</span>
                    </button>
                  </div>

                  <div className="memory-card-links">
                    {currentCard.sectionId && (
                      <button
                        type="button"
                        className="mem-link-btn"
                        onClick={() => onJumpToConcept?.(currentCard.chapterId, currentCard.sectionId, currentCard.conceptId)}
                      >
                        <BookOpen size={13} strokeWidth={2} />
                        <span>回到概念卡看讲解</span>
                      </button>
                    )}
                    {currentCard.exerciseId && (
                      <button
                        type="button"
                        className="mem-link-btn"
                        onClick={() => onJumpToExercise?.(currentCard.chapterId, currentCard.sectionId, currentCard.exerciseId)}
                      >
                        <Target size={13} strokeWidth={2} />
                        <span>练对应习题（{currentCard.exerciseId}）</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="memory-done-card glass-card" id="memoryQueueComplete">
              <CheckCircle2 size={42} strokeWidth={1.8} className="memory-done-icon" />
              <h2>今日复习队列已全部清空！</h2>
              <p>
                本次完成 {sessionDoneCount} 张主动回忆，当前已掌握 {summary.masteredCount} 张，连续学习{' '}
                {summary.streakDays} 天。所有间隔调度已自动保存，到期后会自动提醒。
              </p>
              <div className="memory-done-actions">
                {summary.unseenNewCount > 0 && (
                  <KeyPressButton variant="primary" weight="light" onClick={() => onAddNewBatch?.(5)}>
                    <PlusCircle size={15} strokeWidth={2.2} />
                    <span>再加 5 张新概念卡</span>
                  </KeyPressButton>
                )}
                <KeyPressButton variant="secondary" weight="light" onClick={() => setTab('overview')}>
                  <Layers size={15} strokeWidth={2} />
                  <span>查看全部卡片记忆状态</span>
                </KeyPressButton>
              </div>
            </div>
          )}
        </section>
      )}

      {/* 模式 2：全部卡片记忆状态总览 */}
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
                      <Sparkles size={12} strokeWidth={2} />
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
                <AlertCircle size={18} strokeWidth={2} style={{ marginBottom: 6 }} />
                <div>当前筛选条件下暂无记忆卡片。</div>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
