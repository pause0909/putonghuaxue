import { useEffect, useMemo, useState } from 'react';
import courseData from './data/courseData.json';
import {
  STORAGE_KEY,
  createDefaultState,
  getMastery,
  isExampleDone,
  loadInitialState,
} from './utils/storage';
import AmbientBackdrop from './components/reactbits/AmbientBackdrop';
import BlurText from './components/reactbits/BlurText';
import ClickSpark from './components/reactbits/ClickSpark';
import SpotlightCard from './components/reactbits/SpotlightCard';
import Mol3DLab from './components/mol3d/Mol3DLab';
import TocStage from './components/TocStage';
import ExamplesStage from './components/ExamplesStage';
import ExercisesStage from './components/ExercisesStage';
import Drawer from './components/Drawer';

export default function App() {
  const [state, setState] = useState(() => loadInitialState(courseData));
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState(null); // null | 'appendix' | 'backup'
  const [highlightedSecId, setHighlightedSecId] = useState(null);

  const chapter = useMemo(
    () => courseData.find((c) => c.id === state.chapterId) || courseData[0],
    [state.chapterId]
  );

  // Persist to localStorage (same key as legacy page)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota / private mode
    }
  }, [state]);

  // Sync URL hash
  useEffect(() => {
    const h =
      `#${state.chapterId}/${state.stage}` +
      (state.selectedExerciseId ? `/${state.selectedExerciseId}` : '');
    if (window.location.hash !== h) {
      window.history.replaceState(null, '', h);
    }
  }, [state.chapterId, state.stage, state.selectedExerciseId]);

  const totals = useMemo(() => {
    let totalEx = 0;
    let totalMastered = 0;
    let totalToc = 0;
    let totalTocDone = 0;
    let totalWorked = 0;
    let totalWorkedDone = 0;
    courseData.forEach((c) => {
      totalEx += c.exercises.length;
      totalMastered += c.exercises.filter((e) => getMastery(state, e.id) === 'mastered').length;
      totalToc += c.tocSections.length;
      totalTocDone += c.tocSections.filter((s) => state.tocDone?.[s.id]).length;
      totalWorked += c.workedExamples.length;
      totalWorkedDone += c.workedExamples.filter((e) => isExampleDone(state, e)).length;
    });
    return { totalEx, totalMastered, totalToc, totalTocDone, totalWorked, totalWorkedDone };
  }, [state]);

  const chapterStats = useMemo(() => {
    const tocDoneCount = chapter.tocSections.filter((s) => state.tocDone?.[s.id]).length;
    const exDoneCount = chapter.workedExamples.filter((e) => isExampleDone(state, e)).length;
    const masteredCount = chapter.exercises.filter(
      (e) => getMastery(state, e.id) === 'mastered'
    ).length;
    const stuckCount = chapter.exercises.filter((e) => getMastery(state, e.id) === 'stuck').length;
    return { tocDoneCount, exDoneCount, masteredCount, stuckCount };
  }, [chapter, state]);

  const handleToggleSidebar = () => {
    if (window.innerWidth <= 960) {
      setMobileSidebarOpen((v) => !v);
    } else {
      setSidebarCollapsed((v) => !v);
    }
  };

  const scrollToElement = (id, highlightSec = null) => {
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (highlightSec) {
        setHighlightedSecId(highlightSec);
        setTimeout(() => setHighlightedSecId(null), 1600);
      }
    }, 60);
  };

  const handleJumpSection = (chId, secId) => {
    setState((prev) => ({
      ...prev,
      chapterId: chId,
      stage: 'toc',
      selectedExerciseId: null,
    }));
    setMobileSidebarOpen(false);
    scrollToElement(`sec-card-${secId}`, secId);
  };

  const handleJumpExercise = (chId, exId) => {
    setState((prev) => ({
      ...prev,
      chapterId: chId,
      stage: 'exercises',
      filterStatus: 'all',
      filterSection: 'all',
      searchQuery: '',
      selectedExerciseId: exId,
    }));
    setMobileSidebarOpen(false);
    scrollToElement(`ex-card-${exId}`);
  };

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
      const picked = { ...prevRec.picked, [sIdx]: oIdx };
      const solved = { ...prevRec.solved };
      let unlocked = prevRec.unlocked || 0;
      if (oIdx === variant.steps[sIdx].correctIndex) {
        solved[sIdx] = true;
        unlocked = Math.max(unlocked, sIdx + 1);
      }
      return {
        ...prev,
        exampleProgress: {
          ...prev.exampleProgress,
          [recKey]: { unlocked, solved, picked },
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
        const cur = Array.isArray(nextSub[key]) ? [...nextSub[key]] : [];
        const i = cur.indexOf(val);
        if (i >= 0) cur.splice(i, 1);
        else cur.push(val);
        if (cur.length) nextSub[key] = cur;
        else delete nextSub[key];
      } else {
        nextSub[key] = val;
      }
      return { ...prev, subAnswers: nextSub };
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

  const chaptersToShow = state.sidebarAllChapters ? courseData : [chapter];
  const totalRatio = totals.totalEx ? totals.totalMastered / totals.totalEx : 0;

  return (
    <>
      <AmbientBackdrop variant="paper" />
      <ClickSpark sparkColor="#234D7B" className="pt-shell">
        <header className="topbar">
          <div className="topbar-inner">
            <div className="brand-group">
              <button
                type="button"
                className="icon-btn"
                id="btnToggleSidebar"
                aria-label="折叠或展开目录栏"
                title="切换左侧批注目录"
                onClick={handleToggleSidebar}
              >
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
                <span>目录</span>
              </button>
              <div className="brand-title">
                <span>普通化学精讲手账</span>
                <span className="brand-sub">浙大第七版（第 1 至 5 章全习题）</span>
              </div>
            </div>

            <nav className="chapter-tabs" id="chapterTabs" aria-label="章节切换">
              {courseData.map((ch) => {
                const mastered = ch.exercises.filter(
                  (e) => getMastery(state, e.id) === 'mastered'
                ).length;
                const active = ch.id === state.chapterId;
                const shortName = ch.title.replace(/^第\s*\d+\s*章\s*/, '');
                return (
                  <button
                    key={ch.id}
                    type="button"
                    className={`ch-tab ${active ? 'is-active' : ''}`}
                    onClick={() => {
                      setState((prev) => ({
                        ...prev,
                        chapterId: ch.id,
                        filterSection: 'all',
                        selectedExerciseId: null,
                      }));
                      window.scrollTo({ top: 0, behavior: 'auto' });
                    }}
                  >
                    <span>
                      {ch.number} {shortName}
                    </span>
                    <span className="ch-count num-tab">
                      {mastered}/{ch.exercises.length}
                    </span>
                  </button>
                );
              })}
            </nav>

            <div className="topbar-actions">
              <button
                type="button"
                className="icon-btn"
                id="btnAppendix"
                title="查看教材书末附录常数"
                onClick={() => setDrawerMode('appendix')}
              >
                <svg
                  aria-hidden="true"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                </svg>
                <span>附录常数</span>
              </button>
              <button
                type="button"
                className="icon-btn"
                id="btnBackup"
                title="导出或导入本地学习进度"
                onClick={() => setDrawerMode('backup')}
              >
                <svg
                  aria-hidden="true"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>进度备份</span>
              </button>
            </div>
          </div>
        </header>

        <Mol3DLab spotlightColor="rgba(35, 77, 123, 0.08)" />

        <div className={`workbench ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`} id="workbench">
          <aside
            className={`sidebar ${mobileSidebarOpen ? 'mobile-open' : ''}`}
            id="sidebar"
            aria-label="总目录批注与题号导航"
          >
            <div className="sidebar-head">
              <h2 id="sidebarTitle">
                {state.sidebarAllChapters ? '前五章总目录全景' : `第 ${chapter.number} 章批注目录`}
              </h2>
              <button
                type="button"
                className="sidebar-scope-btn"
                id="btnSidebarScope"
                onClick={() =>
                  setState((prev) => ({
                    ...prev,
                    sidebarAllChapters: !prev.sidebarAllChapters,
                  }))
                }
              >
                {state.sidebarAllChapters ? '只看本章目录' : '看全五章总目'}
              </button>
            </div>

            <div className="toc-tree-list" id="tocTree">
              {chaptersToShow.map((c) => (
                <div key={c.id}>
                  {state.sidebarAllChapters && (
                    <div
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontWeight: 700,
                        fontSize: 13,
                        color: 'var(--accent-indigo)',
                        margin: '8px 0 4px',
                      }}
                    >
                      {c.title}（习题 {c.exercisePageRange}）
                    </div>
                  )}
                  {c.tocSections.map((sec) => {
                    const done = Boolean(state.tocDone?.[sec.id]);
                    const linked = sec.linkedExercises || [];
                    const mCount = linked.filter(
                      (id) => getMastery(state, id) === 'mastered'
                    ).length;
                    return (
                      <div key={sec.id} className={`toc-tree-item ${done ? 'is-done' : ''}`}>
                        <div className="toc-tree-top">
                          <button
                            type="button"
                            className="toc-tree-link"
                            onClick={() => handleJumpSection(c.id, sec.id)}
                          >
                            {sec.code} {sec.title}
                          </button>
                          <button
                            type="button"
                            className={`toc-check-mini ${done ? 'is-done' : ''}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleToc(sec.id);
                            }}
                          >
                            {done ? '已懂' : '未标记'}
                          </button>
                        </div>
                        {(sec.subsections || []).length > 0 && (
                          <div className="toc-subs">
                            {sec.subsections.map((sub) => (
                              <div className="toc-sub-line" key={sub.code}>
                                <span>
                                  {sub.code} {sub.title}
                                </span>
                                <span className="num-tab">{sub.page}</span>
                              </div>
                            ))}
                          </div>
                        )}
                        <div className="toc-tree-meta">
                          <span>{sec.page}</span>
                          <span className="num-tab">
                            关联习题 {mCount}/{linked.length} 已吃透
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            {!state.sidebarAllChapters && (
              <div className="matrix-box" id="matrixBox">
                <div className="matrix-head">
                  <span>本章课后题号速跳</span>
                  <span id="matrixSummary" className="num-tab">
                    {chapterStats.masteredCount}/{chapter.exercises.length} 已吃透
                  </span>
                </div>
                <div className="matrix-grid" id="matrixGrid">
                  {chapter.exercises.map((ex) => {
                    const st = getMastery(state, ex.id);
                    const sel = state.selectedExerciseId === ex.id;
                    return (
                      <button
                        key={ex.id}
                        type="button"
                        className={`q-cell st-${st} ${sel ? 'is-selected' : ''}`}
                        title={`第 ${ex.num} 题 (${ex.page})`}
                        onClick={() => handleJumpExercise(chapter.id, ex.id)}
                      >
                        {ex.num}
                      </button>
                    );
                  })}
                </div>
                <div className="matrix-legend">
                  <span className="legend-item">
                    <span className="legend-swatch" />
                    未开始
                  </span>
                  <span className="legend-item">
                    <span className="legend-swatch st-stuck" />
                    卡壳
                  </span>
                  <span className="legend-item">
                    <span className="legend-swatch st-familiar" />
                    基本会
                  </span>
                  <span className="legend-item">
                    <span className="legend-swatch st-mastered" />
                    已吃透
                  </span>
                </div>
              </div>
            )}
          </aside>

          <main className="main-pane" id="mainPane">
            <SpotlightCard
              as="section"
              className="chapter-banner"
              spotlightColor="rgba(184, 59, 42, 0.07)"
            >
              <div className="banner-row">
                <h1 className="banner-title">
                  <BlurText key={chapter.id} text={chapter.title} stepDelay={28} />
                </h1>
                <span className="banner-pages">
                  教材 {chapter.pageRange}（课后习题 {chapter.exercisePageRange}，共{' '}
                  {chapter.exercises.length} 题）
                </span>
              </div>
              <p
                className="banner-overview"
                dangerouslySetInnerHTML={{ __html: chapter.overview }}
              />
              <div className="banner-route">
                <strong>通关路线：</strong>
                <span dangerouslySetInnerHTML={{ __html: chapter.studyOrderHint }} />
              </div>
            </SpotlightCard>

            <div className="stage-bar" role="tablist" aria-label="学习阶段切换">
              <button
                type="button"
                role="tab"
                aria-selected={state.stage === 'toc'}
                className={`stage-btn ${state.stage === 'toc' ? 'is-active' : ''}`}
                onClick={() =>
                  setState((prev) => ({ ...prev, stage: 'toc', selectedExerciseId: null }))
                }
              >
                <span className="stage-step-label">阶段一（做题前先打底）</span>
                <span className="stage-title">总目录概念与公式批注</span>
                <span className="stage-stat num-tab">
                  已吃透 {chapterStats.tocDoneCount} / {chapter.tocSections.length} 节
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={state.stage === 'examples'}
                className={`stage-btn ${state.stage === 'examples' ? 'is-active' : ''}`}
                onClick={() =>
                  setState((prev) => ({ ...prev, stage: 'examples', selectedExerciseId: null }))
                }
              >
                <span className="stage-step-label">阶段二（手把手带做几遍）</span>
                <span className="stage-title">典型例题带做与变式复练</span>
                <span className="stage-stat num-tab">
                  已完成 {chapterStats.exDoneCount} / {chapter.workedExamples.length} 道母题
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={state.stage === 'exercises'}
                className={`stage-btn ${state.stage === 'exercises' ? 'is-active' : ''}`}
                onClick={() => setState((prev) => ({ ...prev, stage: 'exercises' }))}
              >
                <span className="stage-step-label">阶段三（教材原题全攻克）</span>
                <span className="stage-title">本章全部课后习题实战</span>
                <span className="stage-stat num-tab">
                  已吃透 {chapterStats.masteredCount} / {chapter.exercises.length} 题
                </span>
              </button>
            </div>

            <div id="stageContent">
              {state.stage === 'toc' && (
                <TocStage
                  chapter={chapter}
                  state={state}
                  highlightedSecId={highlightedSecId}
                  onToggleToc={handleToggleToc}
                  onJumpExercise={handleJumpExercise}
                  onNextToExamples={() => {
                    setState((prev) => ({ ...prev, stage: 'examples', selectedExerciseId: null }));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              )}

              {state.stage === 'examples' && (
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
                  onJumpExercise={handleJumpExercise}
                />
              )}

              {state.stage === 'exercises' && (
                <ExercisesStage
                  chapter={chapter}
                  state={state}
                  onSetFilterStatus={(filterStatus) =>
                    setState((prev) => ({ ...prev, filterStatus }))
                  }
                  onSetFilterSection={(filterSection) =>
                    setState((prev) => ({ ...prev, filterSection }))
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
                  onSetMastery={handleSetMastery}
                  onBackToSection={(sid) => handleJumpSection(chapter.id, sid)}
                  onSubChoice={handleSubChoice}
                  onFillToggle={handleFillToggle}
                  onDraftChange={handleDraftChange}
                />
              )}
            </div>

            <div className="pt-footer-credit">
              <span>普通化学（第七版）前五章精讲手账 · 本地进度自动保存</span>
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
        </div>

        <footer className="bottombar">
          <div className="bottombar-inner">
            <div className="progress-stats">
              <div className="stat-pair">
                <span>五章总吃透</span>
                <strong id="statTotalMastered" className="num-tab">
                  {totals.totalMastered} / {totals.totalEx}
                </strong>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    id="totalProgressBar"
                    style={{ transform: `scaleX(${totalRatio})` }}
                  />
                </div>
              </div>
              <div className="stat-pair">
                <span>目录批注已懂</span>
                <strong id="statTocDone" className="num-tab">
                  {totals.totalTocDone} / {totals.totalToc}
                </strong>
              </div>
              <div className="stat-pair">
                <span>带做母题完成</span>
                <strong id="statExDone" className="num-tab">
                  {totals.totalWorkedDone} / {totals.totalWorked}
                </strong>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button
                type="button"
                className="btn-secondary bottombar-stuck-btn"
                style={{ height: 32, fontSize: 13 }}
                id="btnQuickStuck"
                onClick={() => {
                  setState((prev) => ({
                    ...prev,
                    stage: 'exercises',
                    filterStatus: prev.filterStatus === 'stuck' ? 'all' : 'stuck',
                  }));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                卡壳题 ({chapterStats.stuckCount})
              </button>
            </div>
          </div>
        </footer>

        <Drawer
          mode={drawerMode}
          chapter={chapter}
          state={state}
          onClose={() => setDrawerMode(null)}
          onImportState={(parsed) => setState({ ...createDefaultState(courseData), ...parsed })}
          onResetAll={() => setState(createDefaultState(courseData))}
        />
      </ClickSpark>
    </>
  );
}
