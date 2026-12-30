import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  Flame,
  Play,
  RotateCcw,
  Search,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import {
  LIBRARY_CHAPTERS,
  LIBRARY_META,
  loadAllLibraryQuestions,
  loadLibraryQuestions,
} from '../../data/library/libraryLoader';
import { getLibraryBankStats } from './libraryStorage';
import { getLibraryQuestionPriority, renderStarsText } from '../../data/examMeta';
import { chemHtml, useKatexReady } from '../../utils/katex';

const TYPE_OPTIONS = [
  { id: 'single', label: '单选题' },
  { id: 'multi', label: '多选题' },
  { id: 'tf', label: '判断题' },
  { id: 'fill', label: '填空题' },
  { id: 'calc', label: '计算/简答' },
];

const TYPE_LABEL_MAP = Object.fromEntries(TYPE_OPTIONS.map((t) => [t.id, t.label]));

const DIFF_OPTIONS = [
  { id: 'basic', label: '基础' },
  { id: 'medium', label: '中等' },
  { id: 'hard', label: '进阶' },
];

const DIFF_LABEL_MAP = Object.fromEntries(DIFF_OPTIONS.map((d) => [d.id, d.label]));
const CH_LABEL_MAP = Object.fromEntries(LIBRARY_CHAPTERS.map((c) => [c.id, c.short]));

const COUNT_OPTIONS = [
  { id: 10, label: '10 题' },
  { id: 15, label: '15 题' },
  { id: 25, label: '25 题' },
  { id: 'all', label: '全部' },
];

function extractOptionKey(optStr, idx) {
  const m = String(optStr || '').trim().match(/^([A-F])[.、．\s]/i);
  if (m) return m[1].toUpperCase();
  return String.fromCharCode(65 + idx);
}

function normalizeMultiAns(ans) {
  if (Array.isArray(ans)) return ans.map((x) => String(x).trim().toUpperCase()).filter(Boolean).sort();
  return String(ans || '')
    .toUpperCase()
    .replace(/[^A-F]/g, '')
    .split('')
    .sort();
}

function shuffleList(arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = out[i];
    out[i] = out[j];
    out[j] = tmp;
  }
  return out;
}

/**
 * 资料库第 1 块：前五章 PDF 精品题库
 * - 分章按需懒加载（点选哪些章只加载哪些章，不选时开刷/搜题才按需加载全部五章）
 * - 什么都不选直接点「开始刷题」；支持按章/题型/难度/题量自由筛选
 * - 选对绿、选错红并标出正确答案，锁定不可再改，错题自动入错题本（答对 2 次自动移出）
 * - 缺失或不确定答案醒目标注，绝不编答案
 * - 每题打通站内对应概念卡 + B站讲解 + 老师重点
 */
