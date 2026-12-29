import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  Brain,
  Calculator,
  Compass,
  Database,
  Flame,
  GraduationCap,
  Layers,
  Library,
  ListChecks,
  Play,
  Sigma,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { courseSummary, getCachedChapter, loadAllChapters, loadChapter } from './data/courseLoader';
import { TEACHER_SECTORS, TEACHER_TOTAL_PAGES } from './components/teacher/teacherSectors';
import {
  clearMustDoDone,
  EXAM_SUMMARY_META,
  getMustDoStats,
  loadMustDoDone,
  saveMustDoDone,
} from './data/examMeta';
import {
  ACHIEVEMENTS,
  applyMockExamResult,
  applyMustDoProgress,
  applyPracticeAnswer,
  clearGameState,
  createDefaultGameState,
  getLevelInfo,
  loadGameState,
  saveGameState,
} from './gamification/gamificationStore';
import {
  installAudioUnlock,
  loadSoundMuted,
  playGameSound,
  saveSoundMuted,
  unlockAudioContext,
} from './gamification/soundFx';
import GameFeedbackOverlay from './gamification/GameFeedbackOverlay';
import { applyFontScale, FONT_SCALE_OPTIONS, loadSavedFontScale } from './utils/fontScale';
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
  applyCustomMemoryRating,
  applyMemoryReview,
  clearMemoryState,
  createDefaultMemoryState,
  enqueueStudyCard,
  enqueueWrongCard,
  getMemorySummary,
  loadMemoryState,
  markConceptCardPracticed,
  removeStudyCard,
  saveMemoryState,
  updateCustomMemoryConfig,
} from './memory/memoryStore';
import {
  clearLibraryState,
  createDefaultLibraryState,
  loadLibraryState,
  saveLibraryState,
} from './components/library/libraryStorage';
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
  BackToTop,
  ChapterBar,
  KeyPressButton,
  Odometer,
  ToastStack,
} from './components/dawnui';
import TopNav from './components/TopNav';
import BottomNav from './components/BottomNav';
import CalculatorLauncher from './components/tools/CalculatorLauncher';
import SymbolPopoverHost from './components/symbols/SymbolPopoverHost';
import { stripChemToPlain } from './utils/plainChem';

// 所有非首屏页面、搜索、抽屉、工具与启动动画全部按需懒加载，保证手机微信首屏秒开
const SplashIntro = lazy(() => import('./components/SplashIntro'));
const ExamGuideView = lazy(() => import('./components/exam/ExamGuideView'));
const MockExamView = lazy(() => import('./components/exam/MockExamView'));
const AchievementsModal = lazy(() => import('./gamification/AchievementsModal'));
const TeacherFocusView = lazy(() => import('./components/teacher/TeacherFocusView'));
const OrbitalLabView = lazy(() => import('./components/orbital/OrbitalLabView'));
const HybridPredictorView = lazy(() => import('./components/hybrid/HybridPredictorView'));
const SymbolGuideView = lazy(() => import('./components/symbols/SymbolGuideView'));
const LibraryHubView = lazy(() => import('./components/library/LibraryHubView'));
const ChapterView = lazy(() => import('./components/ChapterView'));
const Mol3DLab = lazy(() => import('./components/mol3d/Mol3DLab'));
const QuizMode = lazy(() => import('./components/QuizMode'));
const WrongBookView = lazy(() => import('./components/WrongBookView'));
const AppendixSearchView = lazy(() => import('./components/tools/AppendixSearchView'));
const MemoryReviewView = lazy(() => import('./memory/MemoryReviewView'));
const ToolsHubView = lazy(() => import('./components/ToolsHubView'));
const FullScreenSearch = lazy(() => import('./components/FullScreenSearch'));
const Drawer = lazy(() => import('./components/Drawer'));

