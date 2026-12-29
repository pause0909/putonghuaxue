import { lazy, Suspense } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  Flame,
  GraduationCap,
  Play,
  Target,
} from 'lucide-react';
import { getSectionVideoList } from '../data/biliVideos';
import { getSectionPriority, renderStarsText } from '../data/examMeta';
import { getMastery, isExampleDone } from '../utils/storage';
import { AccordionItem, ElasticTabs, KeyPressButton, TiltCard } from './dawnui';
import { ChemText } from '../utils/katex';

const TocStage = lazy(() => import('./TocStage'));
const ExamplesStage = lazy(() => import('./ExamplesStage'));
const ExercisesStage = lazy(() => import('./ExercisesStage'));

function StageFallback({ text = '正在按需加载本节内容…' }) {
  return <div className="lazy-view-loader">{text}</div>;
}

export default function ChapterView({
  courseSummary,
  chapterSummary,
  chapter,
  state,
  expandedKey,
  sectionTab,
  memoryDueCount,
  highlightedSecId,
  highlightedConceptId,
  practiceReturn,
  onSelectChapter,
  onSetExpandedByChapter,
  onSetSectionTab,
  onNavigateMemory,
  onStartChapterQuiz,
  onToggleToc,
  onToggleConceptMastered,
  onChangeConceptIndex,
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
  onScrollToElement,
}) {
  return (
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
            onClick={() => onSelectChapter(ch.id)}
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
          <KeyPressButton variant="secondary" weight="light" onClick={onNavigateMemory}>
            <Flame size={15} strokeWidth={2.2} />
            <span>今日记忆 ({memoryDueCount})</span>
          </KeyPressButton>
          <KeyPressButton
            variant="primary"
            weight="light"
            onClick={() => onStartChapterQuiz(chapterSummary.id)}
          >
            <Play size={15} strokeWidth={2.2} />
            <span>本章刷题</span>
          </KeyPressButton>
        </div>
      </TiltCard>

      {!chapter ? (
        <StageFallback text={`正在按需加载 ${chapterSummary.title} 精讲内容…`} />
      ) : (
        <div className="accordion-list">
          {[...chapter.tocSections]
            .sort((a, b) => {
              const pa = getSectionPriority(a.id);
              const pb = getSectionPriority(b.id);
              if (pa.lowPriority !== pb.lowPriority) return pa.lowPriority ? 1 : -1;
              return 0;
            })
            .map((sec) => {
            const isOpen = expandedKey === sec.id;
            const done = Boolean(state.tocDone?.[sec.id]);
            const secPri = getSectionPriority(sec.id);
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
                  onSetExpandedByChapter((prev) => ({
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
                      <strong style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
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
                      </strong>
                      <small>
                        {(sec.concepts || []).length} 核心概念 · {secVideoCount} 节B站讲解 ·{' '}
                        {(sec.formulas || []).length} 公式 · {secExercises.length} 道课后习题（已吃透{' '}
                        {masteredCount}/{secExercises.length}）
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
                          label: '概念与B站讲解',
                          icon: <BookOpen size={14} strokeWidth={2} />,
                        },
                        {
                          id: 'exercises',
                          label: `本节习题 (${secExercises.length})`,
                          icon: <Target size={14} strokeWidth={2} />,
                        },
                      ]}
                      activeId={sectionTab}
                      onChange={onSetSectionTab}
                      ariaLabel="切换本节内容"
                    />
                  </div>

                  <Suspense fallback={<StageFallback text="正在加载本节内容…" />}>
                    {sectionTab === 'notes' ? (
                      <TocStage
                        chapter={miniChapter}
                        state={state}
                        highlightedSecId={highlightedSecId}
                        highlightedConceptId={highlightedConceptId}
                        onToggleToc={onToggleToc}
                        onToggleConceptMastered={onToggleConceptMastered}
                        onChangeConceptIndex={onChangeConceptIndex}
                        onPracticeConcept={onPracticeConcept}
                        onJumpExercise={(cid, exId) => {
                          const targetEx = chapter.exercises.find((x) => x.id === exId);
                          const targetSec = targetEx?.sectionIds?.[0] || sec.id;
                          onSetExpandedByChapter((prev) => ({ ...prev, [cid]: targetSec }));
                          onSetSectionTab('exercises');
                          onScrollToElement(`ex-card-${exId}`);
                        }}
                        onNextToExamples={() =>
                          onSetExpandedByChapter((prev) => ({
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
                                onClick={() => onCompletePracticeReturn(true)}
                              >
                                <Check size={14} strokeWidth={2.5} />
                                <span>做完回卡片标已掌握</span>
                              </KeyPressButton>
                              <KeyPressButton
                                variant="ghost"
                                weight="light"
                                size="sm"
                                style={{ marginBottom: 0 }}
                                onClick={() => onCompletePracticeReturn(false)}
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
                          onSetFilterStatus={onSetFilterStatus}
                          onSetFilterSection={() => {}}
                          onSetSearchQuery={onSetSearchQuery}
                          onResetFilters={onResetFilters}
                          onResetChapterObjectiveAnswers={onResetChapterObjectiveAnswers}
                          onSetMastery={onSetMastery}
                          onBackToSection={() => onSetSectionTab('notes')}
                          onSubChoice={onSubChoice}
                          onCommitMulti={onCommitMulti}
                          onFillToggle={onFillToggle}
                          onDraftChange={onDraftChange}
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
              onSetExpandedByChapter((prev) => ({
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
              <Suspense fallback={<StageFallback text="正在加载典型母题…" />}>
                <ExamplesStage
                  chapter={chapter}
                  state={state}
                  onSelectExample={onSelectExample}
                  onSelectVariant={onSelectVariant}
                  onPickOption={onPickOption}
                  onUnlockAll={onUnlockAllSteps}
                  onResetVariant={onResetVariant}
                  onJumpExercise={(cid, exId) => {
                    const targetEx = chapter.exercises.find((x) => x.id === exId);
                    const targetSec = targetEx?.sectionIds?.[0] || chapter.tocSections[0]?.id;
                    onSetExpandedByChapter((prev) => ({ ...prev, [cid]: targetSec }));
                    onSetSectionTab('exercises');
                    onScrollToElement(`ex-card-${exId}`);
                  }}
                />
              </Suspense>
            </div>
          </AccordionItem>
        </div>
      )}
    </div>
  );
}
