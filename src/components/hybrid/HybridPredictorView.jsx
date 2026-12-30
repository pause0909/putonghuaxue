import { useMemo, useState } from 'react';
import { ArrowRight, Atom, Calculator, History, Search, X } from 'lucide-react';
import { PDF_QUICK_TABLE, predictHybridization, QUICK_MOLECULES } from './hybridEngine';
import { chemHtml as html, useKatexReady } from '../../utils/katex';
import ChemSymbol from '../symbols/ChemSymbol';
import './hybrid.css';

export default function HybridPredictorView({
  hybridHistory = [],
  onPushHistory,
  onOpenOrbitalHybrid,
}) {
  useKatexReady();

  const [inputVal, setInputVal] = useState(hybridHistory[0] || 'SO2');
  const [activeFormula, setActiveFormula] = useState(hybridHistory[0] || 'SO2');

  const result = useMemo(() => predictHybridization(activeFormula), [activeFormula]);

  const runPredict = (formula) => {
    const clean = String(formula || '').trim();
    if (!clean) return;
    setInputVal(clean);
    setActiveFormula(clean);
    const res = predictHybridization(clean);
    if (res.ok) {
      onPushHistory?.(res.canonical);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    runPredict(inputVal);
  };

  return (
    <div className="hyb-page rb-page-enter" id="hybridPredictorPage">
      {/* 输入与一键点选区 */}
      <section className="u-card hyb-input-card">
        <div>
          <span className="u-kicker">PDF 第 3–7 页公式引擎 · 自动分步推导</span>
          <h1 className="t-h1">杂化轨道速判器</h1>
          <p
            className="t-sub"
            dangerouslySetInnerHTML={html('输入或点选常见分子/离子，一键分步算出 $\\sigma$ 键、孤对电子、价层电子对、杂化类型与空间构型')}
          />
        </div>

        <form className="hyb-form" onSubmit={onSubmit}>
          <div className="hyb-input-wrap">
            <input
              type="text"
              id="hybridFormulaInput"
              className="hyb-input"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="输入分子或离子，如 CO2、SO2、NH3、H2O、NH4+、SO4^2-"
              aria-label="输入分子或离子化学式"
            />
            {inputVal && (
              <button
                type="button"
                className="hyb-clear-btn"
                aria-label="清空输入"
                onClick={() => setInputVal('')}
              >
                <X size={16} strokeWidth={1.75} />
              </button>
            )}
          </div>
          <button type="submit" id="btnRunHybridPredict" className="hyb-submit-btn">
            <Search size={16} strokeWidth={1.75} />
            <span>分步速判</span>
          </button>
        </form>

        {/* 快捷分子点选 */}
        <div className="hyb-quick-row" role="group" aria-label="常见分子快捷点选">
          {QUICK_MOLECULES.map((m) => (
            <button
              key={m.formula}
              type="button"
              id={`hybQuick-${m.formula.replace(/[^A-Za-z0-9]/g, '_')}`}
              className={`hyb-chip ${activeFormula.toLowerCase() === m.formula.toLowerCase() ? 'is-active' : ''}`}
              onClick={() => runPredict(m.formula)}
              dangerouslySetInnerHTML={html(m.label)}
            />
          ))}
        </div>

        {/* 最近查询历史（自动留存，印刷版化学式渲染） */}
        {hybridHistory.length > 0 && (
          <div className="hyb-history-row">
            <History size={14} strokeWidth={1.75} />
            <span>最近查询：</span>
            {hybridHistory.slice(0, 8).map((item) => {
              const formatted = `$\\ce{${item.replace(/\^(\d+[+-])$/, '^{$1}')}}$`;
              return (
                <button
                  key={item}
                  type="button"
                  className="hyb-chip"
                  onClick={() => runPredict(item)}
                  dangerouslySetInnerHTML={html(formatted)}
                />
              );
            })}
          </div>
        )}

        {/* PDF 计数规则速记条 */}
        <div className="hyb-rule-strip">
          <strong>计数规则（PDF 第 5 页）：</strong>
          H、卤素（F/Cl/Br/I）作配位原子各计 <strong>1</strong> 个成键电子；O、S 作配位原子在价层电子对速算中<strong>不计入（计 0）</strong>（在孤对电子扣除式中等价按双键消耗 2 电子）；<strong>阴离子加负电荷，阳离子减正电荷</strong>。
        </div>
      </section>

      {/* 计算结果与分步推导 */}
      {!result.ok ? (
        <div className="hyb-error-box" id="hybridErrorBox" dangerouslySetInnerHTML={html(result.error)} />
      ) : (
        <section className="u-card hyb-result-card" id="hybridResultCard">
          <div className="hyb-result-hero">
            <div className="hyb-hero-left">
              <div className="hyb-mol-badge" dangerouslySetInnerHTML={html(result.displayTex)} />
              <div className="hyb-hero-meta">
                <div className="hyb-hero-main">
                  <span dangerouslySetInnerHTML={html(result.hybridTex)} /> 杂化 · {result.molecularShape}
                </div>
                <div className="hyb-hero-sub">
                  电子对构型：{result.vpGeometry} · 键角 <span dangerouslySetInnerHTML={html(result.angleTex)} />
                </div>
              </div>
            </div>

            <button
              type="button"
              id="btnJumpHybrid3D"
              className="hyb-lab-jump-btn"
              onClick={() => onOpenOrbitalHybrid?.(result.labHybridId)}
            >
              <Atom size={16} strokeWidth={1.75} />
              <span>看 3D 杂化拼合动画</span>
              <ArrowRight size={14} strokeWidth={1.75} />
            </button>
          </div>

          {/* 六项核心结论卡片 */}
          <div className="hyb-metrics-grid">
            <div className="hyb-metric-box">
              <span><ChemSymbol id="sigma-bond">σ</ChemSymbol> 键数</span>
              <strong className="num-tab">{result.sigma}</strong>
            </div>
            <div className="hyb-metric-box">
              <span>孤电子对数</span>
              <strong className="num-tab">{result.lonePairs}</strong>
            </div>
            <div className="hyb-metric-box">
              <span>价层电子对 (<ChemSymbol id="sigma-bond">σ</ChemSymbol>+孤对)</span>
              <strong className="num-tab">{result.vp}</strong>
            </div>
            <div className="hyb-metric-box">
              <span>中心杂化类型</span>
              <strong dangerouslySetInnerHTML={html(result.hybridTex)} />
            </div>
            <div className="hyb-metric-box">
              <span>电子对构型</span>
              <strong>{result.vpGeometry}</strong>
            </div>
            <div className="hyb-metric-box">
              <span>分子空间构型</span>
              <strong>{result.molecularShape}</strong>
            </div>
          </div>

          {/* 五步推导过程 */}
          <div className="hyb-steps-list" id="hybridStepsList">
            {result.steps.map((st) => (
              <div key={st.num} className="hyb-step-item">
                <div className="hyb-step-head">
                  <span className="hyb-step-num num-tab">{st.num}</span>
                  <span className="hyb-step-title">{st.title}</span>
                </div>
                <div className="hyb-step-formula" dangerouslySetInnerHTML={html(st.formula)} />
                <div className="hyb-step-note" dangerouslySetInnerHTML={html(st.note)} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* PDF 第 6 页《典型分子杂化类型速查表》 */}
      <section className="u-card hyb-table-card">
        <div className="hyb-step-head">
          <Calculator size={16} strokeWidth={1.75} />
          <h2 className="t-h2">典型分子杂化类型速查表（PDF 第 6 页）</h2>
        </div>
        <p className="t-body-sm">点击任意一行，立即代入上方公式引擎查看完整分步推导</p>

        <div className="hyb-table-scroll">
          <table className="hyb-table">
            <thead>
              <tr>
                <th>分子</th>
                <th>σ 键数</th>
                <th>孤对数</th>
                <th>价层电子对</th>
                <th>杂化类型</th>
                <th>分子构型</th>
              </tr>
            </thead>
            <tbody>
              {PDF_QUICK_TABLE.map((row) => (
                <tr
                  key={row.formula}
                  className={activeFormula.toLowerCase() === row.formula.toLowerCase() ? 'is-current' : ''}
                  onClick={() => runPredict(row.formula)}
                >
                  <td dangerouslySetInnerHTML={html(row.display)} />
                  <td className="num-tab">{row.sigma}</td>
                  <td className="num-tab">{row.lp}</td>
                  <td className="num-tab">{row.vp}</td>
                  <td dangerouslySetInnerHTML={html(row.hybrid)} />
                  <td>{row.shape}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