export default function LibraryQuestionBank({
  libState,
  onUpdateLibState,
  initialChapterId = null,
  onClearInitialChapter,
  onPushWrongToMemory,
  onPracticeFeedback,
  onJumpConcept,
  onJumpTeacher,
  onNotify,
}) {
  useKatexReady(true);

  const filter = libState.bankFilter || {
    chapterIds: [],
    types: [],
    difficulties: [],
    count: 15,
    order: 'random',
  };
  const records = libState.bankRecords || {};

  // 子模式：setup（选题配置） | playing（刷题中） | summary（结算） | wrongbook（错题本） | search（关键词搜题）
  const [subMode, setSubMode] = useState('setup');
  const [loading, setLoading] = useState(false);
  const [deck, setDeck] = useState([]);
  const [curIdx, setCurIdx] = useState(0);
  const [sessionAnswers, setSessionAnswers] = useState({}); // { [qId]: { chosen, locked, isCorrect, isMultiPicked? } }
  const [multiDraft, setMultiDraft] = useState([]);
  const [revealedOpen, setRevealedOpen] = useState({}); // fill/calc 展开答案
  const [isWrongSession, setIsWrongSession] = useState(false);

  // 搜索相关（200ms 防抖 + 预建内存索引）
  const [rawQuery, setRawQuery] = useState('');
  const [query, setQuery] = useState('');
  const [allQuestions, setAllQuestions] = useState(null);
  const [searchOpenQId, setSearchOpenQId] = useState(null);
  const debounceRef = useRef(null);

  const stats = useMemo(() => getLibraryBankStats(libState), [libState]);

  // 外部指定章节跳转（例如从老师重点/知识点卡点击「刷本章题库」）
  useEffect(() => {
    if (!initialChapterId) return;
    onUpdateLibState((prev) => ({
      ...prev,
      bankFilter: {
        ...prev.bankFilter,
        chapterIds: [initialChapterId],
      },
    }));
    setSubMode('setup');
    onClearInitialChapter?.();
  }, [initialChapterId, onClearInitialChapter, onUpdateLibState]);

  // 切换到错题本或搜索模式时才按需加载全部五章题库
  useEffect(() => {
    if ((subMode === 'wrongbook' || subMode === 'search') && !allQuestions) {
      let cancelled = false;
      setLoading(true);
      loadAllLibraryQuestions()
        .then((list) => {
          if (!cancelled) {
            setAllQuestions(list);
            setLoading(false);
          }
        })
        .catch(() => {
          if (!cancelled) setLoading(false);
        });
      return () => {
        cancelled = true;
      };
    }
    return undefined;
  }, [subMode, allQuestions]);

  // 预建搜索索引（allQuestions 加载后只建一次）
  const searchIndex = useMemo(() => {
    if (!allQuestions) return [];
    return allQuestions.map((q) => ({
      q,
      hay: `${q.stem} ${(q.options || []).join(' ')} ${q.explain || ''} ${(q.tags || []).join(' ')} ${q.source || ''} ${CH_LABEL_MAP[q.chapterId] || ''}`
        .toLowerCase(),
    }));
  }, [allQuestions]);

  const handleQueryInput = useCallback((val) => {
    setRawQuery(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setQuery(val.trim());
    }, 200);
  }, []);

  useEffect(() => () => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
  }, []);

  const searchHits = useMemo(() => {
    const q = query.toLowerCase();
    if (!q) return (allQuestions || []).slice(0, 30);
    const terms = q.split(/\s+/).filter(Boolean);
    const out = [];
    for (let i = 0; i < searchIndex.length; i += 1) {
      const entry = searchIndex[i];
      if (terms.every((t) => entry.hay.includes(t))) {
        out.push(entry.q);
        if (out.length >= 60) break;
      }
    }
    return out;
  }, [query, searchIndex, allQuestions]);

  const wrongQuestionsList = useMemo(() => {
    if (!allQuestions) return [];
    return allQuestions.filter((q) => records[q.id]?.inWrongBook);
  }, [allQuestions, records]);

  // 估算当前筛选下可用题数（使用轻量 LIBRARY_META，首屏/选题页无需加载正文）
  const estimatedCount = useMemo(() => {
    const chIds = filter.chapterIds.length
      ? filter.chapterIds
      : LIBRARY_CHAPTERS.map((c) => c.id);
    if (!filter.types.length && !filter.difficulties.length) {
      return chIds.reduce((sum, cid) => sum + (LIBRARY_META.questionsByChapter?.[cid] || 0), 0);
    }
    if (allQuestions) {
      const chSet = new Set(chIds);
      const tSet = filter.types.length ? new Set(filter.types) : null;
      const dSet = filter.difficulties.length ? new Set(filter.difficulties) : null;
      return allQuestions.filter(
        (q) =>
          chSet.has(q.chapterId) &&
          (!tSet || tSet.has(q.type)) &&
          (!dSet || dSet.has(q.difficulty))
      ).length;
    }
    return chIds.reduce((sum, cid) => sum + (LIBRARY_META.questionsByChapter?.[cid] || 0), 0);
  }, [filter, allQuestions]);

  const toggleFilterArr = (key, val) => {
    onUpdateLibState((prev) => {
      const cur = prev.bankFilter?.[key] || [];
      const exists = cur.includes(val);
      const nextArr = exists ? cur.filter((x) => x !== val) : [...cur, val];
      return {
        ...prev,
        bankFilter: { ...prev.bankFilter, [key]: nextArr },
      };
    });
  };

  const setFilterField = (key, val) => {
    onUpdateLibState((prev) => ({
      ...prev,
      bankFilter: { ...prev.bankFilter, [key]: val },
    }));
  };

  // 按需分章加载并启动刷题（什么都不选直接开始！）
  const startQuiz = useCallback(
    async ({ wrongOnly = false } = {}) => {
      setLoading(true);
      try {
        let pool = [];
        if (wrongOnly) {
          const all = allQuestions || (await loadAllLibraryQuestions());
          if (!allQuestions) setAllQuestions(all);
          pool = all.filter((q) => records[q.id]?.inWrongBook);
        } else {
          const targetChapters = filter.chapterIds.length
            ? filter.chapterIds
            : LIBRARY_CHAPTERS.map((c) => c.id);
          const chunks = await Promise.all(targetChapters.map((cid) => loadLibraryQuestions(cid)));
          pool = chunks.flat();
          if (filter.types.length) {
            const tSet = new Set(filter.types);
            pool = pool.filter((q) => tSet.has(q.type));
          }
          if (filter.difficulties.length) {
            const dSet = new Set(filter.difficulties);
            pool = pool.filter((q) => dSet.has(q.difficulty));
          }
        }

        if (!pool.length) {
          onNotify?.(
            wrongOnly ? '错题本目前为空，先去刷几道题。' : '当前筛选条件下暂无匹配题目，请放宽条件。',
            'info'
          );
          setLoading(false);
          return;
        }

        // 重点题优先，降低优先级（了解即可/非重点）排序靠后，不删除
        const highPri = pool.filter((q) => !getLibraryQuestionPriority(q).lowPriority);
        const lowPri = pool.filter((q) => getLibraryQuestionPriority(q).lowPriority);
        const orderedHigh = filter.order === 'sequential' ? highPri : shuffleList(highPri);
        const orderedLow = filter.order === 'sequential' ? lowPri : shuffleList(lowPri);
        let ordered = [...orderedHigh, ...orderedLow];
        if (!wrongOnly && filter.count !== 'all') {
          ordered = ordered.slice(0, Number(filter.count) || 15);
        }

        setDeck(ordered);
        setCurIdx(0);
        setSessionAnswers({});
        setMultiDraft([]);
        setRevealedOpen({});
        setIsWrongSession(wrongOnly);
        setSubMode('playing');
      } finally {
        setLoading(false);
      }
    },
    [allQuestions, filter, records, onNotify]
  );

  // 记录作答结果：错题自动进错题本 + FSRS；答对两次自动移出错题本
  const commitAnswer = useCallback(
    (q, chosen, isCorrect) => {
      setSessionAnswers((prev) => ({
        ...prev,
        [q.id]: { chosen, locked: true, isCorrect },
      }));

      onUpdateLibState((prev) => {
        const old = prev.bankRecords?.[q.id] || {
          wrongCount: 0,
          rightStreak: 0,
          inWrongBook: false,
        };
        let nextWrongCount = old.wrongCount || 0;
        let nextRightStreak = old.rightStreak || 0;
        let nextInWrong = Boolean(old.inWrongBook);

        if (isCorrect) {
          nextRightStreak += 1;
          if (nextInWrong && nextRightStreak >= 2) {
            nextInWrong = false;
            onNotify?.('已连续答对 2 次，该题已自动移出错题本', 'success');
          }
        } else {
          nextWrongCount += 1;
          nextRightStreak = 0;
          nextInWrong = true;
        }

        return {
          ...prev,
          bankRecords: {
            ...(prev.bankRecords || {}),
            [q.id]: {
              chosen,
              isCorrect,
              wrongCount: nextWrongCount,
              rightStreak: nextRightStreak,
              inWrongBook: nextInWrong,
              updatedAt: Date.now(),
            },
          },
        };
      });

      onPracticeFeedback?.({
        questionId: `lib_${q.id}`,
        chapterId: q.chapterId,
        isCorrect,
        isWrongReview: isWrongSession,
      });

      if (!isCorrect && !q.uncertain) {
        onPushWrongToMemory?.({
          cardId: `libwrong_${q.id}`,
          chapterId: q.chapterId,
          chapterTitle: CH_LABEL_MAP[q.chapterId] || '无机资料库',
          sectionId: q.sectionId || null,
          sectionTitle: `资料库题库 · ${q.source || TYPE_LABEL_MAP[q.type]}`,
          question: q.stem,
          answer: `参考答案：${Array.isArray(q.answer) ? q.answer.join('') : q.answer}${q.explain ? `。${q.explain}` : ''}`,
          mnemonic: '资料库刷题错题已自动加入 FSRS 记忆队列，答对 2 次自动移出错题本。',
        });
      }
    },
    [onUpdateLibState, onPushWrongToMemory, onPracticeFeedback, isWrongSession, onNotify]
  );

  const activeQ = deck[curIdx] || null;
  const activeAns = activeQ ? sessionAnswers[activeQ.id] : null;

  const handlePickSingleOrTf = (q, pickedKey) => {
    if (sessionAnswers[q.id]?.locked) return;
    if (q.uncertain || !q.answer) {
      // 存疑题：记录已查看，不判对错
      setSessionAnswers((prev) => ({
        ...prev,
        [q.id]: { chosen: pickedKey, locked: true, isCorrect: null },
      }));
      return;
    }
    const isRight = String(pickedKey).trim().toUpperCase() === String(q.answer).trim().toUpperCase();
    commitAnswer(q, pickedKey, isRight);
  };

  const handleToggleMulti = (key) => {
    if (!activeQ || sessionAnswers[activeQ.id]?.locked) return;
    setMultiDraft((prev) => (prev.includes(key) ? prev.filter((x) => x !== key) : [...prev, key]));
  };

  const handleSubmitMulti = (q) => {
    if (sessionAnswers[q.id]?.locked || !multiDraft.length) return;
    const pickedSorted = [...multiDraft].sort();
    if (q.uncertain || !q.answer) {
      setSessionAnswers((prev) => ({
        ...prev,
        [q.id]: { chosen: pickedSorted, locked: true, isCorrect: null },
      }));
      return;
    }
    const targetSorted = normalizeMultiAns(q.answer);
    const isRight = pickedSorted.join('') === targetSorted.join('');
    commitAnswer(q, pickedSorted, isRight);
  };

  const goNextQuestion = () => {
    setMultiDraft([]);
    if (curIdx + 1 < deck.length) {
      setCurIdx((i) => i + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setSubMode('summary');
    }
  };

  const goPrevQuestion = () => {
    setMultiDraft([]);
    if (curIdx > 0) setCurIdx((i) => i - 1);
  };

  const sessionStats = useMemo(() => {
    const vals = Object.values(sessionAnswers);
    const graded = vals.filter((v) => typeof v.isCorrect === 'boolean');
    const right = graded.filter((v) => v.isCorrect).length;
    const wrong = graded.filter((v) => !v.isCorrect).length;
    return { answered: vals.length, graded: graded.length, right, wrong };
  }, [sessionAnswers]);

  return (
    <div className="lib-panel" id="libQuestionBankPanel">
      {/* 顶部模式切换子栏 */}
      <div className="lib-subnav" role="tablist" aria-label="题库子功能">
        <button
          type="button"
          id="libBankTab-setup"
          role="tab"
          aria-selected={subMode === 'setup' || subMode === 'playing' || subMode === 'summary'}
          className={`lib-subnav-btn ${subMode === 'setup' || subMode === 'playing' || subMode === 'summary' ? 'is-active' : ''}`}
          onClick={() => setSubMode('setup')}
        >
          <SlidersHorizontal size={14} strokeWidth={1.75} />
          <span>自选刷题</span>
        </button>
        <button
          type="button"
          id="libBankTab-wrongbook"
          role="tab"
          aria-selected={subMode === 'wrongbook'}
          className={`lib-subnav-btn ${subMode === 'wrongbook' ? 'is-active' : ''}`}
          onClick={() => setSubMode('wrongbook')}
        >
          <AlertCircle size={14} strokeWidth={1.75} />
          <span>题库错题本</span>
          <span className="lib-mini-badge num-tab">{stats.wrongBookCount}</span>
        </button>
        <button
          type="button"
          id="libBankTab-search"
          role="tab"
          aria-selected={subMode === 'search'}
          className={`lib-subnav-btn ${subMode === 'search' ? 'is-active' : ''}`}
          onClick={() => setSubMode('search')}
        >
          <Search size={14} strokeWidth={1.75} />
          <span>搜题直达</span>
        </button>
      </div>

      {/* 1. 选题配置面板 */}
      {subMode === 'setup' && (
        <div className="lib-stack">
          <div className="u-card lib-stats-strip">
            <div className="lib-stat-cell">
              <span className="lib-stat-label">前五章收录</span>
              <strong className="lib-stat-val num-tab">{LIBRARY_META.totalQuestions} 题</strong>
            </div>
            <div className="lib-stat-cell">
              <span className="lib-stat-label">已刷题数</span>
              <strong className="lib-stat-val num-tab">{stats.totalAttempted}</strong>
            </div>
            <div className="lib-stat-cell">
              <span className="lib-stat-label">正确率</span>
              <strong className="lib-stat-val num-tab">{stats.accuracy}%</strong>
            </div>
            <div className="lib-stat-cell">
              <span className="lib-stat-label">待消错题</span>
              <strong className="lib-stat-val is-warn num-tab">{stats.wrongBookCount}</strong>
            </div>
          </div>

          <section className="u-card lib-filter-card">
            <div className="lib-filter-block">
              <div className="lib-filter-head">
                <span className="lib-filter-title">按章节筛选（不选默认全五章）</span>
                {filter.chapterIds.length > 0 && (
                  <button
                    type="button"
                    className="lib-clear-link"
                    onClick={() => setFilterField('chapterIds', [])}
                  >
                    清空
                  </button>
                )}
              </div>
              <div className="lib-chip-wrap">
                {LIBRARY_CHAPTERS.map((ch) => {
                  const active = filter.chapterIds.includes(ch.id);
                  const cnt = LIBRARY_META.questionsByChapter?.[ch.id] || 0;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      id={`libBankCh-${ch.id}`}
                      className={`lib-chip ${active ? 'is-active' : ''}`}
                      onClick={() => toggleFilterArr('chapterIds', ch.id)}
                    >
                      <span>{ch.short}</span>
                      <span className="lib-chip-num num-tab">{cnt}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lib-filter-block">
              <div className="lib-filter-head">
                <span className="lib-filter-title">按题型（不选默认混合）</span>
              </div>
              <div className="lib-chip-wrap">
                {TYPE_OPTIONS.map((t) => {
                  const active = filter.types.includes(t.id);
                  const cnt = LIBRARY_META.questionsByType?.[t.id] || 0;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      className={`lib-chip ${active ? 'is-active' : ''}`}
                      onClick={() => toggleFilterArr('types', t.id)}
                    >
                      <span>{t.label}</span>
                      <span className="lib-chip-num num-tab">{cnt}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lib-filter-row-2">
              <div className="lib-filter-block">
                <span className="lib-filter-title">按难度</span>
                <div className="lib-chip-wrap">
                  {DIFF_OPTIONS.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      className={`lib-chip ${filter.difficulties.includes(d.id) ? 'is-active' : ''}`}
                      onClick={() => toggleFilterArr('difficulties', d.id)}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="lib-filter-block">
                <span className="lib-filter-title">题量与顺序</span>
                <div className="lib-chip-wrap">
                  {COUNT_OPTIONS.map((c) => (
                    <button
                      key={String(c.id)}
                      type="button"
                      className={`lib-chip ${filter.count === c.id ? 'is-active' : ''}`}
                      onClick={() => setFilterField('count', c.id)}
                    >
                      {c.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    className={`lib-chip ${filter.order === 'random' ? 'is-active' : ''}`}
                    onClick={() =>
                      setFilterField('order', filter.order === 'random' ? 'sequential' : 'random')
                    }
                  >
                    <Shuffle size={14} strokeWidth={1.75} />
                    <span>{filter.order === 'random' ? '随机抽题' : '顺序刷题'}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="lib-start-bar">
              <div className="lib-start-info">
                <span>
                  当前范围约 <strong className="num-tab">{estimatedCount}</strong> 题
                  {LIBRARY_META.uncertainQuestions > 0 && (
                    <span className="lib-muted-note">
                      （含 {LIBRARY_META.uncertainQuestions} 道原卷缺/存疑答案标注题，不编答案）
                    </span>
                  )}
                </span>
              </div>
              <div className="lib-start-actions">
                <button
                  type="button"
                  id="btnStartLibQuiz"
                  className="lib-primary-btn"
                  disabled={loading}
                  onClick={() => startQuiz({ wrongOnly: false })}
                >
                  <Play size={16} fill="currentColor" strokeWidth={1.75} />
                  <span>{loading ? '正在按章加载题库…' : '立即开始刷题'}</span>
                </button>
                {stats.wrongBookCount > 0 && (
                  <button
                    type="button"
                    className="lib-ghost-btn"
                    disabled={loading}
                    onClick={() => startQuiz({ wrongOnly: true })}
                  >
                    <Flame size={16} strokeWidth={1.75} />
                    <span>只刷错题（{stats.wrongBookCount}）</span>
                  </button>
                )}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* 2. 一题一屏刷题中 */}
      {subMode === 'playing' && activeQ && (
        <div className="lib-quiz-play" id="libQuizPlaying">
          {/* 顶部进度区：标签与进度条严格分行，零重叠 */}
          <div className="u-card lib-play-topbar">
            <div className="lib-play-top-row">
              <div className="lib-play-tags">
                <span className="lib-tag is-ch">{CH_LABEL_MAP[activeQ.chapterId] || activeQ.chapterId}</span>
                <span className="lib-tag is-type">{TYPE_LABEL_MAP[activeQ.type] || activeQ.type}</span>
                <span className="lib-tag is-diff">{DIFF_LABEL_MAP[activeQ.difficulty] || '基础'}</span>
                {isWrongSession && <span className="lib-tag is-warn">错题重刷</span>}
              </div>
              <span className="lib-play-counter num-tab">
                第 {curIdx + 1} / {deck.length} 题
              </span>
            </div>

            <div className="lib-play-metrics">
              <span>已答 {sessionStats.answered}</span>
              <span className="is-ok">答对 {sessionStats.right}</span>
              <span className="is-bad">答错 {sessionStats.wrong}</span>
              <button
                type="button"
                className="lib-clear-link"
                onClick={() => setSubMode('setup')}
              >
                返回选题
              </button>
            </div>

            <div className="lib-progress-track">
              <div
                className="lib-progress-fill"
                style={{ transform: `scaleX(${(curIdx + 1) / Math.max(1, deck.length)})` }}
              />
            </div>
          </div>

          {/* 题卡正文 */}
          <article className="u-card lib-question-card" id={`libQCard-${activeQ.id}`}>
            <div className="lib-q-source-line">
              <span>来源：{activeQ.source}</span>
              {(() => {
                const qPri = getLibraryQuestionPriority(activeQ);
                return qPri.lowPriority ? (
                  <span className="priority-low-badge">{qPri.reason}</span>
                ) : (
                  <span className={`priority-star-badge ${qPri.stars >= 5 ? 'is-top' : ''}`}>
                    {renderStarsText(qPri.stars)}
                  </span>
                );
              })()}
              {activeQ.uncertain && (
                <span className="lib-uncertain-badge">
                  <AlertTriangle size={14} strokeWidth={1.75} />
                  <span>答案待核对</span>
                </span>
              )}
            </div>

            <div
              className="lib-q-stem"
              dangerouslySetInnerHTML={chemHtml(activeQ.stem)}
            />

            {activeQ.uncertain && (
              <div className="lib-uncertain-banner">
                <AlertTriangle size={16} strokeWidth={1.75} />
                <div>
                  <strong>不编造答案提示：</strong>
                  <span>{activeQ.uncertainReason || '原扫描件该题未附明确参考答案或关键数值模糊，请结合课本/老师重点自行核对。'}</span>
                </div>
              </div>
            )}

            {/* 单选 / 判断 */}
            {(activeQ.type === 'single' || activeQ.type === 'tf') && (
              <div className="lib-options-list">
                {(activeQ.type === 'tf' ? ['正确', '错误'] : activeQ.options || []).map((opt, idx) => {
                  const key = activeQ.type === 'tf' ? opt : extractOptionKey(opt, idx);
                  const locked = Boolean(activeAns?.locked);
                  const isPicked = locked && activeAns?.chosen === key;
                  const isCorrectOpt =
                    locked &&
                    !activeQ.uncertain &&
                    String(activeQ.answer).trim().toUpperCase() === String(key).trim().toUpperCase();
                  let cls = 'lib-opt-btn';
                  if (locked) {
                    cls += ' is-locked';
                    if (isCorrectOpt) cls += ' is-correct';
                    else if (isPicked && !isCorrectOpt) cls += ' is-wrong';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={locked}
                      className={cls}
                      onClick={() => handlePickSingleOrTf(activeQ, key)}
                    >
                      <span
                        className="lib-opt-text"
                        dangerouslySetInnerHTML={chemHtml(opt)}
                      />
                      {locked && isCorrectOpt && (
                        <CheckCircle2 size={18} className="lib-opt-icon is-ok" strokeWidth={1.75} />
                      )}
                      {locked && isPicked && !isCorrectOpt && (
                        <XCircle size={18} className="lib-opt-icon is-bad" strokeWidth={1.75} />
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* 多选题 */}
            {activeQ.type === 'multi' && (
              <div className="lib-options-list">
                {(activeQ.options || []).map((opt, idx) => {
                  const key = extractOptionKey(opt, idx);
                  const locked = Boolean(activeAns?.locked);
                  const pickedSet = new Set(locked ? activeAns.chosen || [] : multiDraft);
                  const ansSet = new Set(normalizeMultiAns(activeQ.answer));
                  const isPicked = pickedSet.has(key);
                  const isCorrectOpt = locked && !activeQ.uncertain && ansSet.has(key);
                  let cls = 'lib-opt-btn';
                  if (!locked && isPicked) cls += ' is-selected';
                  if (locked) {
                    cls += ' is-locked';
                    if (isCorrectOpt) cls += ' is-correct';
                    else if (isPicked && !isCorrectOpt) cls += ' is-wrong';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={locked}
                      className={cls}
                      onClick={() => handleToggleMulti(key)}
                    >
                      <span className="lib-opt-text" dangerouslySetInnerHTML={chemHtml(opt)} />
                      {locked && isCorrectOpt && <CheckCircle2 size={18} className="lib-opt-icon is-ok" strokeWidth={1.75} />}
                      {locked && isPicked && !isCorrectOpt && <XCircle size={18} className="lib-opt-icon is-bad" strokeWidth={1.75} />}
                    </button>
                  );
                })}
                {!activeAns?.locked && (
                  <button
                    type="button"
                    className="lib-primary-btn"
                    disabled={!multiDraft.length}
                    onClick={() => handleSubmitMulti(activeQ)}
                  >
                    <Check size={16} strokeWidth={1.75} />
                    <span>提交多选答案（已选 {multiDraft.sort().join('') || '无'}）</span>
                  </button>
                )}
              </div>
            )}

            {/* 填空 / 计算 / 简答题：先想再看参考答案 + 自评 */}
            {(activeQ.type === 'fill' || activeQ.type === 'calc') && (
              <div className="lib-open-area">
                {!revealedOpen[activeQ.id] ? (
                  <button
                    type="button"
                    className="lib-primary-btn"
                    onClick={() => setRevealedOpen((p) => ({ ...p, [activeQ.id]: true }))}
                  >
                    <Eye size={16} strokeWidth={1.75} />
                    <span>查看参考答案与解析</span>
                  </button>
                ) : (
                  <div className="lib-open-reveal">
                    {!activeQ.uncertain && activeQ.answer && (
                      <div className="lib-open-ans-box">
                        <span className="lib-open-ans-label">参考答案</span>
                        <div dangerouslySetInnerHTML={chemHtml(String(activeQ.answer))} />
                      </div>
                    )}
                    {!activeAns?.locked && !activeQ.uncertain && (
                      <div className="lib-self-grade-row">
                        <button
                          type="button"
                          className="lib-grade-btn is-ok"
                          onClick={() => commitAnswer(activeQ, 'self_right', true)}
                        >
                          <Check size={16} strokeWidth={1.75} />
                          <span>我做对了</span>
                        </button>
                        <button
                          type="button"
                          className="lib-grade-btn is-bad"
                          onClick={() => commitAnswer(activeQ, 'self_wrong', false)}
                        >
                          <X size={16} strokeWidth={1.75} />
                          <span>做错/不会（进错题本）</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* 解析滑出区 */}
            {(activeAns?.locked || revealedOpen[activeQ.id]) && (
              <div className="lib-explain-box" id="libQuizExplain">
                <div className="lib-explain-head">
                  {activeAns?.isCorrect === true && (
                    <span className="lib-verdict is-ok">
                      <CheckCircle2 size={16} strokeWidth={1.75} /> 回答正确
                    </span>
                  )}
                  {activeAns?.isCorrect === false && (
                    <span className="lib-verdict is-bad">
                      <XCircle size={16} strokeWidth={1.75} /> 回答错误 · 已自动加入错题本
                    </span>
                  )}
                  {!activeQ.uncertain &&
                    activeQ.answer &&
                    activeQ.type !== 'fill' &&
                    activeQ.type !== 'calc' && (
                      <span
                        className="lib-ans-pill"
                        dangerouslySetInnerHTML={chemHtml(
                          `参考答案：${Array.isArray(activeQ.answer) ? activeQ.answer.join('') : activeQ.answer}`
                        )}
                      />
                    )}
                </div>
                {activeQ.explain && (
                  <p className="lib-explain-body" dangerouslySetInnerHTML={chemHtml(activeQ.explain)} />
                )}
              </div>
            )}

            {/* 站内打通：概念卡 + B站讲解 + 老师重点 */}
            <div className="lib-q-links-row">
              {activeQ.sectionId && (
                <button
                  type="button"
                  className="lib-link-btn"
                  onClick={() =>
                    onJumpConcept?.(activeQ.chapterId, activeQ.sectionId, activeQ.conceptId)
                  }
                >
                  <BookOpen size={14} strokeWidth={1.75} />
                  <span>看概念卡与 B 站讲解</span>
                </button>
              )}
              <button
                type="button"
                className="lib-link-btn"
                onClick={() => onJumpTeacher?.(activeQ.chapterId)}
              >
                <Sparkles size={14} strokeWidth={1.75} />
                <span>看老师重点</span>
              </button>
            </div>

            {/* 切题底栏 */}
            <div className="lib-play-footer">
              <button
                type="button"
                className="lib-ghost-btn"
                disabled={curIdx === 0}
                onClick={goPrevQuestion}
              >
                <ChevronLeft size={16} strokeWidth={1.75} />
                <span>上一题</span>
              </button>
              <button type="button" className="lib-primary-btn" onClick={goNextQuestion}>
                <span>{curIdx + 1 >= deck.length ? '查看本轮成绩' : '下一题'}</span>
                <ChevronRight size={16} strokeWidth={1.75} />
              </button>
            </div>
          </article>
        </div>
      )}

      {/* 3. 本轮结算 */}
      {subMode === 'summary' && (
        <section className="u-card lib-summary-card">
          <Sparkles size={24} className="lib-summary-icon" strokeWidth={1.75} />
          <h3 className="t-h2">本轮刷题完成</h3>
          <p className="t-sub">
            共刷 {deck.length} 题 · 答对 {sessionStats.right} 题 · 答错 {sessionStats.wrong} 题
            {sessionStats.graded > 0
              ? `（正确率 ${Math.round((sessionStats.right / sessionStats.graded) * 100)}%）`
              : ''}
          </p>
          <div className="lib-start-actions">
            <button
              type="button"
              className="lib-primary-btn"
              onClick={() => startQuiz({ wrongOnly: false })}
            >
              <RotateCcw size={16} strokeWidth={1.75} />
              <span>再来一轮</span>
            </button>
            {stats.wrongBookCount > 0 && (
              <button
                type="button"
                className="lib-ghost-btn"
                onClick={() => setSubMode('wrongbook')}
              >
                <AlertCircle size={16} strokeWidth={1.75} />
                <span>去错题本复盘（{stats.wrongBookCount}）</span>
              </button>
            )}
            <button type="button" className="lib-ghost-btn" onClick={() => setSubMode('setup')}>
              返回选题
            </button>
          </div>
        </section>
      )}

      {/* 4. 题库错题本 */}
      {subMode === 'wrongbook' && (
        <div className="lib-stack">
          <div className="u-card lib-wrong-hero">
            <div>
              <h3 className="t-h3">题库错题本（{wrongQuestionsList.length} 题）</h3>
              <p className="t-body-sm">
                刷题答错自动收录，连续答对 2 次自动移出；同时已同步进入 FSRS 记忆复习队列。
              </p>
            </div>
            {wrongQuestionsList.length > 0 && (
              <button
                type="button"
                className="lib-primary-btn"
                onClick={() => startQuiz({ wrongOnly: true })}
              >
                <Play size={16} fill="currentColor" strokeWidth={1.75} />
                <span>只刷这 {wrongQuestionsList.length} 道错题</span>
              </button>
            )}
          </div>

          {loading ? (
            <div className="lazy-view-loader">正在按需加载错题详情…</div>
          ) : wrongQuestionsList.length === 0 ? (
            <div className="u-card sym-empty-state">
              <CheckCircle2 size={24} strokeWidth={1.75} />
              <p>当前题库错题本已清空。</p>
            </div>
          ) : (
            <div className="lib-search-results">
              {wrongQuestionsList.map((q) => {
                const rec = records[q.id] || {};
                return (
                  <article key={q.id} className="u-card lib-search-card">
                    <div className="lib-play-tags">
                      <span className="lib-tag is-ch">{CH_LABEL_MAP[q.chapterId]}</span>
                      <span className="lib-tag is-type">{TYPE_LABEL_MAP[q.type]}</span>
                      <span className="lib-tag is-warn">
                        已错 {rec.wrongCount || 1} 次 · 连对 {rec.rightStreak || 0}/2
                      </span>
                    </div>
                    <div className="lib-q-stem-sm" dangerouslySetInnerHTML={chemHtml(q.stem)} />
                    {!q.uncertain && q.answer && (
                      <div className="lib-search-ans">
                        <strong>参考答案：</strong>
                        <span
                          dangerouslySetInnerHTML={chemHtml(
                            Array.isArray(q.answer) ? q.answer.join('') : String(q.answer)
                          )}
                        />
                      </div>
                    )}
                    {q.explain && (
                      <p className="lib-search-exp" dangerouslySetInnerHTML={chemHtml(q.explain)} />
                    )}
                    <div className="lib-q-links-row">
                      {q.sectionId && (
                        <button
                          type="button"
                          className="lib-link-btn"
                          onClick={() => onJumpConcept?.(q.chapterId, q.sectionId, q.conceptId)}
                        >
                          <BookOpen size={14} strokeWidth={1.75} />
                          <span>看讲解与 B 站视频</span>
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 5. 关键词搜题直达 */}
      {subMode === 'search' && (
        <div className="lib-stack">
          <div className="u-card lib-search-bar-card">
            <div className="lib-search-bar">
              <Search size={16} className="lib-search-icon" strokeWidth={1.75} />
              <input
                type="search"
                id="libBankSearchInput"
                className="lib-search-input"
                value={rawQuery}
                onChange={(e) => handleQueryInput(e.target.value)}
                placeholder="搜题干关键词：渗透压、杂化、量子数、盖斯定律、能斯特、缓冲…"
              />
              {rawQuery && (
                <button
                  type="button"
                  className="lib-search-clear"
                  onClick={() => {
                    setRawQuery('');
                    setQuery('');
                  }}
                >
                  <X size={14} strokeWidth={1.75} />
                </button>
              )}
            </div>
            <p className="t-caption" style={{ marginTop: 8 }}>
              {loading
                ? '正在构建全库搜题索引…'
                : `已索引 ${allQuestions?.length || 0} 题，匹配 ${searchHits.length} 题（200ms 防抖）`}
            </p>
          </div>

          <div className="lib-search-results">
            {searchHits.map((q) => {
              const isExpanded = searchOpenQId === q.id;
              return (
                <article key={q.id} className="u-card lib-search-card">
                  <div className="lib-play-top-row">
                    <div className="lib-play-tags">
                      <span className="lib-tag is-ch">{CH_LABEL_MAP[q.chapterId]}</span>
                      <span className="lib-tag is-type">{TYPE_LABEL_MAP[q.type]}</span>
                      {q.uncertain && <span className="lib-tag is-warn">答案待核对</span>}
                    </div>
                    <span className="t-caption">{q.source}</span>
                  </div>
                  <div className="lib-q-stem-sm" dangerouslySetInnerHTML={chemHtml(q.stem)} />
                  {q.options?.length > 0 && (
                    <div className="lib-search-opts">
                      {q.options.map((op, i) => (
                        <span key={i} className="lib-search-opt-item" dangerouslySetInnerHTML={chemHtml(op)} />
                      ))}
                    </div>
                  )}
                  <div className="lib-q-links-row">
                    <button
                      type="button"
                      className="lib-link-btn is-primary"
                      onClick={() => setSearchOpenQId(isExpanded ? null : q.id)}
                    >
                      <Eye size={14} strokeWidth={1.75} />
                      <span>{isExpanded ? '收起答案解析' : '查看答案解析'}</span>
                    </button>
                    {q.sectionId && (
                      <button
                        type="button"
                        className="lib-link-btn"
                        onClick={() => onJumpConcept?.(q.chapterId, q.sectionId, q.conceptId)}
                      >
                        <BookOpen size={14} strokeWidth={1.75} />
                        <span>看概念卡 & B 站讲解</span>
                      </button>
                    )}
                    <button
                      type="button"
                      className="lib-link-btn"
                      onClick={() => {
                        setDeck([q]);
                        setCurIdx(0);
                        setSessionAnswers({});
                        setMultiDraft([]);
                        setRevealedOpen({});
                        setIsWrongSession(false);
                        setSubMode('playing');
                      }}
                    >
                      <span>单题练习</span>
                      <ArrowRight size={14} strokeWidth={1.75} />
                    </button>
                  </div>
                  {isExpanded && (
                    <div className="lib-explain-box" style={{ marginTop: 8 }}>
                      {q.uncertain ? (
                        <p className="lib-explain-body">
                          <strong>待核对：</strong>
                          {q.uncertainReason || '原卷未附明确答案，不编造答案。'}
                        </p>
                      ) : (
                        <>
                          {q.answer && (
                            <div className="lib-search-ans">
                              <strong>参考答案：</strong>
                              <span
                                dangerouslySetInnerHTML={chemHtml(
                                  Array.isArray(q.answer) ? q.answer.join('') : String(q.answer)
                                )}
                              />
                            </div>
                          )}
                          {q.explain && (
                            <p className="lib-explain-body" dangerouslySetInnerHTML={chemHtml(q.explain)} />
                          )}
                        </>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
