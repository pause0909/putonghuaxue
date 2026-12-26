import { useState } from 'react';
import SpotlightCard from './reactbits/SpotlightCard';
import { extractOptTag, getMastery, normalizeChoice } from '../utils/storage';

const html = (str) => ({ __html: str || '' });

function ExerciseCard({
  chapter,
  ex,
  state,
  onSetMastery,
  onBackToSection,
  onSubChoice,
  onFillToggle,
  onDraftChange,
}) {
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
      className={`ex-card st-${st}`}
      spotlightColor="rgba(35, 77, 123, 0.06)"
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
          {ex.errata && <span className="meta-chip is-errata">含教材勘误提示</span>}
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
          查看本题涉及的概念与公式批注
        </button>
        {openPrereq && (
          <div className="prereq-panel">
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
            const picked = state.subAnswers?.[key];
            const opts = sub.options || (ex.type === 'tf_group' ? ['+', '-'] : []);
            const isMulti = Array.isArray(sub.answer);
            const answered = picked !== undefined;
            let isCorrect = false;
            if (answered) {
              if (isMulti) {
                const pArr = Array.isArray(picked)
                  ? [...picked].map(normalizeChoice).sort().join(',')
                  : '';
                const aArr = [...sub.answer].map(normalizeChoice).sort().join(',');
                isCorrect = pArr === aArr;
              } else {
                isCorrect = normalizeChoice(picked) === normalizeChoice(sub.answer);
              }
            }

            return (
              <div className="subitem-box" key={idx}>
                <div className="subitem-text">
                  <strong>{sub.sub}</strong>{' '}
                  <span dangerouslySetInnerHTML={html(sub.text)} />
                  {isMulti && (
                    <span style={{ fontSize: 12, color: 'var(--accent-red)' }}>
                      （多选，点选后核对）
                    </span>
                  )}
                </div>
                <div className="subitem-controls">
                  {opts.map((opt, oIdx) => {
                    const optKey = extractOptTag(opt);
                    let cls = '';
                    if (answered) {
                      if (isMulti) {
                        const pList = Array.isArray(picked) ? picked : [];
                        const inAns = sub.answer.some(
                          (a) => normalizeChoice(a) === normalizeChoice(optKey)
                        );
                        const inPick = pList.some(
                          (p) => normalizeChoice(p) === normalizeChoice(optKey)
                        );
                        if (inAns) cls = 'is-correct';
                        else if (inPick) cls = 'is-wrong';
                      } else {
                        const matchAns = normalizeChoice(sub.answer) === normalizeChoice(optKey);
                        const matchPick = normalizeChoice(picked) === normalizeChoice(optKey);
                        if (matchAns) cls = 'is-correct';
                        else if (matchPick) cls = 'is-wrong';
                      }
                    }
                    const displayLabel =
                      ex.type === 'tf_group' ? (opt === '+' ? '+ 正确' : '- 错误') : opt;
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        className={`choice-btn ${cls}`}
                        onClick={() => onSubChoice(key, optKey, isMulti)}
                        dangerouslySetInnerHTML={html(displayLabel)}
                      />
                    );
                  })}
                </div>
                {answered && (
                  <div className={`subitem-explain ${isCorrect ? '' : 'is-wrong'}`}>
                    <strong>
                      {isCorrect
                        ? '回答正确'
                        : `参考答案：${isMulti ? sub.answer.join('、') : sub.answer}`}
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
                  <div className="subitem-explain">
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
            提示 1：考点与公式
          </button>
        )}
        {hint2 && (
          <button
            type="button"
            className={`btn-hint ${openH2 ? 'is-open' : ''}`}
            onClick={() => setOpenH2((v) => !v)}
          >
            提示 2：列式思路
          </button>
        )}
        <button
          type="button"
          className={`btn-solution ${openSol ? 'is-open' : ''}`}
          onClick={() => setOpenSol((v) => !v)}
        >
          {openSol ? '收起完整分步解析与答案' : '展开完整分步解析与答案'}
        </button>
      </div>

      {hint1 && openH1 && (
        <div className="hint-box">
          <strong>提示 1：</strong>
          <span dangerouslySetInnerHTML={html(hint1)} />
        </div>
      )}
      {hint2 && openH2 && (
        <div className="hint-box">
          <strong>提示 2：</strong>
          <span dangerouslySetInnerHTML={html(hint2)} />
        </div>
      )}

      {openSol && (
        <div className="solution-box">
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
  onSetMastery,
  onBackToSection,
  onSubChoice,
  onFillToggle,
  onDraftChange,
}) {
  const counts = {
    all: chapter.exercises.length,
    unstarted: 0,
    stuck: 0,
    familiar: 0,
    mastered: 0,
    errata: 0,
  };
  chapter.exercises.forEach((e) => {
    counts[getMastery(state, e.id)]++;
    if (e.errata) counts.errata++;
  });

  const filtered = chapter.exercises.filter((e) => {
    const st = getMastery(state, e.id);
    if (state.filterStatus === 'errata') {
      if (!e.errata) return false;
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

  return (
    <>
      <div className="filter-bar">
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
          {filtered.map((ex) => (
            <ExerciseCard
              key={ex.id}
              chapter={chapter}
              ex={ex}
              state={state}
              onSetMastery={onSetMastery}
              onBackToSection={onBackToSection}
              onSubChoice={onSubChoice}
              onFillToggle={onFillToggle}
              onDraftChange={onDraftChange}
            />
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
    </>
  );
}
