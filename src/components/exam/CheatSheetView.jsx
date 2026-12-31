import { useMemo } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  Calculator,
  CheckCircle2,
  FileText,
  Printer,
  Sigma,
  XCircle,
} from 'lucide-react';
import { EXAM_SUMMARY_META } from '../../data/examMeta';
import { CALC_DIRECTIONS, HIGH_FREQ_TF } from '../../data/examGuideData';
import { TEACHER_SECTORS } from '../teacher/teacherSectors';
import { TEACHER_FOCUS_CARDS } from '../teacher/teacherFocusData';
import { ENERGY_FILL_ORDER, QUANTUM_NUMBER_CARDS } from '../orbital/orbitalData';
import { PDF_QUICK_TABLE } from '../hybrid/hybridEngine';
import { chemHtml as html, useKatexReady } from '../../utils/katex';
import './cheatSheet.css';

// 七大板块精准索引：复用 teacherFocusData 已有条目，零复制文本、零编造
const SECTOR_SHEET_CONFIG = {
  thermo: {
    formulaPages: [5, 25],
    mnemonicPage: 25,
    checkPage: 25,
    concepts: [
      { chapterId: 'ch1', conceptId: '1.2_c3', label: '盖斯定律与生成焓' },
      { chapterId: 'ch2', conceptId: '2.1_c1', label: '吉布斯函数' },
    ],
  },
  electro: {
    formulaPages: [20, 21, 23],
    mnemonicPage: 20,
    checkPage: 20,
    concepts: [
      { chapterId: 'ch4', conceptId: '4.2_c1', label: '能斯特方程' },
      { chapterId: 'ch4', conceptId: '4.1_c2', label: '原电池热力学' },
    ],
  },
  acid: {
    formulaPages: [14, 16, 18],
    mnemonicPage: 18,
    checkPage: 14,
    concepts: [
      { chapterId: 'ch3', conceptId: '3.2_c2', label: '同离子与缓冲' },
      { chapterId: 'ch3', conceptId: '3.2_c0', label: '共轭酸碱对' },
    ],
  },
  colligative: {
    formulaPages: [11, 12, 13],
    mnemonicPage: 13,
    checkPage: 11,
    concepts: [
      { chapterId: 'ch3', conceptId: '3.1_c0', label: '稀溶液依数性' },
      { chapterId: 'ch3', conceptId: '3.1_c1', label: '有效粒子数' },
    ],
  },
  atom: {
    formulaPages: [9],
    mnemonicPage: 9,
    checkPage: 9,
    concepts: [
      { chapterId: 'ch5', conceptId: '5.1_c2', label: '四个量子数' },
      { chapterId: 'ch5', conceptId: '5.2_c1', label: '电子排布三原则' },
    ],
  },
  kinetics: {
    formulaPages: [7, 8],
    mnemonicPage: 7,
    checkPage: 7,
    concepts: [
      { chapterId: 'ch2', conceptId: '2.2_c0', label: '标准平衡常数' },
      { chapterId: 'ch2', conceptId: '2.3_c2', label: '活化能与温度' },
    ],
  },
  molecule: {
    formulaPages: [10],
    mnemonicPage: 10,
    checkPage: 10,
    concepts: [
      { chapterId: 'ch5', conceptId: '5.4_c2', label: '等性与不等性杂化' },
      { chapterId: 'ch5', conceptId: '5.3_c1', label: '极性键与极性分子' },
    ],
  },
};

// 站内已有常用物理与化学常数（来源：appendixData / examGuideData / teacherFocusData）
const COMMON_CONSTANTS = [
  {
    name: '水的离子积（298.15 K）',
    expr: '$K_w^\\ominus = 1.00\\times 10^{-14},\\quad \\mathrm{p}K_w^\\ominus = 14.00$',
    concept: { chapterId: 'ch3', conceptId: '3.2_c0', label: '质子理论与 Kw' },
  },
  {
    name: '能斯特常数（298.15 K）',
    expr: '$\\dfrac{2.303RT}{F} = 0.05917\\ \\mathrm{V}$',
    note: '老师重点简记 $0.0592$；非 $298.15\\ \\mathrm{K}$ 须按 $\\frac{2.303RT}{F}$ 重算',
    concept: { chapterId: 'ch4', conceptId: '4.2_c1', label: '能斯特方程' },
  },
  {
    name: '标准参考与温度换算',
    expr: '$T = t + 273.15\\ \\mathrm{K},\\quad p^\\ominus = 100\\ \\mathrm{kPa},\\quad c^\\ominus = 1\\ \\mathrm{mol\\cdot L^{-1}}$',
    concept: { chapterId: 'ch1', conceptId: '1.2_c2', label: '热化学标准态' },
  },
  {
    name: '常考弱酸碱与水依数常数',
    expr: '$K_a^\\ominus(\\ce{HAc}) = 1.76\\times 10^{-5},\\; K_b^\\ominus(\\ce{NH3}) = 1.77\\times 10^{-5},\\; K_f(\\ce{H2O}) = 1.86,\\; K_b(\\ce{H2O}) = 0.512\\ \\mathrm{K\\cdot kg\\cdot mol^{-1}}$',
    concept: { chapterId: 'ch3', conceptId: '3.1_c0', label: '依数性与弱酸碱' },
  },
];

