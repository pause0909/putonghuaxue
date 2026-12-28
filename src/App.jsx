import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Atom,
  BookOpen,
  Brain,
  Calculator,
  Check,
  Database,
  Flame,
  FlaskConical,
  GraduationCap,
  Layers,
  Play,
  Target,
} from 'lucide-react';
import { courseSummary, getCachedChapter, loadAllChapters, loadChapter } from './data/courseLoader';
import { getSectionVideoList } from './data/biliVideos';
import {
  clearStoredState,
  createDefaultState,
  getMastery,
  isExampleDone,
  loadInitialState,
  normalizeChoice,
  saveStateNow,
} from './utils/storage';
import {
  applyMemoryReview,
  clearMemoryState,
  createDefaultMemoryState,
  enqueueWrongCard,
  getMemorySummary,
  loadMemoryState,
  markConceptCardPracticed,
  saveMemoryState,
} from './memory/memoryStore';
import {
  clearToolsState,
  createDefaultToolsState,
  loadToolsState,
  saveToolsState,
} from './components/tools/toolsStorage';
import { clearVideoProgress } from './utils/biliProgress';
import { applyTheme, loadSavedTheme, THEME_META } from './utils/theme';
import AuroraBackground from './components/reactbits/AuroraBackground';
import {
  AccordionItem,
  BackToTop,
  ChapterBar,
  ElasticTabs,
  KeyPressButton,
  Odometer,
  TiltCard,
  ToastStack,
} from './components/dawnui';
import TopNav from './components/TopNav';
import BottomNav from './components/BottomNav';
import FullScreenSearch from './components/FullScreenSearch';
import ToolsHubView from './components/ToolsHubView';
import Drawer from './components/Drawer';
import CalculatorLauncher from './components/tools/CalculatorLauncher';
import { ChemText, stripChemToPlain } from './utils/katex';
import SplashIntro from './components/SplashIntro';

// 所有非首屏重模块均按需懒加载，保证手机微信首屏秒开
const Mol3DLab = lazy(() => import('./components/mol3d/Mol3DLab'));
const TocStage = lazy(() => import('./components/TocStage'));
const ExamplesStage = lazy(() => import('./components/ExamplesStage'));
const ExercisesStage = lazy(() => import('./components/ExercisesStage'));
const QuizMode = lazy(() => import('./components/QuizMode'));
const WrongBookView = lazy(() => import('./components/WrongBookView'));
const AppendixSearchView = lazy(() => import('./components/tools/AppendixSearchView'));
const MemoryReviewView = lazy(() => import('./memory/MemoryReviewView'));

function ViewFallback({ text = '正在按需加载模块…' }) {
  return <div className="lazy-view-loader">{text}</div>;
}

function describeLastStudy(state, summaryList) {
  const ls = state.lastStudy;
  if (!ls || !ls.view || ls.view === 'home') return null;
  if (ls.view === 'chapter') {
    const ch = summaryList.find((c) => c.id === ls.chapterId) || summaryList[0];
    if (!ch) return null;
    if (ls.expandKey === '__examples__') {
      return {
        title: `${ch.title} · 典型母题带做`,
        detail: '继续上次展开的母题与换数变式',
      };
    }
    const sec = ls.expandKey ? ch.tocSections.find((s) => s.id === ls.expandKey) : null;
    if (sec) {
      return {
        title: `${ch.title} · ${sec.code} ${sec.title}`,
        detail:
          ls.sectionTab === 'exercises'
            ? '继续上次本节习题与解析（自动定位到上次滚动处）'
            : '继续上次本节概念与公式批注（自动定位到上次滚动处）',
      };
    }
    return {
      title: `${ch.title} · 章节子目录`,
      detail: '继续浏览该章小节目录',
    };
  }
  if (ls.view === 'memory') {
    return { title: 'FSRS 记忆与主动回忆', detail: '继续今日待复习队列与口诀巩固' };
  }
  if (ls.view === 'quiz') {
    const qs = state.quizSession;
    if (qs && qs.phase === 'playing' && qs.total > 0) {
      return {
        title: `一题一屏刷题 · 第 ${(qs.currentIdx || 0) + 1} / ${qs.total} 题`,
        detail: `已答 ${qs.answeredCount || 0} 题 · 答对 ${qs.correctCount || 0} 题（绿/红标记已保留）`,
      };
    }
    if (qs && qs.phase === 'summary' && qs.total > 0) {
      return {
        title: `一题一屏刷题 · 本轮已完成（${qs.correctCount || 0}/${qs.total}）`,
        detail: '回到本轮得分总结与错题回顾',
      };
    }
    return { title: '一题一屏刷题模式', detail: '继续上次的刷题配置' };
  }
  if (ls.view === 'wrongbook') {
    return { title: '错题本与卡壳题复盘', detail: '继续上次的错题回顾' };
  }
  if (ls.view === 'mol3d') {
    return { title: '3D 分子实验室', detail: '继续观察 7 种 VSEPR 分子构型' };
  }
  if (ls.view === 'appendix') {
    return { title: '化学附录数据速查', detail: '继续检索标准电极电势、平衡常数与热力学数据' };
  }
  if (ls.view === 'tools') {
    return { title: '学习工具箱', detail: '继续使用附录速查、计算器与 3D 实验工具' };
  }
  return null;
}

