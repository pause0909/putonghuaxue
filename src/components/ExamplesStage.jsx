import SpotlightCard from './reactbits/SpotlightCard';
import { getMastery, isExampleDone, isExampleVariantDone } from '../utils/storage';

const html = (str) => ({ __html: str || '' });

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
  const exIdx = Math.min(state.activeExampleIdx?.[chapter.id] || 0, chapter.workedExamples.length - 1);
  const ex = chapter.workedExamples[exIdx];
  const vIdx = Math.min(state.activeVariantIdx?.[ex.id] || 0, ex.variants.length - 1);
  const variant = ex.variants[vIdx];
  const recKey = `${ex.id}_v${vIdx}`;
  const rec = state.exampleProgress?.[recKey] || { unlocked: 0, solved: {}, picked: {} };

  const allDone = Object.keys(rec.solved || {}).length >= variant.steps.length;
  const nextVariantExists = vIdx + 1 < ex.variants.length;

  return (
    <>
      <div className="example-selector">
        {chapter.workedExamples.map((item, i) => {
          const done = isExampleDone(state, item);
          return (
            <button
              key={item.id}
              type="button"
              className={`example-tab ${i === exIdx ? 'is-active' : ''}`}
              onClick={() => onSelectExample(chapter.id, i)}
            >
              <span dangerouslySetInnerHTML={html(item.title)} />
              {done && <span className="example-done-mark">已练通</span>}
            </button>
          );
        })}
      </div>

      <SpotlightCard
        as="section"
        className="example-workspace"
        spotlightColor="rgba(35, 77, 123, 0.06)"
      >
        <div className="example-header">
          <div>
            <h2 dangerouslySetInnerHTML={html(ex.title)} />
            <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 4 }}>{ex.sourceHint}</div>
          </div>
          <span
            className="meta-chip"
            style={{
              background: 'var(--accent-red-soft)',
              color: 'var(--accent-red)',
              borderColor: 'var(--line-red)',
              fontWeight: 600,
            }}
          >
            {ex.badge || '典型母题'}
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
                  onClick={() => onSelectVariant(ex.id, i)}
                >
                  {v.label}
                  {vDone ? ' ✓' : ''}
                </button>
              );
            })}
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => onUnlockAll(recKey, variant)}
            >
              直接展开全步讲解
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => onResetVariant(recKey)}
            >
              清空重练一遍
            </button>
          </div>
        </div>

        <div className="problem-box">
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: 'var(--accent-amber)',
              marginBottom: 8,
            }}
          >
            例题题干（{variant.label}）
          </div>
          <div style={{ whiteSpace: 'pre-line' }} dangerouslySetInnerHTML={html(variant.problem)} />
        </div>

        <div className="guided-steps">
          {variant.steps.map((st, sIdx) => {
            const unlocked = sIdx <= (rec.unlocked || 0);
            const isSolved = Boolean(rec.solved?.[sIdx]);
            const pickedIdx = rec.picked?.[sIdx];

            return (
              <div
                key={sIdx}
                className={`guided-step ${!unlocked ? 'is-locked' : ''} ${isSolved ? 'is-solved' : ''}`}
              >
                <div className="step-head">
                  <span className="step-title" dangerouslySetInnerHTML={html(st.stepTitle)} />
                  <span className="step-status-tag">
                    {isSolved ? '本步已通过' : unlocked ? '请你先判断' : '完成上一步自动解锁'}
                  </span>
                </div>

                {unlocked && (
                  <>
                    <div className="step-prompt" dangerouslySetInnerHTML={html(st.prompt)} />
                    <div className="step-options">
                      {st.options.map((opt, oIdx) => {
                        let cls = '';
                        if (isSolved && oIdx === st.correctIndex) cls = 'is-right';
                        else if (pickedIdx === oIdx && oIdx !== st.correctIndex) cls = 'is-wrong';
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            className={`step-opt ${cls}`}
                            disabled={isSolved}
                            onClick={() => onPickOption(recKey, variant, sIdx, oIdx)}
                            dangerouslySetInnerHTML={html(opt)}
                          />
                        );
                      })}
                    </div>

                    {isSolved ? (
                      <div className="step-feedback">
                        <div>
                          <strong>思路点拨：</strong>
                          <span dangerouslySetInnerHTML={html(st.feedback)} />
                        </div>
                        {st.formulaUsed && (
                          <span className="step-formula-pill">
                            本步核心式：<span dangerouslySetInnerHTML={html(st.formulaUsed)} />
                          </span>
                        )}
                      </div>
                    ) : pickedIdx !== undefined && pickedIdx !== st.correctIndex ? (
                      <div className="step-feedback is-wrong">
                        <strong>再想一步：</strong>
                        这个选项容易踩坑。结合题干条件再核对一下单位、正负号或聚集态，重新选一次试试。
                      </div>
                    ) : null}
                  </>
                )}
              </div>
            );
          })}
        </div>

        {allDone && (
          <div className="takeaway-box">
            <h3>本题通法复盘</h3>
            <p
              style={{ fontSize: 14, color: 'var(--ink-1)', marginBottom: 12 }}
              dangerouslySetInnerHTML={html(variant.finalTakeaway)}
            />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {nextVariantExists && (
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => onSelectVariant(ex.id, vIdx + 1)}
                >
                  趁热打铁：换数变式再练一遍
                </button>
              )}
              <button
                type="button"
                className="btn-secondary"
                onClick={() => onResetVariant(recKey)}
              >
                再刷一遍巩固手感
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  const firstId = (ex.linkedExercises && ex.linkedExercises[0]) || chapter.exercises[0].id;
                  onJumpExercise(chapter.id, firstId);
                }}
              >
                去阶段三实战课后习题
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
    </>
  );
}