const CALC_CONCEPT_LINKS = {
  'calc-dir-1': { chapterId: 'ch2', conceptId: '2.1_c1', label: '吉布斯函数与判据' },
  'calc-dir-2': { chapterId: 'ch3', conceptId: '3.2_c2', label: '同离子与缓冲溶液' },
  'calc-dir-3': { chapterId: 'ch4', conceptId: '4.2_c1', label: '电极电势与能斯特' },
};

const TF_CONCEPT_LINKS = {
  'hftf-1': { chapterId: 'ch1', conceptId: '1.1_c1', label: '状态函数' },
  'hftf-2': { chapterId: 'ch2', conceptId: '2.1_c0', label: '标准摩尔熵' },
  'hftf-3': { chapterId: 'ch1', conceptId: '1.2_c2', label: 'Qp 与 Qv' },
  'hftf-4': { chapterId: 'ch2', conceptId: '2.1_c2', label: '非标准判据' },
  'hftf-5': { chapterId: 'ch2', conceptId: '2.2_c2', label: '平衡与催化' },
  'hftf-6': { chapterId: 'ch3', conceptId: '3.2_c2', label: '同离子效应' },
  'hftf-7': { chapterId: 'ch4', conceptId: '4.1_c0', label: '原电池两极' },
  'hftf-8': { chapterId: 'ch4', conceptId: '4.2_c0', label: '标准电极电势' },
  'hftf-9': { chapterId: 'ch5', conceptId: '5.1_c2', label: '四个量子数' },
  'hftf-10': { chapterId: 'ch5', conceptId: '5.1_c2', label: '亚层容量' },
};

const SECTION_ANCHORS = [
  { id: 'cs-constants', label: '必背常数' },
  { id: 'cs-sectors', label: '七大板块' },
  { id: 'cs-calc', label: '三大计算' },
  { id: 'cs-tf', label: '高频判断' },
  { id: 'cs-ch5', label: '第五章速查' },
];