function shouldMountSplash() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }
  try {
    return sessionStorage.getItem('pt_splash_played_session_v1') !== '1';
  } catch {
    return false;
  }
}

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
    return { title: '3D 分子实验室', detail: '继续观察 24 种教材分子与配合物构型' };
  }
  if (ls.view === 'appendix') {
    return { title: '化学附录数据速查', detail: '继续检索标准电极电势、平衡常数与热力学数据' };
  }
  if (ls.view === 'tools') {
    return { title: '学习工具箱', detail: '继续使用附录速查、计算器与 3D 实验工具' };
  }
  if (ls.view === 'teacher') {
    const idx = (state.teacherState?.activeIdx || 0) + 1;
    return { title: `老师复习重点 · 第 ${idx} 张`, detail: '继续按命题分值逐页精讲与易错辨析' };
  }
  if (ls.view === 'orbital3d') {
    return { title: '3D 电子云交互实验室', detail: '继续探索 1s–4f 全部 30 个轨道、能级排布与杂化动画' };
  }
  if (ls.view === 'hybrid') {
    return { title: '杂化轨道速判器', detail: '继续分步判定分子杂化类型与空间构型' };
  }
  if (ls.view === 'symbols') {
    return { title: '符号大全与完整档案', detail: '继续检索全站 122 个化学符号完整档案与公式代入' };
  }
  if (ls.view === 'library') {
    return { title: '无机化学资料库', detail: '继续刷前五章题库、知识点卡、名词解释与符号大全' };
  }
  if (ls.view === 'exam-guide') {
    return { title: '期末考试导航与必做清单', detail: '继续查看考纲分值、必背常数与 27 项必做打卡' };
  }
  if (ls.view === 'mock-exam') {
    return { title: '全真模拟考试专区', detail: '继续 5 套 100 分全真模拟卷与成绩单复盘' };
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
  const [libState, setLibState] = useState(() => loadLibraryState());
  const [libraryInitialNav, setLibraryInitialNav] = useState(null);
  const [calcCommand, setCalcCommand] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchMounted, setSearchMounted] = useState(false);
  const [splashNeeded] = useState(() => shouldMountSplash());
  const [focusAppendixId, setFocusAppendixId] = useState(null);
  const [focusSymbolId, setFocusSymbolId] = useState(null);
  const [orbitalInit, setOrbitalInit] = useState({ tab: 'cloud', hybridId: 'sp3' });
  const [theme, setTheme] = useState(() => loadSavedTheme());
  const [fontScale, setFontScale] = useState(() => loadSavedFontScale());
  const [soundMuted, setSoundMuted] = useState(() => loadSoundMuted());
  const [mustDoDone, setMustDoDone] = useState(() => loadMustDoDone());
  const [gameState, setGameState] = useState(() => loadGameState());
  const [gameEvent, setGameEvent] = useState(null);
  const [achievementsOpen, setAchievementsOpen] = useState(false);
  const [examGuideInit, setExamGuideInit] = useState({ tab: 'overview', demoId: null });

  const soundMutedRef = useRef(soundMuted);
  soundMutedRef.current = soundMuted;
  const gameStateRef = useRef(gameState);
  gameStateRef.current = gameState;

  useEffect(() => {
    applyTheme(theme, { animate: false });
    applyFontScale(fontScale);
    installAudioUnlock();
  }, []); // sync initial DOM attribute, font-scale & Web Audio unlock once on mount

  const openFullSearch = useCallback(() => {
    window.dispatchEvent(new Event('app:dismiss-splash'));
    setSearchMounted(true);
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

  const updateLibState = useCallback((patch) => {
    setLibState((prev) => {
      const next = typeof patch === 'function' ? patch(prev) : { ...prev, ...patch };
      saveLibraryState(next);
      return next;
    });
  }, []);

  const handleToggleFavoriteSymbol = useCallback(
    (symId) => {
      if (!symId) return;
      updateToolsState((prev) => {
        const cur = Array.isArray(prev.favoriteSymbols) ? prev.favoriteSymbols : [];
        const exists = cur.includes(symId);
        const nextFavs = exists ? cur.filter((x) => x !== symId) : [symId, ...cur];
        return { ...prev, favoriteSymbols: nextFavs };
      });
    },
    [updateToolsState]
  );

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

  const handleChangeFontScale = useCallback(
    (nextScale) => {
      const applied = applyFontScale(nextScale);
      setFontScale(applied);
      const label = FONT_SCALE_OPTIONS.find((o) => o.id === applied)?.label || '标准';
      pushToast(`字号已切换为「${label}」，全站与公式已同步缩放`, 'info');
    },
    [pushToast]
  );

  const handleToggleSoundMuted = useCallback(() => {
    const next = !soundMutedRef.current;
    saveSoundMuted(next);
    soundMutedRef.current = next;
    setSoundMuted(next);
    if (!next) {
      unlockAudioContext();
      playGameSound('correct', false);
    }
    pushToast(next ? '答题反馈音效已静音' : '答题反馈音效已开启', 'info');
  }, [pushToast]);

  const handlePracticeFeedback = useCallback(
    ({ questionId, chapterId, isCorrect, isWrongReview = false, wrongMeta = null }) => {
      const res = applyPracticeAnswer(gameStateRef.current, {
        questionId,
        chapterId,
        isCorrect,
        isWrongReview,
      });
      gameStateRef.current = res.nextState;
      saveGameState(res.nextState);
      setGameState(res.nextState);

      const computedFeedback = res.feedback;
      if (computedFeedback) {
        setGameEvent(computedFeedback);
        const muted = soundMutedRef.current;
        if (computedFeedback.isCorrect) {
          const hasAch = (computedFeedback.newlyUnlocked || []).length > 0;
          if (computedFeedback.isRevenge) {
            playGameSound('revenge', muted);
            if (hasAch) window.setTimeout(() => playGameSound('achievement', soundMutedRef.current), 260);
          } else if (computedFeedback.combo >= 10 && computedFeedback.combo % 10 === 0) {
            playGameSound('combo10', muted, { combo: computedFeedback.combo });
            if (hasAch) window.setTimeout(() => playGameSound('achievement', soundMutedRef.current), 280);
          } else if (computedFeedback.combo === 5) {
            playGameSound('combo5', muted, { combo: 5 });
            if (hasAch) window.setTimeout(() => playGameSound('achievement', soundMutedRef.current), 260);
          } else if (computedFeedback.combo >= 2) {
            playGameSound('combo', muted, { combo: computedFeedback.combo });
            if (hasAch) window.setTimeout(() => playGameSound('achievement', soundMutedRef.current), 220);
          } else if (hasAch) {
            playGameSound('achievement', muted);
          } else {
            playGameSound('correct', muted);
          }
        } else {
          playGameSound('wrong', muted);
        }
      }

      if (!isCorrect && wrongMeta) {
        setMemoryState((prev) => {
          const next = enqueueStudyCard(prev, {
            id: wrongMeta.id,
            chapterId: wrongMeta.chapterId || 'ch1',
            title: wrongMeta.title || '高频判断错题',
            front: wrongMeta.front,
            back: wrongMeta.back,
            mnemonic: '错题已自动同步至 FSRS 记忆复习队列',
          });
          saveMemoryState(next);
          return next;
        });
      }
    },
    []
  );

  const handleToggleMustDo = useCallback(
    (itemId) => {
      setMustDoDone((prev) => {
        const nextChecked = !prev[itemId];
        const nextMap = { ...prev, [itemId]: nextChecked };
        saveMustDoDone(nextMap);
        const stats = getMustDoStats(nextMap);
        if (nextChecked) {
          const res = applyMustDoProgress(gameStateRef.current, { checked: true, percent: stats.percent });
          gameStateRef.current = res.nextState;
          saveGameState(res.nextState);
          setGameState(res.nextState);
          setGameEvent({
            id: `md-${Date.now()}`,
            isCorrect: true,
            xpGained: res.xpGained,
            combo: res.nextState.combo,
            newlyUnlocked: res.newlyUnlocked,
          });
          playGameSound(
            res.newlyUnlocked?.length > 0 ? 'achievement' : 'correct',
            soundMutedRef.current
          );
        }
        return nextMap;
      });
    },
    []
  );

  const handleFinishMockExam = useCallback(
    ({ paperId, paperTitle, score, calcScore, chapterScores, wrongItems = [] }) => {
      const res = applyMockExamResult(gameStateRef.current, {
        paperId,
        paperTitle,
        score,
        calcScore,
        chapterScores,
      });
      gameStateRef.current = res.nextState;
      saveGameState(res.nextState);
      setGameState(res.nextState);

      const resultMeta = { delta: res.delta, xpGained: res.xpGained };
      if (res.newlyUnlocked?.length > 0) {
        setGameEvent({
          id: `ex-${Date.now()}`,
          isCorrect: true,
          xpGained: res.xpGained,
          combo: res.nextState.combo,
          newlyUnlocked: res.newlyUnlocked,
        });
      }

      const muted = soundMutedRef.current;
      if (score >= 80) playGameSound('examAce', muted);
      else if (score >= 60) playGameSound('examPass', muted);
      else playGameSound('examDone', muted);
      if (res.newlyUnlocked?.length > 0) {
        window.setTimeout(() => playGameSound('achievement', soundMutedRef.current), 420);
      }

      // 自动同步本卷错题进 FSRS 记忆系统
      if (wrongItems.length > 0) {
        setMemoryState((prev) => {
          let cur = prev;
          wrongItems.slice(0, 20).forEach((w) => {
            cur = enqueueStudyCard(cur, {
              id: `mockwrong_${w.id}`,
              chapterId: w.chapterId || 'ch2',
              title: `模考错题 · ${w.sectionTitle}`,
              front: w.stem,
              back: `${w.answerText}${w.explain ? `\n${w.explain}` : ''}`,
              mnemonic: '模拟考错题已自动同步进 FSRS 记忆队列，答对后强化记忆间隔。',
            });
          });
          saveMemoryState(cur);
          return cur;
        });
      }

      return resultMeta;
    },
    []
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

  const handleUpdateTeacherState = useCallback((patch) => {
    setState((prev) => {
      const cur = prev.teacherState || {
        sector: 'all',
        sort: 'score',
        activeIdx: 0,
        mastered: {},
        tfAnswers: {},
      };
      const next = typeof patch === 'function' ? patch(cur) : { ...cur, ...patch };
      return { ...prev, teacherState: next };
    });
  }, []);

  const handlePushHybridHistory = useCallback((formula) => {
    setState((prev) => {
      const list = Array.isArray(prev.hybridHistory) ? prev.hybridHistory : [];
      const next = [formula, ...list.filter((x) => x.toLowerCase() !== formula.toLowerCase())].slice(0, 12);
      return { ...prev, hybridHistory: next };
    });
  }, []);

  const handleResetAllProgress = () => {
    clearStoredState();
    clearToolsState();
    clearLibraryState();
    clearMemoryState();
    clearVideoProgress();
    clearMustDoDone();
    clearGameState();
    try {
      localStorage.removeItem('pt_mock_exam_draft_v1');
    } catch {
      // ignore
    }
    scrollMemoryRef.current = {};
    setHistoryStack([]);
    setPracticeReturn(null);
    const fresh = createDefaultState(courseSummary);
    stateRef.current = fresh;
    setState(fresh);
    setToolsState(createDefaultToolsState());
    setLibState(createDefaultLibraryState());
    setMemoryState(createDefaultMemoryState());
    setMustDoDone({});
    setGameState(createDefaultGameState());
    setGameEvent(null);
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

  // 已入记忆队列的符号与名词 ID（用于高亮状态）
  const queuedSymbolIds = useMemo(
    () =>
      Object.keys(memoryState?.studyCards || {})
        .filter((k) => k.startsWith('sym_'))
        .map((k) => k.slice(4)),
    [memoryState]
  );

  const queuedTermIds = useMemo(
    () =>
      Object.keys(memoryState?.studyCards || {})
        .filter((k) => k.startsWith('term_'))
        .map((k) => k.slice(5)),
    [memoryState]
  );

  const handleToggleMemorySymbol = useCallback(
    (item, archive) => {
      if (!item?.id) return;
      const cid = `sym_${item.id}`;
      const exists = Boolean(memoryState?.studyCards?.[cid]);
      if (exists) {
        setMemoryState((prev) => removeStudyCard(prev, cid));
        pushToast(`已将符号 ${item.symbol} 移出记忆队列`, 'info');
      } else {
        setMemoryState((prev) =>
          enqueueStudyCard(prev, {
            cardId: cid,
            kind: 'symbol',
            chapterId: item.firstChapter || 'ch1',
            chapterTitle: item.firstChapterLabel || '符号大全',
            sectionId: archive?.conceptLinks?.[0]?.sectionId || null,
            sectionTitle: `符号档案 · ${item.name}`,
            question: `符号 $${item.latex}$（${item.name}）的含义、常用单位与正负号/适用条件是什么？`,
            answer: `${archive?.definition || item.meaning}${item.unit && item.unit !== '—' ? ` 常用单位：${item.unit}。` : ''}${archive?.signConvention ? ` ${archive.signConvention}` : ''}`,
            mnemonic: archive?.mnemonic || `${item.name}（${item.symbol}）：${item.reading}`,
          })
        );
        pushToast(`已将符号 ${item.symbol} 加入 FSRS 记忆队列`, 'ok');
      }
    },
    [memoryState, pushToast]
  );

  const handleToggleMemoryTerm = useCallback(
    (termItem) => {
      if (!termItem?.id) return;
      const cid = `term_${termItem.id}`;
      const exists = Boolean(memoryState?.studyCards?.[cid]);
      if (exists) {
        setMemoryState((prev) => removeStudyCard(prev, cid));
        pushToast(`已将「${termItem.term}」移出记忆队列`, 'info');
      } else {
        setMemoryState((prev) =>
          enqueueStudyCard(prev, {
            cardId: cid,
            kind: 'glossary',
            chapterId: termItem.chapterId || 'ch1',
            chapterTitle: `名词解释 · ${termItem.chapterId || ''}`,
            sectionId: termItem.sectionId || null,
            sectionTitle: `无机化学名词解释 · ${termItem.term}`,
            question: `请解释无机化学名词：「${termItem.term}」${termItem.en ? `（${termItem.en}）` : ''}。`,
            answer: `${termItem.definition}${termItem.formula ? ` 公式：${termItem.formula}` : ''}`,
            mnemonic: termItem.keyCue || `牢记关键词：${termItem.term}`,
          })
        );
        pushToast(`已将名词「${termItem.term}」加入 FSRS 记忆队列`, 'ok');
      }
    },
    [memoryState, pushToast]
  );

  const handleJumpToConceptCard = useCallback(
    (cid, secId, conceptId) => {
      if (conceptId) {
        const m = String(conceptId).match(/_c(\d+)$/);
        if (m && secId) {
          setState((prev) => ({
            ...prev,
            activeConceptBySec: { ...(prev.activeConceptBySec || {}), [secId]: Number(m[1]) },
          }));
        }
        setHighlightedConceptId(conceptId);
        setTimeout(() => setHighlightedConceptId(null), 2200);
      }
      navigateTo('chapter', {
        chapterId: cid || 'ch1',
        expandKey: secId || undefined,
        secTab: 'notes',
        scrollTargetId: conceptId ? `concept-card-${conceptId}` : secId ? `acc-${secId}` : undefined,
      });
    },
    [navigateTo]
  );

  const openLibraryAt = useCallback(
    (tab = 'bank', chapterId = null) => {
      setLibraryInitialNav({ tab, chapterId });
      navigateTo('library');
    },
    [navigateTo]
  );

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

  const handleUpdateCustomMemoryConfig = useCallback((patchOrUpdater) => {
    setMemoryState((prev) => updateCustomMemoryConfig(prev, patchOrUpdater));
  }, []);

  const handleCustomMemoryRate = useCallback(
    (cardId, rating) => {
      setMemoryState((prev) => applyCustomMemoryRating(prev, cardId, rating));
      if (rating === 1) pushToast('已记入「没记住」，本轮队尾再测一次（不影响今日 FSRS 队列）', 'info');
    },
    [pushToast]
  );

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
    const existing = state.exampleProgress?.[recKey]?.picked?.[sIdx];
    if (existing === undefined) {
      const step = variant?.steps?.[sIdx];
      if (step) {
        handlePracticeFeedback({
          questionId: `exstep_${recKey}_s${sIdx}`,
          chapterId: chapter?.id || state.chapterId || 'ch1',
          isCorrect: oIdx === step.correctIndex,
        });
      }
    }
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
      handlePracticeFeedback({
        questionId: `sub_${key}`,
        chapterId: chapter.id,
        isCorrect: !isWrong,
      });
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
    handlePracticeFeedback({
      questionId: `quiz_${q.id}`,
      chapterId: q.chapterId || q.chId || state.chapterId,
      isCorrect: !isWrong,
      isWrongReview: quizInit.mode === 'wrong',
    });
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

  const topBarMeta = useMemo(() => {
    if (view === 'home') return { title: '普通化学', subtitle: '前五章精讲' };
    if (view === 'exam-guide') return { title: '期末考试导航', subtitle: '考纲 · 必背常数 · 必做清单' };
    if (view === 'mock-exam') return { title: '模拟考试专区', subtitle: '5 套 100 分全真限时' };
    if (view === 'teacher') return { title: '老师复习重点', subtitle: '30 页分值版图' };
    if (view === 'orbital3d') return { title: '电子云交互实验室', subtitle: 'Three.js 3D' };
    if (view === 'hybrid') return { title: '杂化轨道速判器', subtitle: '分步推演' };
    if (view === 'chapter') {
      return {
        title: chapterSummary.title,
        subtitle: activeExpandedSection ? `${activeExpandedSection.code} ${activeExpandedSection.title}` : '章节目录',
      };
    }
    if (view === 'memory') return { title: '今日记忆复习', subtitle: 'FSRS' };
    if (view === 'tools') return { title: '学习工具箱', subtitle: '' };
    if (view === 'symbols') return { title: '符号大全', subtitle: '122 符号完整档案' };
    if (view === 'library') return { title: '无机化学资料库', subtitle: '前五章五合一专区' };
    if (view === 'appendix') return { title: '附录数据速查', subtitle: '' };
    if (view === 'mol3d') return { title: '3D 分子实验室', subtitle: '' };
    if (view === 'quiz') return { title: '一题一屏刷题', subtitle: '' };
    if (view === 'wrongbook') return { title: '错题本', subtitle: '' };
    return { title: '普通化学', subtitle: '' };
  }, [view, chapterSummary, activeExpandedSection]);

  const activeBottomTab =
    view === 'home'
      ? 'home'
      : view === 'teacher'
        ? 'teacher'
        : view === 'chapter'
          ? 'chapter'
          : view === 'memory'
            ? 'memory'
            : 'tools';

  const handleBottomNavSelect = useCallback(
    (tabId) => {
      if (tabId === 'home') {
        jumpHome();
      } else if (tabId === 'teacher') {
        navigateTo('teacher');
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

  const teacherMasteredCount = useMemo(
    () => Object.values(state.teacherState?.mastered || {}).filter(Boolean).length,
    [state.teacherState]
  );

  const mustDoStats = useMemo(() => getMustDoStats(mustDoDone), [mustDoDone]);
  const levelInfo = useMemo(() => getLevelInfo(gameState.xp || 0), [gameState.xp]);
  const unlockedAchCount = useMemo(
    () => ACHIEVEMENTS.filter((a) => Boolean(gameState.unlockedAchievements?.[a.id])).length,
    [gameState.unlockedAchievements]
  );

  return (
    <div data-dawn-theme="indigo" data-active-view={view}>
      {splashNeeded && (
        <Suspense fallback={null}>
          <SplashIntro />
        </Suspense>
      )}
      <AuroraBackground theme="indigo" />
      <ToastStack toasts={toasts} />
      <GameFeedbackOverlay
        event={gameEvent}
        combo={view === 'mock-exam' ? 0 : gameState.combo || 0}
        onClear={() => setGameEvent(null)}
      />
      <BackToTop />

      <div className="pt-shell">
        <TopNav
          title={topBarMeta.title}
          subtitle={topBarMeta.subtitle}
          canGoBack={view !== 'home'}
          soundMuted={soundMuted}
          onToggleSoundMuted={handleToggleSoundMuted}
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

              {/* 块 1.2：考试导航 & 模拟考试双核心冲刺入口 + 化学等级进度条 */}
              <section id="homeBlockExamSprint" className="home-block">
                <div className="home-block-head">
                  <h2 className="t-h2">期末冲刺 · 考试导航与全真模考</h2>
                  <span className="priority-star-badge is-top">★★★★★ 权威重整版</span>
                </div>

                <div className="home-tools-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
                  <button
                    type="button"
                    id="entryExamGuide"
                    className="u-card u-card-interactive home-tool-card"
                    onClick={() => {
                      setExamGuideInit({ tab: 'overview', demoId: null });
                      navigateTo('exam-guide');
                    }}
                  >
                    <div className="tool-hub-top">
                      <span className="tool-icon-badge is-rose" aria-hidden="true">
                        <ListChecks size={19} strokeWidth={2.2} />
                      </span>
                      <span className="u-pill-badge is-accent num-tab">
                        必做 {mustDoStats.done}/{mustDoStats.total}（{mustDoStats.percent}%）
                      </span>
                    </div>
                    <h3 className="t-h3">期末考试导航 · 必做清单</h3>
                    <p className="t-body-sm">
                      必背常数 R=8.314 / F=96485 · 三道计算方向 · 120 分钟题型分值 · 27 项必做打卡
                    </p>
                  </button>

                  <button
                    type="button"
                    id="entryMockExam"
                    className="u-card u-card-interactive home-tool-card"
                    onClick={() => navigateTo('mock-exam')}
                  >
                    <div className="tool-hub-top">
                      <span className="tool-icon-badge is-indigo" aria-hidden="true">
                        <GraduationCap size={19} strokeWidth={2.2} />
                      </span>
                      <span className="u-pill-badge is-accent">5 套 · 100 分</span>
                    </div>
                    <h3 className="t-h3">全真模拟考试专区</h3>
                    <p className="t-body-sm">
                      15选+10判+10填+4简答+3计算 · 90 分钟交卷规则 · 逐项自评与五章雷达图成绩单
                    </p>
                  </button>
                </div>

                {/* 迷你游戏化等级、今日目标与成就徽章墙入口 */}
                <button
                  type="button"
                  id="entryAchievementsWall"
                  className="u-card u-card-interactive home-game-strip"
                  onClick={() => setAchievementsOpen(true)}
                >
                  <div className="home-game-row">
                    <div className="home-game-level-badge">
                      <span className="home-level-chip num-tab">{levelInfo.badge}</span>
                      <span>{levelInfo.title}</span>
                      <span className="t-caption num-tab">({gameState.xp || 0} XP)</span>
                    </div>
                    <div className="home-game-metrics">
                      <span className="u-pill-badge num-tab">
                        <Flame size={13} strokeWidth={2.2} />
                        <span>今日 {gameState.dailyXp || 0}/{gameState.dailyGoalXp || 150} XP</span>
                      </span>
                      <span className="u-pill-badge is-accent num-tab">
                        <Trophy size={13} strokeWidth={2.2} />
                        <span>成就 {unlockedAchCount}/{ACHIEVEMENTS.length}</span>
                      </span>
                    </div>
                  </div>
                  <div className="home-xp-track" aria-hidden="true">
                    <div
                      className="home-xp-fill"
                      style={{ transform: `scaleX(${Math.max(0.03, levelInfo.progress)})` }}
                    />
                  </div>
                </button>
              </section>

              {/* 块 1.5：老师重点 · 命题分值版图条形图入口（轻量元数据，30 页详卡按需懒加载） */}
              <section id="homeBlockTeacher" className="home-block">
                <div className="home-block-head">
                  <h2 className="t-h2">老师重点 · 命题分值版图</h2>
                  <button
                    type="button"
                    id="entryTeacherFocus"
                    className="home-more-link"
                    onClick={() => navigateTo('teacher')}
                  >
                    <span>进入 30 页精讲</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
                <div className="u-card home-teacher-card" id="homeTeacherScoreCard">
                  <div className="home-teacher-head">
                    <div className="home-teacher-head-left">
                      <span className="tool-icon-badge is-terracotta" aria-hidden="true">
                        <Award size={19} strokeWidth={2.1} />
                      </span>
                      <div>
                        <h3 className="t-h3">七大板块按分值排序（热电双核心）</h3>
                        <p className="t-body-sm">
                          点任意板块直达对应 PDF 重点卡 · 已掌握{' '}
                          <strong className="num-tab">
                            {teacherMasteredCount}/{TEACHER_TOTAL_PAGES}
                          </strong>{' '}
                          页
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      id="btnOpenTeacherFocus"
                      className="u-pill-badge is-accent"
                      onClick={() => navigateTo('teacher')}
                    >
                      <span>逐页刷重点</span>
                      <ArrowRight size={12} />
                    </button>
                  </div>

                  <div className="home-score-bars" role="list" aria-label="七大板块命题分值条形图">
                    {TEACHER_SECTORS.map((sec) => {
                      const barColors = {
                        indigo: 'linear-gradient(90deg, #4f46e5, #818cf8)',
                        violet: 'linear-gradient(90deg, #7c3aed, #a78bfa)',
                        rose: 'linear-gradient(90deg, #e11d48, #fb7185)',
                        cyan: 'linear-gradient(90deg, #0284c7, #38bdf8)',
                        amber: 'linear-gradient(90deg, #d97706, #fbbf24)',
                        emerald: 'linear-gradient(90deg, #059669, #34d399)',
                        pink: 'linear-gradient(90deg, #db2777, #f472b6)',
                      };
                      return (
                        <button
                          key={sec.id}
                          type="button"
                          role="listitem"
                          className="home-score-row"
                          onClick={() => {
                            handleUpdateTeacherState({ sector: sec.id, activeIdx: 0 });
                            navigateTo('teacher');
                          }}
                        >
                          <span className="home-score-name">{sec.name}</span>
                          <span className="home-score-track" aria-hidden="true">
                            <span
                              className="home-score-fill"
                              style={{
                                display: 'block',
                                width: `${sec.barPercent}%`,
                                background: barColors[sec.colorKey] || barColors.indigo,
                              }}
                            />
                          </span>
                          <span className="home-score-tier">{sec.tier.slice(0, 2)}</span>
                        </button>
                      );
                    })}
                  </div>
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
                    id="entryInorgLibrary"
                    className="u-card u-card-interactive home-tool-card"
                    onClick={() => openLibraryAt('bank')}
                  >
                    <div className="tool-hub-top">
                      <span className="tool-icon-badge is-terracotta" aria-hidden="true">
                        <Library size={19} strokeWidth={2.1} />
                      </span>
                      <span className="u-pill-badge is-accent">五块合一</span>
                    </div>
                    <h3 className="t-h3">无机化学资料库</h3>
                    <p className="t-body-sm">前五章题库、知识点卡、名词解释、老师重点与符号档案</p>
                  </button>

                  <button
                    type="button"
                    id="entryOrbitalLab"
                    className="u-card u-card-interactive home-tool-card"
                    onClick={() => {
                      setOrbitalInit({ tab: 'cloud', hybridId: 'sp3' });
                      navigateTo('orbital3d');
                    }}
                  >
                    <div className="tool-hub-top">
                      <span className="tool-icon-badge is-indigo" aria-hidden="true">
                        <Sparkles size={19} strokeWidth={2.1} />
                      </span>
                      <span className="u-pill-badge">Three.js 3D</span>
                    </div>
                    <h3 className="t-h3">电子云交互实验室</h3>
                    <p className="t-body-sm">1s–4f 全 30 轨道、n+0.7l 能级排布、杂化拼合与 σ/π 键</p>
                  </button>

                  <button
                    type="button"
                    id="entryHybridPredictor"
                    className="u-card u-card-interactive home-tool-card"
                    onClick={() => navigateTo('hybrid')}
                  >
                    <div className="tool-hub-top">
                      <span className="tool-icon-badge is-violet" aria-hidden="true">
                        <Compass size={19} strokeWidth={2.1} />
                      </span>
                      <ArrowRight size={16} className="tool-arrow" />
                    </div>
                    <h3 className="t-h3">杂化速判器</h3>
                    <p className="t-body-sm">输入 CO₂/SO₂/NH₃ 等分步算出孤对、杂化与构型</p>
                  </button>

                  <button
                    type="button"
                    id="entrySymbolGuide"
                    className="u-card u-card-interactive home-tool-card"
                    onClick={() => navigateTo('symbols')}
                  >
                    <div className="tool-hub-top">
                      <span className="tool-icon-badge is-terracotta" aria-hidden="true">
                        <Sigma size={19} strokeWidth={2.1} />
                      </span>
                      <span className="u-pill-badge num-tab">315+ 符号</span>
                    </div>
                    <h3 className="t-h3">符号大全与档案</h3>
                    <p className="t-body-sm">全站 315+ 符号与渲染兜底收录，14 项完整档案、公式代入与记忆</p>
                  </button>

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

          {/* ========== VIEW 1.2: EXAM GUIDE & MUST-DO CHECKLIST (LAZY) ========== */}
          {view === 'exam-guide' && (
            <div className="layered-page" key="view-exam-guide">
              <Suspense fallback={<ViewFallback text="正在按需加载期末考试导航与必做清单…" />}>
                <ExamGuideView
                  initialTab={examGuideInit.tab}
                  initialDemoId={examGuideInit.demoId}
                  mustDoDone={mustDoDone}
                  onToggleMustDo={handleToggleMustDo}
                  onOpenMockExam={() => navigateTo('mock-exam')}
                  onOpenCalcTemplate={(cmd) => setCalcCommand(cmd)}
                  onNavigateTarget={(target) => {
                    if (target.view === 'library') {
                      openLibraryAt(target.tab || 'bank', target.chapterId || null);
                    } else if (target.view === 'chapter') {
                      navigateTo('chapter', {
                        chapterId: target.chapterId,
                        expandKey: target.expandKey,
                        secTab: target.secTab || 'notes',
                        scrollTargetId: target.scrollTargetId,
                      });
                    }
                  }}
                  onPushStudyToMemory={(card) => {
                    setMemoryState((prev) => {
                      const next = enqueueStudyCard(prev, card);
                      saveMemoryState(next);
                      return next;
                    });
                  }}
                  onPracticeFeedback={handlePracticeFeedback}
                  onNotify={pushToast}
                />
              </Suspense>
            </div>
          )}

          {/* ========== VIEW 1.3: MOCK EXAM ARENA (5 FULL PAPERS, LAZY) ========== */}
          {view === 'mock-exam' && (
            <div className="layered-page" key="view-mock-exam">
              <Suspense fallback={<ViewFallback text="正在按需加载 5 套全真模拟考试专区…" />}>
                <MockExamView
                  examHistory={gameState.examHistory || []}
                  onFinishExam={handleFinishMockExam}
                  onSyncWrongsToMemory={(wrongs) => {
                    setMemoryState((prev) => {
                      let cur = prev;
                      (wrongs || []).forEach((w) => {
                        cur = enqueueStudyCard(cur, {
                          id: `mockwrong_${w.id}`,
                          chapterId: w.chapterId || 'ch2',
                          title: `模考错题 · ${w.sectionTitle}`,
                          front: w.stem,
                          back: `${w.answerText}${w.explain ? `\n${w.explain}` : ''}`,
                          mnemonic: '模拟考错题已同步至 FSRS 记忆复习队列',
                        });
                      });
                      saveMemoryState(cur);
                      return cur;
                    });
                    pushToast(`已将 ${wrongs?.length || 0} 道错题同步至错题本与 FSRS 记忆队列`, 'success');
                  }}
                  onOpenCalculator={(cmd) => setCalcCommand(cmd)}
                  onNotify={pushToast}
                />
              </Suspense>
            </div>
          )}

          {/* ========== VIEW 1.5: TEACHER FOCUS (30-PAGE PDF ALIGNED, LAZY) ========== */}
          {view === 'teacher' && (
            <div className="layered-page" key="view-teacher">
              <Suspense fallback={<ViewFallback text="正在按需加载老师 30 页重点精讲…" />}>
                <TeacherFocusView
                  teacherState={state.teacherState}
                  onUpdateTeacher={handleUpdateTeacherState}
                  onJumpExercise={(cid, secId, exId) =>
                    navigateTo('chapter', {
                      chapterId: cid,
                      expandKey: secId,
                      secTab: 'exercises',
                      scrollTargetId: `ex-card-${exId}`,
                    })
                  }
                  onOpenOrbitalLab={() => {
                    setOrbitalInit({ tab: 'cloud', hybridId: 'sp3' });
                    navigateTo('orbital3d');
                  }}
                  onOpenHybridPredictor={() => navigateTo('hybrid')}
                  onOpenAppendix={() => navigateTo('appendix')}
                  onJumpLibraryBank={(chId) => openLibraryAt('bank', chId)}
                  onJumpLibraryNotes={(chId) => openLibraryAt('notes', chId)}
                  onJumpLibraryGlossary={(chId) => openLibraryAt('glossary', chId)}
                />
              </Suspense>
            </div>
          )}

          {/* ========== VIEW 1.6: 3D ORBITAL ELECTRONIC CLOUD LAB (LAZY Three.js) ========== */}
          {view === 'orbital3d' && (
            <div className="layered-page" key="view-orbital3d">
              <Suspense fallback={<ViewFallback text="正在按需加载 3D 电子云交互实验室…" />}>
                <OrbitalLabView
                  initialTab={orbitalInit.tab}
                  initialHybridId={orbitalInit.hybridId}
                />
              </Suspense>
            </div>
          )}

          {/* ========== VIEW 1.7: HYBRIDIZATION FAST PREDICTOR (LAZY) ========== */}
          {view === 'hybrid' && (
            <div className="layered-page" key="view-hybrid">
              <Suspense fallback={<ViewFallback text="正在按需加载杂化轨道速判器…" />}>
                <HybridPredictorView
                  hybridHistory={state.hybridHistory || []}
                  onPushHistory={handlePushHybridHistory}
                  onOpenOrbitalHybrid={(hid) => {
                    setOrbitalInit({ tab: 'hybrid', hybridId: hid || 'sp3' });
                    navigateTo('orbital3d');
                  }}
                />
              </Suspense>
            </div>
          )}

          {/* ========== VIEW 2: CHAPTER SUBDIRECTORY (Lazy ChapterView + Lazy Chapter JSON) ========== */}
          {view === 'chapter' && (
            <Suspense fallback={<ViewFallback text={`正在按需加载 ${chapterSummary.title}…`} />}>
              <ChapterView
                courseSummary={courseSummary}
                chapterSummary={chapterSummary}
                chapter={chapter}
                state={state}
                expandedKey={expandedKey}
                sectionTab={sectionTab}
                memoryDueCount={memorySummary.todayQueueCount}
                highlightedSecId={highlightedSecId}
                highlightedConceptId={highlightedConceptId}
                practiceReturn={practiceReturn}
                onSelectChapter={(cid) => {
                  setState((prev) => ({ ...prev, chapterId: cid }));
                  window.scrollTo({ top: 0, behavior: 'auto' });
                }}
                onSetExpandedByChapter={setExpandedByChapter}
                onSetSectionTab={setSectionTab}
                onNavigateMemory={() => navigateTo('memory')}
                onStartChapterQuiz={(cid) =>
                  navigateTo('quiz', {
                    quizInit: { chapterId: cid, mode: 'objective' },
                    resetQuizSession: true,
                  })
                }
                onToggleToc={handleToggleToc}
                onToggleConceptMastered={handleToggleConceptMastered}
                onChangeConceptIndex={handleChangeConceptIndex}
                onPracticeConcept={handlePracticeConcept}
                onCompletePracticeReturn={handleCompletePracticeReturn}
                onSetFilterStatus={(filterStatus) =>
                  setState((prev) => ({ ...prev, filterStatus }))
                }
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
                onSubChoice={handleSubChoice}
                onCommitMulti={handleCommitMulti}
                onFillToggle={handleFillToggle}
                onDraftChange={handleDraftChange}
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
                onUnlockAllSteps={handleUnlockAllSteps}
                onResetVariant={handleResetVariant}
                onScrollToElement={scrollToElementEventually}
              />
            </Suspense>
          )}

          {/* ========== VIEW 3: INDEPENDENT FSRS MEMORY SYSTEM ========== */}
          {view === 'memory' && (
            <Suspense fallback={<ViewFallback text="正在加载 FSRS 记忆系统…" />}>
              <MemoryReviewView
                memoryState={memoryState}
                onReviewCard={handleMemoryReview}
                onAddNewBatch={handleAddMemoryBatch}
                onUpdateCustomConfig={handleUpdateCustomMemoryConfig}
                onRateCustomCard={handleCustomMemoryRate}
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

          {/* ========== VIEW 7.5: SYMBOL NAME GUIDE (LAZY) ========== */}
          {view === 'symbols' && (
            <div className="layered-page" key="view-symbols">
              <Suspense fallback={<ViewFallback text="正在按需加载全站 315+ 符号完整档案…" />}>
                <SymbolGuideView
                  favorites={toolsState.favoriteSymbols || []}
                  queuedSymbolIds={queuedSymbolIds}
                  onToggleFavorite={handleToggleFavoriteSymbol}
                  onToggleMemorySymbol={handleToggleMemorySymbol}
                  onOpenCalculator={(cmd) => setCalcCommand(cmd)}
                  onJumpConcept={handleJumpToConceptCard}
                  onJumpExercise={(cid, secId, exId) =>
                    navigateTo('chapter', {
                      chapterId: cid,
                      expandKey: secId,
                      secTab: 'exercises',
                      scrollTargetId: `ex-card-${exId}`,
                    })
                  }
                  focusSymbolId={focusSymbolId}
                  onClearFocusSymbol={() => setFocusSymbolId(null)}
                  onNotify={pushToast}
                />
              </Suspense>
            </div>
          )}

          {/* ========== VIEW 7.6: INORGANIC CHEMISTRY LIBRARY HUB (LAZY 5-IN-1) ========== */}
          {view === 'library' && (
            <div className="layered-page" key="view-library">
              <Suspense fallback={<ViewFallback text="正在按需加载无机化学资料库专区…" />}>
                <LibraryHubView
                  libState={libState}
                  onUpdateLibState={updateLibState}
                  teacherState={state.teacherState}
                  onUpdateTeacher={handleUpdateTeacherState}
                  favoriteSymbols={toolsState.favoriteSymbols || []}
                  queuedSymbolIds={queuedSymbolIds}
                  queuedTermIds={queuedTermIds}
                  focusSymbolId={focusSymbolId}
                  onClearFocusSymbol={() => setFocusSymbolId(null)}
                  initialNav={libraryInitialNav}
                  onClearInitialNav={() => setLibraryInitialNav(null)}
                  onToggleFavoriteSymbol={handleToggleFavoriteSymbol}
                  onToggleMemorySymbol={handleToggleMemorySymbol}
                  onToggleMemoryTerm={handleToggleMemoryTerm}
                  onPushWrongToMemory={pushWrongToMemory}
                  onPracticeFeedback={handlePracticeFeedback}
                  onOpenCalculator={(cmd) => setCalcCommand(cmd)}
                  onJumpConcept={handleJumpToConceptCard}
                  onJumpExercise={(cid, secId, exId) =>
                    navigateTo('chapter', {
                      chapterId: cid,
                      expandKey: secId,
                      secTab: 'exercises',
                      scrollTargetId: `ex-card-${exId}`,
                    })
                  }
                  onOpenOrbitalLab={() => {
                    setOrbitalInit({ tab: 'cloud', hybridId: 'sp3' });
                    navigateTo('orbital3d');
                  }}
                  onOpenHybridPredictor={() => navigateTo('hybrid')}
                  onOpenAppendix={() => navigateTo('appendix')}
                  onNotify={pushToast}
                />
              </Suspense>
            </div>
          )}

          {/* ========== VIEW 8: TOOLS HUB (Lazy) ========== */}
          {view === 'tools' && (
            <div className="layered-page" key="view-tools">
              <Suspense fallback={<ViewFallback text="正在按需加载学习工具箱…" />}>
                <ToolsHubView
                  wrongBookCount={wrongBookCount}
                  teacherMasteredCount={teacherMasteredCount}
                  mustDoPercent={mustDoStats.percent}
                  unlockedAchievementsCount={unlockedAchCount}
                  totalAchievementsCount={ACHIEVEMENTS.length}
                  theme={theme}
                  onChangeTheme={handleChangeTheme}
                  onOpenExamGuide={() => {
                    setExamGuideInit({ tab: 'overview', demoId: null });
                    navigateTo('exam-guide');
                  }}
                  onOpenMockExam={() => navigateTo('mock-exam')}
                  onOpenAchievements={() => setAchievementsOpen(true)}
                  onOpenLibrary={() => openLibraryAt('bank')}
                  onOpenTeacher={() => navigateTo('teacher')}
                  onOpenOrbitalLab={() => {
                    setOrbitalInit({ tab: 'cloud', hybridId: 'sp3' });
                    navigateTo('orbital3d');
                  }}
                  onOpenHybridPredictor={() => navigateTo('hybrid')}
                  onOpenSymbols={() => navigateTo('symbols')}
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
              </Suspense>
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

      {/* 全屏极速搜索弹层（首次点击搜索才按需加载，不进首屏包） */}
      {searchMounted && (
        <Suspense fallback={null}>
          <FullScreenSearch
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            fullChapters={allChapters}
            onRequestFullData={ensureAllChapters}
            onSelectResult={handleSearchSelect}
          />
        </Suspense>
      )}

      {/* 独立顶层挂载的悬浮科学计算器：常驻所有页面，不随页面切换卸载，z-index 最高 */}
      <CalculatorLauncher
        toolsState={toolsState}
        onUpdateTools={updateToolsState}
        externalCommand={calcCommand}
        onClearExternalCommand={() => setCalcCommand(null)}
        onNotify={pushToast}
      />

      {/* 全局唯一符号点选详情浮层宿主（点击任意页面符号原地弹出，首屏零重包） */}
      <SymbolPopoverHost
        favorites={toolsState.favoriteSymbols || []}
        queuedSymbolIds={queuedSymbolIds}
        onToggleFavorite={handleToggleFavoriteSymbol}
        onToggleMemorySymbol={handleToggleMemorySymbol}
        onOpenCalculator={(cmd) => setCalcCommand(cmd)}
        onOpenInTool={(symId) => {
          setFocusSymbolId(symId);
          openLibraryAt('symbols');
        }}
        onNotify={pushToast}
      />

      {/* 顶层抽屉弹层（设置 / 附录 / 重置确认），按需加载 */}
      {drawerMode && (
        <Suspense fallback={null}>
          <Drawer
            mode={drawerMode}
            chapter={chapter || chapterSummary}
            theme={theme}
            onChangeTheme={handleChangeTheme}
            fontScale={fontScale}
            onChangeFontScale={handleChangeFontScale}
            soundMuted={soundMuted}
            onToggleSoundMuted={handleToggleSoundMuted}
            onOpenReset={() => setDrawerMode('reset')}
            onClose={() => setDrawerMode(null)}
            onResetAll={handleResetAllProgress}
            onNotify={pushToast}
          />
        </Suspense>
      )}

      {/* 化学成就徽章墙弹窗（按需懒加载） */}
      {achievementsOpen && (
        <Suspense fallback={null}>
          <AchievementsModal
            open={achievementsOpen}
            gameState={gameState}
            onClose={() => setAchievementsOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
