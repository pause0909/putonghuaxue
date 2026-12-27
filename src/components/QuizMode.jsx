import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  Play,
  RotateCcw,
  Target,
} from 'lucide-react';
import {
  ChapterBar,
  ChipSelect,
  ElasticTabs,
  KeyPressButton,
  Odometer,
  QuizOption,
  TiltCard,
} from './dawnui';
import { extractOptTag, normalizeChoice } from '../utils/storage';
import { chemHtml as html, stripChemToPlain, useKatexReady } from '../utils/katex';

function buildQuizPool(courseData, selectedChIds, sourceMode, wrongKeysSet) {
  const pool = [];
  courseData
    .filter((ch) => selectedChIds.includes(ch.id))
    .forEach((ch) => {
      ch.exercises.forEach((ex) => {
        if (ex.subItems && (ex.type === 'tf_group' || ex.type === 'mcq_group')) {
          ex.subItems.forEach((sub, idx) => {
            if (Array.isArray(sub.answer)) return;
            const qKey = `${ex.id}_${idx}`;
            const opts = (sub.options || (ex.type === 'tf_group' ? ['+', '-'] : [])).map((o, i) => ({
              key: extractOptTag(o),
              letter: ex.type === 'tf_group' ? o : String.fromCharCode(65 + i),
              label: ex.type === 'tf_group' ? (o === '+' ? '正确' : '错误') : o,
            }));
            pool.push({
              id: qKey,
              kind: 'exercise',
              chapterId: ch.id,
              chapterTitle: ch.title,
              sourceLabel: `${ex.label || `第 ${ex.num} 题`} ${sub.sub}`,
              prompt: sub.text,
              options: opts,
              correctKey: normalizeChoice(sub.answer),
              rawAnswer: sub.answer,
              explain: sub.explain,
            });
          });
        }
      });

      if (sourceMode === 'all') {
        ch.workedExamples.forEach((ex) => {
          ex.variants.forEach((v, vIdx) => {
            v.steps.forEach((st, sIdx) => {
              const qKey = `${ex.id}_v${vIdx}_s${sIdx}`;
              pool.push({
                id: qKey,
                kind: 'example',
                chapterId: ch.id,
                chapterTitle: ch.title,
                sourceLabel: `${stripChemToPlain(ex.title)} · ${stripChemToPlain(st.stepTitle)}`,
                prompt: st.prompt,
                options: st.options.map((o, i) => ({
                  key: String(i),
                  letter: String.fromCharCode(65 + i),
                  label: o,
                })),
                correctKey: String(st.correctIndex),
                rawAnswer: st.options[st.correctIndex],
                explain: st.feedback,
                formulaUsed: st.formulaUsed,
              });
            });
          });
        });
      }
    });

  if (sourceMode === 'wrong') {
    return pool.filter((q) => wrongKeysSet.has(q.id));
  }
  return pool;
}

