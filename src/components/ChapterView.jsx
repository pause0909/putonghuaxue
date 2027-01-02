import { lazy, Suspense, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronRight,
  Compass,
  Flame,
  GraduationCap,
  Play,
  Sparkles,
  Target,
  Video,
} from 'lucide-react';
import { getConceptExtra } from '../data/conceptExtras';
import { getConceptVideo } from '../data/biliVideos';
import { getConceptPriority, getSectionPriority, renderStarsText } from '../data/examMeta';
import { LIBRARY_META } from '../data/library/libraryLoader';
import { getMastery, isExampleDone } from '../utils/storage';
import { LeiBoxButton, LeiBoxCard } from './leibox';
import { ChemText, stripChemToPlain } from '../utils/katex';
import '../styles/concept-card.css';

const ConceptDetailView = lazy(() => import('./ConceptDetailView'));
const ExamplesStage = lazy(() => import('./ExamplesStage'));
const ExercisesStage = lazy(() => import('./ExercisesStage'));
const ChapterMethodsStage = lazy(() => import('./ChapterMethodsStage'));

function StageFallback({ text = '正在按需加载本节内容…' }) {
  return <div className="lazy-view-loader">{text}</div>;
}

export default function ChapterView({
  courseSummary,
  chapterSummary,
  chapter,
  state,
  memoryState,
  activeConceptId = null,
  subView = null, // null | 'concept' | 'exercises' | 'examples' | 'methods'
  activeSecId = null,
  memoryDueCount,
  highlightedSecId,
  practiceReturn,
  onSelectChapter,
  onOpenConceptDetail,
  onSwitchConceptDetail,
  onOpenSectionExercises,
  onOpenChapterExamples,
  onOpenChapterMethods,
  onBackFromDetail,
  onNavigateMemory,
  onStartChapterQuiz,
  onToggleToc,
  onToggleConceptMastered,
  onRateConceptMemory,
  onPracticeConcept,
  onCompletePracticeReturn,
  onSetFilterStatus,
  onSetSearchQuery,
  onResetFilters,
  onResetChapterObjectiveAnswers,
  onSetMastery,
  onSubChoice,
  onCommitMulti,
  onFillToggle,
  onDraftChange,
  onSelectExample,
  onSelectVariant,
  onPickOption,
  onUnlockAllSteps,
  onResetVariant,
  onJumpExercise,
  onNotify,
}) {
  const [listFilter, setListFilter] = useState('all'); // all | unmastered | top

  const sortedSections = useMemo(() => {
    if (!chapter?.tocSections) return [];
    return [...chapter.tocSections].sort((a, b) => {
      const pa = getSectionPriority(a.id);
      const pb = getSectionPriority(b.id);
      if (pa.lowPriority !== pb.lowPriority) return pa.lowPriority ? 1 : -1;
      return 0;
    });
  }, [chapter]);

  const chapterConceptStats = useMemo(() => {
    if (!chapter?.tocSections) return { total: 0, mastered: 0 };
    let total = 0;
    let mastered = 0;
    chapter.tocSections.forEach((sec) => {
      (sec.concepts || []).forEach((_, idx) => {
        total += 1;
        if (state.conceptMastered?.[`${sec.id}_c${idx}`]) mastered += 1;
      });
    });
    return { total, mastered };
  }, [chapter, state.conceptMastered]);

  // 1. 独立概念卡详情界面（总览 → 章节列表 → 卡片详情）
  if (activeConceptId) {
    return (
      <Suspense fallback={<StageFallback text="正在加载概念卡详情…" />}>
        <ConceptDetailView
          chapter={chapter}
          conceptId={activeConceptId}
          state={state}
          memoryState={memoryState}
          onBack={onBackFromDetail}
          onSwitchConcept={onSwitchConceptDetail}
          onToggleConceptMastered={onToggleConceptMastered}
          onRateConceptMemory={onRateConceptMemory}
          onPracticeConcept={onPracticeConcept}
          onJumpExercise={onJumpExercise}
          onNotify={onNotify}
        />
      </Suspense>
    );
  }

  // 2. 本节习题独立子界面（总览 → 章节列表 → 小节习题）
  if (subView === 'exercises' && chapter) {
    const targetSec =
      chapter.tocSections.find((s) => s.id === activeSecId) || chapter.tocSections[0];
    const secExercises = chapter.exercises.filter(
      (e) => (e.sectionIds?.[0] || chapter.tocSections[0]?.id) === targetSec?.id
    );
    const miniChapter = {
      ...chapter,
      tocSections: targetSec ? [targetSec] : [],
      exercises: secExercises,
    };

    return (
      <div className="layered-page detail-page-root rb-page-enter" id="sectionExercisesView">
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
              第 {chapter.number} 章 · {targetSec?.code} {targetSec?.title}
            </span>
            <span className="detail-topbar-progress num-tab">
              共 {secExercises.length} 题
            </span>
          </div>
        </div>

        {practiceReturn && practiceReturn.chapterId === chapter.id && (
          <div className="practice-return-bar" id="practiceReturnBar">
            <div className="practice-return-text">
              <Target size={14} strokeWidth={1.75} />
              <span>
                正在练习概念卡「<strong>{stripChemToPlain(practiceReturn.conceptTerm || '')}</strong>」对应习题
              </span>
            </div>
            <button
              type="button"
              id="btnCompletePracticeReturn"
              className="practice-return-btn"
              onClick={onCompletePracticeReturn}
            >
              <Check size={14} strokeWidth={1.75} />
              <span>做完了，回卡片标已掌握</span>
            </button>
          </div>
        )}

        <Suspense fallback={<StageFallback text="正在加载本节课后习题…" />}>
          <ExercisesStage
            chapter={miniChapter}
            state={state}
            onSetFilterStatus={onSetFilterStatus}
            onSetSearchQuery={onSetSearchQuery}
            onResetFilters={onResetFilters}
            onResetChapterObjectiveAnswers={onResetChapterObjectiveAnswers}
            onSetMastery={onSetMastery}
            onSubChoice={onSubChoice}
            onCommitMulti={onCommitMulti}
            onFillToggle={onFillToggle}
            onDraftChange={onDraftChange}
            onJumpToToc={onBackFromDetail}
          />
        </Suspense>
      </div>
    );
  }

  // 3. 母题与例题精讲独立子界面（总览 → 章节列表 → 母题例题）
  if (subView === 'examples' && chapter) {
    return (
      <div className="layered-page detail-page-root rb-page-enter" id="chapterExamplesView">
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
              {chapter.title} · 母题例题精讲
            </span>
            <span className="detail-topbar-progress num-tab">
              {chapter.workedExamples?.length || 0} 道母题
            </span>
          </div>
        </div>

        <Suspense fallback={<StageFallback text="正在加载母题与变式分步练习…" />}>
          <ExamplesStage
            chapter={chapter}
            state={state}
            onSelectExample={onSelectExample}
            onSelectVariant={onSelectVariant}
            onPickOption={onPickOption}
            onUnlockAllSteps={onUnlockAllSteps}
            onResetVariant={onResetVariant}
          />
        </Suspense>
      </div>
    );
  }

  // 3b. 本章解题方法与题型套路独立子界面（总览 → 章节列表 → 解题方法）
  if (subView === 'methods') {
    const methodCount = LIBRARY_META.methodsByChapter?.[chapterSummary.id] || 0;
    return (
      <div className="layered-page detail-page-root rb-page-enter" id="chapterMethodsView">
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
              {chapterSummary.title} · 解题方法与题型套路
            </span>
            <span className="detail-topbar-progress num-tab">
              共 {methodCount} 套方法
            </span>
          </div>
        </div>

        <Suspense fallback={<StageFallback text="正在按需加载本章解题方法卡…" />}>
          <ChapterMethodsStage
            chapterId={chapterSummary.id}
            chapterTitle={chapterSummary.title}
          />
        </Suspense>
      </div>
    );
  }

  // 4. 章节主视图：清爽的卡片列表（只显示标题、口诀预览、掌握状态、星级；点击进入独立详情页）
  const workedDoneCount = chapter
    ? (chapter.workedExamples || []).filter((ex) => isExampleDone(state, ex)).length
    : 0;

  return (
    <div className="layered-page rb-page-enter" id="chapterListView" key={`view-chapter-${chapterSummary.id}`}>
      {/* 章节横向快捷切换条 */}
      <div className="chapter-switcher-strip" role="tablist" aria-label="切换章节">
        {courseSummary.map((ch) => (
          <button
            key={ch.id}
            type="button"
            role="tab"
            aria-selected={ch.id === chapterSummary.id}
            className={`chapter-switch-pill ${ch.id === chapterSummary.id ? 'is-active' : ''}`}
            onClick={() => onSelectChapter(ch.id)}
          >
            第 {ch.number} 章
          </button>
        ))}
      </div>

      <LeiBoxCard
        as="section"
        className="chapter-hero-compact"
        tiltStrength={0}
        glareColor="transparent"
      >
        <div style={{ minWidth: 0 }}>
          <div className="home-eyebrow num-tab" style={{ marginBottom: 8 }}>
            <BookOpen size={14} strokeWidth={1.75} />
            <span>
              教材 {chapterSummary.pageRange} · 已掌握 {chapterConceptStats.mastered}/
              {chapterConceptStats.total || chapterSummary.conceptsCount || '—'} 张 ·{' '}
              {chapterSummary.exercises.length} 道习题
            </span>
          </div>
          <h1 className="t-h2">{chapterSummary.title}</h1>
        </div>
        <div className="chapter-hero-actions">
          {chapter?.workedExamples?.length > 0 && (
            <LeiBoxButton
              variant="secondary"
              weight="light"
              id="btnOpenChapterExamples"
              onClick={() => onOpenChapterExamples?.(chapter.id)}
            >
              <GraduationCap size={16} strokeWidth={1.75} />
              <span className="num-tab">
                母题精讲 ({workedDoneCount}/{chapter.workedExamples.length})
              </span>
            </LeiBoxButton>
          )}
          {(LIBRARY_META.methodsByChapter?.[chapterSummary.id] || 0) > 0 && (
            <LeiBoxButton
              variant="secondary"
              weight="light"
              id="btnOpenChapterMethods"
              onClick={() => onOpenChapterMethods?.(chapterSummary.id)}
            >
              <Compass size={16} strokeWidth={1.75} />
              <span className="num-tab">
                解题方法 ({LIBRARY_META.methodsByChapter[chapterSummary.id]})
              </span>
            </LeiBoxButton>
          )}
          <LeiBoxButton variant="secondary" weight="light" onClick={onNavigateMemory}>
            <Flame size={16} strokeWidth={1.75} />
            <span className="num-tab">今日记忆 ({memoryDueCount})</span>
          </LeiBoxButton>
          <LeiBoxButton
            variant="primary"
            weight="light"
            onClick={() => onStartChapterQuiz(chapterSummary.id)}
          >
            <Play size={16} strokeWidth={1.75} />
            <span>本章刷题</span>
          </LeiBoxButton>
        </div>
      </LeiBoxCard>

      {/* 轻量列表筛选栏 */}
      <div className="chapter-filter-bar" role="tablist" aria-label="概念卡筛选">
        {[
          { id: 'all', label: `全部概念 (${chapterConceptStats.total})` },
          {
            id: 'unmastered',
            label: `待掌握 (${Math.max(0, chapterConceptStats.total - chapterConceptStats.mastered)})`,
          },
          { id: 'top', label: '核心必考' },
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={listFilter === f.id}
            className={`chapter-filter-chip ${listFilter === f.id ? 'is-active' : ''}`}
            onClick={() => setListFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {!chapter ? (
        <StageFallback text={`正在按需加载 ${chapterSummary.title} 概念列表…`} />
      ) : (
        <div className="chapter-sections-list" id="chapterSectionsList">
          {sortedSections.map((sec) => {
            const done = Boolean(state.tocDone?.[sec.id]);
            const secPri = getSectionPriority(sec.id);
            const secExercises = chapter.exercises.filter(
              (e) => (e.sectionIds?.[0] || chapter.tocSections[0]?.id) === sec.id
            );
            const masteredExCount = secExercises.filter(
              (e) => getMastery(state, e.id) === 'mastered'
            ).length;

            const filteredConcepts = (sec.concepts || [])
              .map((c, idx) => {
                const cid = `${sec.id}_c${idx}`;
                const pri = getConceptPriority(cid);
                const mastered = Boolean(state.conceptMastered?.[cid]);
                return { c, idx, cid, pri, mastered };
              })
              .filter((item) => {
                if (listFilter === 'unmastered') return !item.mastered;
                if (listFilter === 'top') return !item.pri.lowPriority && item.pri.stars >= 5;
                return true;
              });

            if (filteredConcepts.length === 0) return null;

            return (
              <section
                key={sec.id}
                id={`sec-group-${sec.id}`}
                className={`chapter-sec-group ${highlightedSecId === sec.id ? 'is-highlighted' : ''}`}
              >
                <div className="chapter-sec-group-head">
                  <div className="chapter-sec-group-title">
                    <span className={`acc-status-dot ${done ? 'is-done' : ''}`}>
                      {done ? (
                        <Check size={14} strokeWidth={1.75} />
                      ) : (
                        <span className="num-tab">{sec.code}</span>
                      )}
                    </span>
                    <div className="chapter-sec-meta">
                      <h2>
                        <span>
                          {sec.code} <ChemText text={sec.title} />
                        </span>
                        {secPri.lowPriority ? (
                          <span className="priority-low-badge">{secPri.reason}</span>
                        ) : (
                          <span className={`priority-star-badge ${secPri.stars >= 5 ? 'is-top' : ''}`}>
                            {renderStarsText(secPri.stars)}
                          </span>
                        )}
                      </h2>
                      <small>
                        教材 {sec.page} · {sec.concepts.length} 张概念卡 ·{' '}
                        {(sec.formulas || []).length} 条公式
                      </small>
                    </div>
                  </div>

                  <div className="chapter-sec-group-actions">
                    {secExercises.length > 0 && (
                      <button
                        type="button"
                        className="chapter-sec-ex-btn"
                        id={`btnSecEx-${sec.id}`}
                        onClick={() => onOpenSectionExercises?.(chapter.id, sec.id)}
                      >
                        <Target size={14} strokeWidth={1.75} />
                        <span>
                          本节习题 ({masteredExCount}/{secExercises.length})
                        </span>
                      </button>
                    )}
                    <button
                      type="button"
                      className={`chapter-sec-done-btn ${done ? 'is-done' : ''}`}
                      onClick={() => onToggleToc?.(sec.id)}
                      title={done ? '取消已吃透标记' : '标记本节已吃透'}
                    >
                      <Check size={14} strokeWidth={1.75} />
                      <span>{done ? '已吃透' : '标已懂'}</span>
                    </button>
                  </div>
                </div>

                {/* 概念卡精简列表（点击任意项进入独立详情页，绝不原地下拉展开） */}
                <div className="concept-list-cards">
                  {filteredConcepts.map(({ c, cid, pri, mastered }) => {
                    const extra = getConceptExtra(cid);
                    const hasVideo = Boolean(getConceptVideo(cid));
                    const mnemonicPreview = extra?.mnemonic
                      ? stripChemToPlain(extra.mnemonic)
                      : stripChemToPlain(c.explain || '').slice(0, 48);

                    return (
                      <button
                        key={cid}
                        type="button"
                        id={`concept-row-${cid}`}
                        data-concept-row={cid}
                        className={`concept-list-card ${mastered ? 'is-mastered' : ''} ${
                          state.lastStudy?.conceptId === cid ? 'is-last-read' : ''
                        }`}
                        onClick={() => onOpenConceptDetail?.(chapter.id, cid)}
                      >
                        <span
                          className={`concept-row-status ${mastered ? 'is-mastered' : ''}`}
                          aria-label={mastered ? '已掌握' : '待掌握'}
                        >
                          {mastered ? <Check size={14} strokeWidth={1.75} /> : <BookOpen size={14} strokeWidth={1.75} />}
                        </span>

                        <div className="concept-row-body">
                          <div className="concept-row-top">
                            <span className="concept-row-title">
                              <ChemText text={c.term} interactive={false} />
                            </span>
                            <div className="concept-row-badges">
                              {pri.lowPriority ? (
                                <span className="priority-low-badge">了解即可</span>
                              ) : (
                                <span className={`priority-star-badge ${pri.stars >= 5 ? 'is-top' : ''}`}>
                                  {renderStarsText(pri.stars)}
                                </span>
                              )}
                              {hasVideo && (
                                <span className="concept-row-video-pill" title="含 B 站名师讲解">
                                  <Video size={14} strokeWidth={1.75} />
                                  <span>讲解</span>
                                </span>
                              )}
                              {mastered && <span className="concept-row-done-pill">已掌握</span>}
                              {state.lastStudy?.conceptId === cid && (
                                <span className="concept-row-last-pill">上次看到</span>
                              )}
                            </div>
                          </div>

                          <div className="concept-row-preview">
                            {extra?.mnemonic && <Sparkles size={14} strokeWidth={1.75} />}
                            <span>{mnemonicPreview}</span>
                          </div>
                        </div>

                        <ChevronRight size={18} strokeWidth={1.75} className="concept-row-arrow" />
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
