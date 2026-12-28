/**
 * 普通化学前五章 30 个高频化学计算模板（每章 6 个，全部通过 math.js 引擎求值）
 * 规范要求：
 * - 所有公式原型、参数标签、单位、代入过程与最终结果全部使用 KaTeX 印刷体排版
 * - 物理量斜体、单位与化学式正体、标准态 \ominus、数值与单位之间留空隙
 * - 参数修改即刻自动求值，并输出完整「代入过程」与一键送入公式计算器表达式
 */

const R_GAS = 8.314462618;
const FARADAY = 96485.33212;
const PLANCK_H = 6.62607015e-34;
const LIGHT_C = 2.99792458e8;
const AVOGADRO = 6.02214076e23;
const EV_TO_J = 1.602176634e-19;
const NERNST_298 = 0.059159;

export const CHEM_TEMPLATE_CHAPTERS = [
  { id: 'ch1', num: '第1章', tag: '热化学', short: '第1章 热化学', title: '第 1 章 热化学与能源' },
  { id: 'ch2', num: '第2章', tag: '反应原理', short: '第2章 反应原理', title: '第 2 章 化学反应的基本原理' },
  { id: 'ch3', num: '第3章', tag: '水溶液', short: '第3章 水溶液', title: '第 3 章 水溶液化学' },
  { id: 'ch4', num: '第4章', tag: '电化学', short: '第4章 电化学', title: '第 4 章 电化学与金属腐蚀' },
  { id: 'ch5', num: '第5章', tag: '物质结构', short: '第5章 物质结构', title: '第 5 章 物质结构基础' },
];

function wrapNeg(tex) {
  const s = String(tex ?? '').trim();
  return s.startsWith('-') ? `\\left(${s}\\right)` : s;
}

function fmtSigned(val, digits = 3) {
  const n = Number(val);
  if (!Number.isFinite(n)) return '0';
  const sign = n >= 0 ? '+' : '';
  return `${sign}${n.toFixed(digits)}`;
}

/**
 * 全部 30 个模板定义（每章 6 个）
 */
