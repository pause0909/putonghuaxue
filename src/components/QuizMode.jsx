import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  Brain,
  Play,
  RotateCcw,
  Target,
} from 'lucide-react';
import {
  LucianButton,
  LucianCard,
  LucianChapterBar,
  LucianChip,
  LucianOdometer,
  LucianQuizOption,
} from './lucian';
import { extractOptTag, normalizeChoice } from '../utils/storage';
import { chemHtml as html, stripChemToPlain, useKatexReady } from '../utils/katex';

const QUESTION_TYPES = [
  { id: 'tf', label: '是非判断' },
  { id: 'mcq', label: '单项选择题' },
  { id: 'example', label: '母题分步' },
  { id: 'wrong', label: '错题本' },
];

const TYPE_LABEL_MAP = {
  tf: '是非判断',
  mcq: '单项选择题',
  example: '母题分步',
};

const COUNT_PRESETS = [5, 10, 20, 30];

function buildAllQuestions(courseData) {
  const pool = [];
  courseData.forEach((ch) => {
    ch.exercises.forEach((ex) => {
      if (ex.subItems && (ex.type === 'tf_group' || ex.type === 'mcq_group')) {
        const qType = ex.type === 'tf_group' ? 'tf' : 'mcq';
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
            qType,
            chapterId: ch.id,
            chapterTitle: ch.title,
            sectionId: ex.sectionIds?.[0] || ch.tocSections?.[0]?.id || null,
            exerciseId: ex.id,
            sourceLabel: `${ex.label || `第 ${ex.num} 题`} ${sub.sub}`,
            sourceHtml: `${ex.label || `第 ${ex.num} 题`} ${sub.sub}`,
            prompt: sub.text,
            options: opts,
            correctKey: normalizeChoice(sub.answer),
            rawAnswer: sub.answer,
            explain: sub.explain,
          });
        });
      }
    });

    ch.workedExamples.forEach((ex) => {
      ex.variants.forEach((v, vIdx) => {
        v.steps.forEach((st, sIdx) => {
          const qKey = `${ex.id}_v${vIdx}_s${sIdx}`;
          pool.push({
            id: qKey,
            kind: 'example',
            qType: 'example',
            chapterId: ch.id,
            chapterTitle: ch.title,
            sectionId: ex.sectionIds?.[0] || ch.tocSections?.[0]?.id || null,
            exerciseId: null,
            sourceLabel: `${stripChemToPlain(ex.title)} · ${stripChemToPlain(st.stepTitle)}`,
            sourceHtml: `${ex.title} · ${st.stepTitle}`,
            parentLabel: `${v.label || '母题原题'}（第 ${sIdx + 1}/${v.steps.length} 步）`,
            parentProblem: v.problem || '',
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
  });
  return pool;
}

function filterQuestions(allQuestions, selectedChapters, selectedTypes, wrongKeysSet) {
  const chFilter = selectedChapters.length > 0 ? new Set(selectedChapters) : null;
  const wantWrongOnly = selectedTypes.includes('wrong');
  const baseTypes = selectedTypes.filter((t) => t !== 'wrong');
  const typeFilter = baseTypes.length > 0 ? new Set(baseTypes) : null;

  return allQuestions.filter((q) => {
    if (chFilter && !chFilter.has(q.chapterId)) return false;
    if (typeFilter && !typeFilter.has(q.qType)) return false;
    if (wantWrongOnly && !wrongKeysSet.has(q.id)) return false;
    return true;
  });
}

export default function QuizMode({
  courseData,
  initialChapterId = null,
  initialSourceMode = null,
  savedSession = null,
  onSessionChange,
  wrongKeysSet,
  onRecordAnswer,
  onOpenWrongBook,
  onOpenMemory,
  onExit,
}) {
  useKatexReady();

  const allQuestions = useMemo(() => buildAllQuestions(courseData), [courseData]);

  const allQuestionsMap = useMemo(
    () => new Map(allQuestions.map((q) => [q.id, q])),
    [allQuestions]
  );

  const restoredQuestions = useMemo(() => {
    if (!savedSession || !Array.isArray(savedSession.questionIds)) return [];
    return savedSession.questionIds.map((id) => allQuestionsMap.get(id)).filter(Boolean);
  }, [savedSession, allQuestionsMap]);

  const hasSavedActive =
    savedSession &&
    (savedSession.phase === 'playing' || savedSession.phase === 'summary') &&
    restoredQuestions.length > 0;

  const [phase, setPhase] = useState(() => (hasSavedActive ? savedSession.phase : 'setup'));

  // 什么都不选（[]）= 默认全章节混合；仅从特定章节进入或恢复有效会话时才预选
  const [selectedChapters, setSelectedChapters] = useState(() => {
    if (savedSession && Array.isArray(savedSession.selectedChapters)) {
      if (savedSession.filterVersion === 2) return savedSession.selectedChapters;
    }
    return initialChapterId ? [initialChapterId] : [];
  });

  // 什么都不选（[]）= 默认全题型混合；仅从错题本进入或恢复 v2 会话时预选
  const [selectedTypes, setSelectedTypes] = useState(() => {
    if (savedSession && savedSession.filterVersion === 2 && Array.isArray(savedSession.selectedTypes)) {
      return savedSession.selectedTypes;
    }
    return initialSourceMode === 'wrong' ? ['wrong'] : [];
  });

  const [countChoice, setCountChoice] = useState(() => {
    if (savedSession?.countChoice) return savedSession.countChoice;
    return 10;
  });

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

  // 当前交集库存
  const availablePool = useMemo(
    () => filterQuestions(allQuestions, selectedChapters, selectedTypes, wrongKeysSet),
    [allQuestions, selectedChapters, selectedTypes, wrongKeysSet]
  );

  // 每个章节选项旁显示的库存题数（随已选题型交集联动）
  const chapterCountMap = useMemo(() => {
    const map = {};
    courseData.forEach((ch) => {
      map[ch.id] = filterQuestions(allQuestions, [ch.id], selectedTypes, wrongKeysSet).length;
    });
    return map;
  }, [courseData, allQuestions, selectedTypes, wrongKeysSet]);

  // 每个题型选项旁显示的库存题数（随已选章节交集联动）
  const typeCountMap = useMemo(() => {
    const map = {};
    const wantWrong = selectedTypes.includes('wrong');
    QUESTION_TYPES.forEach((t) => {
      if (t.id === 'wrong') {
        const baseSelected = selectedTypes.filter((x) => x !== 'wrong');
        map[t.id] = filterQuestions(
          allQuestions,
          selectedChapters,
          [...baseSelected, 'wrong'],
          wrongKeysSet
        ).length;
      } else {
        const typesForCheck = wantWrong ? [t.id, 'wrong'] : [t.id];
        map[t.id] = filterQuestions(
          allQuestions,
          selectedChapters,
          typesForCheck,
          wrongKeysSet
        ).length;
      }
    });
    return map;
  }, [allQuestions, selectedChapters, selectedTypes, wrongKeysSet]);

  // 题量只给不超过当前库存的选项，库存不足的档位不显示
  const countTabs = useMemo(() => {
    const totalAvail = availablePool.length;
    if (totalAvail === 0) return [];
    const tabs = [];
    COUNT_PRESETS.forEach((n) => {
      if (n < totalAvail) {
        tabs.push({ id: String(n), label: `${n} 题` });
      }
    });
    tabs.push({ id: 'all', label: `全部 (${totalAvail})` });
    return tabs;
  }, [availablePool.length]);

  const effectiveCountId = useMemo(() => {
    if (countTabs.length === 0) return 'all';
    const wantId = countChoice === 'all' || countChoice >= 999 ? 'all' : String(countChoice);
    if (countTabs.some((t) => t.id === wantId)) return wantId;
    return 'all';
  }, [countTabs, countChoice]);

  const actualQuestionCount =
    effectiveCountId === 'all'
      ? availablePool.length
      : Math.min(Number(effectiveCountId), availablePool.length);

  // 自动留存刷题进度与配置
  useEffect(() => {
    const correctNow = questions.reduce(
      (acc, q, i) =>
        acc +
        (pickedMap[i] !== undefined && normalizeChoice(pickedMap[i]) === q.correctKey ? 1 : 0),
      0
    );
    const answeredNow = Object.keys(pickedMap).length;
    onSessionChange?.({
      filterVersion: 2,
      phase,
      selectedChapters,
      selectedTypes,
      countChoice: effectiveCountId === 'all' ? 'all' : Number(effectiveCountId),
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
    selectedTypes,
    effectiveCountId,
    questions,
    currentIdx,
    pickedMap,
    reviewWrongOnly,
    onSessionChange,
  ]);

  const toggleChapter = (id) => {
    setSelectedChapters((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleType = (id) => {
    setSelectedTypes((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleStart = () => {
    if (!availablePool.length) return;
    const shuffled = [...availablePool].sort(() => Math.random() - 0.5);
    const chosen =
      effectiveCountId === 'all' ? shuffled : shuffled.slice(0, Number(effectiveCountId));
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

  const scopeSummaryText = useMemo(() => {
    const chPart =
      selectedChapters.length === 0
        ? '全五章混合'
        : selectedChapters
            .map((id) => courseData.find((c) => c.id === id)?.title?.replace(/\s+.*/, '') || id)
            .join(' + ');
    const typePart =
      selectedTypes.length === 0
        ? '全题型混合'
        : selectedTypes
            .map((id) => QUESTION_TYPES.find((t) => t.id === id)?.label || id)
            .join(' · ');
    return `${chPart} / ${typePart}`;
  }, [selectedChapters, selectedTypes, courseData]);

  if (phase === 'setup') {
    return (
      <div className="quiz-shell rb-page-enter">
        <LucianCard className="quiz-setup-card" tiltStrength={2.5} glareColor="rgba(129, 140, 248, 0.14)">
          <div className="quiz-setup-head">
            <span className="mol3d-icon-badge" aria-hidden="true">
              <Target size={20} strokeWidth={1.75} />
            </span>
            <div>
              <h1 className="ux-title-accent">一题一屏 · 自由刷题</h1>
              <p>什么都不选也能直接开刷（默认全章节全题型混合）；点选章节或题型自动按交集筛题。</p>
            </div>
          </div>

          <div className="quiz-setup-section">
            <div className="quiz-setup-label">
              <span>
                1. 筛选章节
                <em className="quiz-label-hint">
                  {selectedChapters.length === 0 ? '（不选默认全五章）' : `（已选 ${selectedChapters.length} 章）`}
                </em>
              </span>
              {selectedChapters.length > 0 && (
                <LucianButton
                  variant="ghost"
                  weight="light"
                  size="sm"
                  style={{ marginBottom: 0 }}
                  onClick={() => setSelectedChapters([])}
                >
                  清空章节
                </LucianButton>
              )}
            </div>
            <div className="quiz-chip-grid">
              {courseData.map((ch) => {
                const cnt = chapterCountMap[ch.id] ?? 0;
                const isOn = selectedChapters.includes(ch.id);
                return (
                  <LucianChip
                    key={ch.id}
                    selected={isOn}
                    className={cnt === 0 && !isOn ? 'is-zero-stock' : ''}
                    onClick={() => toggleChapter(ch.id)}
                  >
                    <span className="quiz-chip-text">{ch.title}</span>
                    <span className="quiz-chip-count">{cnt} 题</span>
                  </LucianChip>
                );
              })}
            </div>
          </div>

          <div className="quiz-setup-section">
            <div className="quiz-setup-label">
              <span>
                2. 筛选题型
                <em className="quiz-label-hint">
                  {selectedTypes.length === 0 ? '（不选默认全题型）' : `（已选 ${selectedTypes.length} 项）`}
                </em>
              </span>
              {selectedTypes.length > 0 && (
                <LucianButton
                  variant="ghost"
                  weight="light"
                  size="sm"
                  style={{ marginBottom: 0 }}
                  onClick={() => setSelectedTypes([])}
                >
                  清空题型
                </LucianButton>
              )}
            </div>
            <div className="quiz-chip-grid">
              {QUESTION_TYPES.map((t) => {
                const cnt = typeCountMap[t.id] ?? 0;
                const isOn = selectedTypes.includes(t.id);
                return (
                  <LucianChip
                    key={t.id}
                    selected={isOn}
                    className={cnt === 0 && !isOn ? 'is-zero-stock' : ''}
                    onClick={() => toggleType(t.id)}
                  >
                    <span className="quiz-chip-text">{t.label}</span>
                    <span className="quiz-chip-count">{cnt} 题</span>
                  </LucianChip>
                );
              })}
            </div>
          </div>

          <div className="quiz-setup-section">
            <div className="quiz-setup-label">
              <span>
                3. 本轮题量
                <strong className="quiz-pool-badge">当前可选共 {availablePool.length} 题</strong>
              </span>
            </div>
            {countTabs.length > 0 ? (
              <div className="quiz-count-grid" role="radiogroup" aria-label="本轮题量">
                {countTabs.map((tab) => {
                  const isActive = tab.id === effectiveCountId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      className={`quiz-count-pill ${isActive ? 'is-active' : ''}`}
                      onClick={() => setCountChoice(tab.id === 'all' ? 'all' : Number(tab.id))}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="quiz-empty-hint">
                当前筛选交集暂无题目（{scopeSummaryText}）。
                <button
                  type="button"
                  className="quiz-reset-inline"
                  onClick={() => {
                    setSelectedChapters([]);
                    setSelectedTypes([]);
                  }}
                >
                  一键恢复全库混合
                </button>
              </div>
            )}
          </div>

          <div className="quiz-setup-actions">
            <LucianButton
              variant="primary"
              weight="light"
              disabled={availablePool.length === 0}
              onClick={handleStart}
            >
              <Play size={16} strokeWidth={1.75} />
              <span>
                {availablePool.length === 0
                  ? '当前组合暂无题目'
                  : `开始刷题（${actualQuestionCount} 题 · ${
                      selectedChapters.length === 0 && selectedTypes.length === 0
                        ? '全库混合'
                        : '已筛交集'
                    }）`}
              </span>
            </LucianButton>
            <LucianButton variant="secondary" weight="light" onClick={onExit}>
              返回总览
            </LucianButton>
          </div>
        </LucianCard>
      </div>
    );
  }

  if (phase === 'summary') {
    const pct = total ? Math.round((correctCount / total) * 100) : 0;
    return (
      <div className="quiz-shell rb-page-enter">
        <LucianCard className="quiz-setup-card" tiltStrength={2.5} glareColor="rgba(16, 185, 129, 0.16)">
          <div className="quiz-summary-left" style={{ marginBottom: 16 }}>
            <div className="quiz-trophy-badge" aria-hidden="true">
              <Award size={24} strokeWidth={1.75} />
            </div>
            <div>
              <h1 style={{ fontSize: 26 }}>
                本轮刷题完成 · 得分 <LucianOdometer value={correctCount} /> / {total}（
                <LucianOdometer value={pct} suffix="%" />）
              </h1>
              <p style={{ color: 'var(--ink-2)', marginTop: 4 }}>
                答对 {correctCount} 题，答错 {wrongItems.length} 题。
                {wrongItems.length > 0
                  ? '全部错题已自动收录错题本并加入 FSRS 记忆复习队列。'
                  : '本轮全部答对，可进入下一组练习。'}
              </p>
            </div>
          </div>

          <div className="quiz-setup-actions" style={{ marginBottom: reviewWrongOnly ? 20 : 0 }}>
            {wrongItems.length > 0 && (
              <LucianButton
                variant="primary"
                weight="light"
                onClick={() => setReviewWrongOnly((v) => !v)}
              >
                <AlertCircle size={16} strokeWidth={1.75} />
                <span>{reviewWrongOnly ? '收起本轮错题' : `回顾本轮错题 (${wrongItems.length})`}</span>
              </LucianButton>
            )}
            {wrongItems.length > 0 && onOpenMemory && (
              <LucianButton variant="secondary" weight="light" onClick={onOpenMemory}>
                <Brain size={16} strokeWidth={1.75} />
                <span>去记忆队列复习</span>
              </LucianButton>
            )}
            <LucianButton variant="secondary" weight="light" onClick={onOpenWrongBook}>
              打开全局错题本
            </LucianButton>
            <LucianButton variant="ghost" weight="light" onClick={() => setPhase('setup')}>
              <RotateCcw size={14} strokeWidth={1.75} />
              <span>重新选题再练</span>
            </LucianButton>
          </div>

          {reviewWrongOnly && wrongItems.length > 0 && (
            <div className="subitems-list" style={{ marginTop: 18 }}>
              {wrongItems.map(({ q, i }) => (
                <div key={q.id} className="subitem-box">
                  <div className="quiz-card-meta" style={{ marginBottom: 6 }}>
                    <span className="meta-chip">第 {i + 1} 题</span>
                    <span className="meta-chip">{q.chapterTitle}</span>
                  </div>
                  {(q.sourceHtml || q.sourceLabel) && (
                    <p
                      className="quiz-source-desc"
                      style={{ marginBottom: 8 }}
                      dangerouslySetInnerHTML={html(q.sourceHtml || q.sourceLabel)}
                    />
                  )}
                  {q.parentProblem && (
                    <div className="quiz-parent-problem-box" style={{ marginBottom: 8 }}>
                      <div className="quiz-parent-problem-kicker">
                        母题完整题干 · {q.parentLabel || '分步背景'}
                      </div>
                      <div
                        className="quiz-parent-problem-body"
                        dangerouslySetInnerHTML={html(q.parentProblem)}
                      />
                    </div>
                  )}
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
        </LucianCard>
      </div>
    );
  }

  const pct = total ? Math.round((correctCount / total) * 100) : 0;
  const questionSegments = questions.map((q, i) => ({
    id: q.id,
    label: `第 ${i + 1} 题`,
    ratio: pickedMap[i] !== undefined ? 1 : i === currentIdx ? 0.35 : 0,
  }));

  const explainText =
    currentQ && !isCurrentRight && typeof currentQ.explain === 'string'
      ? currentQ.explain.replace(/^\s*(正确|回答正确|答对了)[！!：:\s]*/, '')
      : currentQ?.explain || '';

  return (
    <div className="quiz-shell quiz-playing-shell rb-page-enter">
      {/* 顶部进度区（普通文档流，不悬浮压字）：第1行标签+题号，第2行得分统计，第3行进度点独占一行 */}
      <div className="quiz-score-bar glass-card quiz-top-bar">
        <div className="quiz-top-source-row">
          <div className="quiz-top-tags">
            <span className="quiz-top-chapter-pill">
              {currentQ?.chapterTitle || '全章节混合'}
            </span>
            {currentQ?.qType && (
              <span className="quiz-top-type-pill">
                {TYPE_LABEL_MAP[currentQ.qType] || '客观题'}
              </span>
            )}
          </div>
          <span className="quiz-top-counter">
            第 {currentIdx + 1} / {total} 题
          </span>
        </div>

        <div className="quiz-score-metrics">
          <div className="quiz-metric is-ok">
            <span>答对</span>
            <strong>
              <LucianOdometer value={correctCount} />
            </strong>
          </div>
          <div className="quiz-metric is-err">
            <span>答错</span>
            <strong>
              <LucianOdometer value={wrongItems.length} />
            </strong>
          </div>
          <div className="quiz-metric">
            <span>得分</span>
            <strong>
              <LucianOdometer value={pct} suffix="%" />
            </strong>
          </div>
        </div>

        <div className="quiz-track-wrap" aria-label="刷题进度点">
          <LucianChapterBar
            segments={questionSegments}
            onSelectSegment={(_, idx) => setCurrentIdx(idx)}
          />
        </div>
      </div>

      {currentQ && (
        <LucianCard
          key={currentQ.id}
          className="quiz-single-card rb-page-enter"
          tiltStrength={2}
          glareColor="rgba(129, 140, 248, 0.14)"
        >
          {(currentQ.sourceHtml || currentQ.sourceLabel) && (
            <p
              className="quiz-source-desc"
              dangerouslySetInnerHTML={html(currentQ.sourceHtml || currentQ.sourceLabel)}
            />
          )}

          {currentQ.parentProblem && (
            <div className="quiz-parent-problem-box" id="quizParentProblemBox">
              <div className="quiz-parent-problem-kicker">
                母题完整题干 · {currentQ.parentLabel || '分步背景'}
              </div>
              <div
                className="quiz-parent-problem-body"
                dangerouslySetInnerHTML={html(currentQ.parentProblem)}
              />
            </div>
          )}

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
                <LucianQuizOption
                  key={idx}
                  letter={opt.letter}
                  state={optState}
                  animateBounce={optState === 'correct' && isCurrentRight}
                  disabled={isLocked}
                  onClick={() => handlePick(opt.key)}
                >
                  <span dangerouslySetInnerHTML={html(opt.label)} />
                </LucianQuizOption>
              );
            })}
          </div>

          {isLocked && (
            <div className={`subitem-explain quiz-explain-slide ${isCurrentRight ? '' : 'is-wrong'}`}>
              <strong>
                {isCurrentRight ? '答对了' : '答错了（已自动加入记忆复习队列）· 正确答案：'}
                {!isCurrentRight && <span dangerouslySetInnerHTML={html(currentQ.rawAnswer)} />}
              </strong>
              <div style={{ marginTop: 6 }} dangerouslySetInnerHTML={html(explainText)} />
              {currentQ.formulaUsed && (
                <span className="step-formula-pill">
                  核心公式：<span dangerouslySetInnerHTML={html(currentQ.formulaUsed)} />
                </span>
              )}
            </div>
          )}

          <div className="quiz-single-footer">
            <LucianButton variant="secondary" weight="light" onClick={() => setPhase('setup')}>
              重新配置
            </LucianButton>
            {isLocked && (
              <LucianButton variant="primary" weight="light" onClick={handleNext}>
                <span>{currentIdx + 1 < total ? '下一题' : '查看总分与错题回顾'}</span>
                <ArrowRight size={16} strokeWidth={1.75} />
              </LucianButton>
            )}
          </div>
        </LucianCard>
      )}
    </div>
  );
}
