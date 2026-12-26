import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  Check,
  Play,
  RotateCcw,
  Target,
  X,
} from 'lucide-react';
import SpotlightCard from './reactbits/SpotlightCard';
import GradientText from './reactbits/GradientText';
import Magnet from './reactbits/Magnet';
import CountUp from './reactbits/CountUp';
import { extractOptTag, normalizeChoice } from '../utils/storage';

import { chemHtml as html, stripChemToPlain, useKatexReady } from '../utils/katex';

function buildQuizPool(courseData, selectedChIds, sourceMode, wrongKeysSet) {
  const pool = [];
  courseData
    .filter((ch) => selectedChIds.includes(ch.id))
    .forEach((ch) => {
      // 1. Textbook objective exercises (T/F + MCQ single-choice)
      ch.exercises.forEach((ex) => {
        if (ex.subItems && (ex.type === 'tf_group' || ex.type === 'mcq_group')) {
          ex.subItems.forEach((sub, idx) => {
            if (Array.isArray(sub.answer)) return; // keep 1-click locked single-answer items crisp
            const qKey = `${ex.id}_${idx}`;
            const opts = (sub.options || (ex.type === 'tf_group' ? ['+', '-'] : [])).map((o) => ({
              key: extractOptTag(o),
              label: ex.type === 'tf_group' ? (o === '+' ? '+ 正确' : '- 错误') : o,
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

      // 2. Worked example guided steps (if pool includes all)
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
                options: st.options.map((o, i) => ({ key: String(i), label: o })),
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
  wrongKeysSet,
  onRecordAnswer,
  onOpenWrongBook,
  onExit,
}) {
  useKatexReady();
  const [phase, setPhase] = useState('setup'); // 'setup' | 'playing' | 'summary'
  const [selectedChapters, setSelectedChapters] = useState(() =>
    initialChapterId ? [initialChapterId] : courseData.map((c) => c.id)
  );
  const [sourceMode, setSourceMode] = useState(initialSourceMode); // 'objective' | 'all' | 'wrong'
  const [countChoice, setCountChoice] = useState(10); // 5 | 10 | 20 | 999

  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [pickedMap, setPickedMap] = useState({}); // idx -> chosen key
  const [reviewWrongOnly, setReviewWrongOnly] = useState(false);

  const availablePool = useMemo(
    () => buildQuizPool(courseData, selectedChapters, sourceMode, wrongKeysSet),
    [courseData, selectedChapters, sourceMode, wrongKeysSet]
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
  const answeredCount = Object.keys(pickedMap).length;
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
        <SpotlightCard className="quiz-setup-card glass-card" spotlightColor="rgba(129, 140, 248, 0.16)">
          <div className="quiz-setup-head">
            <span className="mol3d-icon-badge" aria-hidden="true">
              <Target size={20} strokeWidth={2} />
            </span>
            <div>
              <h1>
                <GradientText variant="indigo">一题一屏 · 沉浸刷题模式</GradientText>
              </h1>
              <p>自选章节与题量，选中即锁定、即时红绿反馈并滑出解析，错题自动收入错题本。</p>
            </div>
          </div>

          <div className="quiz-setup-section">
            <div className="quiz-setup-label">
              <span>1. 选择考察章节</span>
              <button
                type="button"
                className="sidebar-scope-btn"
                onClick={() =>
                  setSelectedChapters(
                    selectedChapters.length === courseData.length
                      ? [courseData[0].id]
                      : courseData.map((c) => c.id)
                  )
                }
              >
                {selectedChapters.length === courseData.length ? '只选第一章' : '全选五章'}
              </button>
            </div>
            <div className="quiz-chip-grid">
              {courseData.map((ch) => {
                const on = selectedChapters.includes(ch.id);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    className={`filter-pill ${on ? 'is-active' : ''}`}
                    onClick={() => toggleChapter(ch.id)}
                  >
                    {ch.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="quiz-setup-section">
            <div className="quiz-setup-label">
              <span>2. 选择题库来源</span>
            </div>
            <div className="quiz-chip-grid">
              <button
                type="button"
                className={`filter-pill ${sourceMode === 'objective' ? 'is-active' : ''}`}
                onClick={() => setSourceMode('objective')}
              >
                课后客观小题（是非/单选）
              </button>
              <button
                type="button"
                className={`filter-pill ${sourceMode === 'all' ? 'is-active' : ''}`}
                onClick={() => setSourceMode('all')}
              >
                全题库（含母题分步选择题）
              </button>
              <button
                type="button"
                className={`filter-pill ${sourceMode === 'wrong' ? 'is-active' : ''}`}
                onClick={() => setSourceMode('wrong')}
              >
                仅刷错题本（{wrongKeysSet.size}）
              </button>
            </div>
          </div>

          <div className="quiz-setup-section">
            <div className="quiz-setup-label">
              <span>3. 选择本轮题量（当前匹配题库：{availablePool.length} 题）</span>
            </div>
            <div className="quiz-chip-grid">
              {[
                [5, '5 题速测'],
                [10, '10 题标准'],
                [20, '20 题强化'],
                [999, `全部 (${availablePool.length} 题)`],
              ].map(([num, label]) => (
                <button
                  key={num}
                  type="button"
                  className={`filter-pill ${countChoice === num ? 'is-active' : ''}`}
                  onClick={() => setCountChoice(num)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="quiz-setup-actions">
            <Magnet strength={0.18}>
              <button
                type="button"
                className="btn-primary"
                disabled={availablePool.length === 0}
                onClick={handleStart}
              >
                <Play size={16} strokeWidth={2.2} />
                <span>
                  {availablePool.length === 0
                    ? '当前筛选暂无可刷题目'
                    : `开始刷题（${Math.min(countChoice, availablePool.length)} 题）`}
                </span>
              </button>
            </Magnet>
            <button type="button" className="btn-secondary" onClick={onExit}>
              返回总览
            </button>
          </div>
        </SpotlightCard>
      </div>
    );
  }

  if (phase === 'summary') {
    const pct = total ? Math.round((correctCount / total) * 100) : 0;
    return (
      <div className="quiz-shell rb-page-enter">
        <SpotlightCard className="quiz-setup-card glass-card" spotlightColor="rgba(52, 211, 153, 0.16)">
          <div className="quiz-summary-left" style={{ marginBottom: 16 }}>
            <div className="quiz-trophy-badge" aria-hidden="true">
              <Award size={24} strokeWidth={2} />
            </div>
            <div>
              <h1 style={{ fontSize: 26 }}>
                本轮刷题完成 · 得分 <CountUp to={correctCount} /> / {total}（
                <CountUp to={pct} />%）
              </h1>
              <p style={{ color: 'var(--ink-2)', marginTop: 4 }}>
                答对 {correctCount} 题，答错 {wrongItems.length} 题。所有错题已自动同步至错题本。
              </p>
            </div>
          </div>

          <div className="quiz-setup-actions" style={{ marginBottom: reviewWrongOnly ? 20 : 0 }}>
            {wrongItems.length > 0 && (
              <Magnet strength={0.16}>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => setReviewWrongOnly((v) => !v)}
                >
                  <AlertCircle size={15} strokeWidth={2.2} />
                  <span>{reviewWrongOnly ? '收起本轮错题' : `回顾本轮错题 (${wrongItems.length})`}</span>
                </button>
              </Magnet>
            )}
            <button type="button" className="btn-secondary" onClick={onOpenWrongBook}>
              打开全局错题本
            </button>
            <button type="button" className="btn-secondary" onClick={() => setPhase('setup')}>
              <RotateCcw size={14} strokeWidth={2} />
              <span>重新选题再练</span>
            </button>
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
        </SpotlightCard>
      </div>
    );
  }

  const ratio = total ? answeredCount / total : 0;
  const pct = total ? Math.round((correctCount / total) * 100) : 0;

  return (
    <div className="quiz-shell rb-page-enter">
      {/* Top sticky progress bar inside quiz mode */}
      <div className="quiz-score-bar glass-card quiz-top-bar">
        <div className="quiz-score-metrics">
          <div className="quiz-metric">
            <span>题目进度</span>
            <strong>
              {currentIdx + 1} / {total}
            </strong>
          </div>
          <div className="quiz-metric is-ok">
            <span>答对</span>
            <strong>
              <CountUp to={correctCount} />
            </strong>
          </div>
          <div className="quiz-metric is-err">
            <span>答错</span>
            <strong>
              <CountUp to={wrongItems.length} />
            </strong>
          </div>
          <div className="quiz-metric">
            <span>得分</span>
            <strong>
              <CountUp to={pct} />%
            </strong>
          </div>
        </div>
        <div className="quiz-track-wrap">
          <div className="quiz-track">
            <div className="quiz-fill" style={{ transform: `scaleX(${ratio})` }} />
          </div>
        </div>
      </div>

      {/* Single centered question card */}
      {currentQ && (
        <SpotlightCard
          key={currentQ.id}
          className="quiz-single-card glass-card rb-page-enter"
          spotlightColor="rgba(129, 140, 248, 0.14)"
        >
          <div className="quiz-card-meta">
            <span className="meta-chip">{currentQ.chapterTitle}</span>
            <span className="meta-chip">{currentQ.sourceLabel}</span>
          </div>

          <div className="quiz-single-prompt" dangerouslySetInnerHTML={html(currentQ.prompt)} />

          <div className="quiz-single-options">
            {currentQ.options.map((opt, idx) => {
              let cls = '';
              let icon = null;
              if (isLocked) {
                const isAns = normalizeChoice(opt.key) === currentQ.correctKey;
                const isChosen = normalizeChoice(opt.key) === normalizeChoice(currentPicked);
                if (isAns) {
                  cls = `quiz-opt-correct ${isCurrentRight ? 'is-animate-ok' : ''}`;
                  icon = (
                    <span className="quiz-opt-icon" aria-hidden="true">
                      <Check size={15} strokeWidth={2.6} />
                    </span>
                  );
                } else if (isChosen) {
                  cls = 'quiz-opt-wrong';
                  icon = (
                    <span className="quiz-opt-icon" aria-hidden="true">
                      <X size={15} strokeWidth={2.6} />
                    </span>
                  );
                } else {
                  cls = 'quiz-opt-locked-dim';
                }
              }
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isLocked}
                  className={`choice-btn quiz-single-opt ${cls}`}
                  onClick={() => handlePick(opt.key)}
                >
                  <span dangerouslySetInnerHTML={html(opt.label)} />
                  {icon}
                </button>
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
            <button type="button" className="btn-secondary" onClick={() => setPhase('setup')}>
              重新配置
            </button>
            {isLocked && (
              <Magnet strength={0.16}>
                <button type="button" className="btn-primary" onClick={handleNext}>
                  <span>{currentIdx + 1 < total ? '下一题' : '查看总分与错题回顾'}</span>
                  <ArrowRight size={16} strokeWidth={2} />
                </button>
              </Magnet>
            )}
          </div>
        </SpotlightCard>
      )}
    </div>
  );
}