export const CHEM_TEMPLATES = [
  // =========================================================================
  // 第 1 章 热化学与能源（6 个）
  // =========================================================================
  {
    id: 'ch1_first_law',
    chapterId: 'ch1',
    shortLabel: '热力学第一定律 $\\Delta U$',
    title: '热力学第一定律与体积功',
    formulaLatex: '$\\Delta U = Q + W = Q - p_{\\text{外}}\\Delta V$',
    presets: [
      { label: '吸热膨胀（$Q=120\\ \\mathrm{J}$）', values: { qVal: '120', pExt: '101.325', dV: '0.5' } },
      { label: '放热压缩（$Q=-85\\ \\mathrm{J}$）', values: { qVal: '-85', pExt: '100', dV: '-0.3' } },
    ],
    fields: [
      { key: 'qVal', labelLatex: '热量 $Q\\ /\\ \\mathrm{J}$（吸热为正）', defaultValue: '120', inputMode: 'decimal' },
      { key: 'pExt', labelLatex: '外压 $p_{\\text{外}}\\ /\\ \\mathrm{kPa}$', defaultValue: '101.325', inputMode: 'decimal' },
      { key: 'dV', labelLatex: '体积变化 $\\Delta V\\ /\\ \\mathrm{L}$', defaultValue: '0.5', inputMode: 'decimal' },
    ],
    compute(vals, { math, parseFinite, rawNumToLatex }) {
      const Q = parseFinite(vals.qVal);
      const p = parseFinite(vals.pExt);
      const dV = parseFinite(vals.dV);
      if (Q === null || p === null || dV === null || p < 0) {
        return { ok: false, msg: '请输入有效数值（外压需非负）' };
      }
      // 1 kPa·L = 1 J
      const W = math.evaluate('-p * dV', { p, dV });
      const dU = math.evaluate('Q + W', { Q, W });
      const qTex = rawNumToLatex(vals.qVal);
      const pTex = rawNumToLatex(vals.pExt);
      const dvTex = rawNumToLatex(vals.dV);
      return {
        ok: true,
        mainLatex: `$\\Delta U = ${dU.toFixed(2)}\\ \\mathrm{J}$`,
        stepLatex: `$\\Delta U = Q - p_{\\text{外}}\\Delta V = ${qTex} - ${pTex}\\times ${wrapNeg(dvTex)} = ${qTex} ${W >= 0 ? '+' : '-'} ${Math.abs(W).toFixed(2)} = ${dU.toFixed(2)}\\ \\mathrm{J}$`,
        subLatex: `$\\text{体积功}\\ W = -p_{\\text{外}}\\Delta V = ${W.toFixed(2)}\\ \\mathrm{J}\\quad (1\\ \\mathrm{kPa\\cdot L} = 1\\ \\mathrm{J})$`,
        calcLatex: `${qTex}-${pTex}\\times ${wrapNeg(dvTex)}`,
      };
    },
  },
  {
    id: 'ch1_qp_qv',
    chapterId: 'ch1',
    shortLabel: '$Q_p$ 与 $Q_V$ 换算',
    title: '恒压反应热与恒容反应热换算',
    formulaLatex: '$Q_p = Q_V + \\Delta n_{\\mathrm{g}}RT\\quad (\\Delta_{\\mathrm{r}}H_{\\mathrm{m}} = \\Delta_{\\mathrm{r}}U_{\\mathrm{m}} + \\Delta\\nu_{\\mathrm{g}}RT)$',
    presets: [
      { label: '$\\ce{C(s)}$ 燃烧（$\\Delta n_{\\mathrm{g}}=-1$）', values: { qvKj: '-566.0', dng: '-1', tempK: '298.15' } },
      { label: '合成氨（$\\Delta n_{\\mathrm{g}}=-2$）', values: { qvKj: '-87.2', dng: '-2', tempK: '298.15' } },
    ],
    fields: [
      { key: 'qvKj', labelLatex: '恒容热 $Q_V\\ /\\ (\\mathrm{kJ\\cdot mol^{-1}})$', defaultValue: '-566.0', inputMode: 'decimal' },
      { key: 'dng', labelLatex: '气体物质的量变化 $\\Delta n_{\\mathrm{g}}$', defaultValue: '-1', inputMode: 'decimal' },
      { key: 'tempK', labelLatex: '热力学温度 $T\\ /\\ \\mathrm{K}$', defaultValue: '298.15', inputMode: 'decimal' },
    ],
    compute(vals, { math, parseFinite, parsePos, rawNumToLatex }) {
      const qv = parseFinite(vals.qvKj);
      const dng = parseFinite(vals.dng);
      const T = parsePos(vals.tempK);
      if (qv === null || dng === null || !T) {
        return { ok: false, msg: '请输入有效恒容热、气体计量数变化与正温度' };
      }
      const deltaKj = math.evaluate('(dng * R * T) / 1000', { dng, R: R_GAS, T });
      const qp = math.evaluate('qv + deltaKj', { qv, deltaKj });
      const qvTex = rawNumToLatex(vals.qvKj);
      const dngTex = rawNumToLatex(vals.dng);
      const tTex = rawNumToLatex(vals.tempK);
      return {
        ok: true,
        mainLatex: `$Q_p = ${qp.toFixed(3)}\\ \\mathrm{kJ\\cdot mol^{-1}}$`,
        stepLatex: `$Q_p = ${qvTex} + ${wrapNeg(dngTex)}\\times 8.3145\\times 10^{-3}\\times ${tTex} = ${qvTex} ${fmtSigned(deltaKj, 3)} = ${qp.toFixed(3)}\\ \\mathrm{kJ\\cdot mol^{-1}}$`,
        subLatex: `$\\text{压力-体积功项}\\ \\Delta n_{\\mathrm{g}}RT = ${deltaKj.toFixed(3)}\\ \\mathrm{kJ\\cdot mol^{-1}}$`,
        calcLatex: `${qvTex}+${wrapNeg(dngTex)}\\times 8.3145\\times 10^{-3}\\times ${tTex}`,
      };
    },
  },
  {
    id: 'ch1_hess',
    chapterId: 'ch1',
    shortLabel: '盖斯定律 $\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}$',
    title: '由标准摩尔生成焓求反应焓变',
    formulaLatex: '$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} = \\sum \\nu_{\\text{产}}\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}(\\text{产}) - \\sum \\nu_{\\text{反}}\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}(\\text{反})$',
    presets: [
      {
        label: '$\\ce{CH4}$ 完全燃烧',
        values: { p1v: '1', p1h: '-393.5', p2v: '2', p2h: '-285.8', r1v: '1', r1h: '-74.8', r2v: '2', r2h: '0' },
      },
      {
        label: '$\\ce{CaCO3}$ 热分解',
        values: { p1v: '1', p1h: '-635.1', p2v: '1', p2h: '-393.5', r1v: '1', r1h: '-1206.9', r2v: '0', r2h: '0' },
      },
    ],
    fields: [
      { key: 'p1v', labelLatex: '产物 1 系数 $\\nu_{\\text{产1}}$', defaultValue: '1', inputMode: 'decimal' },
      { key: 'p1h', labelLatex: '产物 1 $\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}\\ /\\ (\\mathrm{kJ\\cdot mol^{-1}})$', defaultValue: '-393.5', inputMode: 'decimal' },
      { key: 'p2v', labelLatex: '产物 2 系数 $\\nu_{\\text{产2}}$', defaultValue: '2', inputMode: 'decimal' },
      { key: 'p2h', labelLatex: '产物 2 $\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}\\ /\\ (\\mathrm{kJ\\cdot mol^{-1}})$', defaultValue: '-285.8', inputMode: 'decimal' },
      { key: 'r1v', labelLatex: '反应物 1 系数 $\\nu_{\\text{反1}}$', defaultValue: '1', inputMode: 'decimal' },
      { key: 'r1h', labelLatex: '反应物 1 $\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}\\ /\\ (\\mathrm{kJ\\cdot mol^{-1}})$', defaultValue: '-74.8', inputMode: 'decimal' },
      { key: 'r2v', labelLatex: '反应物 2 系数 $\\nu_{\\text{反2}}$', defaultValue: '2', inputMode: 'decimal' },
      { key: 'r2h', labelLatex: '反应物 2 $\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}\\ /\\ (\\mathrm{kJ\\cdot mol^{-1}})$', defaultValue: '0', inputMode: 'decimal' },
    ],
    compute(vals, { math, parseFinite, rawNumToLatex }) {
      const p1v = parseFinite(vals.p1v);
      const p1h = parseFinite(vals.p1h);
      const p2v = parseFinite(vals.p2v);
      const p2h = parseFinite(vals.p2h);
      const r1v = parseFinite(vals.r1v);
      const r1h = parseFinite(vals.r1h);
      const r2v = parseFinite(vals.r2v);
      const r2h = parseFinite(vals.r2h);
      if ([p1v, p1h, p2v, p2h, r1v, r1h, r2v, r2h].some((v) => v === null)) {
        return { ok: false, msg: '请输入各项系数与标准摩尔生成焓（单质填 0）' };
      }
      const sumP = math.evaluate('p1v * p1h + p2v * p2h', { p1v, p1h, p2v, p2h });
      const sumR = math.evaluate('r1v * r1h + r2v * r2h', { r1v, r1h, r2v, r2h });
      const dH = math.evaluate('sumP - sumR', { sumP, sumR });
      return {
        ok: true,
        mainLatex: `$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} = ${dH.toFixed(2)}\\ \\mathrm{kJ\\cdot mol^{-1}}$`,
        stepLatex: `$\\begin{aligned}\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} &= \\left[${rawNumToLatex(vals.p1v)}\\times ${wrapNeg(rawNumToLatex(vals.p1h))} + ${rawNumToLatex(vals.p2v)}\\times ${wrapNeg(rawNumToLatex(vals.p2h))}\\right] - \\left[${rawNumToLatex(vals.r1v)}\\times ${wrapNeg(rawNumToLatex(vals.r1h))} + ${rawNumToLatex(vals.r2v)}\\times ${wrapNeg(rawNumToLatex(vals.r2h))}\\right] \\\\ &= ${sumP.toFixed(2)} - ${wrapNeg(sumR.toFixed(2))} = ${dH.toFixed(2)}\\ \\mathrm{kJ\\cdot mol^{-1}}\\end{aligned}$`,
        subLatex: `$\\sum_{\\text{产}} = ${sumP.toFixed(2)},\\ \\sum_{\\text{反}} = ${sumR.toFixed(2)}\\ \\mathrm{kJ\\cdot mol^{-1}}$（${dH < 0 ? '放热反应' : dH > 0 ? '吸热反应' : '等焓过程'}）`,
        calcLatex: `(${rawNumToLatex(vals.p1v)}\\times ${wrapNeg(rawNumToLatex(vals.p1h))}+${rawNumToLatex(vals.p2v)}\\times ${wrapNeg(rawNumToLatex(vals.p2h))})-(${rawNumToLatex(vals.r1v)}\\times ${wrapNeg(rawNumToLatex(vals.r1h))}+${rawNumToLatex(vals.r2v)}\\times ${wrapNeg(rawNumToLatex(vals.r2h))})`,
      };
    },
  },
  {
    id: 'ch1_calorimeter',
    chapterId: 'ch1',
    shortLabel: '弹式量热计 $Q_V$',
    title: '弹式热量计测摩尔燃烧热',
    formulaLatex: '$\\Delta_{\\mathrm{c}}U_{\\mathrm{m}} = -\\dfrac{C_{\\text{总}}\\Delta T}{m / M}$',
    presets: [
      { label: '苯甲酸标定（$m=1.22\\ \\mathrm{g}$）', values: { cTot: '10.18', dT: '3.16', massG: '1.22', molarM: '122.12' } },
      { label: '蔗糖燃烧（$m=1.00\\ \\mathrm{g}$）', values: { cTot: '9.85', dT: '1.67', massG: '1.00', molarM: '342.3' } },
    ],
    fields: [
      { key: 'cTot', labelLatex: '量热计总热容 $C_{\\text{总}}\\ /\\ (\\mathrm{kJ\\cdot K^{-1}})$', defaultValue: '10.18', inputMode: 'decimal' },
      { key: 'dT', labelLatex: '温升 $\\Delta T\\ /\\ \\mathrm{K}$', defaultValue: '3.16', inputMode: 'decimal' },
      { key: 'massG', labelLatex: '样品质量 $m\\ /\\ \\mathrm{g}$', defaultValue: '1.22', inputMode: 'decimal' },
      { key: 'molarM', labelLatex: '摩尔质量 $M\\ /\\ (\\mathrm{g\\cdot mol^{-1}})$', defaultValue: '122.12', inputMode: 'decimal' },
    ],
    compute(vals, { math, parsePos, rawNumToLatex }) {
      const cTot = parsePos(vals.cTot);
      const dT = parsePos(vals.dT);
      const m = parsePos(vals.massG);
      const M = parsePos(vals.molarM);
      if (!cTot || !dT || !m || !M) {
        return { ok: false, msg: '请输入大于 0 的热容、温升、质量与摩尔质量' };
      }
      const qSample = math.evaluate('-cTot * dT', { cTot, dT });
      const nMol = math.evaluate('m / M', { m, M });
      const uM = math.evaluate('qSample / nMol', { qSample, nMol });
      return {
        ok: true,
        mainLatex: `$\\Delta_{\\mathrm{c}}U_{\\mathrm{m}} = ${uM.toFixed(1)}\\ \\mathrm{kJ\\cdot mol^{-1}}$`,
        stepLatex: `$\\Delta_{\\mathrm{c}}U_{\\mathrm{m}} = -\\dfrac{${rawNumToLatex(vals.cTot)}\\times ${rawNumToLatex(vals.dT)}}{${rawNumToLatex(vals.massG)} / ${rawNumToLatex(vals.molarM)}} = ${uM.toFixed(1)}\\ \\mathrm{kJ\\cdot mol^{-1}}$`,
        subLatex: `$\\text{样品放热}\\ Q_V = ${qSample.toFixed(2)}\\ \\mathrm{kJ},\\ \\text{物质的量}\\ n = ${nMol.toFixed(5)}\\ \\mathrm{mol}$`,
        calcLatex: `-\\frac{${rawNumToLatex(vals.cTot)}\\times ${rawNumToLatex(vals.dT)}}{\\frac{${rawNumToLatex(vals.massG)}}{${rawNumToLatex(vals.molarM)}}}`,
      };
    },
  },
  {
    id: 'ch1_extent',
    chapterId: 'ch1',
    shortLabel: '反应进度与放热 $Q_p$',
    title: '反应进度与实际反应热计算',
    formulaLatex: '$\\xi = \\dfrac{\\Delta n_{\\mathrm{B}}}{\\nu_{\\mathrm{B}}},\\quad Q_p = \\xi\\cdot\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}$',
    presets: [
      { label: '$10\\ \\mathrm{g}\\ \\ce{H2}$ 燃烧', values: { massG: '10', molarM: '2.016', nu: '2', dHm: '-571.6' } },
      { label: '$50\\ \\mathrm{g}\\ \\ce{CaCO3}$ 分解', values: { massG: '50', molarM: '100.09', nu: '1', dHm: '178.3' } },
    ],
    fields: [
      { key: 'massG', labelLatex: '反应物消耗质量 $m\\ /\\ \\mathrm{g}$', defaultValue: '10', inputMode: 'decimal' },
      { key: 'molarM', labelLatex: '摩尔质量 $M\\ /\\ (\\mathrm{g\\cdot mol^{-1}})$', defaultValue: '2.016', inputMode: 'decimal' },
      { key: 'nu', labelLatex: '计量数绝对值 $|\\nu_{\\mathrm{B}}|$', defaultValue: '2', inputMode: 'decimal' },
      { key: 'dHm', labelLatex: '反应焓变 $\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}\\ /\\ (\\mathrm{kJ\\cdot mol^{-1}})$', defaultValue: '-571.6', inputMode: 'decimal' },
    ],
    compute(vals, { math, parsePos, parseFinite, rawNumToLatex }) {
      const m = parsePos(vals.massG);
      const M = parsePos(vals.molarM);
      const nu = parsePos(vals.nu);
      const dHm = parseFinite(vals.dHm);
      if (!m || !M || !nu || dHm === null) {
        return { ok: false, msg: '请输入正数质量、摩尔质量、计量数与反应焓变' };
      }
      const xi = math.evaluate('m / (M * nu)', { m, M, nu });
      const qp = math.evaluate('xi * dHm', { xi, dHm });
      return {
        ok: true,
        mainLatex: `$Q_p = ${qp.toFixed(2)}\\ \\mathrm{kJ}$`,
        stepLatex: `$Q_p = \\dfrac{${rawNumToLatex(vals.massG)}}{${rawNumToLatex(vals.molarM)}\\times ${rawNumToLatex(vals.nu)}}\\times ${wrapNeg(rawNumToLatex(vals.dHm))} = ${xi.toFixed(3)}\\times ${wrapNeg(rawNumToLatex(vals.dHm))} = ${qp.toFixed(2)}\\ \\mathrm{kJ}$`,
        subLatex: `$\\text{反应进度}\\ \\xi = ${xi.toFixed(4)}\\ \\mathrm{mol}$（${qp < 0 ? '放出热量' : '吸收热量'} $${Math.abs(qp).toFixed(2)}\\ \\mathrm{kJ}$）`,
        calcLatex: `\\frac{${rawNumToLatex(vals.massG)}}{${rawNumToLatex(vals.molarM)}\\times ${rawNumToLatex(vals.nu)}}\\times ${wrapNeg(rawNumToLatex(vals.dHm))}`,
      };
    },
  },
  {
    id: 'ch1_coal',
    chapterId: 'ch1',
    shortLabel: '热值与标准煤折算',
    title: '燃料热值与标准煤折算',
    formulaLatex: '$Q_{\\text{有效}} = m\\cdot q\\cdot\\eta,\\quad m_{\\text{标煤}} = \\dfrac{Q_{\\text{有效}}}{29.307\\ \\mathrm{MJ\\cdot kg^{-1}}}$',
    presets: [
      { label: '天然气 $10\\ \\mathrm{kg}$（$q=50\\ \\mathrm{MJ\\cdot kg^{-1}}$）', values: { massKg: '10', qVal: '50', etaPct: '85' } },
      { label: '汽油 $5\\ \\mathrm{kg}$（$q=44\\ \\mathrm{MJ\\cdot kg^{-1}}$）', values: { massKg: '5', qVal: '44', etaPct: '35' } },
    ],
    fields: [
      { key: 'massKg', labelLatex: '燃料质量 $m\\ /\\ \\mathrm{kg}$', defaultValue: '10', inputMode: 'decimal' },
      { key: 'qVal', labelLatex: '燃料热值 $q\\ /\\ (\\mathrm{MJ\\cdot kg^{-1}})$', defaultValue: '50', inputMode: 'decimal' },
      { key: 'etaPct', labelLatex: '热效率 $\\eta\\ /\\ \\%$', defaultValue: '85', inputMode: 'decimal' },
    ],
    compute(vals, { math, parsePos, rawNumToLatex }) {
      const m = parsePos(vals.massKg);
      const q = parsePos(vals.qVal);
      const eta = parsePos(vals.etaPct);
      if (!m || !q || !eta || eta > 100) {
        return { ok: false, msg: '请输入正数质量、热值与热效率（0–100%）' };
      }
      const qEff = math.evaluate('m * q * (eta / 100)', { m, q, eta });
      const mCoal = math.evaluate('qEff / 29.307', { qEff });
      return {
        ok: true,
        mainLatex: `$m_{\\text{标煤}} = ${mCoal.toFixed(3)}\\ \\mathrm{kg}$`,
        stepLatex: `$m_{\\text{标煤}} = \\dfrac{${rawNumToLatex(vals.massKg)}\\times ${rawNumToLatex(vals.qVal)}\\times ${rawNumToLatex(vals.etaPct)}\\%}{29.307} = \\dfrac{${qEff.toFixed(2)}}{29.307} = ${mCoal.toFixed(3)}\\ \\mathrm{kg}$`,
        subLatex: `$\\text{有效供热}\\ Q_{\\text{有效}} = ${qEff.toFixed(2)}\\ \\mathrm{MJ}\\quad (1\\ \\mathrm{kg}\\ \\text{标准煤} = 29.307\\ \\mathrm{MJ})$`,
        calcLatex: `\\frac{${rawNumToLatex(vals.massKg)}\\times ${rawNumToLatex(vals.qVal)}\\times ${rawNumToLatex(vals.etaPct)}\\div 100}{29.307}`,
      };
    },
  },

  // =========================================================================
  // 第 2 章 化学反应的基本原理（6 个）
  // =========================================================================
  {
    id: 'ch2_gibbs',
    chapterId: 'ch2',
    shortLabel: '吉布斯方程 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}$',
    title: '吉布斯-亥姆霍兹方程与自发性判据',
    formulaLatex: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = \\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} - T\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus}$',
    presets: [
      { label: '$\\ce{CaCO3}$ 分解（$298.15\\ \\mathrm{K}$）', values: { dH: '178.3', dS: '160.5', tempK: '298.15' } },
      { label: '合成氨（$298.15\\ \\mathrm{K}$）', values: { dH: '-92.2', dS: '-198.7', tempK: '298.15' } },
    ],
    fields: [
      { key: 'dH', labelLatex: '反应焓变 $\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}\\ /\\ (\\mathrm{kJ\\cdot mol^{-1}})$', defaultValue: '178.3', inputMode: 'decimal' },
      { key: 'dS', labelLatex: '反应熵变 $\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus}\\ /\\ (\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}})$', defaultValue: '160.5', inputMode: 'decimal' },
      { key: 'tempK', labelLatex: '热力学温度 $T\\ /\\ \\mathrm{K}$', defaultValue: '298.15', inputMode: 'decimal' },
    ],
    compute(vals, { math, parseFinite, parsePos, rawNumToLatex }) {
      const dH = parseFinite(vals.dH);
      const dS = parseFinite(vals.dS);
      const T = parsePos(vals.tempK);
      if (dH === null || dS === null || !T) {
        return { ok: false, msg: '请输入有效焓变、熵变与正温度 T（单位 K）' };
      }
      const dG = math.evaluate('dH - T * dS / 1000', { dH, dS, T });
      const turnT = dS !== 0 ? math.evaluate('(dH * 1000) / dS', { dH, dS }) : null;
      const verdict =
        dG < 0
          ? '正向自发（$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} < 0$）'
          : dG > 0
            ? '正向非自发（$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} > 0$）'
            : '恰好处于平衡（$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = 0$）';
      const turnInfo =
        turnT && turnT > 0
          ? `$\\quad T_{\\text{转}} = \\dfrac{\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}}{\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus}} = ${turnT.toFixed(1)}\\ \\mathrm{K}$`
          : '';
      return {
        ok: true,
        mainLatex: `$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = ${dG.toFixed(2)}\\ \\mathrm{kJ\\cdot mol^{-1}}$`,
        stepLatex: `$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = ${rawNumToLatex(vals.dH)} - ${rawNumToLatex(vals.tempK)}\\times ${wrapNeg(rawNumToLatex(vals.dS))}\\times 10^{-3} = ${dG.toFixed(2)}\\ \\mathrm{kJ\\cdot mol^{-1}}$`,
        subLatex: `${verdict}${turnInfo}`,
        calcLatex: `${rawNumToLatex(vals.dH)}-${rawNumToLatex(vals.tempK)}\\times ${wrapNeg(rawNumToLatex(vals.dS))}\\times 10^{-3}`,
      };
    },
  },
  {
    id: 'ch2_dg_k',
    chapterId: 'ch2',
    shortLabel: '平衡常数 $K^{\\ominus}$',
    title: '标准吉布斯自由能变与平衡常数互算',
    formulaLatex: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -RT\\ln K^{\\ominus}\\iff K^{\\ominus} = e^{-\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}/(RT)}$',
    modes: [
      { id: 'dg2k', labelLatex: '由 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}$ 求 $K^{\\ominus}$' },
      { id: 'k2dg', labelLatex: '由 $K^{\\ominus}$ 求 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}$' },
    ],
    defaultMode: 'dg2k',
    presets: [
      { label: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}=-5.708\\ \\mathrm{kJ\\cdot mol^{-1}}$', mode: 'dg2k', values: { dgKj: '-5.708', tempK: '298.15' } },
      { label: '$K^{\\ominus}=1.76\\times 10^{-5}$ 醋酸', mode: 'k2dg', values: { kVal: '1.76e-5', tempK: '298.15' } },
    ],
    fields: [
      {
        key: 'dgKj',
        labelLatex: '标准吉布斯自由能变 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}\\ /\\ (\\mathrm{kJ\\cdot mol^{-1}})$',
        defaultValue: '-5.708',
        inputMode: 'decimal',
        showWhen: (_, mode) => mode !== 'k2dg',
      },
      {
        key: 'kVal',
        labelLatex: '标准平衡常数 $K^{\\ominus}$',
        defaultValue: '10',
        inputMode: 'decimal',
        showWhen: (_, mode) => mode === 'k2dg',
      },
      { key: 'tempK', labelLatex: '热力学温度 $T\\ /\\ \\mathrm{K}$', defaultValue: '298.15', inputMode: 'decimal' },
    ],
    compute(vals, { math, parseFinite, parsePos, rawNumToLatex, formatNumberLatex, formatNumber }, mode = 'dg2k') {
      const T = parsePos(vals.tempK);
      if (!T) return { ok: false, msg: '请输入大于 0 的热力学温度 T（单位 K）' };
      const tTex = rawNumToLatex(vals.tempK);
      if (mode === 'k2dg') {
        const K = parsePos(vals.kVal);
        if (!K) return { ok: false, msg: '请输入大于 0 的标准平衡常数 K⊖' };
        const dgKj = math.evaluate('(-R * T * log(K)) / 1000', { R: R_GAS, T, K });
        const kTex = rawNumToLatex(vals.kVal);
        return {
          ok: true,
          mainLatex: `$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = ${dgKj.toFixed(3)}\\ \\mathrm{kJ\\cdot mol^{-1}}$`,
          stepLatex: `$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -8.3145\\times 10^{-3}\\times ${tTex}\\times \\ln\\left(${kTex}\\right) = ${dgKj.toFixed(3)}\\ \\mathrm{kJ\\cdot mol^{-1}}$`,
          subLatex: `$T = ${tTex}\\ \\mathrm{K}$ 时，$K^{\\ominus} ${K > 1 ? '> 1 \\Rightarrow \\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} < 0$' : '< 1 \\Rightarrow \\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} > 0$'}$`,
          calcLatex: `-\\frac{8.3145\\times ${tTex}\\times \\ln\\left(${kTex}\\right)}{1000}`,
          demoLessonId: 'demo-keq',
        };
      }
      const dgKj = parseFinite(vals.dgKj);
      if (dgKj === null) return { ok: false, msg: '请输入标准摩尔吉布斯自由能变' };
      const K = math.evaluate('exp((-dgKj * 1000) / (R * T))', { dgKj, R: R_GAS, T });
      if (!Number.isFinite(K)) return { ok: false, msg: '数值超出浮点范围，请确认单位为 kJ·mol⁻¹' };
      const negDgJ = math.evaluate('-dgKj * 1000', { dgKj });
      return {
        ok: true,
        mainLatex: `$K^{\\ominus} = ${formatNumberLatex(K, 4)}$`,
        stepLatex: `$K^{\\ominus} = e^{\\frac{${formatNumber(negDgJ)}}{8.3145\\times ${tTex}}} = ${formatNumberLatex(K, 4)}$`,
        subLatex: `$T = ${tTex}\\ \\mathrm{K}$ 时，${dgKj < 0 ? '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} < 0 \\Rightarrow K^{\\ominus} > 1$（正向趋势大）' : dgKj > 0 ? '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} > 0 \\Rightarrow K^{\\ominus} < 1$' : '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = 0 \\Rightarrow K^{\\ominus} = 1$'}`,
        calcLatex: `e^{\\frac{${formatNumber(negDgJ)}}{8.3145\\times ${tTex}}}`,
        demoLessonId: 'demo-keq',
      };
    },
  },
  {
    id: 'ch2_isotherm',
    chapterId: 'ch2',
    shortLabel: '等温式 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}$',
    title: '化学反应等温式与方向判据',
    formulaLatex: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}} = \\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} + RT\\ln Q$',
    presets: [
      { label: '$Q = 0.01$（正向推动）', values: { dg0: '2.5', qVal: '0.01', tempK: '298.15' } },
      { label: '$Q = 100$（逆向推动）', values: { dg0: '-5.0', qVal: '100', tempK: '298.15' } },
    ],
    fields: [
      { key: 'dg0', labelLatex: '标准自由能变 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}\\ /\\ (\\mathrm{kJ\\cdot mol^{-1}})$', defaultValue: '2.5', inputMode: 'decimal' },
      { key: 'qVal', labelLatex: '反应商 $Q$', defaultValue: '0.01', inputMode: 'decimal' },
      { key: 'tempK', labelLatex: '热力学温度 $T\\ /\\ \\mathrm{K}$', defaultValue: '298.15', inputMode: 'decimal' },
    ],
    compute(vals, { math, parseFinite, parsePos, rawNumToLatex }) {
      const dg0 = parseFinite(vals.dg0);
      const Q = parsePos(vals.qVal);
      const T = parsePos(vals.tempK);
      if (dg0 === null || !Q || !T) return { ok: false, msg: '请输入有效 ΔrGm⊖、正数反应商 Q 与温度 T' };
      const rtLnQ = math.evaluate('(R * T * log(Q)) / 1000', { R: R_GAS, T, Q });
      const dg = math.evaluate('dg0 + rtLnQ', { dg0, rtLnQ });
      const dir = dg < 0 ? '正向自发进行（$Q < K^{\\ominus}$）' : dg > 0 ? '逆向自发进行（$Q > K^{\\ominus}$）' : '达到化学平衡（$Q = K^{\\ominus}$）';
      return {
        ok: true,
        mainLatex: `$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}} = ${dg.toFixed(3)}\\ \\mathrm{kJ\\cdot mol^{-1}}$`,
        stepLatex: `$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}} = ${rawNumToLatex(vals.dg0)} + 8.3145\\times 10^{-3}\\times ${rawNumToLatex(vals.tempK)}\\times \\ln\\left(${rawNumToLatex(vals.qVal)}\\right) = ${dg.toFixed(3)}\\ \\mathrm{kJ\\cdot mol^{-1}}$`,
        subLatex: `判据结论：${dir}`,
        calcLatex: `${rawNumToLatex(vals.dg0)}+8.3145\\times 10^{-3}\\times ${rawNumToLatex(vals.tempK)}\\times \\ln\\left(${rawNumToLatex(vals.qVal)}\\right)`,
      };
    },
  },
  {
    id: 'ch2_vant_hoff',
    chapterId: 'ch2',
    shortLabel: '范特霍夫方程',
    title: '温度对平衡常数的影响（范特霍夫方程）',
    formulaLatex: '$\\ln\\dfrac{K_2^{\\ominus}}{K_1^{\\ominus}} = -\\dfrac{\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}}{R}\\left(\\dfrac{1}{T_2} - \\dfrac{1}{T_1}\\right)$',
    presets: [
      { label: '吸热升温（$\\Delta H=+50\\ \\mathrm{kJ\\cdot mol^{-1}}$）', values: { k1: '1.0', dH: '50', t1: '298.15', t2: '350' } },
      { label: '放热升温（$\\Delta H=-40\\ \\mathrm{kJ\\cdot mol^{-1}}$）', values: { k1: '100', dH: '-40', t1: '298.15', t2: '350' } },
    ],
    fields: [
      { key: 'k1', labelLatex: '初始平衡常数 $K_1^{\\ominus}$', defaultValue: '1.0', inputMode: 'decimal' },
      { key: 'dH', labelLatex: '反应焓变 $\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}\\ /\\ (\\mathrm{kJ\\cdot mol^{-1}})$', defaultValue: '50', inputMode: 'decimal' },
      { key: 't1', labelLatex: '初始温度 $T_1\\ /\\ \\mathrm{K}$', defaultValue: '298.15', inputMode: 'decimal' },
      { key: 't2', labelLatex: '目标温度 $T_2\\ /\\ \\mathrm{K}$', defaultValue: '350', inputMode: 'decimal' },
    ],
    compute(vals, { math, parsePos, parseFinite, rawNumToLatex, formatNumberLatex }) {
      const k1 = parsePos(vals.k1);
      const dH = parseFinite(vals.dH);
      const t1 = parsePos(vals.t1);
      const t2 = parsePos(vals.t2);
      if (!k1 || dH === null || !t1 || !t2) return { ok: false, msg: '请输入正数 K₁⊖、有效 ΔrHm⊖ 与正温度 T₁, T₂' };
      const ratio = math.evaluate('exp((-dH * 1000 / R) * (1 / t2 - 1 / t1))', { dH, R: R_GAS, t1, t2 });
      const k2 = math.evaluate('k1 * ratio', { k1, ratio });
      return {
        ok: true,
        mainLatex: `$K_2^{\\ominus} = ${formatNumberLatex(k2, 4)}$`,
        stepLatex: `$K_2^{\\ominus} = ${rawNumToLatex(vals.k1)}\\cdot e^{-\\frac{${wrapNeg(rawNumToLatex(vals.dH))}\\times 10^3}{8.3145}\\left(\\frac{1}{${rawNumToLatex(vals.t2)}}-\\frac{1}{${rawNumToLatex(vals.t1)}}\\right)} = ${formatNumberLatex(k2, 4)}$`,
        subLatex: `$\\text{比值}\\ \\dfrac{K_2^{\\ominus}}{K_1^{\\ominus}} = ${formatNumberLatex(ratio, 3)}$（${ratio > 1 ? '平衡正向移动' : ratio < 1 ? '平衡逆向移动' : '平衡不移动'}）`,
        calcLatex: `${rawNumToLatex(vals.k1)}\\times e^{-\\frac{${wrapNeg(rawNumToLatex(vals.dH))}\\times 10^{3}}{8.3145}\\left(\\frac{1}{${rawNumToLatex(vals.t2)}}-\\frac{1}{${rawNumToLatex(vals.t1)}}\\right)}`,
      };
    },
  },
  {
    id: 'ch2_arrhenius',
    chapterId: 'ch2',
    shortLabel: '阿伦尼乌斯方程',
    title: '温度对反应速率常数的影响（阿伦尼乌斯方程）',
    formulaLatex: '$\\ln\\dfrac{k_2}{k_1} = \\dfrac{E_{\\mathrm{a}}}{R}\\left(\\dfrac{1}{T_1} - \\dfrac{1}{T_2}\\right)$',
    presets: [
      { label: '$E_{\\mathrm{a}}=52\\ \\mathrm{kJ\\cdot mol^{-1}}$ 升温 $20\\ \\mathrm{K}$', values: { k1: '1.0', ea: '52', t1: '298.15', t2: '318.15' } },
      { label: '$E_{\\mathrm{a}}=80\\ \\mathrm{kJ\\cdot mol^{-1}}$ 升温 $10\\ \\mathrm{K}$', values: { k1: '0.02', ea: '80', t1: '300', t2: '310' } },
    ],
    fields: [
      { key: 'k1', labelLatex: '初始速率常数 $k_1$', defaultValue: '1.0', inputMode: 'decimal' },
      { key: 'ea', labelLatex: '活化能 $E_{\\mathrm{a}}\\ /\\ (\\mathrm{kJ\\cdot mol^{-1}})$', defaultValue: '52', inputMode: 'decimal' },
      { key: 't1', labelLatex: '初始温度 $T_1\\ /\\ \\mathrm{K}$', defaultValue: '298.15', inputMode: 'decimal' },
      { key: 't2', labelLatex: '目标温度 $T_2\\ /\\ \\mathrm{K}$', defaultValue: '318.15', inputMode: 'decimal' },
    ],
    compute(vals, { math, parsePos, parseFinite, rawNumToLatex, formatNumberLatex }) {
      const k1 = parsePos(vals.k1);
      const ea = parseFinite(vals.ea);
      const t1 = parsePos(vals.t1);
      const t2 = parsePos(vals.t2);
      if (!k1 || ea === null || !t1 || !t2) return { ok: false, msg: '请输入正数 k₁、活化能 Ea 与正温度 T₁, T₂' };
      const ratio = math.evaluate('exp((ea * 1000 / R) * (1 / t1 - 1 / t2))', { ea, R: R_GAS, t1, t2 });
      const k2 = math.evaluate('k1 * ratio', { k1, ratio });
      return {
        ok: true,
        mainLatex: `$k_2 = ${formatNumberLatex(k2, 4)}$`,
        stepLatex: `$k_2 = ${rawNumToLatex(vals.k1)}\\cdot e^{\\frac{${rawNumToLatex(vals.ea)}\\times 10^3}{8.3145}\\left(\\frac{1}{${rawNumToLatex(vals.t1)}}-\\frac{1}{${rawNumToLatex(vals.t2)}}\\right)} = ${formatNumberLatex(k2, 4)}$`,
        subLatex: `$\\text{速率倍数}\\ \\dfrac{k_2}{k_1} = ${formatNumberLatex(ratio, 3)}\\ \\text{倍}\\quad (R = 8.3145\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}})$`,
        calcLatex: `${rawNumToLatex(vals.k1)}\\times e^{\\frac{${rawNumToLatex(vals.ea)}\\times 10^{3}}{8.3145}\\left(\\frac{1}{${rawNumToLatex(vals.t1)}}-\\frac{1}{${rawNumToLatex(vals.t2)}}\\right)}`,
        demoLessonId: 'demo-keq',
      };
    },
  },
  {
    id: 'ch2_first_order',
    chapterId: 'ch2',
    shortLabel: '一级反应与半衰期 $t_{1/2}$',
    title: '一级反应浓度衰减与半衰期',
    formulaLatex: '$c_t = c_0\\,e^{-kt},\\quad t_{1/2} = \\dfrac{\\ln 2}{k}$',
    presets: [
      { label: '$\\ce{H2O2}$ 分解（$k=0.02\\ \\mathrm{min^{-1}}$）', values: { c0: '0.50', kVal: '0.02', time: '60' } },
      { label: '$\\ce{N2O5}$ 分解（$k=0.0048\\ \\mathrm{s^{-1}}$）', values: { c0: '1.00', kVal: '0.0048', time: '200' } },
    ],
    fields: [
      { key: 'c0', labelLatex: '初始浓度 $c_0\\ /\\ (\\mathrm{mol\\cdot L^{-1}})$', defaultValue: '0.50', inputMode: 'decimal' },
      { key: 'kVal', labelLatex: '一级速率常数 $k\\ /\\ \\mathrm{time^{-1}}$', defaultValue: '0.02', inputMode: 'decimal' },
      { key: 'time', labelLatex: '反应时间 $t$', defaultValue: '60', inputMode: 'decimal' },
    ],
    compute(vals, { math, parsePos, parseFinite, rawNumToLatex, formatNumberLatex }) {
      const c0 = parsePos(vals.c0);
      const k = parsePos(vals.kVal);
      const t = parseFinite(vals.time);
      if (!c0 || !k || t === null || t < 0) return { ok: false, msg: '请输入正数 c₀、k 与非负时间 t' };
      const ct = math.evaluate('c0 * exp(-k * t)', { c0, k, t });
      const tHalf = math.evaluate('log(2) / k', { k });
      const pct = math.evaluate('(1 - ct / c0) * 100', { ct, c0 });
      return {
        ok: true,
        mainLatex: `$c_t = ${formatNumberLatex(ct, 4)}\\ \\mathrm{mol\\cdot L^{-1}}$`,
        stepLatex: `$c_t = ${rawNumToLatex(vals.c0)}\\cdot e^{-${rawNumToLatex(vals.kVal)}\\times ${rawNumToLatex(vals.time)}} = ${formatNumberLatex(ct, 4)}\\ \\mathrm{mol\\cdot L^{-1}}$`,
        subLatex: `$\\text{半衰期}\\ t_{1/2} = \\dfrac{\\ln 2}{${rawNumToLatex(vals.kVal)}} = ${formatNumberLatex(tHalf, 4)},\\ \\text{转化率}\\ ${pct.toFixed(1)}\\%$`,
        calcLatex: `${rawNumToLatex(vals.c0)}\\times e^{-${rawNumToLatex(vals.kVal)}\\times ${rawNumToLatex(vals.time)}}`,
      };
    },
  },

  // =========================================================================
  // 第 3 章 水溶液化学（6 个）
  // =========================================================================
  {
    id: 'ch3_ph_acid',
    chapterId: 'ch3',
    shortLabel: '酸溶液 $\\mathrm{pH}$ 计算',
    title: '强酸与一元弱酸 $\\mathrm{pH}$ 计算',
    formulaLatex: '$\\mathrm{pH} = -\\lg\\,c(\\ce{H^+})\\quad (25\\ ^\\circ\\mathrm{C})$',
    formulaByMode: {
      strong: '$\\mathrm{pH} = -\\lg\\,c(\\ce{H^+})\\quad (25\\ ^\\circ\\mathrm{C})$',
      weak: '$c(\\ce{H^+}) = \\dfrac{-K_{\\mathrm{a}}^{\\ominus}+\\sqrt{(K_{\\mathrm{a}}^{\\ominus})^2+4K_{\\mathrm{a}}^{\\ominus}c}}{2},\\quad \\mathrm{pH} = -\\lg\\,c(\\ce{H^+})$',
    },
    modes: [
      { id: 'strong', labelLatex: '强酸求 $\\mathrm{pH}$' },
      { id: 'weak', labelLatex: '一元弱酸（$K_{\\mathrm{a}}^{\\ominus},\\, c$）' },
    ],
    defaultMode: 'strong',
    presets: [
      { label: '$0.01\\ \\mathrm{mol\\cdot L^{-1}}\\ \\ce{HCl}$', mode: 'strong', values: { phConc: '0.01' } },
      { label: '$0.1\\ \\mathrm{mol\\cdot L^{-1}}$ 醋酸', mode: 'weak', values: { phConc: '0.1', phKa: '1.76e-5' } },
    ],
    fields: [
      { key: 'phConc', labelLatex: '酸浓度 $c\\ /\\ (\\mathrm{mol\\cdot L^{-1}})$', defaultValue: '0.01', inputMode: 'decimal' },
      {
        key: 'phKa',
        labelLatex: '酸电离常数 $K_{\\mathrm{a}}^{\\ominus}\\ (25\\ ^\\circ\\mathrm{C})$',
        defaultValue: '1.76e-5',
        inputMode: 'decimal',
        showWhen: (_, mode) => mode === 'weak',
      },
    ],
    compute(vals, { math, parsePos, rawNumToLatex, formatNumberLatex }, mode = 'strong') {
      const c = parsePos(vals.phConc);
      if (!c) return { ok: false, msg: '请输入大于 0 的浓度数值（支持如 0.01 或 1.0e-3）' };
      const cTex = rawNumToLatex(vals.phConc);
      if (mode !== 'weak') {
        const ph = math.evaluate('-log10(c)', { c });
        const poh = math.evaluate('14 - ph', { ph });
        return {
          ok: true,
          mainLatex: `$\\mathrm{pH} = ${ph.toFixed(3)}$`,
          stepLatex: `$\\mathrm{pH} = -\\lg\\,c(\\ce{H^+}) = -\\lg\\left(${cTex}\\right) = ${ph.toFixed(3)}$`,
          subLatex: `$\\mathrm{pOH} = ${poh.toFixed(3)}\\quad (25\\ ^\\circ\\mathrm{C},\\ c(\\ce{H^+}) = ${cTex}\\ \\mathrm{mol\\cdot L^{-1}})$`,
          calcLatex: `-\\log\\left(${cTex}\\right)`,
          demoLessonId: 'demo-ph',
        };
      }
      const ka = parsePos(vals.phKa);
      if (!ka) return { ok: false, msg: '请输入大于 0 的酸电离常数 Ka⊖（如 1.76e-5）' };
      const kaTex = rawNumToLatex(vals.phKa);
      const h = math.evaluate('(-ka + sqrt(ka^2 + 4 * ka * c)) / 2', { ka, c });
      const ph = math.evaluate('-log10(h)', { h });
      const approxPh = math.evaluate('-log10(sqrt(ka * c))', { ka, c });
      const alphaPct = math.evaluate('(h / c) * 100', { h, c });
      return {
        ok: true,
        mainLatex: `$\\mathrm{pH} = ${ph.toFixed(3)}$`,
        stepLatex: `$c(\\ce{H^+}) = \\dfrac{-${kaTex}+\\sqrt{(${kaTex})^2+4\\times ${kaTex}\\times ${cTex}}}{2} = ${formatNumberLatex(h, 3)}\\ \\mathrm{mol\\cdot L^{-1}},\\ \\mathrm{pH} = -\\lg\\left(${formatNumberLatex(h, 3)}\\right) = ${ph.toFixed(3)}$`,
        subLatex: `$\\text{最简近似}\\ \\mathrm{pH} \\approx ${approxPh.toFixed(3)},\\ \\text{解离度}\\ \\alpha = ${alphaPct.toFixed(2)}\\%$`,
        calcLatex: `-\\log\\left(\\sqrt{${kaTex}\\times ${cTex}}\\right)`,
        demoLessonId: 'demo-mixed',
      };
    },
  },
  {
    id: 'ch3_ph_base',
    chapterId: 'ch3',
    shortLabel: '碱溶液 $\\mathrm{pH}/\\mathrm{pOH}$',
    title: '强碱与一元弱碱 $\\mathrm{pH}$ 计算',
    formulaLatex: '$\\mathrm{pOH} = -\\lg\\,c(\\ce{OH^-}),\\quad \\mathrm{pH} = 14.00 - \\mathrm{pOH}\\ (25\\ ^\\circ\\mathrm{C})$',
    modes: [
      { id: 'weak', labelLatex: '一元弱碱（$K_{\\mathrm{b}}^{\\ominus},\\, c$）' },
      { id: 'strong', labelLatex: '强碱求 $\\mathrm{pH}$' },
    ],
    defaultMode: 'weak',
    presets: [
      { label: '$0.1\\ \\mathrm{mol\\cdot L^{-1}}$ 氨水', mode: 'weak', values: { baseC: '0.1', baseKb: '1.77e-5' } },
      { label: '$0.01\\ \\mathrm{mol\\cdot L^{-1}}\\ \\ce{NaOH}$', mode: 'strong', values: { baseC: '0.01' } },
    ],
    fields: [
      { key: 'baseC', labelLatex: '碱浓度 $c\\ /\\ (\\mathrm{mol\\cdot L^{-1}})$', defaultValue: '0.1', inputMode: 'decimal' },
      {
        key: 'baseKb',
        labelLatex: '碱电离常数 $K_{\\mathrm{b}}^{\\ominus}\\ (25\\ ^\\circ\\mathrm{C})$',
        defaultValue: '1.77e-5',
        inputMode: 'decimal',
        showWhen: (_, mode) => mode !== 'strong',
      },
    ],
    compute(vals, { math, parsePos, rawNumToLatex, formatNumberLatex }, mode = 'weak') {
      const c = parsePos(vals.baseC);
      if (!c) return { ok: false, msg: '请输入大于 0 的碱浓度' };
      const cTex = rawNumToLatex(vals.baseC);
      if (mode === 'strong') {
        const poh = math.evaluate('-log10(c)', { c });
        const ph = math.evaluate('14 - poh', { poh });
        return {
          ok: true,
          mainLatex: `$\\mathrm{pH} = ${ph.toFixed(3)}$`,
          stepLatex: `$\\mathrm{pOH} = -\\lg\\left(${cTex}\\right) = ${poh.toFixed(3)},\\quad \\mathrm{pH} = 14.000 - ${poh.toFixed(3)} = ${ph.toFixed(3)}$`,
          subLatex: `$c(\\ce{OH^-}) = ${cTex}\\ \\mathrm{mol\\cdot L^{-1}}\\ (25\\ ^\\circ\\mathrm{C})$`,
          calcLatex: `14+\\log\\left(${cTex}\\right)`,
        };
      }
      const kb = parsePos(vals.baseKb);
      if (!kb) return { ok: false, msg: '请输入大于 0 的碱电离常数 Kb⊖' };
      const kbTex = rawNumToLatex(vals.baseKb);
      const oh = math.evaluate('(-kb + sqrt(kb^2 + 4 * kb * c)) / 2', { kb, c });
      const poh = math.evaluate('-log10(oh)', { oh });
      const ph = math.evaluate('14 - poh', { poh });
      return {
        ok: true,
        mainLatex: `$\\mathrm{pH} = ${ph.toFixed(3)}$`,
        stepLatex: `$c(\\ce{OH^-}) = ${formatNumberLatex(oh, 3)}\\ \\mathrm{mol\\cdot L^{-1}},\\ \\mathrm{pOH} = ${poh.toFixed(3)},\\ \\mathrm{pH} = 14 - ${poh.toFixed(3)} = ${ph.toFixed(3)}$`,
        subLatex: `$\\text{弱碱近似}\\ c(\\ce{OH^-}) \\approx \\sqrt{K_{\\mathrm{b}}^{\\ominus}c} = \\sqrt{${kbTex}\\times ${cTex}}$`,
        calcLatex: `14+\\log\\left(\\sqrt{${kbTex}\\times ${cTex}}\\right)`,
      };
    },
  },
  {
    id: 'ch3_buffer',
    chapterId: 'ch3',
    shortLabel: '缓冲溶液 $\\mathrm{pH}$',
    title: '缓冲溶液 $\\mathrm{pH}$（亨德森方程）',
    formulaLatex: '$\\mathrm{pH} = \\mathrm{p}K_{\\mathrm{a}}^{\\ominus} + \\lg\\dfrac{c(\\ce{A^-})}{c(\\ce{HA})}$',
    presets: [
      { label: '$\\ce{HAc-NaAc}$ 缓冲液', values: { kaVal: '1.76e-5', cSalt: '0.15', cAcid: '0.10' } },
      { label: '$\\ce{NH3-NH4Cl}$（$\\ce{NH4^+}$ $K_{\\mathrm{a}}^{\\ominus}$）', values: { kaVal: '5.65e-10', cSalt: '0.20', cAcid: '0.10' } },
    ],
    fields: [
      { key: 'kaVal', labelLatex: '共轭酸 $K_{\\mathrm{a}}^{\\ominus}$', defaultValue: '1.76e-5', inputMode: 'decimal' },
      { key: 'cSalt', labelLatex: '共轭碱浓度 $c(\\ce{A^-})\\ /\\ (\\mathrm{mol\\cdot L^{-1}})$', defaultValue: '0.15', inputMode: 'decimal' },
      { key: 'cAcid', labelLatex: '弱酸浓度 $c(\\ce{HA})\\ /\\ (\\mathrm{mol\\cdot L^{-1}})$', defaultValue: '0.10', inputMode: 'decimal' },
    ],
    compute(vals, { math, parsePos, rawNumToLatex }) {
      const ka = parsePos(vals.kaVal);
      const cSalt = parsePos(vals.cSalt);
      const cAcid = parsePos(vals.cAcid);
      if (!ka || !cSalt || !cAcid) return { ok: false, msg: '请输入大于 0 的 Ka⊖、共轭碱与弱酸浓度' };
      const pka = math.evaluate('-log10(ka)', { ka });
      const lgRatio = math.evaluate('log10(cSalt / cAcid)', { cSalt, cAcid });
      const ph = math.evaluate('pka + lgRatio', { pka, lgRatio });
      return {
        ok: true,
        mainLatex: `$\\mathrm{pH} = ${ph.toFixed(3)}$`,
        stepLatex: `$\\mathrm{pH} = -\\lg\\left(${rawNumToLatex(vals.kaVal)}\\right) + \\lg\\dfrac{${rawNumToLatex(vals.cSalt)}}{${rawNumToLatex(vals.cAcid)}} = ${pka.toFixed(3)} ${fmtSigned(lgRatio, 3)} = ${ph.toFixed(3)}$`,
        subLatex: `$\\mathrm{p}K_{\\mathrm{a}}^{\\ominus} = ${pka.toFixed(3)},\\ \\text{有效缓冲范围}\\ [${(pka - 1).toFixed(2)},\\ ${(pka + 1).toFixed(2)}]$`,
        calcLatex: `-\\log\\left(${rawNumToLatex(vals.kaVal)}\\right)+\\log\\left(\\frac{${rawNumToLatex(vals.cSalt)}}{${rawNumToLatex(vals.cAcid)}}\\right)`,
      };
    },
  },
  {
    id: 'ch3_colligative',
    chapterId: 'ch3',
    shortLabel: '依数性 $\\Delta T_{\\mathrm{f}}/\\Delta T_{\\mathrm{b}}$',
    title: '稀溶液凝固点降低与沸点升高',
    formulaLatex: '$\\Delta T_{\\mathrm{f}} = i\\,K_{\\mathrm{f}}\\,b_{\\mathrm{B}},\\quad \\Delta T_{\\mathrm{b}} = i\\,K_{\\mathrm{b}}\\,b_{\\mathrm{B}}$',
    modes: [
      { id: 'freeze', labelLatex: '凝固点降低 $\\Delta T_{\\mathrm{f}}$' },
      { id: 'boil', labelLatex: '沸点升高 $\\Delta T_{\\mathrm{b}}$' },
    ],
    defaultMode: 'freeze',
    presets: [
      { label: '水 + 乙二醇（$b=1.5\\ \\mathrm{mol\\cdot kg^{-1}}$）', mode: 'freeze', values: { iFac: '1', kConst: '1.86', molality: '1.5' } },
      { label: '水 + $\\ce{NaCl}$（$i=2,\\ b=0.5$）', mode: 'boil', values: { iFac: '2', kConst: '0.512', molality: '0.5' } },
    ],
    fields: [
      { key: 'iFac', labelLatex: '范特霍夫因子 $i$（非电解质填 1）', defaultValue: '1', inputMode: 'decimal' },
      { key: 'kConst', labelLatex: '溶剂常数 $K_{\\mathrm{f}}$ 或 $K_{\\mathrm{b}}\\ /\\ (\\mathrm{K\\cdot kg\\cdot mol^{-1}})$', defaultValue: '1.86', inputMode: 'decimal' },
      { key: 'molality', labelLatex: '质量摩尔浓度 $b_{\\mathrm{B}}\\ /\\ (\\mathrm{mol\\cdot kg^{-1}})$', defaultValue: '1.5', inputMode: 'decimal' },
    ],
    compute(vals, { math, parsePos, rawNumToLatex }, mode = 'freeze') {
      const iFac = parsePos(vals.iFac);
      const kC = parsePos(vals.kConst);
      const b = parsePos(vals.molality);
      if (!iFac || !kC || !b) return { ok: false, msg: '请输入大于 0 的因子 i、常数 K 与质量摩尔浓度' };
      const dT = math.evaluate('iFac * kC * b', { iFac, kC, b });
      if (mode === 'boil') {
        const tb = math.evaluate('100 + dT', { dT });
        return {
          ok: true,
          mainLatex: `$\\Delta T_{\\mathrm{b}} = ${dT.toFixed(3)}\\ \\mathrm{K}$`,
          stepLatex: `$\\Delta T_{\\mathrm{b}} = ${rawNumToLatex(vals.iFac)}\\times ${rawNumToLatex(vals.kConst)}\\times ${rawNumToLatex(vals.molality)} = ${dT.toFixed(3)}\\ \\mathrm{K}$`,
          subLatex: `水溶液常压沸点 $T_{\\mathrm{b}} = 100 + ${dT.toFixed(3)} = ${tb.toFixed(3)}\\ ^\\circ\\mathrm{C}$（水 $K_{\\mathrm{b}}=0.512$）`,
          calcLatex: `${rawNumToLatex(vals.iFac)}\\times ${rawNumToLatex(vals.kConst)}\\times ${rawNumToLatex(vals.molality)}`,
        };
      }
      const tf = math.evaluate('0 - dT', { dT });
      return {
        ok: true,
        mainLatex: `$\\Delta T_{\\mathrm{f}} = ${dT.toFixed(3)}\\ \\mathrm{K}$`,
        stepLatex: `$\\Delta T_{\\mathrm{f}} = ${rawNumToLatex(vals.iFac)}\\times ${rawNumToLatex(vals.kConst)}\\times ${rawNumToLatex(vals.molality)} = ${dT.toFixed(3)}\\ \\mathrm{K}$`,
        subLatex: `水溶液常压凝固点 $T_{\\mathrm{f}} = ${tf.toFixed(3)}\\ ^\\circ\\mathrm{C}$（水 $K_{\\mathrm{f}}=1.86$）`,
        calcLatex: `${rawNumToLatex(vals.iFac)}\\times ${rawNumToLatex(vals.kConst)}\\times ${rawNumToLatex(vals.molality)}`,
      };
    },
  },
  {
    id: 'ch3_osmotic',
    chapterId: 'ch3',
    shortLabel: '稀溶液渗透压 $\\Pi$',
    title: '稀溶液渗透压计算',
    formulaLatex: '$\\Pi = i\\,c\\,R\\,T\\quad (R = 8.3145\\ \\mathrm{kPa\\cdot L\\cdot mol^{-1}\\cdot K^{-1}})$',
    presets: [
      { label: '生理盐水 $0.154\\ \\mathrm{mol\\cdot L^{-1}}\\ \\ce{NaCl}$', values: { iFac: '2', conc: '0.154', tempK: '310.15' } },
      { label: '$0.10\\ \\mathrm{mol\\cdot L^{-1}}$ 葡萄糖（$25\\ ^\\circ\\mathrm{C}$）', values: { iFac: '1', conc: '0.10', tempK: '298.15' } },
    ],
    fields: [
      { key: 'iFac', labelLatex: '粒子数因子 $i$', defaultValue: '2', inputMode: 'decimal' },
      { key: 'conc', labelLatex: '物质的量浓度 $c\\ /\\ (\\mathrm{mol\\cdot L^{-1}})$', defaultValue: '0.154', inputMode: 'decimal' },
      { key: 'tempK', labelLatex: '热力学温度 $T\\ /\\ \\mathrm{K}$', defaultValue: '310.15', inputMode: 'decimal' },
    ],
    compute(vals, { math, parsePos, rawNumToLatex }) {
      const iFac = parsePos(vals.iFac);
      const c = parsePos(vals.conc);
      const T = parsePos(vals.tempK);
      if (!iFac || !c || !T) return { ok: false, msg: '请输入大于 0 的粒子因子、浓度与温度' };
      const piKpa = math.evaluate('iFac * c * R * T', { iFac, c, R: R_GAS, T });
      const piAtm = math.evaluate('piKpa / 101.325', { piKpa });
      return {
        ok: true,
        mainLatex: `$\\Pi = ${piKpa.toFixed(2)}\\ \\mathrm{kPa}$`,
        stepLatex: `$\\Pi = ${rawNumToLatex(vals.iFac)}\\times ${rawNumToLatex(vals.conc)}\\times 8.3145\\times ${rawNumToLatex(vals.tempK)} = ${piKpa.toFixed(2)}\\ \\mathrm{kPa}$`,
        subLatex: `$\\text{约合}\\ ${piAtm.toFixed(3)}\\ \\mathrm{atm}\\quad (1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa})$`,
        calcLatex: `${rawNumToLatex(vals.iFac)}\\times ${rawNumToLatex(vals.conc)}\\times 8.3145\\times ${rawNumToLatex(vals.tempK)}`,
      };
    },
  },
  {
    id: 'ch3_ksp',
    chapterId: 'ch3',
    shortLabel: '溶度积 $K_{\\mathrm{sp}}^{\\ominus}$ 与溶解度',
    title: '溶度积与摩尔溶解度换算',
    formulaLatex: '$\\ce{AB}: s = \\sqrt{K_{\\mathrm{sp}}^{\\ominus}};\\quad \\ce{AB_2}/\\ce{A_2B}: s = \\sqrt[3]{\\dfrac{K_{\\mathrm{sp}}^{\\ominus}}{4}};\\quad \\ce{AB_3}: s = \\sqrt[4]{\\dfrac{K_{\\mathrm{sp}}^{\\ominus}}{27}}$',
    modes: [
      { id: 'AB', labelLatex: '$\\ce{AB}$ 型' },
      { id: 'AB2', labelLatex: '$\\ce{AB_2}/\\ce{A_2B}$ 型' },
      { id: 'AB3', labelLatex: '$\\ce{AB_3}$ 型' },
    ],
    defaultMode: 'AB',
    presets: [
      { label: '$\\ce{AgCl}$ ($K_{\\mathrm{sp}}^{\\ominus}=1.77\\times 10^{-10}$)', mode: 'AB', values: { ksp: '1.77e-10' } },
      { label: '$\\ce{Ag2CrO4}$ ($1.12\\times 10^{-12}$)', mode: 'AB2', values: { ksp: '1.12e-12' } },
    ],
    fields: [
      { key: 'ksp', labelLatex: '溶度积常数 $K_{\\mathrm{sp}}^{\\ominus}$', defaultValue: '1.77e-10', inputMode: 'decimal' },
    ],
    compute(vals, { math, parsePos, rawNumToLatex, formatNumberLatex }, mode = 'AB') {
      const ksp = parsePos(vals.ksp);
      if (!ksp) return { ok: false, msg: '请输入大于 0 的溶度积常数 Ksp⊖（如 1.77e-10）' };
      const kspTex = rawNumToLatex(vals.ksp);
      if (mode === 'AB2') {
        const s = math.evaluate('(ksp / 4) ^ (1 / 3)', { ksp });
        return {
          ok: true,
          mainLatex: `$s = ${formatNumberLatex(s, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$`,
          stepLatex: `$s = \\sqrt[3]{\\dfrac{${kspTex}}{4}} = ${formatNumberLatex(s, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$`,
          subLatex: `$\\text{平衡离子浓度}\\ c(\\text{单价}) = 2s = ${formatNumberLatex(2 * s, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$`,
          calcLatex: `\\left(\\frac{${kspTex}}{4}\\right)^{\\frac{1}{3}}`,
        };
      }
      if (mode === 'AB3') {
        const s = math.evaluate('(ksp / 27) ^ (1 / 4)', { ksp });
        return {
          ok: true,
          mainLatex: `$s = ${formatNumberLatex(s, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$`,
          stepLatex: `$s = \\sqrt[4]{\\dfrac{${kspTex}}{27}} = ${formatNumberLatex(s, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$`,
          subLatex: `$\\text{平衡三倍离子浓度}\\ 3s = ${formatNumberLatex(3 * s, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$`,
          calcLatex: `\\left(\\frac{${kspTex}}{27}\\right)^{\\frac{1}{4}}`,
        };
      }
      const s = math.evaluate('sqrt(ksp)', { ksp });
      return {
        ok: true,
        mainLatex: `$s = ${formatNumberLatex(s, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$`,
        stepLatex: `$s = \\sqrt{K_{\\mathrm{sp}}^{\\ominus}} = \\sqrt{${kspTex}} = ${formatNumberLatex(s, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$`,
        subLatex: `$\\ce{AB}$ 型难溶盐在纯水中的饱和溶解度（$25\\ ^\\circ\\mathrm{C}$）`,
        calcLatex: `\\sqrt{${kspTex}}`,
      };
    },
  },

  // =========================================================================
  // 第 4 章 电化学与金属腐蚀（6 个）
  // =========================================================================
  {
    id: 'ch4_nernst_elec',
    chapterId: 'ch4',
    shortLabel: '能斯特方程（电极）',
    title: '电极电势能斯特方程',
    formulaLatex: '$E = E^{\\ominus} + \\dfrac{0.0592}{z}\\lg\\dfrac{c(\\text{Ox})}{c(\\text{Red})}\\quad (25\\ ^\\circ\\mathrm{C})$',
    presets: [
      { label: '$\\ce{Fe^3+/Fe^2+}$（$E^{\\ominus}=0.771\\ \\mathrm{V}$）', values: { e0: '0.771', zNum: '1', oxC: '1.0', redC: '0.1' } },
      { label: '$\\ce{Cu^2+/Cu}$（$E^{\\ominus}=0.3419\\ \\mathrm{V}$）', values: { e0: '0.3419', zNum: '2', oxC: '0.01', redC: '1.0' } },
    ],
    fields: [
      { key: 'e0', labelLatex: '标准电极电势 $E^{\\ominus}\\ /\\ \\mathrm{V}$', defaultValue: '0.771', inputMode: 'decimal' },
      { key: 'zNum', labelLatex: '转移电子数 $z$', defaultValue: '1', inputMode: 'numeric' },
      { key: 'oxC', labelLatex: '氧化态浓度 $c(\\text{Ox})\\ /\\ (\\mathrm{mol\\cdot L^{-1}})$', defaultValue: '1.0', inputMode: 'decimal' },
      { key: 'redC', labelLatex: '还原态浓度 $c(\\text{Red})\\ /\\ (\\mathrm{mol\\cdot L^{-1}})$', defaultValue: '0.1', inputMode: 'decimal' },
    ],
    compute(vals, { math, parseFinite, parsePos, rawNumToLatex }) {
      const e0 = parseFinite(vals.e0);
      const z = parsePos(vals.zNum);
      const ox = parsePos(vals.oxC);
      const red = parsePos(vals.redC);
      if (e0 === null || !z || !ox || !red) {
        return { ok: false, msg: '请确保 E⊖ 为实数，且 z > 0、氧化态与还原态浓度均 > 0' };
      }
      const lgPart = math.evaluate('log10(ox / red)', { ox, red });
      const shift = math.evaluate('(NERNST_298 / z) * lgPart', { NERNST_298, z, lgPart });
      const E = math.evaluate('e0 + shift', { e0, shift });
      return {
        ok: true,
        mainLatex: `$E = ${E.toFixed(4)}\\ \\mathrm{V}$`,
        stepLatex: `$\\begin{aligned}E &= ${rawNumToLatex(vals.e0)} + \\dfrac{0.0592}{${rawNumToLatex(vals.zNum)}}\\lg\\dfrac{${rawNumToLatex(vals.oxC)}}{${rawNumToLatex(vals.redC)}} \\\\ &= ${rawNumToLatex(vals.e0)} ${fmtSigned(shift, 4)} = ${E.toFixed(4)}\\ \\mathrm{V}\\end{aligned}$`,
        subLatex: `$25\\ ^\\circ\\mathrm{C}\\ (298.15\\ \\mathrm{K})$ 下相对标准电极电势偏移 $\\Delta E = ${fmtSigned(shift, 4)}\\ \\mathrm{V}$`,
        calcLatex: `${rawNumToLatex(vals.e0)}+\\frac{0.0592}{${rawNumToLatex(vals.zNum)}}\\log\\left(\\frac{${rawNumToLatex(vals.oxC)}}{${rawNumToLatex(vals.redC)}}\\right)`,
        demoLessonId: 'demo-nernst',
      };
    },
  },
  {
    id: 'ch4_nernst_cell',
    chapterId: 'ch4',
    shortLabel: '电池电动势能斯特方程',
    title: '非标准态原电池电动势',
    formulaLatex: '$E = E^{\\ominus} - \\dfrac{0.0592}{z}\\lg Q\\quad (25\\ ^\\circ\\mathrm{C})$',
    presets: [
      { label: '铜锌原电池（$Q=0.01$）', values: { e0Cell: '1.1037', zNum: '2', qVal: '0.01' } },
      { label: '铜银原电池（$Q=10$）', values: { e0Cell: '0.4577', zNum: '2', qVal: '10' } },
    ],
    fields: [
      { key: 'e0Cell', labelLatex: '标准电动势 $E^{\\ominus}\\ /\\ \\mathrm{V}$', defaultValue: '1.1037', inputMode: 'decimal' },
      { key: 'zNum', labelLatex: '电池反应转移电子数 $z$', defaultValue: '2', inputMode: 'numeric' },
      { key: 'qVal', labelLatex: '电池反应商 $Q$', defaultValue: '0.01', inputMode: 'decimal' },
    ],
    compute(vals, { math, parseFinite, parsePos, rawNumToLatex }) {
      const e0 = parseFinite(vals.e0Cell);
      const z = parsePos(vals.zNum);
      const Q = parsePos(vals.qVal);
      if (e0 === null || !z || !Q) return { ok: false, msg: '请输入有效标准电动势、正电子数 z 与正反应商 Q' };
      const corr = math.evaluate('(NERNST_298 / z) * log10(Q)', { NERNST_298, z, Q });
      const E = math.evaluate('e0 - corr', { e0, corr });
      return {
        ok: true,
        mainLatex: `$E = ${E.toFixed(4)}\\ \\mathrm{V}$`,
        stepLatex: `$E = ${rawNumToLatex(vals.e0Cell)} - \\dfrac{0.0592}{${rawNumToLatex(vals.zNum)}}\\lg\\left(${rawNumToLatex(vals.qVal)}\\right) = ${E.toFixed(4)}\\ \\mathrm{V}$`,
        subLatex: `电动势${E > 0 ? ' $> 0$，电池正向放电自发' : E < 0 ? ' $< 0$，反应逆向自发' : ' $= 0$，达到平衡'}`,
        calcLatex: `${rawNumToLatex(vals.e0Cell)}-\\frac{0.0592}{${rawNumToLatex(vals.zNum)}}\\log\\left(${rawNumToLatex(vals.qVal)}\\right)`,
      };
    },
  },
  {
    id: 'ch4_emf',
    chapterId: 'ch4',
    shortLabel: '原电池标准电动势 $E^{\\ominus}$',
    title: '原电池标准电动势计算',
    formulaLatex: '$E^{\\ominus} = E_{+}^{\\ominus}(\\text{正极}) - E_{-}^{\\ominus}(\\text{负极})$',
    presets: [
      { label: '$\\ce{Cu-Zn}$ 丹尼尔电池', values: { ePos: '0.3419', eNeg: '-0.7618' } },
      { label: '$\\ce{Fe^3+/Fe^2+}$ 与 $\\ce{I2/I^-}$', values: { ePos: '0.771', eNeg: '0.5355' } },
    ],
    fields: [
      { key: 'ePos', labelLatex: '正极标准电势 $E_{+}^{\\ominus}\\ /\\ \\mathrm{V}$', defaultValue: '0.3419', inputMode: 'decimal' },
      { key: 'eNeg', labelLatex: '负极标准电势 $E_{-}^{\\ominus}\\ /\\ \\mathrm{V}$', defaultValue: '-0.7618', inputMode: 'decimal' },
    ],
    compute(vals, { math, parseFinite, rawNumToLatex }) {
      const ep = parseFinite(vals.ePos);
      const en = parseFinite(vals.eNeg);
      if (ep === null || en === null) return { ok: false, msg: '请输入正、负极标准电极电势' };
      const E = math.evaluate('ep - en', { ep, en });
      return {
        ok: true,
        mainLatex: `$E^{\\ominus} = ${E.toFixed(4)}\\ \\mathrm{V}$`,
        stepLatex: `$E^{\\ominus} = ${rawNumToLatex(vals.ePos)} - ${wrapNeg(rawNumToLatex(vals.eNeg))} = ${E.toFixed(4)}\\ \\mathrm{V}$`,
        subLatex: E > 0 ? '正极电势高于负极，$E^{\\ominus} > 0$，标态下正向自发' : '正极电势低于负极，电极极性需互换',
        calcLatex: `${rawNumToLatex(vals.ePos)}-${wrapNeg(rawNumToLatex(vals.eNeg))}`,
      };
    },
  },
  {
    id: 'ch4_dg_emf',
    chapterId: 'ch4',
    shortLabel: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -zFE^{\\ominus}$',
    title: '电动势与标准吉布斯自由能变',
    formulaLatex: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -zFE^{\\ominus}\\quad (F = 96485\\ \\mathrm{C\\cdot mol^{-1}})$',
    presets: [
      { label: '$\\ce{Cu-Zn}$ 电池（$z=2,\\ E^{\\ominus}=1.1037\\ \\mathrm{V}$）', values: { zNum: '2', e0: '1.1037' } },
      { label: '氢氧燃料电池（$z=4,\\ E^{\\ominus}=1.229\\ \\mathrm{V}$）', values: { zNum: '4', e0: '1.229' } },
    ],
    fields: [
      { key: 'zNum', labelLatex: '转移电子数 $z$', defaultValue: '2', inputMode: 'numeric' },
      { key: 'e0', labelLatex: '标准电动势 $E^{\\ominus}\\ /\\ \\mathrm{V}$', defaultValue: '1.1037', inputMode: 'decimal' },
    ],
    compute(vals, { math, parsePos, parseFinite, rawNumToLatex }) {
      const z = parsePos(vals.zNum);
      const e0 = parseFinite(vals.e0);
      if (!z || e0 === null) return { ok: false, msg: '请输入正电子数 z 与标准电动势 E⊖' };
      const dgKj = math.evaluate('(-z * F * e0) / 1000', { z, F: FARADAY, e0 });
      return {
        ok: true,
        mainLatex: `$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = ${dgKj.toFixed(2)}\\ \\mathrm{kJ\\cdot mol^{-1}}$`,
        stepLatex: `$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -${rawNumToLatex(vals.zNum)}\\times 96485\\times ${wrapNeg(rawNumToLatex(vals.e0))}\\times 10^{-3} = ${dgKj.toFixed(2)}\\ \\mathrm{kJ\\cdot mol^{-1}}$`,
        subLatex: `最大非体积功（电功） $W_{\\text{max}}' = ${dgKj.toFixed(2)}\\ \\mathrm{kJ\\cdot mol^{-1}}$`,
        calcLatex: `-${rawNumToLatex(vals.zNum)}\\times 96485\\times ${wrapNeg(rawNumToLatex(vals.e0))}\\times 10^{-3}`,
      };
    },
  },
  {
    id: 'ch4_emf_k',
    chapterId: 'ch4',
    shortLabel: '电动势求平衡常数 $K^{\\ominus}$',
    title: '由标准电动势求氧化还原平衡常数',
    formulaLatex: '$\\lg K^{\\ominus} = \\dfrac{z E^{\\ominus}}{0.0592},\\quad K^{\\ominus} = 10^{z E^{\\ominus}/0.0592}\\ (25\\ ^\\circ\\mathrm{C})$',
    presets: [
      { label: '$\\ce{Fe^3+}$ 氧化 $\\ce{I^-}$（$z=2,\\ E^{\\ominus}=0.2355\\ \\mathrm{V}$）', values: { zNum: '2', e0: '0.2355' } },
      { label: '$\\ce{Cu-Zn}$ 电池（$z=2,\\ E^{\\ominus}=1.1037\\ \\mathrm{V}$）', values: { zNum: '2', e0: '1.1037' } },
    ],
    fields: [
      { key: 'zNum', labelLatex: '转移电子数 $z$', defaultValue: '2', inputMode: 'numeric' },
      { key: 'e0', labelLatex: '标准电动势 $E^{\\ominus}\\ /\\ \\mathrm{V}$', defaultValue: '0.2355', inputMode: 'decimal' },
    ],
    compute(vals, { math, parsePos, parseFinite, rawNumToLatex, formatNumberLatex }) {
      const z = parsePos(vals.zNum);
      const e0 = parseFinite(vals.e0);
      if (!z || e0 === null) return { ok: false, msg: '请输入正电子数 z 与标准电动势 E⊖' };
      const lgK = math.evaluate('(z * e0) / NERNST_298', { z, e0, NERNST_298 });
      const K = math.evaluate('10 ^ lgK', { lgK });
      const kDisp = Number.isFinite(K) && K > 0 ? formatNumberLatex(K, 3) : `10^{${lgK.toFixed(2)}}`;
      return {
        ok: true,
        mainLatex: `$K^{\\ominus} = ${kDisp}$`,
        stepLatex: `$\\lg K^{\\ominus} = \\dfrac{${rawNumToLatex(vals.zNum)}\\times ${wrapNeg(rawNumToLatex(vals.e0))}}{0.0592} = ${lgK.toFixed(3)},\\quad K^{\\ominus} = 10^{${lgK.toFixed(3)}} = ${kDisp}$`,
        subLatex: `${lgK > 6 ? '平衡常数极大，氧化还原反应进行十分彻底' : lgK < -6 ? '平衡常数极小，正向几乎不发生' : '可逆程度适中，可建立明显平衡'}`,
        calcLatex: `10^{\\frac{${rawNumToLatex(vals.zNum)}\\times ${wrapNeg(rawNumToLatex(vals.e0))}}{0.0592}}`,
      };
    },
  },
  {
    id: 'ch4_faraday',
    chapterId: 'ch4',
    shortLabel: '法拉第电解定律',
    title: '法拉第电解定律求析出质量',
    formulaLatex: '$m = \\dfrac{M\\,I\\,t}{z\\,F}\\quad (F = 96485\\ \\mathrm{C\\cdot mol^{-1}})$',
    presets: [
      { label: '电解 $\\ce{CuSO4}$（$I=2\\ \\mathrm{A},\\ t=1800\\ \\mathrm{s}$）', values: { molarM: '63.55', currentA: '2.0', timeS: '1800', zNum: '2' } },
      { label: '镀银（$I=0.5\\ \\mathrm{A},\\ t=3600\\ \\mathrm{s}$）', values: { molarM: '107.87', currentA: '0.5', timeS: '3600', zNum: '1' } },
    ],
    fields: [
      { key: 'molarM', labelLatex: '析出物摩尔质量 $M\\ /\\ (\\mathrm{g\\cdot mol^{-1}})$', defaultValue: '63.55', inputMode: 'decimal' },
      { key: 'currentA', labelLatex: '电流强度 $I\\ /\\ \\mathrm{A}$', defaultValue: '2.0', inputMode: 'decimal' },
      { key: 'timeS', labelLatex: '通电时间 $t\\ /\\ \\mathrm{s}$', defaultValue: '1800', inputMode: 'decimal' },
      { key: 'zNum', labelLatex: '电极反应电子数 $z$', defaultValue: '2', inputMode: 'numeric' },
    ],
    compute(vals, { math, parsePos, rawNumToLatex }) {
      const M = parsePos(vals.molarM);
      const I = parsePos(vals.currentA);
      const t = parsePos(vals.timeS);
      const z = parsePos(vals.zNum);
      if (!M || !I || !t || !z) return { ok: false, msg: '请输入大于 0 的摩尔质量、电流、时间与电子数' };
      const Q = math.evaluate('I * t', { I, t });
      const m = math.evaluate('(M * Q) / (z * F)', { M, Q, z, F: FARADAY });
      return {
        ok: true,
        mainLatex: `$m = ${m.toFixed(4)}\\ \\mathrm{g}$`,
        stepLatex: `$m = \\dfrac{${rawNumToLatex(vals.molarM)}\\times ${rawNumToLatex(vals.currentA)}\\times ${rawNumToLatex(vals.timeS)}}{${rawNumToLatex(vals.zNum)}\\times 96485} = ${m.toFixed(4)}\\ \\mathrm{g}$`,
        subLatex: `$\\text{通过电量}\\ Q = I t = ${Q.toFixed(1)}\\ \\mathrm{C},\\ \\text{析出物质的量}\\ n = ${(m / M).toFixed(5)}\\ \\mathrm{mol}$`,
        calcLatex: `\\frac{${rawNumToLatex(vals.molarM)}\\times ${rawNumToLatex(vals.currentA)}\\times ${rawNumToLatex(vals.timeS)}}{${rawNumToLatex(vals.zNum)}\\times 96485}`,
      };
    },
  },

  // =========================================================================
  // 第 5 章 物质结构基础（6 个）
  // =========================================================================
  {
    id: 'ch5_photon',
    chapterId: 'ch5',
    shortLabel: '光子能量 $E = hc/\\lambda$',
    title: '光子能量、频率与波长换算',
    formulaLatex: '$E = h\\nu = \\dfrac{hc}{\\lambda},\\quad E_{\\mathrm{m}} = N_{\\mathrm{A}} E$',
    presets: [
      { label: '钠黄光 $\\lambda = 589\\ \\mathrm{nm}$', values: { lambdaNm: '589' } },
      { label: '紫外光 $\\lambda = 254\\ \\mathrm{nm}$', values: { lambdaNm: '254' } },
    ],
    fields: [
      { key: 'lambdaNm', labelLatex: '光波长 $\\lambda\\ /\\ \\mathrm{nm}$', defaultValue: '589', inputMode: 'decimal' },
    ],
    compute(vals, { math, parsePos, rawNumToLatex, formatNumberLatex }) {
      const lamNm = parsePos(vals.lambdaNm);
      if (!lamNm) return { ok: false, msg: '请输入大于 0 的波长（单位 nm）' };
      const lamM = math.evaluate('lamNm * 1e-9', { lamNm });
      const nu = math.evaluate('c / lamM', { c: LIGHT_C, lamM });
      const eJ = math.evaluate('h * nu', { h: PLANCK_H, nu });
      const eEv = math.evaluate('eJ / ev', { eJ, ev: EV_TO_J });
      const eMolKj = math.evaluate('(eJ * NA) / 1000', { eJ, NA: AVOGADRO });
      return {
        ok: true,
        mainLatex: `$E = ${formatNumberLatex(eJ, 3)}\\ \\mathrm{J} = ${eEv.toFixed(3)}\\ \\mathrm{eV}$`,
        stepLatex: `$E = \\dfrac{6.626\\times 10^{-34}\\times 2.998\\times 10^{8}}{${rawNumToLatex(vals.lambdaNm)}\\times 10^{-9}} = ${formatNumberLatex(eJ, 3)}\\ \\mathrm{J}$`,
        subLatex: `$\\text{频率}\\ \\nu = ${formatNumberLatex(nu, 3)}\\ \\mathrm{Hz},\\ \\text{摩尔光子能量}\\ E_{\\mathrm{m}} = ${eMolKj.toFixed(1)}\\ \\mathrm{kJ\\cdot mol^{-1}}$`,
        calcLatex: `\\frac{6.626\\times 10^{-34}\\times 2.998\\times 10^{8}}{${rawNumToLatex(vals.lambdaNm)}\\times 10^{-9}}`,
      };
    },
  },
  {
    id: 'ch5_bohr',
    chapterId: 'ch5',
    shortLabel: '氢原子玻尔能级 $E_n$',
    title: '氢原子能级与跃迁波长计算',
    formulaLatex: '$E_n = -\\dfrac{13.6}{n^2}\\ \\mathrm{eV},\\quad \\Delta E = E_{n_2} - E_{n_1} = \\dfrac{hc}{\\lambda}$',
    presets: [
      { label: '巴尔末线系 $n=3 \\to 2$', values: { nInit: '3', nFinal: '2' } },
      { label: '莱曼线系 $n=2 \\to 1$', values: { nInit: '2', nFinal: '1' } },
    ],
    fields: [
      { key: 'nInit', labelLatex: '初态主量子数 $n_1$（正整数）', defaultValue: '3', inputMode: 'numeric' },
      { key: 'nFinal', labelLatex: '末态主量子数 $n_2$（正整数）', defaultValue: '2', inputMode: 'numeric' },
    ],
    compute(vals, { math, parsePos }) {
      const n1 = parsePos(vals.nInit);
      const n2 = parsePos(vals.nFinal);
      if (!n1 || !n2 || !Number.isInteger(n1) || !Number.isInteger(n2)) {
        return { ok: false, msg: '主量子数 n₁、n₂ 必须为正整数（如 1, 2, 3）' };
      }
      const e1 = math.evaluate('-13.6 / (n1 ^ 2)', { n1 });
      const e2 = math.evaluate('-13.6 / (n2 ^ 2)', { n2 });
      const dE = math.evaluate('e2 - e1', { e1, e2 });
      if (n1 === n2) {
        return {
          ok: true,
          mainLatex: `$E_{${n1}} = ${e1.toFixed(3)}\\ \\mathrm{eV}$`,
          stepLatex: `$E_{${n1}} = -\\dfrac{13.6}{${n1}^2} = ${e1.toFixed(3)}\\ \\mathrm{eV}\\quad (\\text{未发生跃迁},\\ \\Delta E = 0)$`,
          subLatex: `改变 $n_1 \\neq n_2$ 即可查看发射或吸收光谱波长`,
          calcLatex: `-\\frac{13.6}{${n1}^{2}}`,
        };
      }
      const absEJ = math.evaluate('abs(dE) * ev', { dE, ev: EV_TO_J });
      const lamNm = math.evaluate('(h * c / absEJ) * 1e9', { h: PLANCK_H, c: LIGHT_C, absEJ });
      const proc = dE < 0 ? '辐射发射光子' : '吸收光子跃迁';
      return {
        ok: true,
        mainLatex: `$\\Delta E = ${dE.toFixed(3)}\\ \\mathrm{eV},\\quad \\lambda = ${lamNm.toFixed(1)}\\ \\mathrm{nm}$`,
        stepLatex: `$\\Delta E = \\left(-\\dfrac{13.6}{${n2}^2}\\right) - \\left(-\\dfrac{13.6}{${n1}^2}\\right) = ${e2.toFixed(3)} - (${e1.toFixed(3)}) = ${dE.toFixed(3)}\\ \\mathrm{eV}$`,
        subLatex: `${proc}：$E_{${n1}} = ${e1.toFixed(3)}\\ \\mathrm{eV},\\ E_{${n2}} = ${e2.toFixed(3)}\\ \\mathrm{eV}$`,
        calcLatex: `-\\frac{13.6}{${n2}^{2}}+\\frac{13.6}{${n1}^{2}}`,
      };
    },
  },
  {
    id: 'ch5_debroglie',
    chapterId: 'ch5',
    shortLabel: '德布罗意波长 $\\lambda$',
    title: '微观粒子德布罗意物质波波长',
    formulaLatex: '$\\lambda = \\dfrac{h}{mv}\\quad (h = 6.626\\times 10^{-34}\\ \\mathrm{J\\cdot s})$',
    presets: [
      { label: '高速电子（$v=1.0\\times 10^{7}\\ \\mathrm{m\\cdot s^{-1}}$）', values: { massKg: '9.109e-31', velMs: '1e7' } },
      { label: '宏观小球（$m=0.01\\ \\mathrm{kg},\\ v=10\\ \\mathrm{m\\cdot s^{-1}}$）', values: { massKg: '0.01', velMs: '10' } },
    ],
    fields: [
      { key: 'massKg', labelLatex: '粒子质量 $m\\ /\\ \\mathrm{kg}$', defaultValue: '9.109e-31', inputMode: 'decimal' },
      { key: 'velMs', labelLatex: '运动速率 $v\\ /\\ (\\mathrm{m\\cdot s^{-1}})$', defaultValue: '1e7', inputMode: 'decimal' },
    ],
    compute(vals, { math, parsePos, rawNumToLatex, formatNumberLatex }) {
      const m = parsePos(vals.massKg);
      const v = parsePos(vals.velMs);
      if (!m || !v) return { ok: false, msg: '请输入大于 0 的粒子质量与速度' };
      const lamM = math.evaluate('h / (m * v)', { h: PLANCK_H, m, v });
      const lamPm = math.evaluate('lamM * 1e12', { lamM });
      return {
        ok: true,
        mainLatex: `$\\lambda = ${formatNumberLatex(lamM, 3)}\\ \\mathrm{m}$`,
        stepLatex: `$\\lambda = \\dfrac{6.626\\times 10^{-34}}{${rawNumToLatex(vals.massKg)}\\times ${rawNumToLatex(vals.velMs)}} = ${formatNumberLatex(lamM, 3)}\\ \\mathrm{m}$`,
        subLatex: `$\\text{约合}\\ ${formatNumberLatex(lamPm, 3)}\\ \\mathrm{pm}$（${lamM > 1e-12 ? '波动性显著，可发生衍射' : '波长远小于原子尺度，波动性可忽略'}）`,
        calcLatex: `\\frac{6.626\\times 10^{-34}}{${rawNumToLatex(vals.massKg)}\\times ${rawNumToLatex(vals.velMs)}}`,
      };
    },
  },
  {
    id: 'ch5_quantum',
    chapterId: 'ch5',
    shortLabel: '量子数与轨道容量',
    title: '量子数轨道容量与鲍林能级指标',
    formulaLatex: '$\\text{能层轨道数}=n^2,\\ \\text{最大电子数}=2n^2,\\ \\text{亚层轨道数}=2l+1,\\ \\text{能级指标}=n+0.7l$',
    presets: [
      { label: '$3\\mathrm{d}$ 亚层（$n=3,\\ l=2$）', values: { qN: '3', qL: '2' } },
      { label: '$4\\mathrm{s}$ 亚层（$n=4,\\ l=0$）', values: { qN: '4', qL: '0' } },
    ],
    fields: [
      { key: 'qN', labelLatex: '主量子数 $n$（$1,2,3,\\dots$）', defaultValue: '3', inputMode: 'numeric' },
      { key: 'qL', labelLatex: '角量子数 $l$（$0\\le l \\le n-1$）', defaultValue: '2', inputMode: 'numeric' },
    ],
    compute(vals, { math, parseFinite }) {
      const n = parseFinite(vals.qN);
      const l = parseFinite(vals.qL);
      if (n === null || l === null || !Number.isInteger(n) || !Number.isInteger(l) || n < 1 || l < 0 || l >= n) {
        return { ok: false, msg: '需满足正整数 n ≥ 1，且整数 l 满足 0 ≤ l ≤ n − 1' };
      }
      const subLetters = ['s', 'p', 'd', 'f', 'g', 'h'];
      const subName = `${n}\\mathrm{${subLetters[l] || `l=${l}`}}`;
      const shellOrb = math.evaluate('n ^ 2', { n });
      const shellMaxE = math.evaluate('2 * n ^ 2', { n });
      const subOrb = math.evaluate('2 * l + 1', { l });
      const subMaxE = math.evaluate('2 * (2 * l + 1)', { l });
      const pauling = math.evaluate('n + 0.7 * l', { n, l });
      return {
        ok: true,
        mainLatex: `$${subName}\\text{ 亚层：}${subOrb}\\text{ 个轨道，最多 }${subMaxE}\\text{ 个电子}$`,
        stepLatex: `$\\text{亚层轨道}=2\\times ${l}+1=${subOrb},\\ \\text{最多电子}=2\\times ${subOrb}=${subMaxE},\\ n+0.7l=${n}+0.7\\times ${l}=${pauling.toFixed(1)}$`,
        subLatex: `第 $${n}$ 能层共 $n^2 = ${shellOrb}$ 个轨道，最多容纳 $2n^2 = ${shellMaxE}$ 个电子，$m \\in \\{-${l},\\dots,+${l}\\}$`,
        calcLatex: `${n}+0.7\\times ${l}`,
      };
    },
  },
  {
    id: 'ch5_vsepr',
    chapterId: 'ch5',
    shortLabel: '杂化与孤对电子速算',
    title: '中心原子孤对电子与杂化类型速算',
    formulaLatex: '$n_{\\text{孤}} = \\dfrac{V - B \\pm q}{2},\\quad n_{\\text{价}} = \\sigma + n_{\\text{孤}}$',
    presets: [
      { label: '$\\ce{NH3}$（$V=5,\\ \\sigma=3,\\ B=3$）', values: { valE: '5', sigN: '3', bondE: '3', charge: '0' } },
      { label: '$\\ce{H2O}$（$V=6,\\ \\sigma=2,\\ B=2$）', values: { valE: '6', sigN: '2', bondE: '2', charge: '0' } },
      { label: '$\\ce{CO3^2-}$（$V=4,\\ \\sigma=3,\\ B=6,\\ q=-2$）', values: { valE: '4', sigN: '3', bondE: '6', charge: '-2' } },
    ],
    fields: [
      { key: 'valE', labelLatex: '中心原子价电子数 $V$', defaultValue: '5', inputMode: 'numeric' },
      { key: 'sigN', labelLatex: '$\\sigma$ 键数（配位原子数）', defaultValue: '3', inputMode: 'numeric' },
      { key: 'bondE', labelLatex: '配位原子成键需电子总数 $B$', defaultValue: '3', inputMode: 'numeric' },
      { key: 'charge', labelLatex: '微粒电荷 $q$（阳离子正、阴离子负）', defaultValue: '0', inputMode: 'decimal' },
    ],
    compute(vals, { math, parseFinite, rawNumToLatex }) {
      const V = parseFinite(vals.valE);
      const sig = parseFinite(vals.sigN);
      const B = parseFinite(vals.bondE);
      const q = parseFinite(vals.charge);
      if (V === null || sig === null || B === null || q === null || sig < 1) {
        return { ok: false, msg: '请输入有效价电子数、σ 键数（≥1）、成键电子数与电荷' };
      }
      // 阳离子少电子用 -q，阴离子多电子用 -q（因为 q<0 时 -q>0）
      const lone = math.evaluate('(V - B - q) / 2', { V, B, q });
      if (lone < 0) return { ok: false, msg: '算得孤对电子数小于 0，请核对 V、B 与电荷符号（如 CO₃²⁻ 填 q = -2）' };
      const vp = math.evaluate('sig + lone', { sig, lone });
      const hybridMap = {
        2: ['\\mathrm{sp}', '直线形'],
        3: ['\\mathrm{sp}^2', '平面三角形'],
        4: ['\\mathrm{sp}^3', '正四面体（电子对）'],
        5: ['\\mathrm{sp}^3\\mathrm{d}', '三角双锥（电子对）'],
        6: ['\\mathrm{sp}^3\\mathrm{d}^2', '正八面体（电子对）'],
      };
      const [hyb, eGeom] = hybridMap[Math.round(vp)] || ['\\text{非常规}', '需结合具体轨道分析'];
      const qTerm = q === 0 ? '' : q < 0 ? ` + ${Math.abs(q)}` : ` - ${q}`;
      return {
        ok: true,
        mainLatex: `$${hyb}\\text{ 杂化}\\quad (n_{\\text{价}} = ${vp},\\ n_{\\text{孤}} = ${lone})$`,
        stepLatex: `$n_{\\text{孤}} = \\dfrac{${rawNumToLatex(vals.valE)} - ${rawNumToLatex(vals.bondE)}${qTerm}}{2} = ${lone},\\quad n_{\\text{价}} = ${rawNumToLatex(vals.sigN)} + ${lone} = ${vp}$`,
        subLatex: `电子对构型：${eGeom}；${lone === 0 ? '无孤对电子，为等性杂化' : `含 $${lone}$ 对孤对电子，为不等性杂化，键角被压缩`}`,
        calcLatex: `${rawNumToLatex(vals.sigN)}+\\frac{${rawNumToLatex(vals.valE)}-${rawNumToLatex(vals.bondE)}${qTerm}}{2}`,
      };
    },
  },
  {
    id: 'ch5_bragg',
    chapterId: 'ch5',
    shortLabel: '布拉格方程 $2d\\sin\\theta$',
    title: '晶体 X 射线衍射布拉格方程',
    formulaLatex: '$2d\\sin\\theta = n\\lambda$',
    modes: [
      { id: 'findD', labelLatex: '求晶面间距 $d$' },
      { id: 'findLam', labelLatex: '求 X 射线波长 $\\lambda$' },
    ],
    defaultMode: 'findD',
    presets: [
      { label: '$\\ce{Cu}\\ K_\\alpha$ 衍射（$\\lambda=154\\ \\mathrm{pm},\\ \\theta=15.8^\\circ$）', mode: 'findD', values: { lamPm: '154', thetaDeg: '15.8', orderN: '1' } },
      { label: '$\\ce{NaCl}$ 晶面（$d=282\\ \\mathrm{pm},\\ \\theta=15.9^\\circ$）', mode: 'findLam', values: { dPm: '282', thetaDeg: '15.9', orderN: '1' } },
    ],
    fields: [
      {
        key: 'lamPm',
        labelLatex: 'X 射线波长 $\\lambda\\ /\\ \\mathrm{pm}$',
        defaultValue: '154',
        inputMode: 'decimal',
        showWhen: (_, mode) => mode !== 'findLam',
      },
      {
        key: 'dPm',
        labelLatex: '晶面间距 $d\\ /\\ \\mathrm{pm}$',
        defaultValue: '282',
        inputMode: 'decimal',
        showWhen: (_, mode) => mode === 'findLam',
      },
      { key: 'thetaDeg', labelLatex: '掠射角 $\\theta\\ /\\ ^\\circ$', defaultValue: '15.8', inputMode: 'decimal' },
      { key: 'orderN', labelLatex: '衍射级数 $n$（正整数）', defaultValue: '1', inputMode: 'numeric' },
    ],
    compute(vals, { math, parsePos, rawNumToLatex }, mode = 'findD') {
      const theta = parsePos(vals.thetaDeg);
      const n = parsePos(vals.orderN);
      if (!theta || theta >= 90 || !n) return { ok: false, msg: '请输入 0° < θ < 90° 的掠射角与正级数 n' };
      const sinT = math.evaluate('sin(theta * pi / 180)', { theta });
      if (mode === 'findLam') {
        const d = parsePos(vals.dPm);
        if (!d) return { ok: false, msg: '请输入大于 0 的晶面间距 d' };
        const lam = math.evaluate('(2 * d * sinT) / n', { d, sinT, n });
        return {
          ok: true,
          mainLatex: `$\\lambda = ${lam.toFixed(2)}\\ \\mathrm{pm}$`,
          stepLatex: `$\\lambda = \\dfrac{2\\times ${rawNumToLatex(vals.dPm)}\\times \\sin ${rawNumToLatex(vals.thetaDeg)}^\\circ}{${rawNumToLatex(vals.orderN)}} = ${lam.toFixed(2)}\\ \\mathrm{pm}$`,
          subLatex: `$\\sin ${rawNumToLatex(vals.thetaDeg)}^\\circ = ${sinT.toFixed(4)}\\quad (1\\ \\mathrm{nm} = 1000\\ \\mathrm{pm})$`,
          calcLatex: `\\frac{2\\times ${rawNumToLatex(vals.dPm)}\\times \\sin\\left(${rawNumToLatex(vals.thetaDeg)}\\right)}{${rawNumToLatex(vals.orderN)}}`,
        };
      }
      const lam = parsePos(vals.lamPm);
      if (!lam) return { ok: false, msg: '请输入大于 0 的波长 λ' };
      const d = math.evaluate('(n * lam) / (2 * sinT)', { n, lam, sinT });
      return {
        ok: true,
        mainLatex: `$d = ${d.toFixed(2)}\\ \\mathrm{pm}$`,
        stepLatex: `$d = \\dfrac{${rawNumToLatex(vals.orderN)}\\times ${rawNumToLatex(vals.lamPm)}}{2\\times \\sin ${rawNumToLatex(vals.thetaDeg)}^\\circ} = ${d.toFixed(2)}\\ \\mathrm{pm}$`,
        subLatex: `$\\sin ${rawNumToLatex(vals.thetaDeg)}^\\circ = ${sinT.toFixed(4)},\\ d = ${(d / 1000).toFixed(4)}\\ \\mathrm{nm}$`,
        calcLatex: `\\frac{${rawNumToLatex(vals.orderN)}\\times ${rawNumToLatex(vals.lamPm)}}{2\\times \\sin\\left(${rawNumToLatex(vals.thetaDeg)}\\right)}`,
      };
    },
  },
];

export const CHEM_TEMPLATE_BY_ID = Object.fromEntries(CHEM_TEMPLATES.map((t) => [t.id, t]));

export function getTemplatesByChapter(chapterId) {
  return CHEM_TEMPLATES.filter((t) => t.chapterId === chapterId);
}

export function getDefaultTemplateValues(tpl) {
  const obj = {};
  if (!tpl) return obj;
  for (const f of tpl.fields) {
    obj[f.key] = f.defaultValue ?? '';
  }
  return obj;
}
