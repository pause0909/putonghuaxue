import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Award,
  BookOpen,
  Check,
  ChevronDown,
  Lightbulb,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import SpotlightCard from './reactbits/SpotlightCard';
import ScrollReveal from './reactbits/ScrollReveal';
import CountUp from './reactbits/CountUp';
import Magnet from './reactbits/Magnet';
import { extractOptTag, getMastery, normalizeChoice } from '../utils/storage';

import { chemHtml as html, useKatexReady } from '../utils/katex';

function evaluateSubAnswer(sub, picked) {
  const isMulti = Array.isArray(sub.answer);
  if (isMulti) {
    if (!picked || typeof picked !== 'object' || !picked.locked) {
      return { locked: false, isCorrect: false, selectedList: Array.isArray(picked?.selected) ? picked.selected : [] };
    }
    const pArr = [...(picked.selected || [])].map(normalizeChoice).sort().join(',');
    const aArr = [...sub.answer].map(normalizeChoice).sort().join(',');
    return { locked: true, isCorrect: pArr === aArr, selectedList: picked.selected || [] };
  }
  if (picked === undefined || picked === null) {
    return { locked: false, isCorrect: false, selectedVal: null };
  }
  return {
    locked: true,
    isCorrect: normalizeChoice(picked) === normalizeChoice(sub.answer),
    selectedVal: picked,
  };
}

