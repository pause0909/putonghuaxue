import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Award,
  BookOpen,
  Check,
  Lightbulb,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  LeiBoxButton,
  LeiBoxCard,
  LeiBoxOdometer,
  LeiBoxPillTabs,
  LeiBoxQuizOption,
  LeiBoxShowMore,
  LeiBoxSwitch,
} from './leibox';
import { extractOptTag, getMastery, normalizeChoice } from '../utils/storage';
import { getExercisePriority, renderStarsText } from '../data/examMeta';
import { chemHtml as html, useKatexReady } from '../utils/katex';

function evaluateSubAnswer(sub, picked) {
  const isMulti = Array.isArray(sub.answer);
  if (isMulti) {
    if (!picked || typeof picked !== 'object' || !picked.locked) {
      return {
        locked: false,
        isCorrect: false,
        selectedList: Array.isArray(picked?.selected) ? picked.selected : [],
      };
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

const MASTERY_TABS = [
  { id: 'unstarted', label: '未开始' },
  { id: 'stuck', label: '卡壳' },
  { id: 'familiar', label: '基本会' },
  { id: 'mastered', label: '已吃透' },
];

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
  const exPri = getExercisePriority(ex.id, ex.sectionIds?.[0]);
  const diffText = ex.difficulty === 1 ? '基础' : ex.difficulty === 3 ? '综合挑战' : '核心常考';
  const hint1 = ex.hints?.[0] || '';
  const hint2 = ex.hints?.[1] || '';

  return (
    <LeiBoxCard
      as="article"
      id={`ex-card-${ex.id}`}
      tiltStrength={2}
      className={`ex-card st-${st}`}
      glareColor="rgba(129, 140, 248, 0.12)"
    >
      <div className="ex-head">
        <div className="ex-title-group">
          <h2 className="ex-num-badge">{ex.label || `第 ${ex.num} 题`}</h2>
          {exPri.lowPriority ? (
            <span className="priority-low-badge">{exPri.reason}</span>
          ) : (
            <span className={`priority-star-badge ${exPri.stars >= 5 ? 'is-top' : ''}`}>
              {renderStarsText(exPri.stars)}
              {exPri.mustDo ? ' 必做' : ''}
            </span>
          )}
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
              <AlertCircle size={14} strokeWidth={1.75} />
              <span>含教材勘误提示</span>
            </span>
          )}
        </div>

        <LeiBoxPillTabs
          tabs={MASTERY_TABS}
          activeId={st}
          onChange={(val) => onSetMastery(ex.id, val)}
          ariaLabel="掌握程度标记"
        />
      </div>

      <div style={{ marginBottom: 14 }}>
        <LeiBoxShowMore
          isOpen={openPrereq}
          onToggle={() => setOpenPrereq((v) => !v)}
          icon={<BookOpen size={14} strokeWidth={1.75} style={{ color: 'var(--lb-accent)' }} />}
          label="查看本题涉及的概念与公式批注"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13.5, color: 'var(--ink-2)' }}>
            <div>
              <strong style={{ color: 'var(--ink-1)' }}>涉及概念：</strong>
              <span dangerouslySetInnerHTML={html((ex.concepts || []).join('，') || '见关联目录')} />
            </div>
            <div>
              <strong style={{ color: 'var(--ink-1)' }}>关键公式：</strong>
              <span
                style={{ fontFamily: 'var(--font-mono)' }}
                dangerouslySetInnerHTML={html((ex.formulas || []).join('；') || '定性判断')}
              />
            </div>
          </div>
        </LeiBoxShowMore>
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
                    <span className="subitem-multi-hint">
                      （多选：勾完后点击确认锁定）
                    </span>
                  )}
                </div>

                <div
                  className={`subitem-controls ${ex.type === 'tf_group' ? 'is-tf' : 'is-mcq'}`}
                >
                  {opts.map((opt, oIdx) => {
                    const optKey = extractOptTag(opt);
                    let optState = 'idle';

                    if (locked) {
                      if (isMulti) {
                        const inAns = sub.answer.some(
                          (a) => normalizeChoice(a) === normalizeChoice(optKey)
                        );
                        const inPick = evalRes.selectedList.some(
                          (p) => normalizeChoice(p) === normalizeChoice(optKey)
                        );
                        if (inAns) optState = 'correct';
                        else if (inPick) optState = 'wrong';
                        else optState = 'dim';
                      } else {
                        const matchAns = normalizeChoice(sub.answer) === normalizeChoice(optKey);
                        const matchPick =
                          normalizeChoice(evalRes.selectedVal) === normalizeChoice(optKey);
                        if (matchAns) optState = 'correct';
                        else if (matchPick) optState = 'wrong';
                        else optState = 'dim';
                      }
                    } else if (
                      isMulti &&
                      evalRes.selectedList.some((p) => normalizeChoice(p) === normalizeChoice(optKey))
                    ) {
                      optState = 'selected';
                    }

                    const displayLabel =
                      ex.type === 'tf_group' ? (opt === '+' ? '正确' : '错误') : opt;
                    const badgeLetter =
                      ex.type === 'tf_group' ? opt : String.fromCharCode(65 + oIdx);

                    return (
                      <LeiBoxQuizOption
                        key={oIdx}
                        letter={badgeLetter}
                        state={optState}
                        animateBounce={optState === 'correct' && isCorrect}
                        disabled={locked}
                        onClick={() => onSubChoice(key, optKey, isMulti)}
                      >
                        <span dangerouslySetInnerHTML={html(displayLabel)} />
                      </LeiBoxQuizOption>
                    );
                  })}
                </div>

                {isMulti && !locked && (
                  <div style={{ marginTop: 10 }}>
                    <LeiBoxButton
                      variant="primary"
                      weight="light"
                      size="sm"
                      disabled={evalRes.selectedList.length === 0}
                      onClick={() => onCommitMulti(key)}
                    >
                      <Check size={14} strokeWidth={1.75} />
                      <span>确认提交并锁定答案</span>
                    </LeiBoxButton>
                  </div>
                )}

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
                <div className="subitem-text" style={{ marginBottom: 10 }}>
                  <strong>{sub.sub}</strong> <span dangerouslySetInnerHTML={html(sub.text)} />
                </div>
                <LeiBoxShowMore
                  isOpen={open}
                  onToggle={() => onFillToggle(key)}
                  icon={<Sparkles size={14} strokeWidth={1.75} style={{ color: 'var(--lb-accent)' }} />}
                  label={open ? '收起本空答案与解析' : '核对本空答案与解析'}
                >
                  <div className="subitem-explain" style={{ marginTop: 0 }}>
                    <strong>参考答案：</strong>
                    <span dangerouslySetInnerHTML={html(sub.answer)} />
                    <br />
                    <span dangerouslySetInnerHTML={html(sub.explain)} />
                  </div>
                </LeiBoxShowMore>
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

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
        {hint1 && (
          <LeiBoxShowMore
            isOpen={openH1}
            onToggle={() => setOpenH1((v) => !v)}
            icon={<Lightbulb size={14} strokeWidth={1.75} style={{ color: 'var(--warn-icon)' }} />}
            label="提示 1：考点与公式"
          >
            <div style={{ fontSize: 13.5, color: 'var(--ink-2)', lineHeight: 1.7 }}>
              <span dangerouslySetInnerHTML={html(hint1)} />
            </div>
          </LeiBoxShowMore>
        )}

        {hint2 && (
          <LeiBoxShowMore
            isOpen={openH2}
            onToggle={() => setOpenH2((v) => !v)}
            icon={<Lightbulb size={14} strokeWidth={1.75} style={{ color: 'var(--warn-icon)' }} />}
            label="提示 2：列式思路"
          >
            <div style={{ fontSize: 13.5, color: 'var(--ink-2)', lineHeight: 1.7 }}>
              <span dangerouslySetInnerHTML={html(hint2)} />
            </div>
          </LeiBoxShowMore>
        )}

        <LeiBoxShowMore
          isOpen={openSol}
          onToggle={() => setOpenSol((v) => !v)}
          icon={<Sparkles size={14} strokeWidth={1.75} style={{ color: 'var(--lb-accent-2)' }} />}
          label={openSol ? '收起完整分步解析与答案' : '展开完整分步解析与答案'}
        >
          <div className="solution-box" style={{ marginTop: 0 }}>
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
        </LeiBoxShowMore>
      </div>
    </LeiBoxCard>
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

  const filterTabs = useMemo(() => {
    const arr = [
      { id: 'all', label: `全部 (${counts.all})` },
      { id: 'unstarted', label: `未开始 (${counts.unstarted})` },
      { id: 'stuck', label: `卡壳 (${counts.stuck})` },
      { id: 'familiar', label: `基本会 (${counts.familiar})` },
      { id: 'mastered', label: `已吃透 (${counts.mastered})` },
    ];
    if (counts.errata > 0) arr.push({ id: 'errata', label: `含勘误 (${counts.errata})` });
    return arr;
  }, [counts.all, counts.unstarted, counts.stuck, counts.familiar, counts.mastered, counts.errata]);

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
              <span>客观题进度</span>
              <strong>
                <LeiBoxOdometer value={quizStats.answered} /> / {quizStats.total}
              </strong>
            </div>
            <div className="quiz-metric is-ok">
              <span>答对</span>
              <strong>
                <LeiBoxOdometer value={quizStats.correct} />
              </strong>
            </div>
            <div className="quiz-metric is-err">
              <span>答错</span>
              <strong>
                <LeiBoxOdometer value={quizStats.wrong} />
              </strong>
            </div>
            <div className="quiz-metric">
              <span>当前得分</span>
              <strong>
                <LeiBoxOdometer value={pct} suffix="%" />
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
              <Award size={20} strokeWidth={1.75} />
            </div>
            <div>
              <div className="quiz-summary-title">
                本节客观题全部完成 · 总分 {quizStats.correct} / {quizStats.total}（{pct}%）
              </div>
              <div className="quiz-summary-sub">
                {quizStats.wrong > 0
                  ? `共有 ${quizStats.wrong} 道小题答错，可直接打开「仅看错题」复盘。`
                  : '全部小题一次答对，已掌握。'}
              </div>
            </div>
          </div>
          <div className="quiz-summary-actions">
            {quizStats.wrong > 0 && (
              <LeiBoxButton
                variant="primary"
                weight="light"
                onClick={() => onSetFilterStatus('wrongQuiz')}
              >
                <AlertCircle size={16} strokeWidth={1.75} />
                <span>进入错题回顾 ({quizStats.wrongExIds.size} 题)</span>
              </LeiBoxButton>
            )}
            <LeiBoxButton
              variant="secondary"
              weight="light"
              onClick={() => onResetChapterObjectiveAnswers(chapter)}
            >
              <RotateCcw size={14} strokeWidth={1.75} />
              <span>重置客观题</span>
            </LeiBoxButton>
          </div>
        </div>
      )}

      <div className="filter-bar glass-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', flex: '1 1 auto' }}>
          <LeiBoxPillTabs
            tabs={filterTabs}
            activeId={state.filterStatus === 'wrongQuiz' ? 'all' : state.filterStatus}
            onChange={onSetFilterStatus}
            ariaLabel="按掌握状态筛选"
          />
          {counts.wrongQuiz > 0 && (
            <LeiBoxSwitch
              checked={state.filterStatus === 'wrongQuiz'}
              onChange={(on) => onSetFilterStatus(on ? 'wrongQuiz' : 'all')}
              label={`仅看答错 (${counts.wrongQuiz})`}
            />
          )}
        </div>

        <div className="filter-inputs">
          <input
            type="search"
            className="field-input"
            placeholder="筛选本题组内题号或关键词"
            value={state.searchQuery}
            onChange={(e) => onSetSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="exercise-list">
          {filtered.map((ex) => (
            <ExerciseCard
              key={ex.id}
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
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p style={{ marginBottom: 12 }}>当前筛选条件下没有匹配的习题。</p>
          <LeiBoxButton variant="secondary" weight="light" onClick={onResetFilters}>
            重置筛选，显示全部 {chapter.exercises.length} 题
          </LeiBoxButton>
        </div>
      )}
    </div>
  );
}
