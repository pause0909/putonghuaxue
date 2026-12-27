import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Eye,
  Lock,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ElasticSwitch,
  ElasticTabs,
  KeyPressButton,
  Odometer,
  QuizOption,
  StepProgress,
  TiltCard,
  UnderlineTabs,
} from './dawnui';
import { getMastery, isExampleDone, isExampleVariantDone } from '../utils/storage';
import { chemHtml as html, useKatexReady } from '../utils/katex';

export default function ExamplesStage({
  chapter,
  state,
  onSelectExample,
  onSelectVariant,
  onPickOption,
  onUnlockAll,
  onResetVariant,
  onJumpExercise,
}) {
  useKatexReady();
  const [onlyWrongSteps, setOnlyWrongSteps] = useState(false);

  const exIdx = Math.min(state.activeExampleIdx?.[chapter.id] || 0, chapter.workedExamples.length - 1);
  const ex = chapter.workedExamples[exIdx];
  const vIdx = Math.min(state.activeVariantIdx?.[ex.id] || 0, ex.variants.length - 1);
  const variant = ex.variants[vIdx];
  const recKey = `${ex.id}_v${vIdx}`;
  const rec = state.exampleProgress?.[recKey] || { unlocked: 0, solved: {}, picked: {} };

  const totalSteps = variant.steps.length;
  const answeredIndices = Object.keys(rec.picked || {}).map(Number);
  const answeredCount = answeredIndices.length;
  const correctCount = variant.steps.reduce(
    (acc, st, idx) => acc + (rec.picked?.[idx] === st.correctIndex ? 1 : 0),
    0
  );
  const wrongIndices = variant.steps
    .map((st, idx) => (rec.picked?.[idx] !== undefined && rec.picked[idx] !== st.correctIndex ? idx : -1))
    .filter((i) => i >= 0);

  const allDone = answeredCount >= totalSteps;
  const scorePct = totalSteps ? Math.round((correctCount / totalSteps) * 100) : 0;
  const nextVariantExists = vIdx + 1 < ex.variants.length;

  const exampleTabs = useMemo(
    () =>
      chapter.workedExamples.map((item, i) => ({
        id: String(i),
        label: <span dangerouslySetInnerHTML={html(item.title)} />,
        badge: isExampleDone(state, item) ? (
          <Check size={13} strokeWidth={2.8} style={{ color: 'var(--dawn-ok-text)' }} />
        ) : null,
      })),
    [chapter.workedExamples, state]
  );

  const variantTabs = useMemo(
    () =>
      ex.variants.map((v, i) => ({
        id: String(i),
        label: v.label,
        badge: isExampleVariantDone(state, ex.id, i, v.steps.length) ? (
          <Check size={13} strokeWidth={2.8} style={{ color: 'var(--dawn-ok)' }} />
        ) : null,
      })),
    [ex, state]
  );

  const stepStatuses = variant.steps.map((st, idx) => {
    const picked = rec.picked?.[idx];
    if (picked !== undefined) return picked === st.correctIndex ? 'done' : 'wrong';
    if (idx <= (rec.unlocked || 0)) return 'current';
    return 'pending';
  });

  return (
    <div className="rb-page-enter" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <ElasticTabs
        tabs={exampleTabs}
        activeId={String(exIdx)}
        onChange={(id) => {
          setOnlyWrongSteps(false);
          onSelectExample(chapter.id, Number(id));
        }}
        ariaLabel="切换本章典型母题"
      />

      {/* Live DawnUI Odometer & StepProgress bar */}
      <div className="quiz-score-bar glass-card">
        <div className="quiz-score-metrics">
          <div className="quiz-metric">
            <span>步骤进度</span>
            <strong>
              <Odometer value={answeredCount} /> / {totalSteps}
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
              <Odometer value={wrongIndices.length} />
            </strong>
          </div>
          <div className="quiz-metric">
            <span>得分</span>
            <strong>
              <Odometer value={scorePct} suffix="%" />
            </strong>
          </div>
        </div>
        <div className="quiz-track-wrap" style={{ minWidth: 200 }}>
          <StepProgress statuses={stepStatuses} />
        </div>
      </div>

      <TiltCard
        as="section"
        className="example-workspace"
        tiltStrength={2}
        glareColor="rgba(129, 140, 248, 0.12)"
      >
        <div className="example-header">
          <div>
            <h2 dangerouslySetInnerHTML={html(ex.title)} />
            <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 4 }}>{ex.sourceHint}</div>
          </div>
          <span
            className="meta-chip"
            style={{
              background: 'rgba(236, 72, 153, 0.16)',
              color: '#fbcfe8',
              borderColor: 'var(--border-magenta)',
            }}
          >
            <Sparkles size={13} strokeWidth={2} />
            <span>{ex.badge || '典型母题'}</span>
          </span>
        </div>

        <div className="variant-toolbar">
          <UnderlineTabs
            tabs={variantTabs}
            activeId={String(vIdx)}
            onChange={(id) => {
              setOnlyWrongSteps(false);
              onSelectVariant(ex.id, Number(id));
            }}
            ariaLabel="切换换数变式"
          />
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            {wrongIndices.length > 0 && (
              <ElasticSwitch
                checked={onlyWrongSteps}
                onChange={setOnlyWrongSteps}
                label={`仅看错步 (${wrongIndices.length})`}
              />
            )}
            <KeyPressButton
              variant="secondary"
              weight="light"
              size="sm"
              style={{ marginBottom: 0 }}
              onClick={() => {
                setOnlyWrongSteps(false);
                onUnlockAll(recKey, variant);
              }}
            >
              <Eye size={14} strokeWidth={2} />
              <span>直接展开全步讲解</span>
            </KeyPressButton>
            <KeyPressButton
              variant="ghost"
              weight="light"
              size="sm"
              style={{ marginBottom: 0 }}
              onClick={() => {
                setOnlyWrongSteps(false);
                onResetVariant(recKey);
              }}
            >
              <RotateCcw size={14} strokeWidth={2} />
              <span>清空重练</span>
            </KeyPressButton>
          </div>
        </div>

        <div className="problem-box">
          <div style={{ fontSize: 12, fontWeight: 700, color: '#c4b5fd', marginBottom: 8 }}>
            例题题干（{variant.label}）
          </div>
          <div style={{ whiteSpace: 'pre-line' }} dangerouslySetInnerHTML={html(variant.problem)} />
        </div>

        <div className="guided-steps">
          {variant.steps.map((st, sIdx) => {
            if (onlyWrongSteps && !wrongIndices.includes(sIdx)) return null;
            const pickedIdx = rec.picked?.[sIdx];
            const isAnswered = pickedIdx !== undefined;
            const isRight = isAnswered && pickedIdx === st.correctIndex;
            const unlocked = sIdx <= (rec.unlocked || 0) || isAnswered;

            return (
              <div
                key={sIdx}
                className={`guided-step ${!unlocked ? 'is-locked' : ''} ${
                  isRight ? 'is-solved' : isAnswered ? 'is-wrong-step' : ''
                }`}
              >
                <div className="step-head">
                  <span className="step-title" dangerouslySetInnerHTML={html(st.stepTitle)} />
                  <span className="step-status-tag">
                    {isRight ? (
                      <>
                        <CheckCircle2 size={14} strokeWidth={2.2} style={{ color: 'var(--dawn-ok)' }} />
                        <span style={{ color: 'var(--dawn-ok-text)' }}>回答正确</span>
                      </>
                    ) : isAnswered ? (
                      <>
                        <X size={14} strokeWidth={2.4} style={{ color: 'var(--dawn-err)' }} />
                        <span style={{ color: 'var(--dawn-err-text)' }}>已作答（待复盘）</span>
                      </>
                    ) : unlocked ? (
                      <span>请先作答（选中即锁定）</span>
                    ) : (
                      <>
                        <Lock size={13} strokeWidth={2} />
                        <span>完成上一步解锁</span>
                      </>
                    )}
                  </span>
                </div>

                {unlocked && (
                  <>
                    <div className="step-prompt" dangerouslySetInnerHTML={html(st.prompt)} />
                    <div className="step-options">
                      {st.options.map((opt, oIdx) => {
                        let optState = 'idle';
                        if (isAnswered) {
                          if (oIdx === st.correctIndex) optState = 'correct';
                          else if (oIdx === pickedIdx) optState = 'wrong';
                          else optState = 'dim';
                        }
                        return (
                          <QuizOption
                            key={oIdx}
                            letter={String.fromCharCode(65 + oIdx)}
                            state={optState}
                            animateBounce={optState === 'correct' && isRight}
                            disabled={isAnswered}
                            onClick={() => onPickOption(recKey, variant, sIdx, oIdx)}
                          >
                            <span dangerouslySetInnerHTML={html(opt)} />
                          </QuizOption>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div className={`step-feedback quiz-explain-slide ${isRight ? '' : 'is-wrong'}`}>
                        <div>
                          <strong>{isRight ? '答对了 · 思路解析：' : '答错了 · 正确答案解析：'}</strong>
                          <span dangerouslySetInnerHTML={html(st.feedback)} />
                        </div>
                        {st.formulaUsed && (
                          <span className="step-formula-pill">
                            本步核心式：<span dangerouslySetInnerHTML={html(st.formulaUsed)} />
                          </span>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>

        {allDone && (
          <div className="quiz-summary-card glass-card" style={{ marginTop: 18 }}>
            <div className="quiz-summary-left">
              <div className="quiz-trophy-badge" aria-hidden="true">
                <Award size={22} strokeWidth={2} />
              </div>
              <div>
                <div className="quiz-summary-title">
                  本题完成 · 得分 {correctCount} / {totalSteps}（{scorePct}%）
                </div>
                <div
                  className="quiz-summary-sub"
                  dangerouslySetInnerHTML={html(variant.finalTakeaway)}
                />
              </div>
            </div>
            <div className="quiz-summary-actions">
              {nextVariantExists && (
                <KeyPressButton
                  variant="primary"
                  weight="light"
                  onClick={() => {
                    setOnlyWrongSteps(false);
                    onSelectVariant(ex.id, vIdx + 1);
                  }}
                >
                  <span>换数变式再练一遍</span>
                  <ArrowRight size={15} strokeWidth={2} />
                </KeyPressButton>
              )}
              <KeyPressButton
                variant="secondary"
                weight="light"
                onClick={() => {
                  setOnlyWrongSteps(false);
                  onResetVariant(recKey);
                }}
              >
                <RotateCcw size={14} strokeWidth={2} />
                <span>重练一遍</span>
              </KeyPressButton>
              <KeyPressButton
                variant="ghost"
                weight="light"
                onClick={() => {
                  const firstId = (ex.linkedExercises && ex.linkedExercises[0]) || chapter.exercises[0].id;
                  onJumpExercise(chapter.id, firstId);
                }}
              >
                <span>去实战课后习题</span>
                <ArrowRight size={14} strokeWidth={2} />
              </KeyPressButton>
            </div>
          </div>
        )}

        <div className="linked-ex-row">
          <span className="linked-label">练通本题，直接去攻克对应课后习题：</span>
          {(ex.linkedExercises || []).map((id) => {
            const target = chapter.exercises.find((e) => e.id === id);
            return (
              <button
                key={id}
                type="button"
                className={`ex-jump-pill st-${getMastery(state, id)}`}
                onClick={() => onJumpExercise(chapter.id, id)}
              >
                第 {target ? target.num : id} 题
              </button>
            );
          })}
        </div>
      </TiltCard>
    </div>
  );
}