function ExerciseCard({
  chapter,
  ex,
  state,
  onSetMastery,
  onBackToSection,
  onSubChoice,
  onCommitMulti,
  onFillToggle,
  onDraftChange,
}) {
  useKatexReady();
  const [openPrereq, setOpenPrereq] = useState(false);
  const [openH1, setOpenH1] = useState(false);
  const [openH2, setOpenH2] = useState(false);
  const [openSol, setOpenSol] = useState(false);

  const st = getMastery(state, ex.id);
  const diffText = ex.difficulty === 1 ? '基础' : ex.difficulty === 3 ? '综合挑战' : '核心常考';
  const hint1 = ex.hints?.[0] || '';
  const hint2 = ex.hints?.[1] || '';

  return (
    <SpotlightCard
      as="article"
      id={`ex-card-${ex.id}`}
      className={`ex-card glass-card glass-card-hover st-${st}`}
      spotlightColor="rgba(129, 140, 248, 0.14)"
    >
      <div className="ex-head">
        <div className="ex-title-group">
          <h2 className="ex-num-badge">{ex.label || `第 ${ex.num} 题`}</h2>
          <span className="meta-chip num-tab">{ex.page}</span>
          <span className="meta-chip">{diffText}</span>
          {(ex.sectionIds || []).map((sid) => {
            const sec = chapter.tocSections.find((s) => s.id === sid);
            return (
              <button
                key={sid}
                type="button"
                className="meta-chip is-section"
                title="回到目录查看本节概念与公式批注"
                onClick={() => onBackToSection(sid)}
              >
                目录 {sid}
                {sec ? ` ${sec.title}` : ''}
              </button>
            );
          })}
          {ex.errata && (
            <span className="meta-chip is-errata">
              <AlertCircle size={13} strokeWidth={2.2} />
              <span>含教材勘误提示</span>
            </span>
          )}
        </div>

        <div className="mastery-group" role="group" aria-label="掌握程度标记">
          {[
            ['unstarted', '未开始'],
            ['stuck', '卡壳'],
            ['familiar', '基本会'],
            ['mastered', '已吃透'],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`m-btn ${st === key ? 'is-active' : ''}`}
              onClick={() => onSetMastery(ex.id, key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="prereq-bar">
        <button
          type="button"
          className={`prereq-toggle ${openPrereq ? 'is-open' : ''}`}
          onClick={() => setOpenPrereq((v) => !v)}
        >
          <BookOpen size={14} strokeWidth={2} />
          <span>查看本题涉及的概念与公式批注</span>
          <ChevronDown
            size={14}
            strokeWidth={2}
            style={{
              transform: openPrereq ? 'rotate(180deg)' : 'none',
              transition: 'transform 200ms ease',
            }}
          />
        </button>
        {openPrereq && (
          <div className="prereq-panel quiz-explain-slide">
            <div>
              <strong>涉及概念：</strong>
              <span dangerouslySetInnerHTML={html((ex.concepts || []).join('，') || '见关联目录')} />
            </div>
            <div>
              <strong>关键公式：</strong>
              <span
                style={{ fontFamily: 'var(--font-mono)' }}
                dangerouslySetInnerHTML={html((ex.formulas || []).join('；') || '定性判断')}
              />
            </div>
          </div>
        )}
      </div>

      <div className="ex-stem" dangerouslySetInnerHTML={html(ex.stem)} />

      {ex.subItems && ex.subItems.length > 0 && (ex.type === 'tf_group' || ex.type === 'mcq_group') ? (
        <div className="subitems-list">
          {ex.subItems.map((sub, idx) => {
            const key = `${ex.id}_${idx}`;
            const rawPicked = state.subAnswers?.[key];
            const opts = sub.options || (ex.type === 'tf_group' ? ['+', '-'] : []);
            const isMulti = Array.isArray(sub.answer);
            const evalRes = evaluateSubAnswer(sub, rawPicked);
            const { locked, isCorrect } = evalRes;

            return (
              <div className="subitem-box" key={idx}>
                <div className="subitem-text">
                  <strong>{sub.sub}</strong> <span dangerouslySetInnerHTML={html(sub.text)} />
                  {isMulti && (
                    <span style={{ fontSize: 12, color: '#f9a8d4', marginLeft: 6 }}>
                      （多选：勾完后点击确认锁定）
                    </span>
                  )}
                </div>

                <div className="subitem-controls">
                  {opts.map((opt, oIdx) => {
                    const optKey = extractOptTag(opt);
                    let cls = '';
                    let icon = null;

                    if (locked) {
                      if (isMulti) {
                        const inAns = sub.answer.some(
                          (a) => normalizeChoice(a) === normalizeChoice(optKey)
                        );
                        const inPick = evalRes.selectedList.some(
                          (p) => normalizeChoice(p) === normalizeChoice(optKey)
                        );
                        if (inAns) {
                          cls = `quiz-opt-correct ${isCorrect ? 'is-animate-ok' : ''}`;
                          icon = (
                            <span className="quiz-opt-icon" aria-hidden="true">
                              <Check size={14} strokeWidth={2.6} />
                            </span>
                          );
                        } else if (inPick) {
                          cls = 'quiz-opt-wrong';
                          icon = (
                            <span className="quiz-opt-icon" aria-hidden="true">
                              <X size={14} strokeWidth={2.6} />
                            </span>
                          );
                        } else {
                          cls = 'quiz-opt-locked-dim';
                        }
                      } else {
                        const matchAns = normalizeChoice(sub.answer) === normalizeChoice(optKey);
                        const matchPick =
                          normalizeChoice(evalRes.selectedVal) === normalizeChoice(optKey);
                        if (matchAns) {
                          cls = `quiz-opt-correct ${isCorrect ? 'is-animate-ok' : ''}`;
                          icon = (
                            <span className="quiz-opt-icon" aria-hidden="true">
                              <Check size={14} strokeWidth={2.6} />
                            </span>
                          );
                        } else if (matchPick) {
                          cls = 'quiz-opt-wrong';
                          icon = (
                            <span className="quiz-opt-icon" aria-hidden="true">
                              <X size={14} strokeWidth={2.6} />
                            </span>
                          );
                        } else {
                          cls = 'quiz-opt-locked-dim';
                        }
                      }
                    } else if (
                      isMulti &&
                      evalRes.selectedList.some((p) => normalizeChoice(p) === normalizeChoice(optKey))
                    ) {
                      cls = 'is-picked-pending';
                    }

                    const displayLabel =
                      ex.type === 'tf_group' ? (opt === '+' ? '+ 正确' : '- 错误') : opt;

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={locked}
                        className={`choice-btn ${cls}`}
                        onClick={() => onSubChoice(key, optKey, isMulti)}
                      >
                        <span dangerouslySetInnerHTML={html(displayLabel)} />
                        {icon}
                      </button>
                    );
                  })}

                  {isMulti && !locked && (
                    <button
                      type="button"
                      className="btn-primary"
                      style={{ minHeight: 38, padding: '0 14px', fontSize: 13 }}
                      disabled={evalRes.selectedList.length === 0}
                      onClick={() => onCommitMulti(key)}
                    >
                      <Check size={14} strokeWidth={2.4} />
                      <span>确认提交</span>
                    </button>
                  )}
                </div>

                {locked && (
                  <div className={`subitem-explain quiz-explain-slide ${isCorrect ? '' : 'is-wrong'}`}>
                    <strong>
                      {isCorrect
                        ? '答对了'
                        : `答错了 · 正确答案：${isMulti ? sub.answer.join('、') : sub.answer}`}
                    </strong>
                    ：<span dangerouslySetInnerHTML={html(sub.explain)} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : ex.subItems && ex.subItems.length > 0 && ex.type === 'fill_group' ? (
        <div className="subitems-list">
          {ex.subItems.map((sub, idx) => {
            const key = `${ex.id}_${idx}`;
            const open = Boolean(state.subAnswers?.[key]);
            return (
              <div className="subitem-box" key={idx}>
                <div className="subitem-text">
                  <strong>{sub.sub}</strong> <span dangerouslySetInnerHTML={html(sub.text)} />
                </div>
                <div className="subitem-controls">
                  <button
                    type="button"
                    className={`btn-hint ${open ? 'is-open' : ''}`}
                    onClick={() => onFillToggle(key)}
                  >
                    {open ? '收起本空答案' : '核对本空答案与解析'}
                  </button>
                </div>
                {open && (
                  <div className="subitem-explain quiz-explain-slide">
                    <strong>参考答案：</strong>
                    <span dangerouslySetInnerHTML={html(sub.answer)} />
                    <br />
                    <span dangerouslySetInnerHTML={html(sub.explain)} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="scratchpad-wrap">
          <div className="scratchpad-label">
            <span>独立演算与作答草稿区（自动保存在本机）</span>
            <span>建议先列公式与代入过程，再逐级点开提示</span>
          </div>
          <textarea
            className="scratchpad-area"
            value={state.drafts?.[ex.id] || ''}
            onChange={(e) => onDraftChange(ex.id, e.target.value)}
            placeholder="在此记录你的思路、选用公式、代入计算结果或卡壳疑问"
          />
        </div>
      )}

      <div className="disclosure-row">
        {hint1 && (
          <button
            type="button"
            className={`btn-hint ${openH1 ? 'is-open' : ''}`}
            onClick={() => setOpenH1((v) => !v)}
          >
            <Lightbulb size={14} strokeWidth={2} />
            <span>提示 1：考点与公式</span>
          </button>
        )}
        {hint2 && (
          <button
            type="button"
            className={`btn-hint ${openH2 ? 'is-open' : ''}`}
            onClick={() => setOpenH2((v) => !v)}
          >
            <Lightbulb size={14} strokeWidth={2} />
            <span>提示 2：列式思路</span>
          </button>
        )}
        <button
          type="button"
          className={`btn-solution ${openSol ? 'is-open' : ''}`}
          onClick={() => setOpenSol((v) => !v)}
        >
          <Sparkles size={14} strokeWidth={2} />
          <span>{openSol ? '收起完整分步解析与答案' : '展开完整分步解析与答案'}</span>
        </button>
      </div>

      {hint1 && openH1 && (
        <div className="hint-box quiz-explain-slide">
          <strong>提示 1：</strong>
          <span dangerouslySetInnerHTML={html(hint1)} />
        </div>
      )}
      {hint2 && openH2 && (
        <div className="hint-box quiz-explain-slide">
          <strong>提示 2：</strong>
          <span dangerouslySetInnerHTML={html(hint2)} />
        </div>
      )}

      {openSol && (
        <div className="solution-box quiz-explain-slide">
          <h3>完整分步解析</h3>
          <ol className="sol-steps">
            {(ex.solutionSteps || []).map((s, idx) => (
              <li key={idx} dangerouslySetInnerHTML={html(s)} />
            ))}
          </ol>
          <div className="sol-final">
            <strong>最终结果：</strong>
            <span dangerouslySetInnerHTML={html(ex.finalAnswer)} />
          </div>
          {ex.bookAnswer && (
            <div className="sol-book">
              <strong>书末参考答案核对：</strong>
              <span dangerouslySetInnerHTML={html(ex.bookAnswer)} />
            </div>
          )}
          {ex.errata && (
            <div className="errata-box">
              <strong>教材原书勘误与避坑注记：</strong>
              <span dangerouslySetInnerHTML={html(ex.errata)} />
            </div>
          )}
        </div>
      )}
    </SpotlightCard>
  );
}

export default function ExercisesStage({
  chapter,
  state,
  onSetFilterStatus,
  onSetFilterSection,
  onSetSearchQuery,
  onResetFilters,
  onResetChapterObjectiveAnswers,
  onSetMastery,
  onBackToSection,
  onSubChoice,
  onCommitMulti,
  onFillToggle,
  onDraftChange,
}) {
  // Compute real-time objective quiz score & progress across the chapter
  const quizStats = useMemo(() => {
    let total = 0;
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    const wrongExIds = new Set();

    chapter.exercises.forEach((ex) => {
      if (ex.subItems && (ex.type === 'tf_group' || ex.type === 'mcq_group')) {
        ex.subItems.forEach((sub, idx) => {
          total += 1;
          const res = evaluateSubAnswer(sub, state.subAnswers?.[`${ex.id}_${idx}`]);
          if (res.locked) {
            answered += 1;
            if (res.isCorrect) correct += 1;
            else {
              wrong += 1;
              wrongExIds.add(ex.id);
            }
          }
        });
      }
    });
    return { total, answered, correct, wrong, wrongExIds };
  }, [chapter, state.subAnswers]);

  const counts = {
    all: chapter.exercises.length,
    unstarted: 0,
    stuck: 0,
    familiar: 0,
    mastered: 0,
    errata: 0,
    wrongQuiz: quizStats.wrongExIds.size,
  };
  chapter.exercises.forEach((e) => {
    counts[getMastery(state, e.id)]++;
    if (e.errata) counts.errata++;
  });

  const filtered = chapter.exercises.filter((e) => {
    const st = getMastery(state, e.id);
    if (state.filterStatus === 'errata') {
      if (!e.errata) return false;
    } else if (state.filterStatus === 'wrongQuiz') {
      if (!quizStats.wrongExIds.has(e.id)) return false;
    } else if (state.filterStatus !== 'all' && st !== state.filterStatus) {
      return false;
    }
    if (state.filterSection !== 'all' && !(e.sectionIds || []).includes(state.filterSection)) {
      return false;
    }
    if ((state.searchQuery || '').trim()) {
      const q = state.searchQuery.trim().toLowerCase();
      const hay = `${e.num} ${e.label} ${e.stem} ${(e.concepts || []).join(' ')} ${(
        e.formulas || []
      ).join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const ratio = quizStats.total ? quizStats.answered / quizStats.total : 0;
  const pct = quizStats.total ? Math.round((quizStats.correct / quizStats.total) * 100) : 0;
  const allQuizDone = quizStats.total > 0 && quizStats.answered >= quizStats.total;

  return (
    <div className="rb-page-enter" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {quizStats.total > 0 && (
        <div className="quiz-score-bar glass-card">
          <div className="quiz-score-metrics">
            <div className="quiz-metric">
              <span>本章客观题进度</span>
              <strong>
                <CountUp to={quizStats.answered} /> / {quizStats.total}
              </strong>
            </div>
            <div className="quiz-metric is-ok">
              <span>答对</span>
              <strong>
                <CountUp to={quizStats.correct} />
              </strong>
            </div>
            <div className="quiz-metric is-err">
              <span>答错</span>
              <strong>
                <CountUp to={quizStats.wrong} />
              </strong>
            </div>
            <div className="quiz-metric">
              <span>当前得分</span>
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
      )}

      {allQuizDone && (
        <div className="quiz-summary-card glass-card">
          <div className="quiz-summary-left">
            <div className="quiz-trophy-badge" aria-hidden="true">
              <Award size={22} strokeWidth={2} />
            </div>
            <div>
              <div className="quiz-summary-title">
                本章客观题全部完成 · 总分 {quizStats.correct} / {quizStats.total}（{pct}%）
              </div>
              <div className="quiz-summary-sub">
                {quizStats.wrong > 0
                  ? `共有 ${quizStats.wrong} 道小题答错，可直接进入错题回顾集中复盘。`
                  : '全部小题一次全对，掌握非常扎实！'}
              </div>
            </div>
          </div>
          <div className="quiz-summary-actions">
            {quizStats.wrong > 0 && (
              <Magnet strength={0.16}>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => onSetFilterStatus('wrongQuiz')}
                >
                  <AlertCircle size={15} strokeWidth={2.2} />
                  <span>进入错题回顾 ({quizStats.wrongExIds.size} 题)</span>
                </button>
              </Magnet>
            )}
            <button
              type="button"
              className="btn-secondary"
              onClick={() => onResetChapterObjectiveAnswers(chapter)}
            >
              <RotateCcw size={14} strokeWidth={2} />
              <span>重置本章客观题</span>
            </button>
          </div>
        </div>
      )}

      <div className="filter-bar glass-card">
        <div className="filter-pills">
          <button
            type="button"
            className={`filter-pill ${state.filterStatus === 'all' ? 'is-active' : ''}`}
            onClick={() => onSetFilterStatus('all')}
          >
            全部 ({counts.all})
          </button>
          <button
            type="button"
            className={`filter-pill ${state.filterStatus === 'unstarted' ? 'is-active' : ''}`}
            onClick={() => onSetFilterStatus('unstarted')}
          >
            未开始 ({counts.unstarted})
          </button>
          <button
            type="button"
            className={`filter-pill ${state.filterStatus === 'stuck' ? 'is-active' : ''}`}
            onClick={() => onSetFilterStatus('stuck')}
          >
            卡壳待复盘 ({counts.stuck})
          </button>
          <button
            type="button"
            className={`filter-pill ${state.filterStatus === 'familiar' ? 'is-active' : ''}`}
            onClick={() => onSetFilterStatus('familiar')}
          >
            基本会了 ({counts.familiar})
          </button>
          <button
            type="button"
            className={`filter-pill ${state.filterStatus === 'mastered' ? 'is-active' : ''}`}
            onClick={() => onSetFilterStatus('mastered')}
          >
            已吃透 ({counts.mastered})
          </button>
          {counts.wrongQuiz > 0 && (
            <button
              type="button"
              className={`filter-pill ${state.filterStatus === 'wrongQuiz' ? 'is-active' : ''}`}
              onClick={() => onSetFilterStatus('wrongQuiz')}
            >
              错题回顾 ({counts.wrongQuiz})
            </button>
          )}
          {counts.errata > 0 && (
            <button
              type="button"
              className={`filter-pill ${state.filterStatus === 'errata' ? 'is-active' : ''}`}
              onClick={() => onSetFilterStatus('errata')}
            >
              含原书勘误 ({counts.errata})
            </button>
          )}
        </div>

        <div className="filter-inputs">
          <select
            className="field-select"
            aria-label="按目录小节筛选"
            value={state.filterSection}
            onChange={(e) => onSetFilterSection(e.target.value)}
          >
            <option value="all">全部目录小节</option>
            {chapter.tocSections.map((s) => (
              <option key={s.id} value={s.id}>
                {s.code} {s.title}
              </option>
            ))}
          </select>
          <input
            type="search"
            className="field-input"
            placeholder="搜题号、概念或化学式"
            value={state.searchQuery}
            onChange={(e) => onSetSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="exercise-list">
          {filtered.map((ex, idx) => (
            <ScrollReveal key={ex.id} delay={Math.min(idx, 5) * 40}>
              <ExerciseCard
                chapter={chapter}
                ex={ex}
                state={state}
                onSetMastery={onSetMastery}
                onBackToSection={onBackToSection}
                onSubChoice={onSubChoice}
                onCommitMulti={onCommitMulti}
                onFillToggle={onFillToggle}
                onDraftChange={onDraftChange}
              />
            </ScrollReveal>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p style={{ marginBottom: 12 }}>当前筛选条件下没有匹配的习题。</p>
          <button type="button" className="btn-secondary" onClick={onResetFilters}>
            重置筛选，显示本章全部 {chapter.exercises.length} 题
          </button>
        </div>
      )}
    </div>
  );
}
