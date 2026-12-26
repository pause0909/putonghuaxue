import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Atom,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  FlaskConical,
  GraduationCap,
  Layers,
  Play,
  Target,
} from 'lucide-react';
import courseData from './data/courseData.json';
import {
  STORAGE_KEY,
  createDefaultState,
  getMastery,
  isExampleDone,
  loadInitialState,
  normalizeChoice,
} from './utils/storage';
import AuroraBackground from './components/reactbits/AuroraBackground';
import BlurText from './components/reactbits/BlurText';
import GradientText from './components/reactbits/GradientText';
import SpotlightCard from './components/reactbits/SpotlightCard';
import CountUp from './components/reactbits/CountUp';
import ScrollReveal from './components/reactbits/ScrollReveal';
import Magnet from './components/reactbits/Magnet';
import TopNav from './components/TopNav';
import Mol3DLab from './components/mol3d/Mol3DLab';
import TocStage from './components/TocStage';
import ExamplesStage from './components/ExamplesStage';
import ExercisesStage from './components/ExercisesStage';
import QuizMode from './components/QuizMode';
import WrongBookView from './components/WrongBookView';
import Drawer from './components/Drawer';
import { ChemText } from './utils/katex';

export default function App() {
  const [state, setState] = useState(() => loadInitialState(courseData));
  // Layered navigation: 'home' | 'chapter' | 'mol3d' | 'quiz' | 'wrongbook'
  const [view, setView] = useState('home');
  const [historyStack, setHistoryStack] = useState([]);
  // Single-open accordion memory per chapter: { [chapterId]: secId | '__examples__' | null }
  const [expandedByChapter, setExpandedByChapter] = useState({});
  // Inner tab per section when expanded: 'notes' | 'exercises'
  const [sectionTab, setSectionTab] = useState('notes');
  const [quizInit, setQuizInit] = useState({ chapterId: null, mode: 'objective' });
  const [drawerMode, setDrawerMode] = useState(null);
  const [highlightedSecId, setHighlightedSecId] = useState(null);

  const scrollMemoryRef = useRef({});

  const chapter = useMemo(
    () => courseData.find((c) => c.id === state.chapterId) || courseData[0],
    [state.chapterId]
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  const currentViewKey = view === 'chapter' ? `chapter:${state.chapterId}` : view;

  const navigateTo = (nextView, opts = {}) => {
    scrollMemoryRef.current[currentViewKey] = window.scrollY;
    setHistoryStack((prev) => [
      ...prev,
      { view, chapterId: state.chapterId, scrollY: window.scrollY },
    ]);
    if (opts.chapterId) {
      setState((prev) => ({ ...prev, chapterId: opts.chapterId }));
    }
    if (opts.expandKey !== undefined && (opts.chapterId || state.chapterId)) {
      const cid = opts.chapterId || state.chapterId;
      setExpandedByChapter((prev) => ({ ...prev, [cid]: opts.expandKey }));
    }
    if (opts.secTab) setSectionTab(opts.secTab);
    if (opts.quizInit) setQuizInit(opts.quizInit);
    setView(nextView);

    if (opts.scrollTargetId) {
      setTimeout(() => {
        const el = document.getElementById(opts.scrollTargetId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } else {
      requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'auto' }));
    }
  };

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

  // Compute global stats & wrong keys set
  const { totals, wrongKeysSet, wrongBookCount } = useMemo(() => {
    let totalEx = 0;
    let totalMastered = 0;
    let totalToc = 0;
    let totalTocDone = 0;
    let totalWorked = 0;
    let totalWorkedDone = 0;
    const wrongKeys = new Set();
    const wrongExSet = new Set();

    courseData.forEach((c) => {
      totalEx += c.exercises.length;
      totalMastered += c.exercises.filter((e) => getMastery(state, e.id) === 'mastered').length;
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
    });

    return {
      totals: { totalEx, totalMastered, totalToc, totalTocDone, totalWorked, totalWorkedDone },
      wrongKeysSet: wrongKeys,
      wrongBookCount: wrongExSet.size,
    };
  }, [state]);

  // Handlers shared with stage components
  const handleToggleToc = (secId) => {
    setState((prev) => ({
      ...prev,
      tocDone: { ...prev.tocDone, [secId]: !prev.tocDone?.[secId] },
    }));
  };

  const handleSetMastery = (exId, st) => {
    setState((prev) => ({
      ...prev,
      mastery: { ...prev.mastery, [exId]: st },
    }));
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

  // Build Breadcrumbs
  const breadcrumbs = useMemo(() => {
    const list = [{ label: '总览', onClick: view === 'home' ? null : jumpHome }];
    if (view === 'chapter') {
      list.push({
        label: chapter.title,
        onClick: expandedKey
          ? () => setExpandedByChapter((prev) => ({ ...prev, [chapter.id]: null }))
          : null,
      });
      if (expandedKey === '__examples__') {
        list.push({ label: '典型母题带做' });
      } else if (activeExpandedSection) {
        list.push({ label: `${activeExpandedSection.code} ${activeExpandedSection.title}` });
      }
    } else if (view === 'mol3d') {
      list.push({ label: '3D 分子实验室' });
    } else if (view === 'quiz') {
      list.push({ label: '一题一屏做题模式' });
    } else if (view === 'wrongbook') {
      list.push({ label: '错题本' });
    }
    return list;
  }, [view, chapter, expandedKey, activeExpandedSection]);

  const overallRatio = totals.totalEx ? totals.totalMastered / totals.totalEx : 0;

  return (
    <>
      <AuroraBackground theme="indigo" />
      <div className="pt-shell">
        <TopNav
          courseData={courseData}
          breadcrumbs={breadcrumbs}
          canGoBack={view !== 'home'}
          onGoBack={navigateBack}
          onSelectResult={handleSearchSelect}
          onOpenAppendix={() => setDrawerMode('appendix')}
          onOpenBackup={() => setDrawerMode('backup')}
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
                  <BlurText text="普通化学" stepDelay={30} />{' '}
                  <GradientText variant="indigo">
                    <BlurText text="精讲手账" stepDelay={34} />
                  </GradientText>
                </h1>
                <p className="home-subtitle">
                  按章节逐节攻克核心概念、带做母题与全部 109 道课后原题，或随时切换沉浸刷题与 3D 空间构型。
                </p>

                <div className="home-stat-strip glass-card">
                  <div className="home-stat-item">
                    <span>总掌握进度</span>
                    <strong>
                      <CountUp to={totals.totalMastered} /> / {totals.totalEx} 题
                    </strong>
                  </div>
                  <div className="home-stat-item">
                    <span>批注目录</span>
                    <strong>
                      <CountUp to={totals.totalTocDone} /> / {totals.totalToc} 节
                    </strong>
                  </div>
                  <div className="home-stat-item">
                    <span>带做母题</span>
                    <strong>
                      <CountUp to={totals.totalWorkedDone} /> / {totals.totalWorked} 道
                    </strong>
                  </div>
                  <div className="quiz-track-wrap">
                    <div className="quiz-track">
                      <div className="quiz-fill" style={{ transform: `scaleX(${overallRatio})` }} />
                    </div>
                  </div>
                </div>
              </section>

              {/* Feature Entry Cards */}
              <section className="home-section">
                <div className="home-section-head">
                  <h2>快捷功能入口</h2>
                  <span>交互工具与专项训练</span>
                </div>
                <div className="entry-cards-grid">
                  <ScrollReveal delay={0}>
                    <SpotlightCard
                      as="button"
                      type="button"
                      className="entry-card glass-card glass-card-hover"
                      spotlightColor="rgba(129, 140, 248, 0.20)"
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
                    </SpotlightCard>
                  </ScrollReveal>

                  <ScrollReveal delay={60}>
                    <SpotlightCard
                      as="button"
                      type="button"
                      className="entry-card glass-card glass-card-hover"
                      spotlightColor="rgba(236, 72, 153, 0.20)"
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
                    </SpotlightCard>
                  </ScrollReveal>

                  <ScrollReveal delay={120}>
                    <SpotlightCard
                      as="button"
                      type="button"
                      className="entry-card glass-card glass-card-hover"
                      spotlightColor="rgba(244, 63, 94, 0.20)"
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
                          <CountUp to={wrongBookCount} /> 题
                        </span>
                      </div>
                      <h3>错题本与卡壳题</h3>
                      <p>自动收录答错与标卡壳题目，支持定位原节或一键开启错题复测。</p>
                    </SpotlightCard>
                  </ScrollReveal>
                </div>
              </section>

              {/* Chapter Cards Grid */}
              <section className="home-section">
                <div className="home-section-head">
                  <h2>教材章节总览</h2>
                  <span>点击任意章节进入子目录</span>
                </div>
                <div className="chapter-cards-grid">
                  {courseData.map((ch, idx) => {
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
                      <ScrollReveal key={ch.id} delay={idx * 45}>
                        <SpotlightCard
                          as="button"
                          type="button"
                          className="chapter-card glass-card glass-card-hover"
                          spotlightColor="rgba(129, 140, 248, 0.18)"
                          onClick={() => navigateTo('chapter', { chapterId: ch.id })}
                        >
                          <div className="chapter-card-top">
                            <span className="chapter-num-pill num-tab">
                              CHAPTER 0{ch.number}
                            </span>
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
                        </SpotlightCard>
                      </ScrollReveal>
                    );
                  })}
                </div>
              </section>
            </div>
          )}

          {/* ========== VIEW 2: CHAPTER SUBDIRECTORY (Single-Open Accordion) ========== */}
          {view === 'chapter' && (
            <div className="layered-page rb-page-enter" key={`view-chapter-${chapter.id}`}>
              <SpotlightCard
                as="section"
                className="chapter-hero-compact glass-card"
                spotlightColor="rgba(236, 72, 153, 0.14)"
              >
                <div style={{ minWidth: 0 }}>
                  <div className="home-eyebrow" style={{ marginBottom: 6 }}>
                    <BookOpen size={13} strokeWidth={2} />
                    <span>
                      教材 {chapter.pageRange} · 课后习题 {chapter.exercisePageRange}（共{' '}
                      {chapter.exercises.length} 题）
                    </span>
                  </div>
                  <h1>
                    <GradientText variant="indigo">
                      <BlurText key={chapter.id} text={chapter.title} stepDelay={26} />
                    </GradientText>
                  </h1>
                  <p style={{ marginTop: 6 }}>
                    点击下方任意小节展开详细概念、公式与对应习题，同一时间仅展开一节以保持聚焦。
                  </p>
                </div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <Magnet strength={0.16}>
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() =>
                        navigateTo('quiz', {
                          quizInit: { chapterId: chapter.id, mode: 'objective' },
                        })
                      }
                    >
                      <Play size={15} strokeWidth={2.2} />
                      <span>本章刷题</span>
                    </button>
                  </Magnet>
                </div>
              </SpotlightCard>

              <div className="accordion-list">
                {chapter.tocSections.map((sec, idx) => {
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
                    <ScrollReveal key={sec.id} delay={idx * 40}>
                      <div
                        id={`acc-${sec.id}`}
                        className={`accordion-item glass-card ${isOpen ? 'is-open' : ''} ${
                          highlightedSecId === sec.id ? 'is-highlighted' : ''
                        }`}
                      >
                        <button
                          type="button"
                          className="accordion-trigger"
                          aria-expanded={isOpen}
                          onClick={() =>
                            setExpandedByChapter((prev) => ({
                              ...prev,
                              [chapter.id]: isOpen ? null : sec.id,
                            }))
                          }
                        >
                          <div className="acc-left">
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
                          </div>
                          <div className="acc-right">
                            <span className={`acc-badge ${done ? 'is-done' : ''}`}>
                              {done ? '已吃透' : '未标记'}
                            </span>
                            <ChevronDown size={18} strokeWidth={2} className="acc-chevron" />
                          </div>
                        </button>

                        {isOpen && (
                          <div className="accordion-body rb-page-enter">
                            <div className="acc-inner-tabs">
                              <button
                                type="button"
                                className={`filter-pill ${sectionTab === 'notes' ? 'is-active' : ''}`}
                                onClick={() => setSectionTab('notes')}
                              >
                                <BookOpen size={14} strokeWidth={2} />
                                <span>概念与公式批注</span>
                              </button>
                              <button
                                type="button"
                                className={`filter-pill ${sectionTab === 'exercises' ? 'is-active' : ''}`}
                                onClick={() => setSectionTab('exercises')}
                              >
                                <Target size={14} strokeWidth={2} />
                                <span>本节习题与解析 ({secExercises.length})</span>
                              </button>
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
                        )}
                      </div>
                    </ScrollReveal>
                  );
                })}

                {/* Single-open Accordion Entry for Chapter Worked Examples */}
                <ScrollReveal delay={chapter.tocSections.length * 40}>
                  <div
                    id="acc-__examples__"
                    className={`accordion-item glass-card ${
                      expandedKey === '__examples__' ? 'is-open' : ''
                    }`}
                  >
                    <button
                      type="button"
                      className="accordion-trigger"
                      aria-expanded={expandedKey === '__examples__'}
                      onClick={() =>
                        setExpandedByChapter((prev) => ({
                          ...prev,
                          [chapter.id]:
                            expandedKey === '__examples__' ? null : '__examples__',
                        }))
                      }
                    >
                      <div className="acc-left">
                        <span className="acc-status-dot is-accent">
                          <GraduationCap size={15} strokeWidth={2.2} />
                        </span>
                        <div className="acc-titles">
                          <strong>本章典型母题带做与换数变式</strong>
                          <small>
                            {chapter.workedExamples.length} 道高频母题 · 含分步互动引导与通法复盘
                          </small>
                        </div>
                      </div>
                      <div className="acc-right">
                        <span className="acc-badge">
                          已完成 {chapter.workedExamples.filter((e) => isExampleDone(state, e)).length} /{' '}
                          {chapter.workedExamples.length}
                        </span>
                        <ChevronDown size={18} strokeWidth={2} className="acc-chevron" />
                      </div>
                    </button>

                    {expandedKey === '__examples__' && (
                      <div className="accordion-body rb-page-enter">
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
                    )}
                  </div>
                </ScrollReveal>
              </div>
            </div>
          )}

          {/* ========== VIEW 3: DEDICATED 3D MOLECULAR LAB ========== */}
          {view === 'mol3d' && (
            <div className="layered-page rb-page-enter" key="view-mol3d">
              <Mol3DLab spotlightColor="rgba(129, 140, 248, 0.16)" />
            </div>
          )}

          {/* ========== VIEW 4: ONE-QUESTION-PER-SCREEN QUIZ MODE ========== */}
          {view === 'quiz' && (
            <QuizMode
              key={`quiz-${quizInit.chapterId || 'all'}-${quizInit.mode}`}
              courseData={courseData}
              initialChapterId={quizInit.chapterId}
              initialSourceMode={quizInit.mode}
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
                navigateTo('quiz', { quizInit: { chapterId: null, mode: 'wrong' } })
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

          <div className="pt-footer-credit" style={{ marginTop: 32 }}>
            <span>普通化学（第七版）前五章分层复习工作台 · 本地进度自动保存</span>
            <span className="rb-credit">
              UI 动效参考{' '}
              <a
                href="https://github.com/DavidHDev/react-bits"
                target="_blank"
                rel="noopener noreferrer"
              >
                React Bits
              </a>{' '}
              (MIT + Commons Clause, © David Haz)
            </span>
          </div>
        </main>

        <Drawer
          mode={drawerMode}
          chapter={chapter}
          state={state}
          onClose={() => setDrawerMode(null)}
          onImportState={(parsed) => setState({ ...createDefaultState(courseData), ...parsed })}
          onResetAll={() => setState(createDefaultState(courseData))}
        />
      </div>
    </>
  );
}