export default function QuizMode({
  courseData,
  initialChapterId = null,
  initialSourceMode = 'objective',
  savedSession = null,
  onSessionChange,
  wrongKeysSet,
  onRecordAnswer,
  onOpenWrongBook,
  onExit,
}) {
  useKatexReady();

  // Build lookup of all possible questions so saved questionIds always resolve cleanly
  const allQuestionsMap = useMemo(() => {
    const full = buildQuizPool(
      courseData,
      courseData.map((c) => c.id),
      'all',
      wrongKeysSet
    );
    return new Map(full.map((q) => [q.id, q]));
  }, [courseData, wrongKeysSet]);

  const restoredQuestions = useMemo(() => {
    if (!savedSession || !Array.isArray(savedSession.questionIds)) return [];
    return savedSession.questionIds.map((id) => allQuestionsMap.get(id)).filter(Boolean);
  }, [savedSession, allQuestionsMap]);

  const hasSavedActive =
    savedSession &&
    (savedSession.phase === 'playing' || savedSession.phase === 'summary') &&
    restoredQuestions.length > 0;

  const [phase, setPhase] = useState(() => (hasSavedActive ? savedSession.phase : 'setup'));
  const [selectedChapters, setSelectedChapters] = useState(() => {
    if (savedSession?.selectedChapters?.length) return savedSession.selectedChapters;
    return initialChapterId ? [initialChapterId] : courseData.map((c) => c.id);
  });
  const [sourceMode, setSourceMode] = useState(
    () => savedSession?.sourceMode || initialSourceMode
  );
  const [countChoice, setCountChoice] = useState(() => savedSession?.countChoice || 10);

  const [questions, setQuestions] = useState(() => (hasSavedActive ? restoredQuestions : []));
  const [currentIdx, setCurrentIdx] = useState(() =>
    hasSavedActive
      ? Math.min(Math.max(0, savedSession.currentIdx || 0), restoredQuestions.length - 1)
      : 0
  );
  const [pickedMap, setPickedMap] = useState(() =>
    hasSavedActive && savedSession.pickedMap ? savedSession.pickedMap : {}
  );
  const [reviewWrongOnly, setReviewWrongOnly] = useState(() =>
    Boolean(hasSavedActive && savedSession.reviewWrongOnly)
  );

  // Persist quiz session automatically on every single change
  useEffect(() => {
    const correctNow = questions.reduce(
      (acc, q, i) =>
        acc +
        (pickedMap[i] !== undefined && normalizeChoice(pickedMap[i]) === q.correctKey ? 1 : 0),
      0
    );
    const answeredNow = Object.keys(pickedMap).length;
    onSessionChange?.({
      phase,
      selectedChapters,
      sourceMode,
      countChoice,
      questionIds: questions.map((q) => q.id),
      currentIdx,
      pickedMap,
      reviewWrongOnly,
      total: questions.length,
      answeredCount: answeredNow,
      correctCount: correctNow,
    });
  }, [
    phase,
    selectedChapters,
    sourceMode,
    countChoice,
    questions,
    currentIdx,
    pickedMap,
    reviewWrongOnly,
    onSessionChange,
  ]);

  const availablePool = useMemo(
    () => buildQuizPool(courseData, selectedChapters, sourceMode, wrongKeysSet),
    [courseData, selectedChapters, sourceMode, wrongKeysSet]
  );

  const sourceTabs = useMemo(
    () => [
      { id: 'objective', label: '课后客观小题（是非/单选）' },
      { id: 'all', label: '全题库（含母题分步）' },
      { id: 'wrong', label: `仅刷错题本 (${wrongKeysSet.size})` },
    ],
    [wrongKeysSet.size]
  );

  const countTabs = useMemo(
    () => [
      { id: '5', label: '5 题速测' },
      { id: '10', label: '10 题标准' },
      { id: '20', label: '20 题强化' },
      { id: '999', label: `全部 (${availablePool.length})` },
    ],
    [availablePool.length]
  );

  const toggleChapter = (id) => {
    setSelectedChapters((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((x) => x !== id) : prev;
      }
      return [...prev, id];
    });
  };

  const handleStart = () => {
    if (!availablePool.length) return;
    const shuffled = [...availablePool].sort(() => Math.random() - 0.5);
    const chosen = countChoice >= 999 ? shuffled : shuffled.slice(0, countChoice);
    setQuestions(chosen);
    setCurrentIdx(0);
    setPickedMap({});
    setReviewWrongOnly(false);
    setPhase('playing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const total = questions.length;
  const correctCount = questions.reduce(
    (acc, q, i) =>
      acc + (pickedMap[i] !== undefined && normalizeChoice(pickedMap[i]) === q.correctKey ? 1 : 0),
    0
  );
  const wrongItems = questions
    .map((q, i) => ({ q, i, picked: pickedMap[i] }))
    .filter(({ q, picked }) => picked !== undefined && normalizeChoice(picked) !== q.correctKey);

  const currentQ = questions[currentIdx];
  const currentPicked = pickedMap[currentIdx];
  const isLocked = currentPicked !== undefined;
  const isCurrentRight = isLocked && normalizeChoice(currentPicked) === currentQ?.correctKey;

  const handlePick = (optKey) => {
    if (isLocked || !currentQ) return;
    setPickedMap((prev) => ({ ...prev, [currentIdx]: optKey }));
    const isRight = normalizeChoice(optKey) === currentQ.correctKey;
    onRecordAnswer?.(currentQ, optKey, isRight);
  };

  const handleNext = () => {
    if (currentIdx + 1 < total) {
      setCurrentIdx((i) => i + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setPhase('summary');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (phase === 'setup') {
    return (
      <div className="quiz-shell rb-page-enter">
        <TiltCard className="quiz-setup-card" tiltStrength={2.5} glareColor="rgba(129, 140, 248, 0.14)">
          <div className="quiz-setup-head">
            <span className="mol3d-icon-badge" aria-hidden="true">
              <Target size={20} strokeWidth={2} />
            </span>
            <div>
              <h1 className="dawn-grad-title">一题一屏 · 沉浸刷题模式</h1>
              <p>自选章节与题量，选中即锁定、即时红绿反馈并滑出解析，错题自动收入错题本。</p>
            </div>
          </div>

          <div className="quiz-setup-section">
            <div className="quiz-setup-label">
              <span>1. 选择考察章节</span>
              <KeyPressButton
                variant="ghost"
                weight="light"
                size="sm"
                style={{ marginBottom: 0 }}
                onClick={() =>
                  setSelectedChapters(
                    selectedChapters.length === courseData.length
                      ? [courseData[0].id]
                      : courseData.map((c) => c.id)
                  )
                }
              >
                {selectedChapters.length === courseData.length ? '只选第一章' : '全选五章'}
              </KeyPressButton>
            </div>
            <div className="quiz-chip-grid">
              {courseData.map((ch) => (
                <ChipSelect
                  key={ch.id}
                  selected={selectedChapters.includes(ch.id)}
                  onClick={() => toggleChapter(ch.id)}
                >
                  {ch.title}
                </ChipSelect>
              ))}
            </div>
          </div>

          <div className="quiz-setup-section">
            <div className="quiz-setup-label">
              <span>2. 选择题库来源</span>
            </div>
            <ElasticTabs
              tabs={sourceTabs}
              activeId={sourceMode}
              onChange={setSourceMode}
              ariaLabel="题库来源"
            />
          </div>

          <div className="quiz-setup-section">
            <div className="quiz-setup-label">
              <span>3. 选择本轮题量（当前匹配题库：{availablePool.length} 题）</span>
            </div>
            <ElasticTabs
              tabs={countTabs}
              activeId={String(countChoice)}
              onChange={(id) => setCountChoice(Number(id))}
              ariaLabel="本轮题量"
            />
          </div>

          <div className="quiz-setup-actions">
            <KeyPressButton
              variant="primary"
              weight="light"
              disabled={availablePool.length === 0}
              onClick={handleStart}
            >
              <Play size={16} strokeWidth={2.2} />
              <span>
                {availablePool.length === 0
                  ? '当前筛选暂无可刷题目'
                  : `开始刷题（${Math.min(countChoice, availablePool.length)} 题）`}
              </span>
            </KeyPressButton>
            <KeyPressButton variant="secondary" weight="light" onClick={onExit}>
              返回总览
            </KeyPressButton>
          </div>
        </TiltCard>
      </div>
    );
  }

  if (phase === 'summary') {
    const pct = total ? Math.round((correctCount / total) * 100) : 0;
    return (
      <div className="quiz-shell rb-page-enter">
        <TiltCard className="quiz-setup-card" tiltStrength={2.5} glareColor="rgba(16, 185, 129, 0.16)">
          <div className="quiz-summary-left" style={{ marginBottom: 16 }}>
            <div className="quiz-trophy-badge" aria-hidden="true">
              <Award size={24} strokeWidth={2} />
            </div>
            <div>
              <h1 style={{ fontSize: 26 }}>
                本轮刷题完成 · 得分 <Odometer value={correctCount} /> / {total}（
                <Odometer value={pct} suffix="%" />）
              </h1>
              <p style={{ color: 'var(--ink-2)', marginTop: 4 }}>
                答对 {correctCount} 题，答错 {wrongItems.length} 题。所有错题已自动同步至错题本。
              </p>
            </div>
          </div>

          <div className="quiz-setup-actions" style={{ marginBottom: reviewWrongOnly ? 20 : 0 }}>
            {wrongItems.length > 0 && (
              <KeyPressButton
                variant="primary"
                weight="light"
                onClick={() => setReviewWrongOnly((v) => !v)}
              >
                <AlertCircle size={15} strokeWidth={2.2} />
                <span>{reviewWrongOnly ? '收起本轮错题' : `回顾本轮错题 (${wrongItems.length})`}</span>
              </KeyPressButton>
            )}
            <KeyPressButton variant="secondary" weight="light" onClick={onOpenWrongBook}>
              打开全局错题本
            </KeyPressButton>
            <KeyPressButton variant="ghost" weight="light" onClick={() => setPhase('setup')}>
              <RotateCcw size={14} strokeWidth={2} />
              <span>重新选题再练</span>
            </KeyPressButton>
          </div>

          {reviewWrongOnly && wrongItems.length > 0 && (
            <div className="subitems-list" style={{ marginTop: 18 }}>
              {wrongItems.map(({ q, i }) => (
                <div key={q.id} className="subitem-box">
                  <div className="meta-chip" style={{ marginBottom: 8 }}>
                    第 {i + 1} 题 · {q.chapterTitle} · {q.sourceLabel}
                  </div>
                  <div className="subitem-text" dangerouslySetInnerHTML={html(q.prompt)} />
                  <div className="subitem-explain is-wrong">
                    <strong>正确答案：</strong>
                    <span dangerouslySetInnerHTML={html(q.rawAnswer)} />
                    <br />
                    <span dangerouslySetInnerHTML={html(q.explain)} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </TiltCard>
      </div>
    );
  }

  const pct = total ? Math.round((correctCount / total) * 100) : 0;
  const questionSegments = questions.map((q, i) => ({
    id: q.id,
    label: `第 ${i + 1} 题`,
    ratio: pickedMap[i] !== undefined ? 1 : i === currentIdx ? 0.35 : 0,
  }));

  return (
    <div className="quiz-shell rb-page-enter">
      {/* Top sticky progress bar with DawnUI Odometer + ChapterBar */}
      <div className="quiz-score-bar glass-card quiz-top-bar">
        <div className="quiz-score-metrics">
          <div className="quiz-metric">
            <span>题目进度</span>
            <strong>
              <Odometer value={currentIdx + 1} /> / {total}
            </strong>
          </div>
          <div className="quiz-metric is-ok">
            <span>答对</span>
            <strong>
              <Odometer value={correctCount} />
            </strong>
          </div>
          <div className="quiz-metric is-err">
            <span>答错</span>
            <strong>
              <Odometer value={wrongItems.length} />
            </strong>
          </div>
          <div className="quiz-metric">
            <span>得分</span>
            <strong>
              <Odometer value={pct} suffix="%" />
            </strong>
          </div>
        </div>
        <div className="quiz-track-wrap" style={{ minWidth: 200 }}>
          <ChapterBar
            segments={questionSegments}
            onSelectSegment={(_, idx) => setCurrentIdx(idx)}
          />
        </div>
      </div>

      {currentQ && (
        <TiltCard
          key={currentQ.id}
          className="quiz-single-card rb-page-enter"
          tiltStrength={2}
          glareColor="rgba(129, 140, 248, 0.14)"
        >
          <div className="quiz-card-meta">
            <span className="meta-chip">{currentQ.chapterTitle}</span>
            <span className="meta-chip">{currentQ.sourceLabel}</span>
          </div>

          <div className="quiz-single-prompt" dangerouslySetInnerHTML={html(currentQ.prompt)} />

          <div className="quiz-single-options">
            {currentQ.options.map((opt, idx) => {
              let optState = 'idle';
              if (isLocked) {
                const isAns = normalizeChoice(opt.key) === currentQ.correctKey;
                const isChosen = normalizeChoice(opt.key) === normalizeChoice(currentPicked);
                if (isAns) optState = 'correct';
                else if (isChosen) optState = 'wrong';
                else optState = 'dim';
              }
              return (
                <QuizOption
                  key={idx}
                  letter={opt.letter}
                  state={optState}
                  animateBounce={optState === 'correct' && isCurrentRight}
                  disabled={isLocked}
                  onClick={() => handlePick(opt.key)}
                >
                  <span dangerouslySetInnerHTML={html(opt.label)} />
                </QuizOption>
              );
            })}
          </div>

          {isLocked && (
            <div className={`subitem-explain quiz-explain-slide ${isCurrentRight ? '' : 'is-wrong'}`}>
              <strong>
                {isCurrentRight ? '答对了' : '答错了 · 正确答案：'}
                {!isCurrentRight && <span dangerouslySetInnerHTML={html(currentQ.rawAnswer)} />}
              </strong>
              <div style={{ marginTop: 4 }} dangerouslySetInnerHTML={html(currentQ.explain)} />
              {currentQ.formulaUsed && (
                <span className="step-formula-pill">
                  核心公式：<span dangerouslySetInnerHTML={html(currentQ.formulaUsed)} />
                </span>
              )}
            </div>
          )}

          <div className="quiz-single-footer">
            <KeyPressButton variant="secondary" weight="light" onClick={() => setPhase('setup')}>
              重新配置
            </KeyPressButton>
            {isLocked && (
              <KeyPressButton variant="primary" weight="light" onClick={handleNext}>
                <span>{currentIdx + 1 < total ? '下一题' : '查看总分与错题回顾'}</span>
                <ArrowRight size={16} strokeWidth={2} />
              </KeyPressButton>
            )}
          </div>
        </TiltCard>
      )}
    </div>
  );
}