export default function CheatSheetView({ onBack, onJumpConcept, onNotify }) {
  useKatexReady(true);

  const sectorItems = useMemo(() => {
    const byPage = new Map(TEACHER_FOCUS_CARDS.map((c) => [c.page, c]));
    return TEACHER_SECTORS.map((sec) => {
      const cfg = SECTOR_SHEET_CONFIG[sec.id] || {};
      const formulaList = [];
      (cfg.formulaPages || sec.primaryPages.slice(0, 2)).forEach((pg) => {
        const card = byPage.get(pg);
        if (card?.formulas?.length) {
          formulaList.push(...card.formulas.slice(0, 2));
        }
      });
      // 每板块精简保留最多 3 条最核心公式，一页纸不臃肿
      const formulas = formulaList.slice(0, 3);
      const mnemonicCard = byPage.get(cfg.mnemonicPage || sec.primaryPages[0]);
      const checkCard = byPage.get(cfg.checkPage || sec.primaryPages[0]);
      const pitfall = checkCard?.checks?.[0] || null;
      return {
        ...sec,
        formulas,
        mnemonic: mnemonicCard?.mnemonic || '待核对',
        pitfall,
        concepts: cfg.concepts || [],
      };
    });
  }, []);

  const fillOrderShort = useMemo(() => {
    const top = ENERGY_FILL_ORDER.slice(0, 10).map((it) => it.id);
    // 补上文档 demo-ch5-config 强调的 5s -> 4d（供 Mo / Cd 排布使用）
    if (!top.includes('5s')) top.push('5s');
    if (!top.includes('4d')) top.push('4d');
    return top.join(' \\to ');
  }, []);

  const handlePrint = () => {
    onNotify?.('已呼出打印预览，可选择「另存为 PDF」导出 A4 一页纸', 'info');
    window.print();
  };

  const scrollToAnchor = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderConceptBtn = (ref) => {
    if (!ref || !onJumpConcept) return null;
    return (
      <button
        type="button"
        key={`${ref.chapterId}-${ref.conceptId}`}
        className="cs-concept-link cs-no-print"
        onClick={() => onJumpConcept(ref.chapterId, ref.conceptId)}
        title={`前往概念卡：${ref.label}`}
      >
        <span>{ref.label}</span>
        <ArrowUpRight size={13} strokeWidth={1.75} />
      </button>
    );
  };

  return (
    <article className="cs-page" id="cheatSheetPage">
      {/* 顶部工具栏（打印时隐藏） */}
      <div className="cs-toolbar cs-no-print">
        <div className="cs-toolbar-left">
          {onBack && (
            <button type="button" className="cs-back-btn" id="csBackBtn" onClick={onBack}>
              <ArrowLeft size={16} strokeWidth={1.75} />
              <span>返回</span>
            </button>
          )}
          <div className="cs-toolbar-meta">
            <span className="cs-badge">考前速记 · A4 两栏</span>
            <span className="cs-hint">点击任意公式符号可弹出详情 · 点击概念可直达概念卡</span>
          </div>
        </div>
        <button
          type="button"
          id="csPrintBtn"
          className="cs-print-btn"
          onClick={handlePrint}
        >
          <Printer size={16} strokeWidth={1.75} />
          <span>打印 / 导出 PDF</span>
        </button>
      </div>

      {/* 手机/桌面快速锚点条（打印时隐藏） */}
      <nav className="cs-anchor-bar cs-no-print" aria-label="速记章节定位">
        {SECTION_ANCHORS.map((a) => (
          <button
            key={a.id}
            type="button"
            className="cs-anchor-pill"
            onClick={() => scrollToAnchor(a.id)}
          >
            {a.label}
          </button>
        ))}
      </nav>

      {/* A4 一页纸主画布 */}
      <div className="cs-sheet" id="cheatSheetCanvas">
        <header className="cs-sheet-header">
          <div className="cs-sheet-title-row">
            <FileText size={20} strokeWidth={1.75} className="cs-no-print" aria-hidden="true" />
            <h1 className="cs-sheet-title">普通化学（第 1–5 章）考前速记一页纸</h1>
          </div>
          <p className="cs-sheet-sub num-tab">
            范围：{EXAM_SUMMARY_META.scope} · {EXAM_SUMMARY_META.durationMin} 分钟闭卷 · 必须带计算器 · 分值：选择 30 / 判断 10 / 填空 10 / 简答 20 / 计算 30
          </p>
        </header>

        {/* ========== 1. 必背常数区（通栏置顶最醒目） ========== */}
        <section className="cs-section cs-section-full" id="cs-constants">
          <div className="cs-sec-head">
            <Sigma size={16} strokeWidth={1.75} aria-hidden="true" />
            <h2 className="cs-sec-title">一、必背常数与常用数值</h2>
            <span className="cs-sec-tag" dangerouslySetInnerHTML={html('考试不提供 $R$、$F$')} />
          </div>

          <div className="cs-must-const-grid">
            {EXAM_SUMMARY_META.mustMemorizeConstants.map((c) => (
              <div className="cs-must-const-card" key={c.id}>
                <div className="cs-must-const-top">
                  <span className="cs-must-flag">考试不给 · 必背</span>
                  <span className="cs-must-name">{c.name}</span>
                </div>
                <div
                  className="cs-must-formula"
                  dangerouslySetInnerHTML={html(`$${c.latex}$`)}
                />
                <p className="cs-must-note" dangerouslySetInnerHTML={html(c.note)} />
              </div>
            ))}
          </div>

          <div className="cs-common-const-grid">
            {COMMON_CONSTANTS.map((item, idx) => (
              <div className="cs-common-const-item" key={idx}>
                <div className="cs-common-const-head">
                  <span className="cs-common-const-name">{item.name}</span>
                  {renderConceptBtn(item.concept)}
                </div>
                <div
                  className="cs-formula-line"
                  dangerouslySetInnerHTML={html(item.expr)}
                />
                {item.note && (
                  <p className="cs-mini-note" dangerouslySetInnerHTML={html(item.note)} />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ========== 桌面 A4 两栏主体 ========== */}
        <div className="cs-two-col">
          {/* 左栏：老师重点七大板块 */}
          <div className="cs-col">
            <section className="cs-section" id="cs-sectors">
              <div className="cs-sec-head">
                <Bookmark size={16} strokeWidth={1.75} aria-hidden="true" />
                <h2 className="cs-sec-title">二、老师重点七大板块（按分值排序）</h2>
              </div>

              <div className="cs-sector-list">
                {sectorItems.map((sec, idx) => (
                  <div className="cs-block-card" key={sec.id}>
                    <div className="cs-block-head">
                      <div className="cs-block-title-wrap">
                        <span className="cs-idx-num num-tab">0{idx + 1}</span>
                        <h3 className="cs-block-title">{sec.name}</h3>
                        <span className="cs-tier-chip num-tab">{sec.tier}</span>
                      </div>
                      <div className="cs-link-group cs-no-print">
                        {sec.concepts.map((c) => renderConceptBtn(c))}
                      </div>
                    </div>

                    <div className="cs-formula-box">
                      {sec.formulas.map((f, fIdx) => (
                        <div className="cs-formula-row" key={fIdx}>
                          <span className="cs-formula-label">{f.label}</span>
                          <span
                            className="cs-formula-expr"
                            dangerouslySetInnerHTML={html(f.expr)}
                          />
                        </div>
                      ))}
                    </div>

                    <p className="cs-mnemonic">
                      <span className="cs-inline-tag">口诀</span>
                      <span dangerouslySetInnerHTML={html(sec.mnemonic)} />
                    </p>

                    {sec.pitfall && (
                      <div className="cs-pitfall">
                        <span className={`cs-tf-pill ${sec.pitfall.isTrue ? 'is-true' : 'is-false'}`}>
                          {sec.pitfall.isTrue ? '易错·对' : '易错·错'}
                        </span>
                        <div className="cs-pitfall-body">
                          <span dangerouslySetInnerHTML={html(sec.pitfall.statement)} />
                          <span className="cs-pitfall-exp" dangerouslySetInnerHTML={html(`—— ${sec.pitfall.explain}`)} />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* 右栏：三大计算题套路 + 高频判断题 + 第五章速查小表 */}
          <div className="cs-col">
            {/* 3. 三大计算题套路 */}
            <section className="cs-section" id="cs-calc">
              <div className="cs-sec-head">
                <Calculator size={16} strokeWidth={1.75} aria-hidden="true" />
                <h2 className="cs-sec-title">三、三大计算题套路（30 分核心）</h2>
              </div>

              <div className="cs-calc-list">
                {CALC_DIRECTIONS.map((dir, idx) => (
                  <div className="cs-block-card" key={dir.id}>
                    <div className="cs-block-head">
                      <div className="cs-block-title-wrap">
                        <span className="cs-idx-num num-tab">计{idx + 1}</span>
                        <h3 className="cs-block-title">{dir.chapters}</h3>
                      </div>
                      {renderConceptBtn(CALC_CONCEPT_LINKS[dir.id])}
                    </div>

                    <p className="cs-chain" dangerouslySetInnerHTML={html(dir.chain)} />

                    <div className="cs-formula-box">
                      {dir.keyFormulas.map((expr, fIdx) => (
                        <div
                          className="cs-formula-line"
                          key={fIdx}
                          dangerouslySetInnerHTML={html(expr)}
                        />
                      ))}
                    </div>

                    <p className="cs-mini-note" dangerouslySetInnerHTML={html(dir.tips)} />
                  </div>
                ))}
              </div>
            </section>

            {/* 4. 高频判断题易错点清单 */}
            <section className="cs-section" id="cs-tf">
              <div className="cs-sec-head">
                <AlertTriangle size={16} strokeWidth={1.75} aria-hidden="true" />
                <h2 className="cs-sec-title">四、高频判断题易错清单（10 题）</h2>
              </div>

              <ol className="cs-tf-list">
                {HIGH_FREQ_TF.map((item, idx) => (
                  <li className="cs-tf-item" key={item.id}>
                    <div className="cs-tf-top">
                      <span className="cs-tf-num num-tab">{idx + 1}.</span>
                      <span className={`cs-tf-pill ${item.isTrue ? 'is-true' : 'is-false'}`}>
                        {item.isTrue ? (
                          <CheckCircle2 size={12} strokeWidth={1.75} aria-hidden="true" />
                        ) : (
                          <XCircle size={12} strokeWidth={1.75} aria-hidden="true" />
                        )}
                        {item.isTrue ? '对' : '错'}
                      </span>
                      <span
                        className="cs-tf-stmt"
                        dangerouslySetInnerHTML={html(item.statement)}
                      />
                      {renderConceptBtn(TF_CONCEPT_LINKS[item.id])}
                    </div>
                    <p
                      className="cs-tf-exp"
                      dangerouslySetInnerHTML={html(item.explain)}
                    />
                  </li>
                ))}
              </ol>
            </section>

            {/* 5. 第五章选择/填空速查小表（量子数 / 电子排布 / 杂化速判） */}
            <section className="cs-section" id="cs-ch5">
              <div className="cs-sec-head">
                <Sigma size={16} strokeWidth={1.75} aria-hidden="true" />
                <h2 className="cs-sec-title">五、第五章速查小表（选择 / 填空）</h2>
              </div>

              {/* 5.1 四个量子数表 */}
              <div className="cs-subtable-card">
                <div className="cs-subtable-head">
                  <h3 className="cs-block-title">1. 四个量子数与容量公式</h3>
                  {renderConceptBtn({ chapterId: 'ch5', conceptId: '5.1_c2', label: '四个量子数' })}
                </div>
                <div className="cs-table-wrap">
                  <table className="cs-table">
                    <thead>
                      <tr>
                        <th>符号</th>
                        <th>口诀</th>
                        <th>取值范围</th>
                        <th>关键决定项 / 易错点</th>
                      </tr>
                    </thead>
                    <tbody>
                      {QUANTUM_NUMBER_CARDS.map((q) => (
                        <tr key={q.id}>
                          <td className="cs-td-sym" dangerouslySetInnerHTML={html(q.symbol)} />
                          <td className="cs-td-nowrap">{q.role}</td>
                          <td dangerouslySetInnerHTML={html(q.range)} />
                          <td dangerouslySetInnerHTML={html(`${q.determines}；${q.pitfall}`)} />
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p
                  className="cs-mini-note"
                  dangerouslySetInnerHTML={html(
                    '容量公式：亚层轨道数 $= 2l+1$，电子层轨道总数 $= n^2$，电子层最多电子数 $= 2n^2$；单电子能级只看 $n$，多电子看 $n+0.7l$。'
                  )}
                />
              </div>

              {/* 5.2 电子排布顺序与特例 */}
              <div className="cs-subtable-card">
                <div className="cs-subtable-head">
                  <h3 className="cs-block-title">2. 核外电子填充顺序与常考特例</h3>
                  <div className="cs-link-group cs-no-print">
                    {renderConceptBtn({ chapterId: 'ch5', conceptId: '5.2_c1', label: '排布三原则' })}
                    {renderConceptBtn({ chapterId: 'ch5', conceptId: '5.2_c2', label: '阳离子失电子' })}
                  </div>
                </div>
                <div
                  className="cs-formula-line"
                  dangerouslySetInnerHTML={html(`$${fillOrderShort}$`)}
                />
                <p
                  className="cs-mini-note"
                  dangerouslySetInnerHTML={html(
                    '能级交错：先填 $4s$ 后填 $3d$；半充满/全充满特例：$\\mathrm{Cr}\\,[\\mathrm{Ar}]3d^5 4s^1$、$\\mathrm{Cu}\\,[\\mathrm{Ar}]3d^{10}4s^1$、$\\mathrm{Mo}\\,[\\mathrm{Kr}]4d^5 5s^1$；过渡金属成阳离子时先失最外层 $ns$ 电子。'
                  )}
                />
              </div>

              {/* 5.3 杂化轨道速判小表 */}
              <div className="cs-subtable-card">
                <div className="cs-subtable-head">
                  <h3 className="cs-block-title">3. 典型分子杂化速判表</h3>
                  {renderConceptBtn({ chapterId: 'ch5', conceptId: '5.4_c2', label: '杂化与构型' })}
                </div>
                <p
                  className="cs-mini-note"
                  dangerouslySetInnerHTML={html(
                    '速判计数：$\\text{VP} = \\sigma + \\text{孤对}$；配位原子 $\\mathrm{H}$、卤素各计 $1$，$\\mathrm{O, S}$ 计 $0$，阴离子加电荷、阳离子减电荷；$\\text{VP}=2,3,4,5,6 \\to sp, sp^2, sp^3, sp^3d, sp^3d^2$。'
                  )}
                />
                <div className="cs-table-wrap">
                  <table className="cs-table cs-table-compact">
                    <thead>
                      <tr>
                        <th>分子</th>
                        <th className="num-tab">σ</th>
                        <th className="num-tab">孤对</th>
                        <th className="num-tab">VP</th>
                        <th>杂化</th>
                        <th>分子构型</th>
                      </tr>
                    </thead>
                    <tbody>
                      {PDF_QUICK_TABLE.map((row) => (
                        <tr key={row.formula}>
                          <td className="cs-td-sym" dangerouslySetInnerHTML={html(row.display)} />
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
              </div>
            </section>
          </div>
        </div>
      </div>
    </article>
  );
}
