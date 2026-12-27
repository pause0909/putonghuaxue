import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Atom,
  BookOpen,
  Calculator,
  Check,
  Database,
  FlaskConical,
  GraduationCap,
  Layers,
  Play,
  Target,
} from 'lucide-react';
import courseData from './data/courseData.json';
import {
  STORAGE_KEY,
  clearStoredState,
  createDefaultState,
  getMastery,
  isExampleDone,
  loadInitialState,
  normalizeChoice,
  saveStateNow,
} from './utils/storage';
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
import Mol3DLab from './components/mol3d/Mol3DLab';
import TocStage from './components/TocStage';
import ExamplesStage from './components/ExamplesStage';
import ExercisesStage from './components/ExercisesStage';
import QuizMode from './components/QuizMode';
import WrongBookView from './components/WrongBookView';
import Drawer from './components/Drawer';
import {
  AppendixSearchView,
  FloatingCalculator,
  clearToolsState,
  createDefaultToolsState,
  loadToolsState,
  saveToolsState,
} from './components/tools';
import { ChemText } from './utils/katex';
import SplashIntro from './components/SplashIntro';

function describeLastStudy(state, courseData) {
  const ls = state.lastStudy;
  if (!ls || !ls.view || ls.view === 'home') return null;
  if (ls.view === 'chapter') {
    const ch = courseData.find((c) => c.id === ls.chapterId) || courseData[0];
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
  return null;
}

export default function App() {
  const [state, setState] = useState(() => loadInitialState(courseData));
  const [historyStack, setHistoryStack] = useState([]);
  const [quizInit, setQuizInit] = useState({ chapterId: null, mode: 'objective' });
  const [quizKey, setQuizKey] = useState(0);
  const [drawerMode, setDrawerMode] = useState(null);
  const [highlightedSecId, setHighlightedSecId] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [toolsState, setToolsState] = useState(() => loadToolsState());
  const [calcCommand, setCalcCommand] = useState(null);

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

  const chapter = useMemo(
    () => courseData.find((c) => c.id === state.chapterId) || courseData[0],
    [state.chapterId]
  );

  const currentViewKey = view === 'chapter' ? `chapter:${state.chapterId}` : view;

  // Keep latestStudy synced whenever user is in a non-home study view, and persist immediately
  useEffect(() => {
    let nextToSave = state;
    if (view !== 'home') {
      const curExpand = state.expandedByChapter?.[state.chapterId] ?? null;
      const curScroll = Math.round(scrollMemoryRef.current[currentViewKey] ?? state.scrollByView?.[currentViewKey] ?? 0);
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
    const t1 = setTimeout(applyScroll, 160);
    const t2 = setTimeout(applyScroll, 420);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('wheel', cancelRestore);
      window.removeEventListener('touchstart', cancelRestore);
      window.removeEventListener('pointerdown', cancelRestore);
    };
  }, []);

  const navigateTo = (nextView, opts = {}) => {
    const curY = Math.max(0, Math.round(window.scrollY || 0));
    scrollMemoryRef.current[currentViewKey] = curY;
    setHistoryStack((prev) => [
      ...prev,
      { view, chapterId: state.chapterId, scrollY: curY },
    ]);
    if (opts.quizInit) setQuizInit(opts.quizInit);
    if (opts.resetQuizSession) setQuizKey((k) => k + 1);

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
      setTimeout(() => {
        const el = document.getElementById(opts.scrollTargetId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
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
    scrollMemoryRef.current = {};
    setHistoryStack([]);
    const fresh = createDefaultState(courseData);
    stateRef.current = fresh;
    setState(fresh);
    setToolsState(createDefaultToolsState());
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'auto' }));
  };

  const lastStudyInfo = useMemo(() => describeLastStudy(state, courseData), [state]);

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
      requestAnimationFrame(() =>
        window.scrollTo({ top: last.scrollY ?? 0, behavior: 'auto' })
      );
      return prev.slice(0, -1);
    });
  };

  const jumpHome = () => {
    scrollMemoryRef.current[currentViewKey] = window.scrollY;
    setHistoryStack([]);
    setView('home');
    const y = scrollMemoryRef.current.home || 0;
    requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'auto' }));
  };

  const { totals, wrongKeysSet, wrongBookCount, chapterSegments } = useMemo(() => {
    let totalEx = 0;
    let totalMastered = 0;
    let totalToc = 0;
    let totalTocDone = 0;
    let totalWorked = 0;
    let totalWorkedDone = 0;
    const wrongKeys = new Set();
    const wrongExSet = new Set();

    const segs = courseData.map((c) => {
      const m = c.exercises.filter((e) => getMastery(state, e.id) === 'mastered').length;
      totalEx += c.exercises.length;
      totalMastered += m;
      totalToc += c.tocSections.length;
      totalTocDone += c.tocSections.filter((s) => state.tocDone?.[s.id]).length;
      totalWorked += c.workedExamples.length;
      totalWorkedDone += c.workedExamples.filter((e) => isExampleDone(state, e)).length;

      c.exercises.forEach((ex) => {
        if (getMastery(state, ex.id) === 'stuck') wrongExSet.add(ex.id);
        if (ex.subItems && (ex.type === 'tf_group' || ex.type === 'mcq_group')) {
          ex.subItems.forEach((sub, idx) => {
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

  const handleToggleToc = (secId) => {
    const nextVal = !state.tocDone?.[secId];
    setState((prev) => ({
      ...prev,
      tocDone: { ...prev.tocDone, [secId]: nextVal },
    }));
    pushToast(nextVal ? '已标记为吃透本节概念与公式' : '已取消本节标记', nextVal ? 'ok' : 'info');
  };

  const handleSetMastery = (exId, st) => {
    setState((prev) => ({
      ...prev,
      mastery: { ...prev.mastery, [exId]: st },
    }));
    if (st === 'mastered') pushToast('已标记为「已吃透」', 'ok');
    else if (st === 'stuck') pushToast('已收入错题本 / 卡壳清单', 'err');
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

  const handleSubChoice = (key, val, isMulti) => {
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
    setState((prev) => {
      const curObj = prev.subAnswers?.[key];
      if (!curObj || curObj.locked || !(curObj.selected || []).length) return prev;
      return {
        ...prev,
        subAnswers: { ...prev.subAnswers, [key]: { ...curObj, locked: true } },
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

  const handleRecordQuizAnswer = (q, optKey) => {
    if (q.kind === 'exercise') {
      setState((prev) => ({
        ...prev,
        subAnswers: { ...prev.subAnswers, [q.id]: optKey },
      }));
    }
  };

  const handleSearchSelect = (item) => {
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

  const expandedKey = expandedByChapter[chapter.id] || null;
  const activeExpandedSection =
    view === 'chapter' && expandedKey && expandedKey !== '__examples__'
      ? chapter.tocSections.find((s) => s.id === expandedKey)
      : null;

  // DawnUI Sibling Crumbs: each level carries siblings so user can switch chapters or sections sideways
  const breadcrumbs = useMemo(() => {
    const list = [{ label: '总览', onClick: view === 'home' ? null : jumpHome }];
    if (view === 'chapter') {
      list.push({
        label: chapter.title,
        siblings: courseData.map((c) => ({
          label: c.title,
          active: c.id === chapter.id,
          onSelect: () => {
            setState((prev) => ({ ...prev, chapterId: c.id }));
            window.scrollTo({ top: 0, behavior: 'auto' });
          },
        })),
      });
      if (expandedKey) {
        const secSiblings = [
          ...chapter.tocSections.map((s) => ({
            label: `${s.code} ${s.title}`,
            active: expandedKey === s.id,
            onSelect: () =>
              setExpandedByChapter((prev) => ({ ...prev, [chapter.id]: s.id })),
          })),
          {
            label: '典型母题带做',
            active: expandedKey === '__examples__',
            onSelect: () =>
              setExpandedByChapter((prev) => ({ ...prev, [chapter.id]: '__examples__' })),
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
    } else if (view === 'mol3d') {
      list.push({ label: '3D 分子实验室' });
    } else if (view === 'quiz') {
      list.push({ label: '一题一屏做题模式' });
    } else if (view === 'wrongbook') {
      list.push({ label: '错题本' });
    } else if (view === 'appendix') {
      list.push({ label: '附录数据速查' });
    }
    return list;
  }, [view, chapter, expandedKey, activeExpandedSection]);

  return (
    <div data-dawn-theme="indigo">
      <SplashIntro />
      <AuroraBackground theme="indigo" />
      <ToastStack toasts={toasts} />
      <BackToTop />

      <div className="pt-shell">
        <TopNav
          courseData={courseData}
          breadcrumbs={breadcrumbs}
          canGoBack={view !== 'home'}
          onGoBack={navigateBack}
          onSelectResult={handleSearchSelect}
          onOpenAppendix={() => navigateTo('appendix')}
          onOpenReset={() => setDrawerMode('reset')}
        />

        <main className="layered-main">
          {/* ========== VIEW 1: HOME OVERVIEW (Clean Cards Only, No Text Wall) ========== */}
          {view === 'home' && (
            <div className="home-view rb-page-enter" key="view-home">
              <section className="home-hero">
                <div className="home-eyebrow">
                  <FlaskConical size={14} strokeWidth={2} />
                  <span>浙大《普通化学》第七版 · 第 1—5 章交互复习系统</span>
                </div>
                <h1 className="home-title">
                  普通化学 <span className="dawn-grad-title">精讲手账</span>
                </h1>
                <p className="home-subtitle">
                  按章节逐节攻克核心概念、带做母题与全部 109 道课后原题，或随时切换沉浸刷题与 3D 空间构型。
                </p>

                <div className="home-stat-strip glass-card">
                  <div className="home-stat-item">
                    <span>总掌握进度</span>
                    <strong>
                      <Odometer value={totals.totalMastered} /> / {totals.totalEx} 题
                    </strong>
                  </div>
                  <div className="home-stat-item">
                    <span>批注目录</span>
                    <strong>
                      <Odometer value={totals.totalTocDone} /> / {totals.totalToc} 节
                    </strong>
                  </div>
                  <div className="home-stat-item">
                    <span>带做母题</span>
                    <strong>
                      <Odometer value={totals.totalWorkedDone} /> / {totals.totalWorked} 道
                    </strong>
                  </div>
                  <div className="quiz-track-wrap" style={{ minWidth: 220 }}>
                    <ChapterBar
                      segments={chapterSegments}
                      onSelectSegment={(seg) => navigateTo('chapter', { chapterId: seg.id })}
                    />
                  </div>
                </div>

                {lastStudyInfo && (
                  <div className="resume-study-card glass-card" id="resumeStudyBanner">
                    <div className="resume-study-meta">
                      <span className="resume-study-kicker">已自动保存上次进度</span>
                      <strong>{lastStudyInfo.title}</strong>
                      <small>{lastStudyInfo.detail}</small>
                    </div>
                    <KeyPressButton
                      variant="primary"
                      weight="light"
                      size="sm"
                      id="btnContinueLastStudy"
                      style={{ marginBottom: 0, flexShrink: 0 }}
                      onClick={handleResumeLastStudy}
                    >
                      <Play size={14} strokeWidth={2.3} />
                      <span>继续上次学习</span>
                    </KeyPressButton>
                  </div>
                )}
              </section>

              {/* Feature Entry Cards — DawnUI TiltCard */}
              <section className="home-section">
                <div className="home-section-head">
                  <h2>快捷功能入口</h2>
                  <span>交互工具与专项训练</span>
                </div>
                <div className="entry-cards-grid">
                  <TiltCard
                    as="button"
                    type="button"
                    interactive
                    className="entry-card"
                    glareColor="rgba(129, 140, 248, 0.22)"
                    onClick={() => navigateTo('mol3d')}
                  >
                    <div className="entry-card-top">
                      <span className="mol3d-icon-badge" aria-hidden="true">
                        <Atom size={20} strokeWidth={2} />
                      </span>
                      <ArrowRight size={17} strokeWidth={2} className="entry-arrow" />
                    </div>
                    <h3>3D 分子实验室</h3>
                    <p>7 种 VSEPR 典型分子球棍模型，支持拖动旋转、缩放与杂化对照。</p>
                  </TiltCard>

                  <TiltCard
                    as="button"
                    type="button"
                    interactive
                    className="entry-card"
                    glareColor="rgba(236, 72, 153, 0.22)"
                    onClick={() =>
                      navigateTo('quiz', {
                        quizInit: { chapterId: null, mode: 'objective' },
                      })
                    }
                  >
                    <div className="entry-card-top">
                      <span className="mol3d-icon-badge" aria-hidden="true">
                        <Target size={20} strokeWidth={2} />
                      </span>
                      <ArrowRight size={17} strokeWidth={2} className="entry-arrow" />
                    </div>
                    <h3>一题一屏刷题模式</h3>
                    <p>自选章节与题量，即选即锁、红绿判分与解析滑出，顶部实时进度条。</p>
                  </TiltCard>

                  <TiltCard
                    as="button"
                    type="button"
                    interactive
                    className="entry-card"
                    glareColor="rgba(244, 63, 94, 0.22)"
                    onClick={() => navigateTo('wrongbook')}
                  >
                    <div className="entry-card-top">
                      <span
                        className="mol3d-icon-badge"
                        style={{
                          background: 'linear-gradient(135deg, #e11d48 0%, #f43f5e 100%)',
                        }}
                        aria-hidden="true"
                      >
                        <AlertCircle size={20} strokeWidth={2} />
                      </span>
                      <span className="entry-count-badge num-tab">
                        <Odometer value={wrongBookCount} /> 题
                      </span>
                    </div>
                    <h3>错题本与卡壳题</h3>
                    <p>自动收录答错与标卡壳题目，支持定位原节或一键开启错题复测。</p>
                  </TiltCard>

                  <TiltCard
                    as="button"
                    type="button"
                    interactive
                    id="entryAppendixSearch"
                    className="entry-card"
                    glareColor="rgba(56, 189, 248, 0.22)"
                    onClick={() => navigateTo('appendix')}
                  >
                    <div className="entry-card-top">
                      <span
                        className="mol3d-icon-badge"
                        style={{
                          background: 'linear-gradient(135deg, #0284c7 0%, #38bdf8 100%)',
                        }}
                        aria-hidden="true"
                      >
                        <Database size={20} strokeWidth={2} />
                      </span>
                      <ArrowRight size={17} strokeWidth={2} className="entry-arrow" />
                    </div>
                    <h3>附录数据搜索</h3>
                    <p>Fuse.js 模糊检索电势、平衡常数、溶度积与热力学数据，一键填入计算器。</p>
                  </TiltCard>

                  <TiltCard
                    as="button"
                    type="button"
                    interactive
                    id="entryScientificCalc"
                    className="entry-card"
                    glareColor="rgba(16, 185, 129, 0.22)"
                    onClick={() => setCalcCommand({ openOnly: true })}
                  >
                    <div className="entry-card-top">
                      <span
                        className="mol3d-icon-badge"
                        style={{
                          background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
                        }}
                        aria-hidden="true"
                      >
                        <Calculator size={20} strokeWidth={2} />
                      </span>
                      <span className="entry-count-badge">快捷键 C</span>
                    </div>
                    <h3>悬浮科学计算器</h3>
                    <p>math.js 引擎 + 化学公式模板 + 3D 滴定曲面 + 虚拟手指实时按键演示。</p>
                  </TiltCard>
                </div>
              </section>

              {/* Chapter Cards Grid — DawnUI TiltCard */}
              <section className="home-section">
                <div className="home-section-head">
                  <h2>教材章节总览</h2>
                  <span>点击任意章节进入子目录</span>
                </div>
                <div className="chapter-cards-grid">
                  {courseData.map((ch) => {
                    const conceptCount = ch.tocSections.reduce(
                      (a, s) => a + (s.concepts?.length || 0),
                      0
                    );
                    const mastered = ch.exercises.filter(
                      (e) => getMastery(state, e.id) === 'mastered'
                    ).length;
                    const ratio = ch.exercises.length ? mastered / ch.exercises.length : 0;
                    const shortName = ch.title.replace(/^第\s*\d+\s*章\s*/, '');

                    return (
                      <TiltCard
                        key={ch.id}
                        as="button"
                        type="button"
                        interactive
                        className="chapter-card"
                        glareColor="rgba(129, 140, 248, 0.18)"
                        onClick={() => navigateTo('chapter', { chapterId: ch.id })}
                      >
                        <div className="chapter-card-top">
                          <span className="chapter-num-pill num-tab">CHAPTER 0{ch.number}</span>
                          <span className="chapter-page-pill num-tab">{ch.pageRange}</span>
                        </div>

                        <h3 className="chapter-card-title">{shortName}</h3>

                        <div className="chapter-card-metrics">
                          <span className="meta-chip">
                            <Layers size={12} strokeWidth={2} />
                            <span>
                              {ch.tocSections.length} 节 · {conceptCount} 知识点
                            </span>
                          </span>
                          <span className="meta-chip">
                            <GraduationCap size={12} strokeWidth={2} />
                            <span>
                              {ch.workedExamples.length} 母题 · {ch.exercises.length} 习题
                            </span>
                          </span>
                        </div>

                        <div className="chapter-card-progress">
                          <div className="chapter-prog-head">
                            <span>掌握进度</span>
                            <strong className="num-tab">
                              {mastered} / {ch.exercises.length}（{Math.round(ratio * 100)}%）
                            </strong>
                          </div>
                          <div className="quiz-track">
                            <div className="quiz-fill" style={{ transform: `scaleX(${ratio})` }} />
                          </div>
                        </div>
                      </TiltCard>
                    );
                  })}
                </div>
              </section>
            </div>
          )}

          {/* ========== VIEW 2: CHAPTER SUBDIRECTORY (DawnUI Single-Open Accordion) ========== */}
          {view === 'chapter' && (
            <div className="layered-page rb-page-enter" key={`view-chapter-${chapter.id}`}>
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
                      教材 {chapter.pageRange} · 课后习题 {chapter.exercisePageRange}（共{' '}
                      {chapter.exercises.length} 题）
                    </span>
                  </div>
                  <h1 className="dawn-grad-title">{chapter.title}</h1>
                  <p style={{ marginTop: 6 }}>
                    点击下方任意小节展开详细概念、公式与对应习题，同一时间仅展开一节以保持聚焦。
                  </p>
                </div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <KeyPressButton
                    variant="primary"
                    weight="light"
                    onClick={() =>
                      navigateTo('quiz', {
                        quizInit: { chapterId: chapter.id, mode: 'objective' },
                        resetQuizSession: true,
                      })
                    }
                  >
                    <Play size={15} strokeWidth={2.2} />
                    <span>本章刷题</span>
                  </KeyPressButton>
                </div>
              </TiltCard>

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
                              {(sec.concepts || []).length} 核心概念 · {(sec.formulas || []).length}{' '}
                              公式 · {secExercises.length} 道课后习题（已吃透 {masteredCount}/
                              {secExercises.length}）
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
                                label: '概念与公式批注',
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

                        {sectionTab === 'notes' ? (
                          <TocStage
                            chapter={miniChapter}
                            state={state}
                            highlightedSecId={highlightedSecId}
                            onToggleToc={handleToggleToc}
                            onJumpExercise={(cid, exId) => {
                              const targetEx = chapter.exercises.find((x) => x.id === exId);
                              const targetSec = targetEx?.sectionIds?.[0] || sec.id;
                              setExpandedByChapter((prev) => ({
                                ...prev,
                                [cid]: targetSec,
                              }));
                              setSectionTab('exercises');
                              setTimeout(() => {
                                const el = document.getElementById(`ex-card-${exId}`);
                                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                              }, 80);
                            }}
                            onNextToExamples={() =>
                              setExpandedByChapter((prev) => ({
                                ...prev,
                                [chapter.id]: '__examples__',
                              }))
                            }
                          />
                        ) : secExercises.length > 0 ? (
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
                            onResetChapterObjectiveAnswers={handleResetChapterObjectiveAnswers}
                            onSetMastery={handleSetMastery}
                            onBackToSection={() => setSectionTab('notes')}
                            onSubChoice={handleSubChoice}
                            onCommitMulti={handleCommitMulti}
                            onFillToggle={handleFillToggle}
                            onDraftChange={handleDraftChange}
                          />
                        ) : (
                          <div className="empty-state">
                            本节侧重背景与定性理解，课后无单独归属习题。
                          </div>
                        )}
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
                      已完成 {chapter.workedExamples.filter((e) => isExampleDone(state, e)).length} /{' '}
                      {chapter.workedExamples.length}
                    </span>
                  }
                >
                  <div className="accordion-body">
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
                        setTimeout(() => {
                          const el = document.getElementById(`ex-card-${exId}`);
                          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }, 80);
                      }}
                    />
                  </div>
                </AccordionItem>
              </div>
            </div>
          )}

          {/* ========== VIEW 3: DEDICATED 3D MOLECULAR LAB ========== */}
          {view === 'mol3d' && (
            <div className="layered-page rb-page-enter" key="view-mol3d">
              <Mol3DLab glareColor="rgba(129, 140, 248, 0.16)" />
            </div>
          )}

          {/* ========== VIEW 4: ONE-QUESTION-PER-SCREEN QUIZ MODE ========== */}
          {view === 'quiz' && (
            <QuizMode
              key={`quiz-${quizKey}`}
              courseData={courseData}
              initialChapterId={quizInit.chapterId}
              initialSourceMode={quizInit.mode}
              savedSession={state.quizSession}
              onSessionChange={handleQuizSessionChange}
              wrongKeysSet={wrongKeysSet}
              onRecordAnswer={handleRecordQuizAnswer}
              onOpenWrongBook={() => navigateTo('wrongbook')}
              onExit={jumpHome}
            />
          )}

          {/* ========== VIEW 5: WRONG BOOK ========== */}
          {view === 'wrongbook' && (
            <WrongBookView
              courseData={courseData}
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
                  expandKey: secId || courseData.find((c) => c.id === cid)?.tocSections[0]?.id,
                  secTab: 'exercises',
                  scrollTargetId: `ex-card-${exId}`,
                })
              }
              onMarkMastered={(exId) => handleSetMastery(exId, 'mastered')}
            />
          )}

          {/* ========== VIEW 6: APPENDIX DATA SEARCH (Fuse.js + KaTeX + Calc Bridge) ========== */}
          {view === 'appendix' && (
            <div className="layered-page" key="view-appendix">
              <AppendixSearchView
                toolsState={toolsState}
                onUpdateTools={updateToolsState}
                onFillCalculator={(cmd) => setCalcCommand(cmd)}
              />
            </div>
          )}

          <div className="pt-footer-credit" style={{ marginTop: 32 }}>
            <span>普通化学（第七版）前五章分层复习工作台 · 本地进度自动保存</span>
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

        <Drawer
          mode={drawerMode}
          chapter={chapter}
          onClose={() => setDrawerMode(null)}
          onResetAll={handleResetAllProgress}
          onNotify={pushToast}
        />

        <FloatingCalculator
          toolsState={toolsState}
          onUpdateTools={updateToolsState}
          externalCommand={calcCommand}
          onClearExternalCommand={() => setCalcCommand(null)}
          onNotify={pushToast}
        />
      </div>
    </div>
  );
}
