import { useState } from 'react';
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
import SpotlightCard from './reactbits/SpotlightCard';
import Magnet from './reactbits/Magnet';
import CountUp from './reactbits/CountUp';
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
  const ratio = totalSteps ? answeredCount / totalSteps : 0;
  const scorePct = totalSteps ? Math.round((correctCount / totalSteps) * 100) : 0;
  const nextVariantExists = vIdx + 1 < ex.variants.length;

  return (
    <div className="rb-page-enter" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="example-selector">
        {chapter.workedExamples.map((item, i) => {
          const done = isExampleDone(state, item);
          return (
            <button
              key={item.id}
              type="button"
              className={`example-tab ${i === exIdx ? 'is-active' : ''}`}
              onClick={() => {
                setOnlyWrongSteps(false);
                onSelectExample(chapter.id, i);
              }}
            >
              <span dangerouslySetInnerHTML={html(item.title)} />
              {done && (
                <span className="example-done-mark">
                  <Check size={12} strokeWidth={2.5} />
                  <span>已练通</span>
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Live progress & score bar for current worked example */}
      <div className="quiz-score-bar glass-card">
        <div className="quiz-score-metrics">
          <div className="quiz-metric">
            <span>步骤进度</span>
            <strong>
              <CountUp to={answeredCount} /> / {totalSteps}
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
              <CountUp to={wrongIndices.length} />
            </strong>
          </div>
          <div className="quiz-metric">
            <span>得分</span>
            <strong>
              <CountUp to={scorePct} />%
            </strong>
          </div>
        </div>
        <div className="quiz-track-wrap">
          <div className="quiz-track">
            <div className="quiz-fill" style={{ transform: `scaleX(${ratio})` }} />
          </div>
        </div>
      </div>

      <SpotlightCard
        as="section"
        className="example-workspace glass-card"
        spotlightColor="rgba(129, 140, 248, 0.14)"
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
          <div className="variant-pills">
            {ex.variants.map((v, i) => {
              const vDone = isExampleVariantDone(state, ex.id, i, v.steps.length);
              return (
                <button
                  key={i}
                  type="button"
                  className={`variant-pill ${i === vIdx ? 'is-active' : ''}`}
                  onClick={() => {
                    setOnlyWrongSteps(false);
                    onSelectVariant(ex.id, i);
                  }}
                >
                  <span>{v.label}</span>
                  {vDone && <Check size={14} strokeWidth={2.5} />}
                </button>
              );
            })}
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setOnlyWrongSteps(false);
                onUnlockAll(recKey, variant);
              }}
            >
              <Eye size={14} strokeWidth={2} />
              <span>直接展开全步讲解</span>
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setOnlyWrongSteps(false);
                onResetVariant(recKey);
              }}
            >
              <RotateCcw size={14} strokeWidth={2} />
              <span>清空重练一遍</span>
            </button>
          </div>
        </div>

        <div className="problem-box">
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: '#c4b5fd',
              marginBottom: 8,
            }}
          >
            例题题干（{variant.label}）
          </div>
          <div style={{ whiteSpace: 'pre-line' }} dangerouslySetInnerHTML={html(variant.problem)} />
        </div>

        {onlyWrongSteps && (
          <div style={{ marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <span style={{ fontSize: 13, color: 'var(--err-text)', fontWeight: 600 }}>
              正在回顾本题答错的 {wrongIndices.length} 个步骤
            </span>
            <button type="button" className="btn-secondary" onClick={() => setOnlyWrongSteps(false)}>
              显示全部步骤
            </button>
          </div>
        )}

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
                        <CheckCircle2 size={14} strokeWidth={2.2} style={{ color: 'var(--ok-border)' }} />
                        <span style={{ color: 'var(--ok-text)' }}>回答正确</span>
                      </>
                    ) : isAnswered ? (
                      <>
                        <X size={14} strokeWidth={2.4} style={{ color: 'var(--err-border)' }} />
                        <span style={{ color: 'var(--err-text)' }}>已作答（待复盘）</span>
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
                        let extraCls = '';
                        let icon = null;
                        if (isAnswered) {
                          if (oIdx === st.correctIndex) {
                            extraCls = `quiz-opt-correct ${isRight ? 'is-animate-ok' : ''}`;
                            icon = (
                              <span className="quiz-opt-icon" aria-hidden="true">
                                <Check size={14} strokeWidth={2.6} />
                              </span>
                            );
                          } else if (oIdx === pickedIdx) {
                            extraCls = 'quiz-opt-wrong';
                            icon = (
                              <span className="quiz-opt-icon" aria-hidden="true">
                                <X size={14} strokeWidth={2.6} />
                              </span>
                            );
                          } else {
                            extraCls = 'quiz-opt-locked-dim';
                          }
                        }
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            className={`step-opt quiz-opt-state ${extraCls}`}
                            disabled={isAnswered}
                            onClick={() => onPickOption(recKey, variant, sIdx, oIdx)}
                          >
                            <span dangerouslySetInnerHTML={html(opt)} />
                            {icon}
                          </button>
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
              {wrongIndices.length > 0 && (
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ borderColor: 'var(--err-border)', color: 'var(--err-text)' }}
                  onClick={() => setOnlyWrongSteps((v) => !v)}
                >
                  <X size={15} strokeWidth={2.2} />
                  <span>{onlyWrongSteps ? '显示全部步骤' : `错题回顾 (${wrongIndices.length})`}</span>
                </button>
              )}
              {nextVariantExists && (
                <Magnet strength={0.16}>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => {
                      setOnlyWrongSteps(false);
                      onSelectVariant(ex.id, vIdx + 1);
                    }}
                  >
                    <span>换数变式再练一遍</span>
                    <ArrowRight size={15} strokeWidth={2} />
                  </button>
                </Magnet>
              )}
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setOnlyWrongSteps(false);
                  onResetVariant(recKey);
                }}
              >
                <RotateCcw size={14} strokeWidth={2} />
                <span>重练一遍</span>
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  const firstId = (ex.linkedExercises && ex.linkedExercises[0]) || chapter.exercises[0].id;
                  onJumpExercise(chapter.id, firstId);
                }}
              >
                <span>去实战课后习题</span>
                <ArrowRight size={14} strokeWidth={2} />
              </button>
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
      </SpotlightCard>
    </div>
  );
}