export default function App() {
  const [state, setState] = useState(() => loadInitialState(courseSummary));
  const [memoryState, setMemoryState] = useState(() => loadMemoryState());
  const [historyStack, setHistoryStack] = useState([]);
  const [quizInit, setQuizInit] = useState({ chapterId: null, mode: 'objective' });
  const [quizKey, setQuizKey] = useState(0);
  const [drawerMode, setDrawerMode] = useState(null);
  const [highlightedSecId, setHighlightedSecId] = useState(null);
  const [highlightedConceptId, setHighlightedConceptId] = useState(null);
  const [practiceReturn, setPracticeReturn] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [toolsState, setToolsState] = useState(() => loadToolsState());
  const [calcCommand, setCalcCommand] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [focusAppendixId, setFocusAppendixId] = useState(null);
  const [theme, setTheme] = useState(() => loadSavedTheme());

  useEffect(() => {
    applyTheme(theme, { animate: false });
  }, []); // sync initial DOM attribute & theme-color once on mount

  const openFullSearch = useCallback(() => {
    window.dispatchEvent(new Event('app:dismiss-splash'));
    setSearchOpen(true);
  }, []);

  // 全局 `/` 快捷键直接打开全屏搜索（不阻塞、立即收起启动层）
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const tag = (document.activeElement?.tagName || '').toLowerCase();
        if (tag !== 'input' && tag !== 'textarea' && !document.activeElement?.isContentEditable) {
          e.preventDefault();
          openFullSearch();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openFullSearch]);

  // 按需加载的章节数据缓存状态（首屏为 null，零 684KB 加载开销）
  const [loadedChapter, setLoadedChapter] = useState(() => getCachedChapter(state.chapterId));
  const [allChapters, setAllChapters] = useState(null);

  const updateToolsState = useCallback((patch) => {
    setToolsState((prev) => {
      const next = typeof patch === 'function' ? patch(prev) : { ...prev, ...patch };
      saveToolsState(next);
      return next;
    });
  }, []);

  const view = state.view || 'home';
  const expandedByChapter = state.expandedByChapter || {};
  const sectionTab = state.sectionTab || 'notes';

  const setView = useCallback((next) => {
    setState((prev) => ({
      ...prev,
      view: typeof next === 'function' ? next(prev.view || 'home') : next,
    }));
  }, []);

  const setExpandedByChapter = useCallback((updater) => {
    setState((prev) => {
      const cur = prev.expandedByChapter || {};
      const nextMap = typeof updater === 'function' ? updater(cur) : updater;
      return { ...prev, expandedByChapter: nextMap };
    });
  }, []);

  const setSectionTab = useCallback((nextTab) => {
    setState((prev) => ({
      ...prev,
      sectionTab: typeof nextTab === 'function' ? nextTab(prev.sectionTab || 'notes') : nextTab,
    }));
  }, []);

  const scrollMemoryRef = useRef({ ...(state.scrollByView || {}) });
  const stateRef = useRef(state);
  const toastIdRef = useRef(0);

  const pushToast = useCallback((text, tone = 'info') => {
    const id = ++toastIdRef.current;
    setToasts((prev) => [{ id, text, tone }, ...prev].slice(0, 4));
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  }, []);

  const themeRef = useRef(theme);
  themeRef.current = theme;

  const handleChangeTheme = useCallback(
    (nextTheme) => {
      const applied = applyTheme(nextTheme, { animate: true });
      if (themeRef.current !== applied) {
        themeRef.current = applied;
        setTheme(applied);
        pushToast(`已切换为「${THEME_META[applied].label}」主题`, 'info');
      }
    },
    [pushToast]
  );

  const chapterSummary = useMemo(
    () => courseSummary.find((c) => c.id === state.chapterId) || courseSummary[0],
    [state.chapterId]
  );

  // 仅当进入章节视图或打开附录抽屉时按需加载当前单章 JSON
  useEffect(() => {
    if (view !== 'chapter' && drawerMode !== 'appendix') return undefined;
    let cancelled = false;
    const cached = getCachedChapter(state.chapterId);
    if (cached) {
      setLoadedChapter(cached);
      return undefined;
    }
    setLoadedChapter(null);
    loadChapter(state.chapterId).then((ch) => {
      if (!cancelled) setLoadedChapter(ch);
    });
    return () => {
      cancelled = true;
    };
  }, [view, state.chapterId, drawerMode]);

  // 仅当进入刷题、错题本或主动触发全站搜索时加载全量章节数据
  const ensureAllChapters = useCallback(() => {
    if (allChapters) return;
    loadAllChapters().then((list) => setAllChapters(list));
  }, [allChapters]);

  useEffect(() => {
    if (view === 'quiz' || view === 'wrongbook') {
      ensureAllChapters();
    }
  }, [view, ensureAllChapters]);

  const chapter = loadedChapter && loadedChapter.id === state.chapterId ? loadedChapter : null;
  const currentViewKey = view === 'chapter' ? `chapter:${state.chapterId}` : view;

  // Keep latestStudy synced whenever user is in a non-home study view, and persist immediately
  useEffect(() => {
    let nextToSave = state;
    if (view !== 'home') {
      const curExpand = state.expandedByChapter?.[state.chapterId] ?? null;
      const curScroll = Math.round(
        scrollMemoryRef.current[currentViewKey] ?? state.scrollByView?.[currentViewKey] ?? 0
      );
      const prevLs = state.lastStudy;
      const changed =
        !prevLs ||
        prevLs.view !== view ||
        prevLs.chapterId !== state.chapterId ||
        prevLs.expandKey !== curExpand ||
        prevLs.sectionTab !== sectionTab;
      if (changed) {
        const updatedLs = {
          view,
          chapterId: state.chapterId,
          expandKey: curExpand,
          sectionTab,
          scrollY: curScroll,
          updatedAt: Date.now(),
        };
        nextToSave = { ...state, lastStudy: updatedLs };
        stateRef.current = nextToSave;
        saveStateNow(nextToSave);
        setState((prev) => ({ ...prev, lastStudy: updatedLs }));
        return;
      }
    }
    stateRef.current = nextToSave;
    saveStateNow(nextToSave);
  }, [state, view, sectionTab, currentViewKey]);

  // Auto-save scroll position continuously + synchronously on tab close / mobile suspend
  useEffect(() => {
    let timer = null;
    const flushScroll = () => {
      const y = Math.max(0, Math.round(window.scrollY || 0));
      const cur = stateRef.current;
      const v = cur.view || 'home';
      const vKey = v === 'chapter' ? `chapter:${cur.chapterId}` : v;
      scrollMemoryRef.current[vKey] = y;
      const nextScrollByView = { ...(cur.scrollByView || {}), [vKey]: y };
      const nextLastStudy =
        v !== 'home' && cur.lastStudy
          ? { ...cur.lastStudy, scrollY: y, updatedAt: Date.now() }
          : cur.lastStudy;
      const nextState = {
        ...cur,
        scrollByView: nextScrollByView,
        lastStudy: nextLastStudy,
      };
      stateRef.current = nextState;
      saveStateNow(nextState);
    };

    const onScroll = () => {
      const y = Math.max(0, Math.round(window.scrollY || 0));
      const cur = stateRef.current;
      const v = cur.view || 'home';
      const vKey = v === 'chapter' ? `chapter:${cur.chapterId}` : v;
      scrollMemoryRef.current[vKey] = y;
      if (timer) clearTimeout(timer);
      timer = setTimeout(flushScroll, 150);
    };

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') flushScroll();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pagehide', flushScroll);
    window.addEventListener('beforeunload', flushScroll);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pagehide', flushScroll);
      window.removeEventListener('beforeunload', flushScroll);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  // Auto-restore saved scroll position on initial page load
  useEffect(() => {
    const cur = stateRef.current;
    const v = cur.view || 'home';
    const vKey = v === 'chapter' ? `chapter:${cur.chapterId}` : v;
    const targetY =
      (v !== 'home' && cur.lastStudy?.view === v ? cur.lastStudy.scrollY : null) ??
      cur.scrollByView?.[vKey] ??
      0;
    if (!targetY || targetY <= 0) return;

    let userInteracted = false;
    const cancelRestore = () => {
      userInteracted = true;
    };
    window.addEventListener('wheel', cancelRestore, { passive: true, once: true });
    window.addEventListener('touchstart', cancelRestore, { passive: true, once: true });
    window.addEventListener('pointerdown', cancelRestore, { passive: true, once: true });

    const applyScroll = () => {
      if (!userInteracted) {
        window.scrollTo({ top: targetY, behavior: 'auto' });
      }
    };
    const rafId = requestAnimationFrame(applyScroll);
    const t1 = setTimeout(applyScroll, 180);
    const t2 = setTimeout(applyScroll, 480);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('wheel', cancelRestore);
      window.removeEventListener('touchstart', cancelRestore);
      window.removeEventListener('pointerdown', cancelRestore);
    };
  }, []);

  const scrollToElementEventually = useCallback((elId) => {
    let attempts = 0;
    const tryScroll = () => {
      const el = document.getElementById(elId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (attempts < 12) {
        attempts += 1;
        setTimeout(tryScroll, 90);
      }
    };
    setTimeout(tryScroll, 80);
  }, []);

  const navigateTo = (nextView, opts = {}) => {
    const curY = Math.max(0, Math.round(window.scrollY || 0));
    scrollMemoryRef.current[currentViewKey] = curY;
    setHistoryStack((prev) => [...prev, { view, chapterId: state.chapterId, scrollY: curY }]);
    if (opts.quizInit) setQuizInit(opts.quizInit);
    if (opts.resetQuizSession) setQuizKey((k) => k + 1);
    if (!opts.keepPracticeReturn) setPracticeReturn(null);

    setState((prev) => {
      const nextCid = opts.chapterId || prev.chapterId;
      const nextExpanded =
        opts.expandKey !== undefined
          ? { ...(prev.expandedByChapter || {}), [nextCid]: opts.expandKey }
          : prev.expandedByChapter || {};
      const nextTab = opts.secTab || prev.sectionTab || 'notes';
      const nextScrollMap = { ...(prev.scrollByView || {}), [currentViewKey]: curY };
      const nextQuizSession = opts.resetQuizSession ? null : prev.quizSession;
      return {
        ...prev,
        view: nextView,
        chapterId: nextCid,
        expandedByChapter: nextExpanded,
        sectionTab: nextTab,
        scrollByView: nextScrollMap,
        quizSession: nextQuizSession,
      };
    });

    if (opts.scrollTargetId) {
      scrollToElementEventually(opts.scrollTargetId);
    } else if (typeof opts.restoreScrollY === 'number' && opts.restoreScrollY > 0) {
      const y = opts.restoreScrollY;
      requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'auto' }));
      setTimeout(() => window.scrollTo({ top: y, behavior: 'auto' }), 180);
    } else {
      requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'auto' }));
    }
  };

  const handleResumeLastStudy = () => {
    const ls = state.lastStudy;
    if (!ls || !ls.view || ls.view === 'home') return;
    navigateTo(ls.view, {
      chapterId: ls.chapterId,
      expandKey: ls.view === 'chapter' ? ls.expandKey : undefined,
      secTab: ls.view === 'chapter' ? ls.sectionTab : undefined,
      restoreScrollY: ls.scrollY || 0,
    });
  };

  const handleQuizSessionChange = useCallback((nextSession) => {
    setState((prev) => {
      if (JSON.stringify(prev.quizSession) === JSON.stringify(nextSession)) return prev;
      return { ...prev, quizSession: nextSession };
    });
  }, []);

  const handleResetAllProgress = () => {
    clearStoredState();
    clearToolsState();
    clearMemoryState();
    clearVideoProgress();
    scrollMemoryRef.current = {};
    setHistoryStack([]);
    setPracticeReturn(null);
    const fresh = createDefaultState(courseSummary);
    stateRef.current = fresh;
    setState(fresh);
    setToolsState(createDefaultToolsState());
    setMemoryState(createDefaultMemoryState());
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'auto' }));
  };

  const lastStudyInfo = useMemo(() => describeLastStudy(state, courseSummary), [state]);
  const memorySummary = useMemo(() => getMemorySummary(memoryState), [memoryState]);

  const navigateBack = () => {
    scrollMemoryRef.current[currentViewKey] = window.scrollY;
    setHistoryStack((prev) => {
      if (prev.length === 0) {
        setView('home');
        const y = scrollMemoryRef.current.home || 0;
        requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'auto' }));
        return [];
      }
      const last = prev[prev.length - 1];
      if (last.chapterId) {
        setState((s) => ({ ...s, chapterId: last.chapterId }));
      }
      setView(last.view);
      requestAnimationFrame(() => window.scrollTo({ top: last.scrollY ?? 0, behavior: 'auto' }));
      return prev.slice(0, -1);
    });
  };

  const jumpHome = () => {
    scrollMemoryRef.current[currentViewKey] = window.scrollY;
    setHistoryStack([]);
    setPracticeReturn(null);
    setView('home');
    const y = scrollMemoryRef.current.home || 0;
    requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'auto' }));
  };

  // 全用轻量 courseSummary 计算总览进度，首屏零重数据解析
  const { totals, wrongKeysSet, wrongBookCount, chapterSegments } = useMemo(() => {
    let totalEx = 0;
    let totalMastered = 0;
    let totalToc = 0;
    let totalTocDone = 0;
    let totalWorked = 0;
    let totalWorkedDone = 0;
    const wrongKeys = new Set();
    const wrongExSet = new Set();

    const segs = courseSummary.map((c) => {
      const m = c.exercises.filter((e) => getMastery(state, e.id) === 'mastered').length;
      totalEx += c.exercises.length;
      totalMastered += m;
      totalToc += c.tocSections.length;
      totalTocDone += c.tocSections.filter((s) => state.tocDone?.[s.id]).length;
      totalWorked += c.workedExamples.length;
      totalWorkedDone += c.workedExamples.filter((e) => isExampleDone(state, e)).length;

      c.exercises.forEach((ex) => {
        if (getMastery(state, ex.id) === 'stuck') wrongExSet.add(ex.id);
        if (ex.subAnswers && ex.subAnswers.length > 0) {
          ex.subAnswers.forEach((sub, idx) => {
            const key = `${ex.id}_${idx}`;
            const picked = state.subAnswers?.[key];
            if (picked === undefined || picked === null) return;
            if (Array.isArray(sub.answer)) {
              if (!picked.locked) return;
              const pArr = [...(picked.selected || [])].map(normalizeChoice).sort().join(',');
              const aArr = [...sub.answer].map(normalizeChoice).sort().join(',');
              if (pArr !== aArr) {
                wrongKeys.add(key);
                wrongExSet.add(ex.id);
              }
            } else if (normalizeChoice(picked) !== normalizeChoice(sub.answer)) {
              wrongKeys.add(key);
              wrongExSet.add(ex.id);
            }
          });
        }
      });

      return {
        id: c.id,
        label: c.title,
        ratio: c.exercises.length ? m / c.exercises.length : 0,
      };
    });

    return {
      totals: { totalEx, totalMastered, totalToc, totalTocDone, totalWorked, totalWorkedDone },
      wrongKeysSet: wrongKeys,
      wrongBookCount: wrongExSet.size,
      chapterSegments: segs,
    };
  }, [state]);

  // 自动将错题同步进独立 FSRS 记忆队列
  const pushWrongToMemory = useCallback((payload) => {
    setMemoryState((prev) => enqueueWrongCard(prev, payload));
  }, []);

  const handleMemoryReview = useCallback(
    (cardId, rating) => {
      setMemoryState((prev) => applyMemoryReview(prev, cardId, rating));
      if (rating === 3) pushToast('已安排更长间隔复习', 'ok');
      else if (rating === 1) pushToast('已重排明天重现，本轮稍后再测一次', 'info');
    },
    [pushToast]
  );

  const handleAddMemoryBatch = useCallback((n = 5) => {
    setMemoryState((prev) => {
      const next = { ...prev, dailyNewBonus: (prev.dailyNewBonus || 0) + n };
      saveMemoryState(next);
      return next;
    });
  }, []);

  const handleToggleToc = (secId) => {
    const nextVal = !state.tocDone?.[secId];
    setState((prev) => ({
      ...prev,
      tocDone: { ...prev.tocDone, [secId]: nextVal },
    }));
    pushToast(nextVal ? '已标记为吃透本节概念与公式' : '已取消本节标记', nextVal ? 'ok' : 'info');
  };

  const handleToggleConceptMastered = (conceptId) => {
    const nextVal = !state.conceptMastered?.[conceptId];
    setState((prev) => ({
      ...prev,
      conceptMastered: { ...(prev.conceptMastered || {}), [conceptId]: nextVal },
    }));
    if (nextVal) {
      setMemoryState((prev) => markConceptCardPracticed(prev, conceptId));
      pushToast('概念卡已标记为「已掌握」', 'ok');
    } else {
      pushToast('已取消概念卡掌握标记', 'info');
    }
  };

  const handleChangeConceptIndex = useCallback((secId, idx) => {
    setState((prev) => {
      if (prev.activeConceptBySec?.[secId] === idx) return prev;
      return {
        ...prev,
        activeConceptBySec: { ...(prev.activeConceptBySec || {}), [secId]: idx },
      };
    });
  }, []);

  // 概念卡「练这道」→ 跳对应课后习题并保留返回卡片入口
  const handlePracticeConcept = ({ chapterId, sectionId, conceptId, exerciseId, conceptTerm }) => {
    const chSum = courseSummary.find((c) => c.id === chapterId);
    const exMeta = chSum?.exercises.find((e) => e.id === exerciseId);
    const targetSecId = exMeta?.sectionId || sectionId;
    setPracticeReturn({
      chapterId,
      sectionId,
      conceptId,
      exerciseId,
      conceptTerm: stripChemToPlain(conceptTerm),
    });
    setExpandedByChapter((prev) => ({ ...prev, [chapterId]: targetSecId }));
    setSectionTab('exercises');
    if (view !== 'chapter' || state.chapterId !== chapterId) {
      navigateTo('chapter', {
        chapterId,
        expandKey: targetSecId,
        secTab: 'exercises',
        scrollTargetId: `ex-card-${exerciseId}`,
        keepPracticeReturn: true,
      });
    } else {
      scrollToElementEventually(`ex-card-${exerciseId}`);
    }
    pushToast(`已定位到对应习题（第 ${exerciseId} 题），做完可一键回卡片标记已掌握`, 'info');
  };

  const handleCompletePracticeReturn = (markAsMastered = true) => {
    if (!practiceReturn) return;
    const { chapterId, sectionId, conceptId, exerciseId } = practiceReturn;
    setPracticeReturn(null);
    if (markAsMastered) {
      setState((prev) => ({
        ...prev,
        conceptMastered: { ...(prev.conceptMastered || {}), [conceptId]: true },
        mastery:
          prev.mastery?.[exerciseId] === 'unstarted' || !prev.mastery?.[exerciseId]
            ? { ...prev.mastery, [exerciseId]: 'mastered' }
            : prev.mastery,
      }));
      setMemoryState((prev) => markConceptCardPracticed(prev, conceptId));
      pushToast('练习完成！已回到概念卡并自动标记「已掌握」', 'ok');
    }
    setExpandedByChapter((prev) => ({ ...prev, [chapterId]: sectionId }));
    setSectionTab('notes');
    setHighlightedConceptId(conceptId);
    setTimeout(() => setHighlightedConceptId(null), 2200);
    scrollToElementEventually(`concept-card-${conceptId}`);
  };

  const handleSetMastery = (exId, st) => {
    setState((prev) => ({
      ...prev,
      mastery: { ...prev.mastery, [exId]: st },
    }));
    if (st === 'mastered') {
      pushToast('已标记为「已吃透」', 'ok');
    } else if (st === 'stuck') {
      pushToast('已收入错题本并自动加入今日记忆复习队列', 'err');
      // 同步加入 FSRS 错题队列
      const exObj = chapter?.exercises?.find((e) => e.id === exId);
      if (exObj) {
        pushWrongToMemory({
          cardId: `wrong_ex_${exId}`,
          chapterId: chapter.id,
          chapterTitle: chapter.title,
          sectionId: exObj.sectionIds?.[0] || chapter.tocSections[0]?.id,
          sectionTitle: `课后习题 ${exObj.label || exId}`,
          exerciseId: exId,
          question: `${exObj.label || `第 ${exObj.num} 题`}：${exObj.stem}`,
          answer: exObj.solution || exObj.answer || '查看本题完整步骤解析。',
          mnemonic: '卡壳原题复盘：先写已知量和核心公式，再检查单位换算与符号。',
        });
      }
    }
  };

  const handlePickOption = (recKey, variant, sIdx, oIdx) => {
    setState((prev) => {
      const prevRec = prev.exampleProgress?.[recKey] || { unlocked: 0, solved: {}, picked: {} };
      if (prevRec.picked?.[sIdx] !== undefined) return prev;
      return {
        ...prev,
        exampleProgress: {
          ...prev.exampleProgress,
          [recKey]: {
            unlocked: Math.max(prevRec.unlocked || 0, sIdx + 1),
            solved: { ...prevRec.solved, [sIdx]: true },
            picked: { ...prevRec.picked, [sIdx]: oIdx },
          },
        },
      };
    });
  };

  const handleUnlockAllSteps = (recKey, variant) => {
    const solved = {};
    const picked = {};
    variant.steps.forEach((s, i) => {
      solved[i] = true;
      picked[i] = s.correctIndex;
    });
    setState((prev) => ({
      ...prev,
      exampleProgress: {
        ...prev.exampleProgress,
        [recKey]: { unlocked: variant.steps.length, solved, picked },
      },
    }));
  };

  const handleResetVariant = (recKey) => {
    setState((prev) => ({
      ...prev,
      exampleProgress: {
        ...prev.exampleProgress,
        [recKey]: { unlocked: 0, solved: {}, picked: {} },
      },
    }));
  };

  const checkAndEnqueueSubWrong = useCallback(
    (key, pickedVal) => {
      if (!chapter) return;
      const lastUnderscore = key.lastIndexOf('_');
      const exId = key.slice(0, lastUnderscore);
      const subIdx = Number(key.slice(lastUnderscore + 1));
      const exObj = chapter.exercises?.find((e) => e.id === exId);
      const sub = exObj?.subItems?.[subIdx];
      if (!exObj || !sub) return;
      let isWrong = false;
      if (Array.isArray(sub.answer)) {
        const pArr = [...(pickedVal?.selected || [])].map(normalizeChoice).sort().join(',');
        const aArr = [...sub.answer].map(normalizeChoice).sort().join(',');
        isWrong = pArr !== aArr;
      } else {
        isWrong = normalizeChoice(pickedVal) !== normalizeChoice(sub.answer);
      }
      if (isWrong) {
        pushWrongToMemory({
          cardId: `wrong_${key}`,
          chapterId: chapter.id,
          chapterTitle: chapter.title,
          sectionId: exObj.sectionIds?.[0] || chapter.tocSections[0]?.id,
          sectionTitle: `${exObj.label || `第 ${exObj.num} 题`}（小题 ${subIdx + 1}）`,
          exerciseId: exObj.id,
          question: sub.prompt || sub.text || exObj.stem,
          answer: `正确答案：${Array.isArray(sub.answer) ? sub.answer.join('、') : sub.answer}${sub.explain ? `。${sub.explain}` : ''}`,
          mnemonic: '答错自动入队：回忆本题核心判据与易错前提，次日再测巩固。',
        });
      }
    },
    [chapter, pushWrongToMemory]
  );

  const handleSubChoice = (key, val, isMulti) => {
    if (!isMulti) {
      checkAndEnqueueSubWrong(key, val);
    }
    setState((prev) => {
      const nextSub = { ...prev.subAnswers };
      if (isMulti) {
        const curObj =
          nextSub[key] && typeof nextSub[key] === 'object' && !Array.isArray(nextSub[key])
            ? nextSub[key]
            : { selected: [], locked: false };
        if (curObj.locked) return prev;
        const cur = [...(curObj.selected || [])];
        const i = cur.indexOf(val);
        if (i >= 0) cur.splice(i, 1);
        else cur.push(val);
        nextSub[key] = { selected: cur, locked: false };
      } else {
        if (nextSub[key] !== undefined) return prev;
        nextSub[key] = val;
      }
      return { ...prev, subAnswers: nextSub };
    });
  };

  const handleCommitMulti = (key) => {
    const curObj = state.subAnswers?.[key];
    if (curObj && !curObj.locked && (curObj.selected || []).length) {
      checkAndEnqueueSubWrong(key, curObj);
    }
    setState((prev) => {
      const c = prev.subAnswers?.[key];
      if (!c || c.locked || !(c.selected || []).length) return prev;
      return {
        ...prev,
        subAnswers: { ...prev.subAnswers, [key]: { ...c, locked: true } },
      };
    });
  };

  const handleResetChapterObjectiveAnswers = (ch) => {
    setState((prev) => {
      const nextSub = { ...prev.subAnswers };
      ch.exercises.forEach((ex) => {
        if (ex.subItems && (ex.type === 'tf_group' || ex.type === 'mcq_group')) {
          ex.subItems.forEach((_, idx) => delete nextSub[`${ex.id}_${idx}`]);
        }
      });
      return { ...prev, subAnswers: nextSub, filterStatus: 'all' };
    });
    pushToast('已重置本节客观题作答记录', 'info');
  };

  const handleFillToggle = (key) => {
    setState((prev) => ({
      ...prev,
      subAnswers: { ...prev.subAnswers, [key]: !prev.subAnswers?.[key] },
    }));
  };

  const handleDraftChange = (exId, value) => {
    setState((prev) => ({
      ...prev,
      drafts: { ...prev.drafts, [exId]: value },
    }));
  };

  const handleRecordQuizAnswer = (q, optKey, isRightFromQuiz) => {
    if (q.kind === 'exercise') {
      setState((prev) => ({
        ...prev,
        subAnswers: { ...prev.subAnswers, [q.id]: optKey },
      }));
    }
    const isWrong =
      typeof isRightFromQuiz === 'boolean'
        ? !isRightFromQuiz
        : normalizeChoice(optKey) !== normalizeChoice(q.correctKey ?? q.answer);
    if (isWrong) {
      pushWrongToMemory({
        cardId: `wrong_${q.id}`,
        chapterId: q.chapterId || q.chId || state.chapterId,
        chapterTitle: q.chapterTitle || q.chTitle || '刷题错题',
        sectionId: q.sectionId || q.secId || null,
        sectionTitle: q.sourceLabel || '一题一屏错题',
        exerciseId: q.exerciseId || q.exId || null,
        question: q.prompt || q.stem || '刷题错题复盘',
        answer: `正确答案：${q.rawAnswer ?? q.answer ?? ''}${q.explain ? `。${q.explain}` : ''}`,
        mnemonic: '刷题答错已自动加入 FSRS 记忆复习队列，隔天重现加固。',
      });
    }
  };

  const handleSearchSelect = (item) => {
    if (item.kind === 'appendix') {
      setFocusAppendixId(item.appendixId);
      navigateTo('appendix');
      return;
    }
    if (item.kind === 'section') {
      navigateTo('chapter', {
        chapterId: item.chId,
        expandKey: item.secId,
        secTab: 'notes',
        scrollTargetId: `acc-${item.secId}`,
      });
      setHighlightedSecId(item.secId);
      setTimeout(() => setHighlightedSecId(null), 1600);
    } else if (item.kind === 'example') {
      setState((prev) => ({
        ...prev,
        activeExampleIdx: { ...prev.activeExampleIdx, [item.chId]: item.exIdx },
      }));
      navigateTo('chapter', {
        chapterId: item.chId,
        expandKey: '__examples__',
        scrollTargetId: 'acc-__examples__',
      });
    } else if (item.kind === 'exercise') {
      navigateTo('chapter', {
        chapterId: item.chId,
        expandKey: item.secId,
        secTab: 'exercises',
        scrollTargetId: `ex-card-${item.exId}`,
      });
    }
  };

  const expandedKey = expandedByChapter[chapterSummary.id] || null;
  const activeExpandedSection =
    view === 'chapter' && expandedKey && expandedKey !== '__examples__'
      ? chapterSummary.tocSections.find((s) => s.id === expandedKey)
      : null;

  const breadcrumbs = useMemo(() => {
    const list = [{ label: '总览', onClick: view === 'home' ? null : jumpHome }];
    if (view === 'chapter') {
      list.push({
        label: chapterSummary.title,
        siblings: courseSummary.map((c) => ({
          label: c.title,
          active: c.id === chapterSummary.id,
          onSelect: () => {
            setState((prev) => ({ ...prev, chapterId: c.id }));
            window.scrollTo({ top: 0, behavior: 'auto' });
          },
        })),
      });
      if (expandedKey) {
        const secSiblings = [
          ...chapterSummary.tocSections.map((s) => ({
            label: `${s.code} ${s.title}`,
            active: expandedKey === s.id,
            onSelect: () =>
              setExpandedByChapter((prev) => ({ ...prev, [chapterSummary.id]: s.id })),
          })),
          {
            label: '典型母题带做',
            active: expandedKey === '__examples__',
            onSelect: () =>
              setExpandedByChapter((prev) => ({ ...prev, [chapterSummary.id]: '__examples__' })),
          },
        ];
        list.push({
          label:
            expandedKey === '__examples__'
              ? '典型母题带做'
              : `${activeExpandedSection?.code || ''} ${activeExpandedSection?.title || ''}`.trim(),
          siblings: secSiblings,
        });
      }
    } else if (view === 'memory') {
      list.push({ label: '记忆与今日复习' });
    } else if (view === 'mol3d') {
      list.push({ label: '3D 分子实验室' });
    } else if (view === 'quiz') {
      list.push({ label: '一题一屏做题模式' });
    } else if (view === 'wrongbook') {
      list.push({ label: '错题本' });
    } else if (view === 'appendix') {
      list.push({ label: '附录数据速查' });
    } else if (view === 'tools') {
      list.push({ label: '学习工具箱' });
    }
    return list;
  }, [view, chapterSummary, expandedKey, activeExpandedSection]);

  const topBarMeta = useMemo(() => {
    if (view === 'home') return { title: '普通化学', subtitle: '前五章精讲' };
    if (view === 'chapter') {
      return {
        title: chapterSummary.title,
        subtitle: activeExpandedSection ? `${activeExpandedSection.code} ${activeExpandedSection.title}` : '章节目录',
      };
    }
    if (view === 'memory') return { title: '今日记忆复习', subtitle: 'FSRS' };
    if (view === 'tools') return { title: '学习工具箱', subtitle: '' };
    if (view === 'appendix') return { title: '附录数据速查', subtitle: '' };
    if (view === 'mol3d') return { title: '3D 分子实验室', subtitle: '' };
    if (view === 'quiz') return { title: '一题一屏刷题', subtitle: '' };
    if (view === 'wrongbook') return { title: '错题本', subtitle: '' };
    return { title: '普通化学', subtitle: '' };
  }, [view, chapterSummary, activeExpandedSection]);

  const activeBottomTab =
    view === 'home'
      ? 'home'
      : view === 'chapter'
        ? 'chapter'
        : view === 'memory'
          ? 'memory'
          : 'tools';

  const handleBottomNavSelect = useCallback(
    (tabId) => {
      if (tabId === 'home') {
        jumpHome();
      } else if (tabId === 'chapter') {
        navigateTo('chapter', { chapterId: state.chapterId || courseSummary[0]?.id });
      } else if (tabId === 'memory') {
        navigateTo('memory');
      } else if (tabId === 'tools') {
        navigateTo('tools');
      }
    },
    [jumpHome, navigateTo, state.chapterId]
  );

  return (
    <div data-dawn-theme="indigo">
      <SplashIntro />
      <AuroraBackground theme="indigo" />
      <ToastStack toasts={toasts} />
      <BackToTop />

      <div className="pt-shell">
        <TopNav
          title={topBarMeta.title}
          subtitle={topBarMeta.subtitle}
          canGoBack={view !== 'home'}
          onGoBack={navigateBack}
          onGoHome={jumpHome}
          onOpenSearch={openFullSearch}
          onOpenSettings={() => setDrawerMode('settings')}
        />

        <main className="layered-main">
          {/* ========== VIEW 1: 手机优先四块总览（继续学习 / 今日复习 / 章节列表 / 工具） ========== */}
          {view === 'home' && (
            <div className="home-view home-four-blocks rb-page-enter" key="view-home">
              {/* 块 1：继续学习 */}
              <section id="homeBlockContinue" className="home-block u-card home-continue-card">
                <div className="home-continue-top">
                  <div className="home-continue-titles">
                    <h1 className="t-h1">
                      普通化学 <span className="dawn-grad-title">精讲手账</span>
                    </h1>
                    <p className="t-sub">
                      已掌握 <strong className="num-tab">{totals.totalMastered}</strong>/{totals.totalEx} 题 · 连续学习{' '}
                      <strong className="num-tab">{memorySummary.streakDays}</strong> 天
                    </p>
                  </div>
                </div>

                <div className="home-continue-bar">
                  <ChapterBar
                    segments={chapterSegments}
                    onSelectSegment={(seg) => navigateTo('chapter', { chapterId: seg.id })}
                  />
                </div>

                <div className="home-continue-action" id="resumeStudyBanner">
                  <div className="home-continue-meta">
                    <span className="u-kicker">{lastStudyInfo ? '上次学到' : '开始学习'}</span>
                    <strong className="t-h3">
                      {lastStudyInfo ? lastStudyInfo.title : `${courseSummary[0]?.title || '第 1 章'} · 概念与习题`}
                    </strong>
                    <small className="t-body-sm">
                      {lastStudyInfo
                        ? lastStudyInfo.detail
                        : '进度与答题记录全自动保存，随时回来续学'}
                    </small>
                  </div>
                  <KeyPressButton
                    variant="primary"
                    weight="light"
                    size="sm"
                    id="btnContinueLastStudy"
                    className="home-continue-btn"
                    style={{ marginBottom: 0 }}
                    onClick={
                      lastStudyInfo
                        ? handleResumeLastStudy
                        : () => navigateTo('chapter', { chapterId: courseSummary[0]?.id })
                    }
                  >
                    <Play size={14} strokeWidth={2.3} />
                    <span>{lastStudyInfo ? '继续学习' : '开始第 1 章'}</span>
                  </KeyPressButton>
                </div>
              </section>

              {/* 块 2：今日复习（独立记忆页入口，不堆记忆卡在总览） */}
              <section id="homeBlockReview" className="home-block">
                <div className="home-block-head">
                  <h2 className="t-h2">今日复习</h2>
                  <span className="t-caption">FSRS 间隔重复</span>
                </div>
                <button
                  type="button"
                  id="entryMemoryReview"
                  className="u-card u-card-interactive home-review-card"
                  onClick={() => navigateTo('memory')}
                >
                  <div className="home-review-left">
                    <span className="tool-icon-badge is-violet" aria-hidden="true">
                      <Brain size={20} strokeWidth={2.1} />
                    </span>
                    <div className="home-review-text">
                      <h3 className="t-h3">进入今日回忆队列</h3>
                      <p className="t-body-sm">
                        已掌握 {memorySummary.masteredCount} 张 · 连续 {memorySummary.streakDays} 天 · 错题自动入队
                      </p>
                    </div>
                  </div>
                  <div className="home-review-right">
                    <span className="u-pill-badge is-accent num-tab" id="homeMemoryBadge">
                      <Odometer value={memorySummary.todayQueueCount} /> 张待复习
                    </span>
                    <ArrowRight size={16} className="tool-arrow" />
                  </div>
                </button>
              </section>

              {/* 块 3：章节列表 */}
              <section id="homeBlockChapters" className="home-block">
                <div className="home-block-head">
                  <h2 className="t-h2">章节列表</h2>
                  <span className="t-caption">共 5 章 · 点进看 B 站讲解与习题</span>
                </div>
                <div className="chapter-cards-grid">
                  {courseSummary.map((ch) => {
                    const mastered = ch.exercises.filter(
                      (e) => getMastery(state, e.id) === 'mastered'
                    ).length;
                    const ratio = ch.exercises.length ? mastered / ch.exercises.length : 0;
                    const shortName = ch.title.replace(/^第\s*\d+\s*章\s*/, '');

                    return (
                      <button
                        key={ch.id}
                        type="button"
                        className="u-card u-card-interactive chapter-card"
                        onClick={() => navigateTo('chapter', { chapterId: ch.id })}
                      >
                        <div className="chapter-card-top">
                          <span className="chapter-num-pill num-tab">第 {ch.number} 章</span>
                          <span className="chapter-page-pill num-tab">{ch.pageRange}</span>
                        </div>

                        <h3 className="t-h3 chapter-card-title">{shortName}</h3>

                        <div className="chapter-card-metrics">
                          <span className="meta-chip">
                            <Layers size={12} strokeWidth={2} />
                            <span>{ch.tocSections.length} 节 · {ch.conceptCount} 概念</span>
                          </span>
                          <span className="meta-chip">
                            <GraduationCap size={12} strokeWidth={2} />
                            <span>{ch.exercises.length} 习题</span>
                          </span>
                        </div>

                        <div className="chapter-card-progress">
                          <div className="chapter-prog-head">
                            <span>掌握进度</span>
                            <strong className="num-tab">
                              {mastered}/{ch.exercises.length}（{Math.round(ratio * 100)}%）
                            </strong>
                          </div>
                          <div className="quiz-track">
                            <div className="quiz-fill" style={{ transform: `scaleX(${ratio})` }} />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* 块 4：工具（附录搜索 / 计算器） */}
              <section id="homeBlockTools" className="home-block">
                <div className="home-block-head">
                  <h2 className="t-h2">学习工具</h2>
                  <button
                    type="button"
                    className="home-more-link"
                    onClick={() => navigateTo('tools')}
                  >
                    <span>全部工具</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
                <div className="home-tools-grid">
                  <button
                    type="button"
                    id="entryAppendixSearch"
                    className="u-card u-card-interactive home-tool-card"
                    onClick={() => navigateTo('appendix')}
                  >
                    <div className="tool-hub-top">
                      <span className="tool-icon-badge is-blue" aria-hidden="true">
                        <Database size={19} strokeWidth={2.1} />
                      </span>
                      <ArrowRight size={16} className="tool-arrow" />
                    </div>
                    <h3 className="t-h3">附录数据搜索</h3>
                    <p className="t-body-sm">电势、Ka/Kb、Ksp、热力学数据毫秒速查</p>
                  </button>

                  <button
                    type="button"
                    id="entryScientificCalc"
                    className="u-card u-card-interactive home-tool-card"
                    onClick={() => setCalcCommand({ openOnly: true })}
                  >
                    <div className="tool-hub-top">
                      <span className="tool-icon-badge is-emerald" aria-hidden="true">
                        <Calculator size={19} strokeWidth={2.1} />
                      </span>
                      <span className="u-pill-badge">快捷键 C</span>
                    </div>
                    <h3 className="t-h3">悬浮科学计算器</h3>
                    <p className="t-body-sm">pH / 能斯特模板 · 手把手演示 · 3D 曲面</p>
                  </button>
                </div>
              </section>
            </div>
          )}

          {/* ========== VIEW 2: CHAPTER SUBDIRECTORY (Lazy Chapter JSON + Lazy Stages) ========== */}
          {view === 'chapter' && (
            <div className="layered-page rb-page-enter" key={`view-chapter-${chapterSummary.id}`}>
              {/* 章节横向快捷切换条（手机底部点「章节」也能直切任意章） */}
              <div className="chapter-switcher-strip" role="tablist" aria-label="切换章节">
                {courseSummary.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    role="tab"
                    aria-selected={ch.id === chapterSummary.id}
                    className={`chapter-switch-pill ${ch.id === chapterSummary.id ? 'is-active' : ''}`}
                    onClick={() => {
                      setState((prev) => ({ ...prev, chapterId: ch.id }));
                      window.scrollTo({ top: 0, behavior: 'auto' });
                    }}
                  >
                    第 {ch.number} 章
                  </button>
                ))}
              </div>
              <TiltCard
                as="section"
                className="chapter-hero-compact"
                tiltStrength={2.5}
                glareColor="rgba(236, 72, 153, 0.14)"
              >
                <div style={{ minWidth: 0 }}>
                  <div className="home-eyebrow" style={{ marginBottom: 6 }}>
                    <BookOpen size={13} strokeWidth={2} />
                    <span>
                      教材 {chapterSummary.pageRange} · 课后习题 {chapterSummary.exercisePageRange}（共{' '}
                      {chapterSummary.exercises.length} 题）
                    </span>
                  </div>
                  <h1 className="dawn-grad-title">{chapterSummary.title}</h1>
                  <p style={{ marginTop: 6 }}>
                    展开任意小节看概念、口诀、B 站名师讲解与即时回忆题，再用「练这道」直跳对应习题，做完回卡片自动标已掌握。
                  </p>
                </div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <KeyPressButton
                    variant="secondary"
                    weight="light"
                    onClick={() => navigateTo('memory')}
                  >
                    <Flame size={15} strokeWidth={2.2} />
                    <span>今日记忆 ({memorySummary.todayQueueCount})</span>
                  </KeyPressButton>
                  <KeyPressButton
                    variant="primary"
                    weight="light"
                    onClick={() =>
                      navigateTo('quiz', {
                        quizInit: { chapterId: chapterSummary.id, mode: 'objective' },
                        resetQuizSession: true,
                      })
                    }
                  >
                    <Play size={15} strokeWidth={2.2} />
                    <span>本章刷题</span>
                  </KeyPressButton>
                </div>
              </TiltCard>

              {!chapter ? (
                <ViewFallback text={`正在按需加载 ${chapterSummary.title} 精讲内容…`} />
              ) : (
                <div className="accordion-list">
                  {chapter.tocSections.map((sec) => {
                    const isOpen = expandedKey === sec.id;
                    const done = Boolean(state.tocDone?.[sec.id]);
                    const secExercises = chapter.exercises.filter(
                      (e) => (e.sectionIds?.[0] || chapter.tocSections[0]?.id) === sec.id
                    );
                    const masteredCount = secExercises.filter(
                      (e) => getMastery(state, e.id) === 'mastered'
                    ).length;
                    const secVideoCount = getSectionVideoList(sec).length;
                    const miniChapter = { ...chapter, tocSections: [sec], exercises: secExercises };

                    return (
                      <AccordionItem
                        key={sec.id}
                        id={`acc-${sec.id}`}
                        isOpen={isOpen}
                        className={highlightedSecId === sec.id ? 'is-highlighted' : ''}
                        onToggle={() =>
                          setExpandedByChapter((prev) => ({
                            ...prev,
                            [chapter.id]: isOpen ? null : sec.id,
                          }))
                        }
                        headerLeft={
                          <>
                            <span className={`acc-status-dot ${done ? 'is-done' : ''}`}>
                              {done ? (
                                <Check size={13} strokeWidth={2.8} />
                              ) : (
                                <span className="num-tab">{sec.code}</span>
                              )}
                            </span>
                            <div className="acc-titles">
                              <strong>
                                {sec.code} <ChemText text={sec.title} />
                              </strong>
                              <small>
                                {(sec.concepts || []).length} 核心概念 · {secVideoCount} 节B站讲解 ·{' '}
                                {(sec.formulas || []).length} 公式 · {secExercises.length}{' '}
                                道课后习题（已吃透 {masteredCount}/{secExercises.length}）
                              </small>
                            </div>
                          </>
                        }
                        headerRight={
                          <span className={`acc-badge ${done ? 'is-done' : ''}`}>
                            {done ? '已吃透' : '未标记'}
                          </span>
                        }
                      >
                        <div className="accordion-body">
                          <div className="acc-inner-tabs">
                            <ElasticTabs
                              tabs={[
                                {
                                  id: 'notes',
                                  label: '概念与 B 站讲解批注',
                                  icon: <BookOpen size={14} strokeWidth={2} />,
                                },
                                {
                                  id: 'exercises',
                                  label: `本节习题与解析 (${secExercises.length})`,
                                  icon: <Target size={14} strokeWidth={2} />,
                                },
                              ]}
                              activeId={sectionTab}
                              onChange={setSectionTab}
                              ariaLabel="切换本节内容"
                            />
                          </div>

                          <Suspense fallback={<ViewFallback text="正在加载本节内容…" />}>
                            {sectionTab === 'notes' ? (
                              <TocStage
                                chapter={miniChapter}
                                state={state}
                                highlightedSecId={highlightedSecId}
                                highlightedConceptId={highlightedConceptId}
                                onToggleToc={handleToggleToc}
                                onToggleConceptMastered={handleToggleConceptMastered}
                                onChangeConceptIndex={handleChangeConceptIndex}
                                onPracticeConcept={handlePracticeConcept}
                                onJumpExercise={(cid, exId) => {
                                  const targetEx = chapter.exercises.find((x) => x.id === exId);
                                  const targetSec = targetEx?.sectionIds?.[0] || sec.id;
                                  setExpandedByChapter((prev) => ({ ...prev, [cid]: targetSec }));
                                  setSectionTab('exercises');
                                  scrollToElementEventually(`ex-card-${exId}`);
                                }}
                                onNextToExamples={() =>
                                  setExpandedByChapter((prev) => ({
                                    ...prev,
                                    [chapter.id]: '__examples__',
                                  }))
                                }
                              />
                            ) : secExercises.length > 0 ? (
                              <>
                                {practiceReturn && practiceReturn.chapterId === chapter.id && (
                                  <div className="practice-return-banner" id="practiceReturnBanner">
                                    <div className="practice-return-info">
                                      <strong>
                                        正在练概念卡「{practiceReturn.conceptTerm}」对应习题（第{' '}
                                        {practiceReturn.exerciseId} 题）
                                      </strong>
                                      <small>完成本题后点击右侧按钮，自动返回概念卡并标记为「已掌握」</small>
                                    </div>
                                    <div className="practice-return-actions">
                                      <KeyPressButton
                                        variant="primary"
                                        weight="light"
                                        size="sm"
                                        id="btnFinishPracticeReturn"
                                        style={{ marginBottom: 0 }}
                                        onClick={() => handleCompletePracticeReturn(true)}
                                      >
                                        <Check size={14} strokeWidth={2.5} />
                                        <span>做完回卡片标已掌握</span>
                                      </KeyPressButton>
                                      <KeyPressButton
                                        variant="ghost"
                                        weight="light"
                                        size="sm"
                                        style={{ marginBottom: 0 }}
                                        onClick={() => handleCompletePracticeReturn(false)}
                                      >
                                        <ArrowLeft size={14} strokeWidth={2} />
                                        <span>仅返回</span>
                                      </KeyPressButton>
                                    </div>
                                  </div>
                                )}
                                <ExercisesStage
                                  chapter={miniChapter}
                                  state={state}
                                  onSetFilterStatus={(filterStatus) =>
                                    setState((prev) => ({ ...prev, filterStatus }))
                                  }
                                  onSetFilterSection={() => {}}
                                  onSetSearchQuery={(searchQuery) =>
                                    setState((prev) => ({ ...prev, searchQuery }))
                                  }
                                  onResetFilters={() =>
                                    setState((prev) => ({
                                      ...prev,
                                      filterStatus: 'all',
                                      filterSection: 'all',
                                      searchQuery: '',
                                    }))
                                  }
                                  onResetChapterObjectiveAnswers={
                                    handleResetChapterObjectiveAnswers
                                  }
                                  onSetMastery={handleSetMastery}
                                  onBackToSection={() => setSectionTab('notes')}
                                  onSubChoice={handleSubChoice}
                                  onCommitMulti={handleCommitMulti}
                                  onFillToggle={handleFillToggle}
                                  onDraftChange={handleDraftChange}
                                />
                              </>
                            ) : (
                              <div className="empty-state">
                                本节侧重背景与定性理解，课后无单独归属习题。
                              </div>
                            )}
                          </Suspense>
                        </div>
                      </AccordionItem>
                    );
                  })}

                  {/* Worked Examples Accordion Entry */}
                  <AccordionItem
                    id="acc-__examples__"
                    isOpen={expandedKey === '__examples__'}
                    onToggle={() =>
                      setExpandedByChapter((prev) => ({
                        ...prev,
                        [chapter.id]: expandedKey === '__examples__' ? null : '__examples__',
                      }))
                    }
                    headerLeft={
                      <>
                        <span className="acc-status-dot is-accent">
                          <GraduationCap size={15} strokeWidth={2.2} />
                        </span>
                        <div className="acc-titles">
                          <strong>本章典型母题带做与换数变式</strong>
                          <small>
                            {chapter.workedExamples.length} 道高频母题 · 含分步互动引导与通法复盘
                          </small>
                        </div>
                      </>
                    }
                    headerRight={
                      <span className="acc-badge">
                        已完成 {chapter.workedExamples.filter((e) => isExampleDone(state, e)).length}{' '}
                        / {chapter.workedExamples.length}
                      </span>
                    }
                  >
                    <div className="accordion-body">
                      <Suspense fallback={<ViewFallback text="正在加载典型母题…" />}>
                        <ExamplesStage
                          chapter={chapter}
                          state={state}
                          onSelectExample={(chId, i) =>
                            setState((prev) => ({
                              ...prev,
                              activeExampleIdx: { ...prev.activeExampleIdx, [chId]: i },
                            }))
                          }
                          onSelectVariant={(exId, i) =>
                            setState((prev) => ({
                              ...prev,
                              activeVariantIdx: { ...prev.activeVariantIdx, [exId]: i },
                            }))
                          }
                          onPickOption={handlePickOption}
                          onUnlockAll={handleUnlockAllSteps}
                          onResetVariant={handleResetVariant}
                          onJumpExercise={(cid, exId) => {
                            const targetEx = chapter.exercises.find((x) => x.id === exId);
                            const targetSec = targetEx?.sectionIds?.[0] || chapter.tocSections[0]?.id;
                            setExpandedByChapter((prev) => ({ ...prev, [cid]: targetSec }));
                            setSectionTab('exercises');
                            scrollToElementEventually(`ex-card-${exId}`);
                          }}
                        />
                      </Suspense>
                    </div>
                  </AccordionItem>
                </div>
              )}
            </div>
          )}

          {/* ========== VIEW 3: INDEPENDENT FSRS MEMORY SYSTEM ========== */}
          {view === 'memory' && (
            <Suspense fallback={<ViewFallback text="正在加载 FSRS 记忆系统…" />}>
              <MemoryReviewView
                memoryState={memoryState}
                onReviewCard={handleMemoryReview}
                onAddNewBatch={handleAddMemoryBatch}
                onJumpToConcept={(cid, secId, conceptId) => {
                  setHighlightedConceptId(conceptId);
                  setTimeout(() => setHighlightedConceptId(null), 2200);
                  navigateTo('chapter', {
                    chapterId: cid,
                    expandKey: secId,
                    secTab: 'notes',
                    scrollTargetId: `concept-card-${conceptId}`,
                  });
                }}
                onJumpToExercise={(cid, secId, exId) => {
                  const chSum = courseSummary.find((c) => c.id === cid);
                  const exMeta = chSum?.exercises.find((e) => e.id === exId);
                  navigateTo('chapter', {
                    chapterId: cid,
                    expandKey: exMeta?.sectionId || secId || chSum?.tocSections[0]?.id,
                    secTab: 'exercises',
                    scrollTargetId: `ex-card-${exId}`,
                  });
                }}
              />
            </Suspense>
          )}

          {/* ========== VIEW 4: DEDICATED 3D MOLECULAR LAB (Lazy Three.js) ========== */}
          {view === 'mol3d' && (
            <div className="layered-page rb-page-enter" key="view-mol3d">
              <Suspense fallback={<ViewFallback text="正在按需加载 3D 分子实验室…" />}>
                <Mol3DLab glareColor="rgba(129, 140, 248, 0.16)" />
              </Suspense>
            </div>
          )}

          {/* ========== VIEW 5: ONE-QUESTION-PER-SCREEN QUIZ MODE ========== */}
          {view === 'quiz' && (
            <Suspense fallback={<ViewFallback text="正在加载题库与刷题引擎…" />}>
              {!allChapters ? (
                <ViewFallback text="正在加载五章题库…" />
              ) : (
                <QuizMode
                  key={`quiz-${quizKey}`}
                  courseData={allChapters}
                  initialChapterId={quizInit.chapterId}
                  initialSourceMode={quizInit.mode}
                  savedSession={state.quizSession}
                  onSessionChange={handleQuizSessionChange}
                  wrongKeysSet={wrongKeysSet}
                  onRecordAnswer={handleRecordQuizAnswer}
                  onOpenWrongBook={() => navigateTo('wrongbook')}
                  onOpenMemory={() => navigateTo('memory')}
                  onExit={jumpHome}
                />
              )}
            </Suspense>
          )}

          {/* ========== VIEW 6: WRONG BOOK ========== */}
          {view === 'wrongbook' && (
            <Suspense fallback={<ViewFallback text="正在加载错题本…" />}>
              {!allChapters ? (
                <ViewFallback text="正在整理错题记录…" />
              ) : (
                <WrongBookView
                  courseData={allChapters}
                  state={state}
                  onStartWrongQuiz={() =>
                    navigateTo('quiz', {
                      quizInit: { chapterId: null, mode: 'wrong' },
                      resetQuizSession: true,
                    })
                  }
                  onJumpToExercise={(cid, secId, exId) =>
                    navigateTo('chapter', {
                      chapterId: cid,
                      expandKey:
                        secId || allChapters.find((c) => c.id === cid)?.tocSections[0]?.id,
                      secTab: 'exercises',
                      scrollTargetId: `ex-card-${exId}`,
                    })
                  }
                  onMarkMastered={(exId) => handleSetMastery(exId, 'mastered')}
                />
              )}
            </Suspense>
          )}

          {/* ========== VIEW 7: APPENDIX DATA SEARCH ========== */}
          {view === 'appendix' && (
            <div className="layered-page" key="view-appendix">
              <Suspense fallback={<ViewFallback text="正在加载教材附录检索库…" />}>
                <AppendixSearchView
                  toolsState={toolsState}
                  onUpdateTools={updateToolsState}
                  onFillCalculator={(cmd) => setCalcCommand(cmd)}
                  focusAppendixId={focusAppendixId}
                  onClearFocusAppendix={() => setFocusAppendixId(null)}
                />
              </Suspense>
            </div>
          )}

          {/* ========== VIEW 8: TOOLS HUB ========== */}
          {view === 'tools' && (
            <div className="layered-page" key="view-tools">
              <ToolsHubView
                wrongBookCount={wrongBookCount}
                theme={theme}
                onChangeTheme={handleChangeTheme}
                onOpenAppendix={() => navigateTo('appendix')}
                onOpenCalculator={() => setCalcCommand({ openOnly: true })}
                onOpenMol3D={() => navigateTo('mol3d')}
                onOpenQuiz={() =>
                  navigateTo('quiz', {
                    quizInit: { chapterId: null, mode: 'objective' },
                  })
                }
                onOpenWrongBook={() => navigateTo('wrongbook')}
                onOpenReset={() => setDrawerMode('reset')}
              />
            </div>
          )}

          <div className="pt-footer-credit" style={{ marginTop: 28 }}>
            <span>普通化学（第七版）前五章分层复习工作台 · 本地学习与 FSRS 记忆自动保存</span>
            <span className="rb-credit">
              微交互组件采用{' '}
              <a
                href="https://dawnui.csuyincs.dpdns.org/"
                target="_blank"
                rel="noopener noreferrer"
              >
                DawnUI
              </a>{' '}
              (PolyForm Noncommercial 1.0.0, Copyright 2026 清晨方白晓)
            </span>
          </div>
        </main>
      </div>

      {/* 底部固定四键导航栏：总览 / 章节 / 记忆 / 工具 */}
      <BottomNav
        activeTab={activeBottomTab}
        memoryDueCount={memorySummary.todayQueueCount}
        onSelectTab={handleBottomNavSelect}
      />

      {/* 全屏极速搜索弹层（预构建索引 + 200ms 防抖 + 虚拟滚动 + 暂停动画与 3D） */}
      <FullScreenSearch
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        fullChapters={allChapters}
        onRequestFullData={ensureAllChapters}
        onSelectResult={handleSearchSelect}
      />

      {/* 独立顶层挂载的悬浮科学计算器：常驻所有页面，不随页面切换卸载，z-index 最高 */}
      <CalculatorLauncher
        toolsState={toolsState}
        onUpdateTools={updateToolsState}
        externalCommand={calcCommand}
        onClearExternalCommand={() => setCalcCommand(null)}
        onNotify={pushToast}
      />

      {/* 顶层抽屉弹层（设置 / 附录 / 重置确认），避免受 .pt-shell 层叠上下文限制 */}
      <Drawer
        mode={drawerMode}
        chapter={chapter || chapterSummary}
        theme={theme}
        onChangeTheme={handleChangeTheme}
        onOpenReset={() => setDrawerMode('reset')}
        onClose={() => setDrawerMode(null)}
        onResetAll={handleResetAllProgress}
        onNotify={pushToast}
      />
    </div>
  );
}
