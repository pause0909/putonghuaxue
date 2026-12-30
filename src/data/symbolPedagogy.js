/**
 * 全站符号「五段固定教学结构」核心教学数据与统一补全引擎
 * 随 symbol-archives chunk 按需懒加载，首屏 0 KB。
 *
 * 固定五段结构：
 * ① 意思（一句话 + 读法 + 单位）
 * ② 核心公式给全（本章范围一个不漏，KaTeX 课本字体，公式内符号可继续点，标注使用条件）
 * ③ 正常课本式例子（已知 → 代入 → 结果 → 说明，严格对标浙大《普通化学》考题）
 * ④ 易混提醒一句
 * ⑤ 出现位置链接（章节 + 概念卡直达 + 习题直达）
 */

import EXTRA_CONCEPT_LINKS from './symbolExtraLinks.js';

export const CORE_PEDAGOGY = {
  'delta-h': {
    formulas: [
      { label: '恒压反应热与焓变', latex: '$Q_p = \\Delta H = \\Delta U + p\\Delta V$', condition: '恒压、仅做体积功（$W\' = 0$）', calcTemplateId: 'ch1_qp_qv', calcChapterId: 'ch1' },
      { label: '等压与等容反应热换算', latex: '$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}} = \\Delta_{\\mathrm{r}}U_{\\mathrm{m}} + \\Delta\\nu_{\\mathrm{g}} RT$', condition: '理想气体反应、等温条件（仅计气态计量数）', calcTemplateId: 'ch1_qp_qv', calcChapterId: 'ch1' },
      { label: '由标准生成焓求反应焓变', latex: '$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} = \\sum \\nu_{\\mathrm{B}}\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}(\\mathrm{B})$', condition: '标准态（$p^{\\ominus} = 100\\ \\mathrm{kPa}$），产物减反应物', calcTemplateId: 'ch1_hess', calcChapterId: 'ch1' },
      { label: '与吉布斯自由能联立', latex: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = \\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} - T\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus}$', condition: '等温过程，须统一 $\\mathrm{kJ}$ 与 $\\mathrm{J}$ 单位', calcTemplateId: 'ch2_gibbs', calcChapterId: 'ch2' },
    ],
    workedExample: {
      title: '教材合成氨反应 $Q_p$ 与 $Q_V$ 换算',
      given: '反应 $\\ce{N2(g) + 3H2(g) -> 2NH3(g)}$ 在 $298.15\\ \\mathrm{K}$ 时 $\\Delta_{\\mathrm{r}}H_{\\mathrm{m}} = -92.2\\ \\mathrm{kJ\\cdot mol^{-1}}$，$R = 8.314\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$，求 $\\Delta_{\\mathrm{r}}U_{\\mathrm{m}}$。',
      substitute: '$\\Delta\\nu_{\\mathrm{g}} = 2 - (1 + 3) = -2$；$\\Delta_{\\mathrm{r}}U_{\\mathrm{m}} = -92.2 - \\dfrac{(-2) \\times 8.314 \\times 298.15}{1000}$',
      result: '$\\Delta_{\\mathrm{r}}U_{\\mathrm{m}} = -87.24\\ \\mathrm{kJ\\cdot mol^{-1}}$',
      note: '吸热取正、放热取负；$RT$ 须除以 $1000$ 换算为 $\\mathrm{kJ\\cdot mol^{-1}}$ 再相加减。',
    },
    confusableTip: '$\\Delta H = Q_p$ 仅在恒压且无非体积功时成立；与 $\\Delta U = Q_V$ 相差 $\\Delta\\nu_{\\mathrm{g}} RT$，勿与自发判据 $\\Delta G$ 混淆。',
  },
  'delta-r-hm': {
    formulas: [
      { label: '标准生成焓法（产减反）', latex: '$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} = \\sum \\nu_{\\mathrm{B}}\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}(\\text{产}) - \\sum |\\nu_{\\mathrm{B}}|\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}(\\text{反})$', condition: '标准压力 $100\\ \\mathrm{kPa}$，参考单质 $\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus} = 0$', calcTemplateId: 'ch1_hess', calcChapterId: 'ch1' },
      { label: '盖斯定律反应组合', latex: '$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} = k_1\\Delta_{\\mathrm{r}}H_1^{\\ominus} + k_2\\Delta_{\\mathrm{r}}H_2^{\\ominus}$', condition: '等温等压（或等温等容），方程式系数与方向同步变换', calcTemplateId: 'ch1_hess', calcChapterId: 'ch1' },
      { label: '热力学转变温度联算', latex: '$T_{\\text{转}} = \\dfrac{\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}}{\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus}}$', condition: '近似忽略 $\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}$、$\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus}$ 随温度变化', calcTemplateId: 'ch2_gibbs', calcChapterId: 'ch2' },
    ],
    workedExample: {
      title: '水煤气反应标准摩尔反应焓计算',
      given: '$298.15\\ \\mathrm{K}$ 时 $\\ce{C(s) + CO2(g) <=> 2CO(g)}$，已知 $\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}(\\ce{CO2,g}) = -393.51\\ \\mathrm{kJ\\cdot mol^{-1}}$，$\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}(\\ce{CO,g}) = -110.53\\ \\mathrm{kJ\\cdot mol^{-1}}$，石墨为参考单质取 $0$。',
      substitute: '$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} = 2\\times(-110.53) - [0 + (-393.51)]$',
      result: '$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} = +172.45\\ \\mathrm{kJ\\cdot mol^{-1}}$（吸热反应）',
      note: '反应方程式系数翻倍则 $\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}$ 翻倍，逆转则反号。',
    },
    confusableTip: '查表必须核对物质聚集态（如 $\\ce{H2O(l)}$ 与 $\\ce{H2O(g)}$ 数值不同），切勿把生成焓误当燃烧焓反减。',
  },
  'delta-s': {
    formulas: [
      { label: '标准摩尔反应熵变', latex: '$\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus} = \\sum \\nu_{\\mathrm{B}} S_{\\mathrm{m}}^{\\ominus}(\\mathrm{B})$', condition: '标准态下产物总熵减反应物总熵，单位 $\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$', calcTemplateId: 'ch2_gibbs', calcChapterId: 'ch2' },
      { label: '吉布斯自由能方程', latex: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = \\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} - T\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus}$', condition: '等温过程，$\\Delta S$ 需除以 $1000$ 化为 $\\mathrm{kJ\\cdot mol^{-1}\\cdot K^{-1}}$', calcTemplateId: 'ch2_gibbs', calcChapterId: 'ch2' },
      { label: '可逆相变熵变', latex: '$\\Delta S = \\dfrac{Q_{\\mathrm{r}}}{T}$', condition: '恒温可逆过程（如正常沸点气化、熔点熔化）', calcTemplateId: 'ch2_gibbs', calcChapterId: 'ch2' },
    ],
    workedExample: {
      title: '合成氨反应标准摩尔熵变计算',
      given: '$298.15\\ \\mathrm{K}$ 时反应 $\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$，已知 $S_{\\mathrm{m}}^{\\ominus}/(\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}})$：$\\ce{N2}=191.61$、$\\ce{H2}=130.68$、$\\ce{NH3}=192.45$。',
      substitute: '$\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus} = 2\\times 192.45 - (191.61 + 3\\times 130.68)$',
      result: '$\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus} = -198.75\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$',
      note: '气体分子数由 $4\\ \\mathrm{mol}$ 减为 $2\\ \\mathrm{mol}$，混乱度降低，熵变为负值。',
    },
    confusableTip: '$298.15\\ \\mathrm{K}$ 时稳定单质的标准摩尔熵 $S_{\\mathrm{m}}^{\\ominus} > 0$（绝不是 $0$！），且熵变单位常为 $\\mathrm{J}$ 而非 $\\mathrm{kJ}$。',
  },
  'delta-g': {
    formulas: [
      { label: '吉布斯-亥姆霍兹方程', latex: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = \\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} - T\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus}$', condition: '等温等压无非体积功；$\\Delta G < 0$ 正向自发', calcTemplateId: 'ch2_gibbs', calcChapterId: 'ch2' },
      { label: '热力学等温方程', latex: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}} = \\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} + RT\\ln Q$', condition: '任意非标准态浓度/分压下判断真实反应方向', calcTemplateId: 'ch2_dg_k', calcChapterId: 'ch2' },
      { label: '与标准平衡常数关系', latex: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -RT\\ln K^{\\ominus}$', condition: '平衡态（$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}} = 0, Q = K^{\\ominus}$），$R = 8.314\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$', calcTemplateId: 'ch2_dg_k', calcChapterId: 'ch2' },
      { label: '与原电池电动势关系', latex: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -nFE^{\\ominus}$', condition: '等温等压可逆原电池，$F = 96485\\ \\mathrm{C\\cdot mol^{-1}}$', calcTemplateId: 'ch4_dg_k', calcChapterId: 'ch4' },
    ],
    workedExample: {
      title: '教材例题 2.3：$\\ce{CaCO3(s)}$ 分解自发性与转变温度',
      given: '$\\ce{CaCO3(s) -> CaO(s) + CO2(g)}$，$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} = 178.32\\ \\mathrm{kJ\\cdot mol^{-1}}$，$\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus} = 160.59\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$，求 $1273\\ \\mathrm{K}$ 时的 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}$。',
      substitute: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}(1273\\ \\mathrm{K}) = 178.32 - 1273 \\times 0.16059$',
      result: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -26.11\\ \\mathrm{kJ\\cdot mol^{-1}} < 0$（标准态正向自发）',
      note: '令 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = 0$ 可得近似转变温度 $T = 178.32 / 0.16059 \\approx 1110\\ \\mathrm{K}$。',
    },
    confusableTip: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} > 0$ 只说明标准态下不自发，改变浓度或分压使 $Q$ 足够小仍可让实际 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}} < 0$。',
  },
  'delta-u': {
    formulas: [
      { label: '热力学第一定律', latex: '$\\Delta U = Q + W$', condition: '封闭系统通用；吸热 $Q>0$，环境做功 $W>0$', calcTemplateId: 'ch1_qp_qv', calcChapterId: 'ch1' },
      { label: '恒容反应热关系', latex: '$\\Delta U = Q_V$', condition: '恒容（$\\Delta V = 0$）且无非体积功（$W\' = 0$）', calcTemplateId: 'ch1_qp_qv', calcChapterId: 'ch1' },
      { label: '与焓变换算关系', latex: '$\\Delta_{\\mathrm{r}}U_{\\mathrm{m}} = \\Delta_{\\mathrm{r}}H_{\\mathrm{m}} - \\Delta\\nu_{\\mathrm{g}} RT$', condition: '理想气体近似、等温条件', calcTemplateId: 'ch1_qp_qv', calcChapterId: 'ch1' },
    ],
    workedExample: {
      title: '定压膨胀过程热力学能变计算',
      given: '某气体定压膨胀吸热 $1.55\\ \\mathrm{kJ}$，对外做体积功 $0.23\\ \\mathrm{kJ}$，求系统的热力学能变 $\\Delta U$。',
      substitute: '吸热 $Q = +1.55\\ \\mathrm{kJ}$，对外做功 $W = -0.23\\ \\mathrm{kJ}$；$\\Delta U = 1.55 + (-0.23)$',
      result: '$\\Delta U = +1.32\\ \\mathrm{kJ}$',
      note: '热力学能 $U$ 是状态函数，循环一周 $\\Delta U = 0$。',
    },
    confusableTip: '功的正负号采用 IUPAC 约定：系统对外膨胀做功 $W < 0$，切勿写成 $\\Delta U = Q - W$ 后再代负号。',
  },
  'q-heat': {
    formulas: [
      { label: '热力学第一定律', latex: '$\\Delta U = Q + W$', condition: '封闭系统；吸热取正，放热取负', calcTemplateId: 'ch1_qp_qv', calcChapterId: 'ch1' },
      { label: '显热计算式', latex: '$Q = m c \\Delta T = C \\Delta T$', condition: '无相变、热容近似恒定过程', calcTemplateId: 'ch1_qp_qv', calcChapterId: 'ch1' },
      { label: '恒压与恒容热效应', latex: '$Q_p = \\Delta H,\\quad Q_V = \\Delta U$', condition: '仅做体积功（$W\' = 0$）', calcTemplateId: 'ch1_qp_qv', calcChapterId: 'ch1' },
    ],
    workedExample: {
      title: '弹式热量计测定燃烧放热 $Q_V$',
      given: '某弹式热量计总热容 $C_{\\text{总}} = 10.50\\ \\mathrm{kJ\\cdot K^{-1}}$，样品燃烧使水温升高 $\\Delta T = 2.40\\ \\mathrm{K}$，求系统放出的恒容热 $Q_V$。',
      substitute: '$Q_V = -C_{\\text{总}}\\Delta T = -10.50 \\times 2.40$',
      result: '$Q_V = -25.20\\ \\mathrm{kJ}$',
      note: '弹式热量计体积恒定，直接测得的是恒容反应热 $Q_V$，燃烧放热必带负号。',
    },
    confusableTip: '$Q$ 是途径函数而非状态函数，不能说“系统含有多少热量”，只在恒压/恒容且无杂功时数值等于 $\\Delta H$ 或 $\\Delta U$。',
  },
  'w-work': {
    formulas: [
      { label: '恒外压体积功', latex: '$W = -p_{\\text{外}}\\Delta V$', condition: '恒定外压下系统体积膨胀或压缩', calcTemplateId: 'ch1_qp_qv', calcChapterId: 'ch1' },
      { label: '理想气体等温化学反应体积功', latex: '$W = -\\Delta\\nu_{\\mathrm{g}} RT$', condition: '恒温恒压、理想气体反应', calcTemplateId: 'ch1_qp_qv', calcChapterId: 'ch1' },
      { label: '电功与吉布斯自由能', latex: '$W\'_{\\max} = \\Delta_{\\mathrm{r}}G_{\\mathrm{m}} = -nFE$', condition: '等温等压可逆原电池的最大有用功', calcTemplateId: 'ch4_dg_k', calcChapterId: 'ch4' },
    ],
    workedExample: {
      title: '恒外压气体膨胀体积功计算',
      given: '在 $100\\ \\mathrm{kPa}$ 恒外压下，气体体积由 $2.0\\ \\mathrm{L}$ 膨胀至 $5.0\\ \\mathrm{L}$，求过程体积功 $W$。',
      substitute: '$\\Delta V = 5.0 - 2.0 = 3.0\\ \\mathrm{L}$；$W = -100\\ \\mathrm{kPa} \\times 3.0\\ \\mathrm{L} = -300\\ \\mathrm{J}$',
      result: '$W = -0.300\\ \\mathrm{kJ}$',
      note: '注意单位换算：$1\\ \\mathrm{kPa\\cdot L} = 1\\ \\mathrm{J}$；膨胀对外做功取负值。',
    },
    confusableTip: '$W$ 是途径函数；体积增大（$\\Delta V > 0$）时系统对外做功，$W$ 必须为负号。',
  },
  'cp': {
    formulas: [
      { label: '等压热容定义', latex: '$C_p = \\left(\\dfrac{\\partial H}{\\partial T}\\right)_p = \\dfrac{Q_p}{\\Delta T}$', condition: '恒压无相变、无非体积功过程', calcTemplateId: 'ch1_qp_qv', calcChapterId: 'ch1' },
      { label: '理想气体迈耶公式', latex: '$C_{p,\\mathrm{m}} - C_{V,\\mathrm{m}} = R$', condition: '$1\\ \\mathrm{mol}$ 理想气体', calcTemplateId: 'ch1_qp_qv', calcChapterId: 'ch1' },
    ],
    workedExample: {
      title: '恒压加热气体吸热量计算',
      given: '$2.0\\ \\mathrm{mol}$ 某双原子理想气体（$C_{p,\\mathrm{m}} = 29.1\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$）恒压由 $300\\ \\mathrm{K}$ 升温至 $400\\ \\mathrm{K}$，求吸热 $Q_p$。',
      substitute: '$Q_p = n C_{p,\\mathrm{m}} \\Delta T = 2.0 \\times 29.1 \\times (400 - 300)$',
      result: '$Q_p = 5820\\ \\mathrm{J} = 5.82\\ \\mathrm{kJ}$',
      note: '恒压升温时部分热量用于对外膨胀做功，故始终有 $C_p > C_V$。',
    },
    confusableTip: '区分热容 $C_p$（$\\mathrm{J\\cdot K^{-1}}$）、摩尔热容 $C_{p,\\mathrm{m}}$（$\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$）与比热容 $c_p$（$\\mathrm{J\\cdot g^{-1}\\cdot K^{-1}}$）。',
  },
  'cv': {
    formulas: [
      { label: '等容热容定义', latex: '$C_V = \\left(\\dfrac{\\partial U}{\\partial T}\\right)_V = \\dfrac{Q_V}{\\Delta T}$', condition: '恒容无相变、无非体积功过程', calcTemplateId: 'ch1_qp_qv', calcChapterId: 'ch1' },
      { label: '理想气体迈耶公式', latex: '$C_{V,\\mathrm{m}} = C_{p,\\mathrm{m}} - R$', condition: '$1\\ \\mathrm{mol}$ 理想气体', calcTemplateId: 'ch1_qp_qv', calcChapterId: 'ch1' },
    ],
    workedExample: {
      title: '恒容升温求内能增量',
      given: '$1.0\\ \\mathrm{mol}$ 单原子理想气体（$C_{V,\\mathrm{m}} = \\frac{3}{2}R = 12.47\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$）恒容升温 $50\\ \\mathrm{K}$，求 $\\Delta U$。',
      substitute: '$\\Delta U = Q_V = n C_{V,\\mathrm{m}} \\Delta T = 1.0 \\times 12.47 \\times 50$',
      result: '$\\Delta U = 623.5\\ \\mathrm{J}$',
      note: '理想气体内能仅是温度的函数，故任意过程均可用 $\\Delta U = n C_{V,\\mathrm{m}} \\Delta T$ 计算。',
    },
    confusableTip: '理想气体同一升温幅度下，$C_{p,\\mathrm{m}}$ 总比 $C_{V,\\mathrm{m}}$ 大一个气体常数 $R$。',
  },
  'k-std': {
    formulas: [
      { label: '标准平衡常数表达式', latex: '$K^{\\ominus} = \\prod (a_{\\mathrm{B},\\text{平}})^{\\nu_{\\mathrm{B}}}$', condition: '稀溶液溶质用 $c/c^{\\ominus}$，气体用 $p/p^{\\ominus}$，纯固/液取 $1$', calcTemplateId: 'ch2_dg_k', calcChapterId: 'ch2' },
      { label: '热力学核心关系式', latex: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -RT\\ln K^{\\ominus},\\quad K^{\\ominus} = e^{-\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}/(RT)}$', condition: '等温标准态；$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}$ 须换算为 $\\mathrm{J\\cdot mol^{-1}}$', calcTemplateId: 'ch2_dg_k', calcChapterId: 'ch2' },
      { label: '电化学与平衡常数关系', latex: '$\\lg K^{\\ominus} = \\dfrac{nE^{\\ominus}}{0.05917}$', condition: '$298.15\\ \\mathrm{K}$ 氧化还原反应', calcTemplateId: 'ch4_dg_k', calcChapterId: 'ch4' },
      { label: '多重平衡规则', latex: '$K_3^{\\ominus} = K_1^{\\ominus}\\cdot K_2^{\\ominus}$', condition: '反应③ = 反应① + 反应②（加反应乘 $K$，逆反应倒数，系数乘 $n$ 则 $K$ 取 $n$ 次方）', calcTemplateId: 'ch2_dg_k', calcChapterId: 'ch2' },
    ],
    workedExample: {
      title: '由 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}$ 求 $1273\\ \\mathrm{K}$ 时 $\\ce{CaCO3}$ 分解 $K^{\\ominus}$',
      given: '$1273\\ \\mathrm{K}$ 时 $\\ce{CaCO3(s) <=> CaO(s) + CO2(g)}$ 的 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -26.11\\ \\mathrm{kJ\\cdot mol^{-1}}$，$R = 8.314\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$。',
      substitute: '$K^{\\ominus} = \\exp\\!\\left(-\\dfrac{-26110}{8.314 \\times 1273}\\right) = \\exp(2.467)$',
      result: '$K^{\\ominus} \\approx 11.8$',
      note: '纯固体 $\\ce{CaCO3(s)}$ 与 $\\ce{CaO(s)}$ 活度为 $1$，故 $K^{\\ominus} = p(\\ce{CO2})/p^{\\ominus}$，平衡分压约为 $11.8\\times 100\\ \\mathrm{kPa}$。',
    },
    confusableTip: '$K^{\\ominus}$ 无量纲且仅随温度与计量方程式变化；加压、改浓度、加催化剂绝不改变 $K^{\\ominus}$！',
  },
  'kc': {
    formulas: [
      { label: '浓度平衡常数定义', latex: '$K_c = \\dfrac{c(\\mathrm{G})^g c(\\mathrm{D})^d}{c(\\mathrm{A})^a c(\\mathrm{B})^b}$', condition: '可逆反应达平衡，纯固体/纯液体不写入表达式', calcTemplateId: 'ch2_dg_k', calcChapterId: 'ch2' },
      { label: '与压力平衡常数换算', latex: '$K_p = K_c (RT)^{\\Delta\\nu_{\\mathrm{g}}}$', condition: '理想气体可逆反应，注意 $R$ 单位与压力/浓度单位匹配', calcTemplateId: 'ch2_dg_k', calcChapterId: 'ch2' },
    ],
    workedExample: {
      title: '气相平衡三段式求 $K_c$',
      given: '定温下 $1.0\\ \\mathrm{L}$ 容器中放入 $1.0\\ \\mathrm{mol}\\ \\ce{H2}$ 和 $1.0\\ \\mathrm{mol}\\ \\ce{I2(g)}$，反应 $\\ce{H2(g) + I2(g) <=> 2HI(g)}$ 达平衡时有 $1.6\\ \\mathrm{mol}\\ \\ce{HI}$，求 $K_c$。',
      substitute: '平衡浓度：$c(\\ce{H2})=c(\\ce{I2})=0.20\\ \\mathrm{mol\\cdot L^{-1}}$，$c(\\ce{HI})=1.6\\ \\mathrm{mol\\cdot L^{-1}}$；$K_c = \\dfrac{1.6^2}{0.20\\times 0.20}$',
      result: '$K_c = 64$',
      note: '该反应 $\\Delta\\nu_{\\mathrm{g}} = 0$，故 $K_c = K_p = K^{\\ominus} = 64$。',
    },
    confusableTip: '写平衡常数务必先查清系数是否配平、纯固体/纯液体是否已剔除。',
  },
  'kp': {
    formulas: [
      { label: '分压平衡常数定义', latex: '$K_p = \\dfrac{p(\\mathrm{G})^g p(\\mathrm{D})^d}{p(\\mathrm{A})^a p(\\mathrm{B})^b}$', condition: '气相反应平衡态，与 $K^{\\ominus}$ 的关系为 $K^{\\ominus} = K_p / (p^{\\ominus})^{\\Delta\\nu_{\\mathrm{g}}}$', calcTemplateId: 'ch2_dg_k', calcChapterId: 'ch2' },
      { label: '与 $K_c$ 换算关系', latex: '$K_p = K_c (RT)^{\\Delta\\nu_{\\mathrm{g}}}$', condition: '理想气体体系', calcTemplateId: 'ch2_dg_k', calcChapterId: 'ch2' },
    ],
    workedExample: {
      title: '异相分解平衡总压计算',
      given: '$21.8\\ ^\\circ\\mathrm{C}$ 时 $\\ce{NH4HS(s) <=> NH3(g) + H2S(g)}$ 的 $K^{\\ominus} = 0.070$（$p^{\\ominus} = 100\\ \\mathrm{kPa}$），求平衡总压 $p_{\\text{总}}$。',
      substitute: '设 $p(\\ce{NH3}) = p(\\ce{H2S}) = x$，则 $(x/100)^2 = 0.070 \\Rightarrow x = 100\\sqrt{0.070} = 26.5\\ \\mathrm{kPa}$',
      result: '$p_{\\text{总}} = 2x \\approx 53\\ \\mathrm{kPa}$',
      note: '纯固体 $\\ce{NH4HS(s)}$ 不写入平衡表达式，平衡总压是两种气体分压之和。',
    },
    confusableTip: '易错：算出的 $x$ 是单组分分压而非总压，且标准态分压必须除以 $p^{\\ominus} = 100\\ \\mathrm{kPa}$。',
  },
  'q-quotient': {
    formulas: [
      { label: '反应商定义式', latex: '$Q = \\prod (a_{\\mathrm{B}})^{\\nu_{\\mathrm{B}}}$', condition: '任意时刻的浓度/分压（形式与 $K^{\\ominus}$ 完全相同，纯固/液取 $1$）', calcTemplateId: 'ch2_dg_k', calcChapterId: 'ch2' },
      { label: '等温方程方向判据', latex: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}} = \\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} + RT\\ln Q = RT\\ln\\dfrac{Q}{K^{\\ominus}}$', condition: '$Q < K^{\\ominus}$ 正向自发；$Q = K^{\\ominus}$ 平衡；$Q > K^{\\ominus}$ 逆向自发', calcTemplateId: 'ch2_dg_k', calcChapterId: 'ch2' },
      { label: '能斯特电池反应商', latex: '$E = E^{\\ominus} - \\dfrac{0.05917}{n}\\lg Q$', condition: '$298.15\\ \\mathrm{K}$ 电池总反应', calcTemplateId: 'ch4_nernst_cell', calcChapterId: 'ch4' },
    ],
    workedExample: {
      title: '教材例题 2.4：非标准态 $\\ce{Ag2CO3(s)}$ 分解判向',
      given: '$400\\ \\mathrm{K}$ 时 $\\ce{Ag2CO3(s) <=> Ag2O(s) + CO2(g)}$ 的 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = +15.76\\ \\mathrm{kJ\\cdot mol^{-1}}$，空气中 $p(\\ce{CO2}) = 0.030\\ \\mathrm{kPa}$。',
      substitute: '$Q = \\dfrac{0.030}{100} = 3.0\\times 10^{-4}$；$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}} = 15.76 + \\dfrac{8.314\\times 400\\times \\ln(3.0\\times 10^{-4})}{1000}$',
      result: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}} = -11.22\\ \\mathrm{kJ\\cdot mol^{-1}} < 0$（正向自发分解）',
      note: '虽然标准态下 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} > 0$，但空气中 $\\ce{CO2}$ 分压极低使 $Q$ 很小，逆转了自发方向。',
    },
    confusableTip: '大写 $Q$ 在第 1 章表示热量、第 2/4 章表示反应商（无量纲），答题时根据上下文区分，写 $Q$ 切勿忘记化学计量数幂次。',
  },
  'ka': {
    formulas: [
      { label: '一元弱酸解离常数', latex: '$K_{\\mathrm{a}} = \\dfrac{c(\\ce{H+})c(\\ce{A-})}{c(\\ce{HA})} = \\dfrac{c\\alpha^2}{1 - \\alpha}$', condition: '稀水溶液、指定温度；仅随温度变化', calcTemplateId: 'ch3_ph_acid', calcChapterId: 'ch3' },
      { label: '最简近似求 $c(\\ce{H+})$', latex: '$c(\\ce{H+}) \\approx \\sqrt{K_{\\mathrm{a}} c}$', condition: '适用条件：$c / K_{\\mathrm{a}} \\ge 500$（即 $\\alpha < 5\\%$）且 $c K_{\\mathrm{a}} \\ge 20 K_{\\mathrm{w}}$', calcTemplateId: 'ch3_ph_acid', calcChapterId: 'ch3' },
      { label: '共轭酸碱对关系', latex: '$K_{\\mathrm{a}} \\cdot K_{\\mathrm{b}} = K_{\\mathrm{w}} = 1.0\\times 10^{-14}$', condition: '$25\\ ^\\circ\\mathrm{C}$ 水溶液中共轭酸碱对', calcTemplateId: 'ch3_ph_acid', calcChapterId: 'ch3' },
      { label: '酸缓冲溶液方程', latex: '$\\mathrm{pH} = \\mathrm{p}K_{\\mathrm{a}} + \\lg\\dfrac{c(\\text{共轭碱})}{c(\\text{弱酸})}$', condition: '含共轭酸碱对的缓冲溶液，$\\mathrm{p}K_{\\mathrm{a}} = -\\lg K_{\\mathrm{a}}$', calcTemplateId: 'ch3_buffer_acid', calcChapterId: 'ch3' },
    ],
    workedExample: {
      title: '教材例题 3.3：求纯醋酸溶液 $c(\\ce{H+})$ 与 $\\mathrm{pH}$',
      given: '$25\\ ^\\circ\\mathrm{C}$ 时 $0.100\\ \\mathrm{mol\\cdot L^{-1}}$ $\\ce{HAc}$ 溶液，$K_{\\mathrm{a}} = 1.76\\times 10^{-5}$。',
      substitute: '验证 $c/K_{\\mathrm{a}} = 5682 > 500$，用最简式：$c(\\ce{H+}) = \\sqrt{1.76\\times 10^{-5}\\times 0.100}$',
      result: '$c(\\ce{H+}) = 1.33\\times 10^{-3}\\ \\mathrm{mol\\cdot L^{-1}}$，$\\mathrm{pH} = 2.88$',
      note: '若 $c/K_{\\mathrm{a}} < 500$，须用一元二次方程 $c(\\ce{H+})^2 + K_{\\mathrm{a}} c(\\ce{H+}) - K_{\\mathrm{a}} c = 0$ 精确求解。',
    },
    confusableTip: '稀释弱酸时解离度 $\\alpha$ 增大，但 $K_{\\mathrm{a}}$ 仅随温度变化保持不变，$c(\\ce{H+})$ 反而减小。',
  },
  'kb': {
    formulas: [
      { label: '一元弱碱解离常数', latex: '$K_{\\mathrm{b}} = \\dfrac{c(\\ce{BH+})c(\\ce{OH-})}{c(\\ce{B})} = \\dfrac{c\\alpha^2}{1 - \\alpha}$', condition: '稀水溶液、指定温度', calcTemplateId: 'ch3_ph_base', calcChapterId: 'ch3' },
      { label: '最简近似求 $c(\\ce{OH-})$', latex: '$c(\\ce{OH-}) \\approx \\sqrt{K_{\\mathrm{b}} c}$', condition: '$c / K_{\\mathrm{b}} \\ge 500$ 且 $c K_{\\mathrm{b}} \\ge 20 K_{\\mathrm{w}}$', calcTemplateId: 'ch3_ph_base', calcChapterId: 'ch3' },
      { label: '弱碱缓冲溶液方程', latex: '$\\mathrm{pOH} = \\mathrm{p}K_{\\mathrm{b}} + \\lg\\dfrac{c(\\text{共轭酸})}{c(\\text{弱碱})},\\quad \\mathrm{pH} = 14 - \\mathrm{pOH}$', condition: '$25\\ ^\\circ\\mathrm{C}$ 弱碱-共轭酸缓冲体系', calcTemplateId: 'ch3_buffer_base', calcChapterId: 'ch3' },
    ],
    workedExample: {
      title: '教材 P121 第 11 题：纯氨水溶液 $\\mathrm{pH}$ 计算',
      given: '$25\\ ^\\circ\\mathrm{C}$ 时 $0.20\\ \\mathrm{mol\\cdot L^{-1}}$ $\\ce{NH3}$ 溶液，$K_{\\mathrm{b}} = 1.8\\times 10^{-5}$。',
      substitute: '$c(\\ce{OH-}) \\approx \\sqrt{1.8\\times 10^{-5}\\times 0.20} = 1.90\\times 10^{-3}\\ \\mathrm{mol\\cdot L^{-1}}$，$\\mathrm{pOH} = -\\lg(1.90\\times 10^{-3}) = 2.72$',
      result: '$\\mathrm{pH} = 14 - 2.72 = 11.28$',
      note: '求弱碱溶液 $\\mathrm{pH}$ 最容易忘记最后一步用 $14 - \\mathrm{pOH}$ 转换！',
    },
    confusableTip: '勿把弱碱解离常数 $K_{\\mathrm{b}}$ 与沸点升高常数 $K_{\\mathrm{b}}$（依数性）混淆；弱碱算出的先是 $\\mathrm{pOH}$，别当成 $\\mathrm{pH}$ 直接交卷。',
  },
  'kw': {
    formulas: [
      { label: '水的离子积定义', latex: '$K_{\\mathrm{w}} = c(\\ce{H+})\\cdot c(\\ce{OH-}) = 1.0\\times 10^{-14}$', condition: '$25\\ ^\\circ\\mathrm{C}$ 稀水溶液（吸热解离，升温 $K_{\\mathrm{w}}$ 增大）', calcTemplateId: 'ch3_ph_acid', calcChapterId: 'ch3' },
      { label: '共轭酸碱常数换算', latex: '$K_{\\mathrm{a}} \\cdot K_{\\mathrm{b}} = K_{\\mathrm{w}}$', condition: '任意水溶液中一对共轭酸碱（如 $\\ce{NH4+}$ 与 $\\ce{NH3}$）', calcTemplateId: 'ch3_ph_acid', calcChapterId: 'ch3' },
      { label: '对数形式', latex: '$\\mathrm{pH} + \\mathrm{pOH} = \\mathrm{p}K_{\\mathrm{w}} = 14.00$', condition: '$25\\ ^\\circ\\mathrm{C}$', calcTemplateId: 'ch3_ph_acid', calcChapterId: 'ch3' },
    ],
    workedExample: {
      title: '由 $\\ce{NH3}$ 的 $K_{\\mathrm{b}}$ 换算共轭酸 $\\ce{NH4+}$ 的 $K_{\\mathrm{a}}$',
      given: '$25\\ ^\\circ\\mathrm{C}$ 时 $K_{\\mathrm{b}}(\\ce{NH3}) = 1.8\\times 10^{-5}$，$K_{\\mathrm{w}} = 1.0\\times 10^{-14}$。',
      substitute: '$K_{\\mathrm{a}}(\\ce{NH4+}) = \\dfrac{K_{\\mathrm{w}}}{K_{\\mathrm{b}}} = \\dfrac{1.0\\times 10^{-14}}{1.8\\times 10^{-5}}$',
      result: '$K_{\\mathrm{a}}(\\ce{NH4+}) = 5.56\\times 10^{-10}$',
      note: '该换算是处理 P121 第 15 题“弱碱与强酸恰好完全中和”情形的关键一步。',
    },
    confusableTip: '水的解离是吸热过程，温度升高时 $K_{\\mathrm{w}}$ 增大，纯水 $\\mathrm{pH} < 7$ 但依然呈中性（$c(\\ce{H+}) = c(\\ce{OH-})$）。',
  },
  'ksp': {
    formulas: [
      { label: '溶度积表达式', latex: '$K_{\\mathrm{sp}}^{\\ominus}(\\ce{A_m B_n}) = [c(\\ce{A^{n+}})/c^{\\ominus}]^m [c(\\ce{B^{m-}})/c^{\\ominus}]^n$', condition: '难溶强电解质饱和溶液，仅随温度变化（本考纲为非重点/了解即可）', calcTemplateId: 'ch3_ksp', calcChapterId: 'ch3' },
      { label: '与溶解度 $s$ 换算（AB 型）', latex: '$K_{\\mathrm{sp}}^{\\ominus} = s^2,\\quad s = \\sqrt{K_{\\mathrm{sp}}^{\\ominus}}$', condition: '$\\mathrm{AB}$ 型难溶盐（如 $\\ce{AgCl}$）在纯水中且不计水解', calcTemplateId: 'ch3_ksp', calcChapterId: 'ch3' },
    ],
    workedExample: {
      title: '纯水中 $\\ce{AgCl}$ 溶解度估算',
      given: '$25\\ ^\\circ\\mathrm{C}$ 时 $K_{\\mathrm{sp}}^{\\ominus}(\\ce{AgCl}) = 1.77\\times 10^{-10}$，求纯水中饱和溶解度 $s$。',
      substitute: '$s = \\sqrt{K_{\\mathrm{sp}}^{\\ominus}} = \\sqrt{1.77\\times 10^{-10}}$',
      result: '$s = 1.33\\times 10^{-5}\\ \\mathrm{mol\\cdot L^{-1}}$',
      note: '沉淀平衡在本次期末重整大纲中属于降低优先级内容，掌握基本溶度积规则即可。',
    },
    confusableTip: '不同型别难溶盐（如 $\\mathrm{AB}$ 型与 $\\mathrm{AB_2}$ 型）不能直接比 $K_{\\mathrm{sp}}$ 大小来判断溶解度高低，必须换算为 $s$ 再比较。',
  },
  'alpha-deg': {
    formulas: [
      { label: '解离度定义式', latex: '$\\alpha = \\dfrac{c_{\\text{已解离}}}{c_0} \\times 100\\%$', condition: '弱电解质水溶液解离平衡', calcTemplateId: 'ch3_ph_acid', calcChapterId: 'ch3' },
      { label: '奥斯特瓦尔德稀释定律', latex: '$K_{\\mathrm{a}} = \\dfrac{c\\alpha^2}{1 - \\alpha} \\implies \\alpha \\approx \\sqrt{\\dfrac{K_{\\mathrm{a}}}{c}}$', condition: '$\\alpha < 5\\%$（$c/K_{\\mathrm{a}} \\ge 500$）的纯一元弱酸/弱碱溶液', calcTemplateId: 'ch3_ph_acid', calcChapterId: 'ch3' },
    ],
    workedExample: {
      title: '教材例题 3.3：同离子效应前后醋酸解离度对比',
      given: '$0.100\\ \\mathrm{mol\\cdot L^{-1}}$ $\\ce{HAc}$（$K_{\\mathrm{a}} = 1.76\\times 10^{-5}$），求加入 $0.100\\ \\mathrm{mol\\cdot L^{-1}}$ $\\ce{NaAc}$ 后的解离度 $\\alpha$。',
      substitute: '缓冲液中 $c(\\ce{H+}) \\approx K_{\\mathrm{a}} = 1.76\\times 10^{-5}\\ \\mathrm{mol\\cdot L^{-1}}$，故 $\\alpha = \\dfrac{1.76\\times 10^{-5}}{0.100}$',
      result: '$\\alpha = 1.76\\times 10^{-4} = 0.0176\\%$（纯醋酸为 $1.33\\%$）',
      note: '加入共轭碱产生同离子效应，使弱酸解离度缩小约 $75$ 倍。',
    },
    confusableTip: '加水稀释使弱酸 $\\alpha$ 增大，但 $c(\\ce{H+})$ 减小；加入同离子则使 $\\alpha$ 显著减小。',
  },
  'ph': {
    formulas: [
      { label: 'pH 定义式', latex: '$\\mathrm{pH} = -\\lg c(\\ce{H+})$', condition: '稀水溶液（标准活度近似为浓度数值）', calcTemplateId: 'ch3_ph_acid', calcChapterId: 'ch3' },
      { label: '酸碱度互补关系', latex: '$\\mathrm{pH} + \\mathrm{pOH} = 14.00$', condition: '$25\\ ^\\circ\\mathrm{C}$ 水溶液', calcTemplateId: 'ch3_ph_base', calcChapterId: 'ch3' },
      { label: '亨德森-哈塞尔巴尔赫缓冲方程', latex: '$\\mathrm{pH} = \\mathrm{p}K_{\\mathrm{a}} + \\lg\\dfrac{c(\\text{共轭碱})}{c(\\text{弱酸})}$', condition: '酸型缓冲溶液（共轭碱与弱酸处于同一总体积，可直接用物质的量之比）', calcTemplateId: 'ch3_buffer_acid', calcChapterId: 'ch3' },
    ],
    workedExample: {
      title: '教材 P121 第 17 题型：缓冲溶液 $\\mathrm{pH}$ 计算',
      given: '某缓冲液含 $0.110\\ \\mathrm{mol}$ $\\ce{HAc}$ 与 $0.090\\ \\mathrm{mol}$ $\\ce{NaAc}$（$\\mathrm{p}K_{\\mathrm{a}} = 4.754$），求溶液 $\\mathrm{pH}$。',
      substitute: '$\\mathrm{pH} = 4.754 + \\lg\\dfrac{0.090}{0.110} = 4.754 - 0.087$',
      result: '$\\mathrm{pH} = 4.67$',
      note: '缓冲溶液中两共轭组分体积相同，浓度比可直接用物质的量之比代入。',
    },
    confusableTip: '酸缓冲方程对数项分子是共轭碱、分母是弱酸；若算弱碱缓冲液应先求 $\\mathrm{pOH}$ 再用 $14 - \\mathrm{pOH}$ 得 $\\mathrm{pH}$。',
  },
  'poh': {
    formulas: [
      { label: 'pOH 定义式', latex: '$\\mathrm{pOH} = -\\lg c(\\ce{OH-})$', condition: '稀水溶液', calcTemplateId: 'ch3_ph_base', calcChapterId: 'ch3' },
      { label: '弱碱缓冲方程', latex: '$\\mathrm{pOH} = \\mathrm{p}K_{\\mathrm{b}} + \\lg\\dfrac{c(\\text{共轭酸})}{c(\\text{弱碱})}$', condition: '弱碱-共轭酸缓冲溶液', calcTemplateId: 'ch3_buffer_base', calcChapterId: 'ch3' },
    ],
    workedExample: {
      title: '弱碱缓冲液由 $\\mathrm{pOH}$ 求 $\\mathrm{pH}$',
      given: '$0.20\\ \\mathrm{mol\\cdot L^{-1}}$ $\\ce{NH3}$ 与 $0.20\\ \\mathrm{mol\\cdot L^{-1}}$ $\\ce{NH4Cl}$ 混合液（$K_{\\mathrm{b}} = 1.8\\times 10^{-5}$）。',
      substitute: '$\\mathrm{pOH} = -\\lg(1.8\\times 10^{-5}) + \\lg(0.20/0.20) = 4.74$',
      result: '$\\mathrm{pH} = 14 - 4.74 = 9.26$',
      note: '等浓度弱碱-共轭酸缓冲液的 $\\mathrm{pOH} = \\mathrm{p}K_{\\mathrm{b}}$。',
    },
    confusableTip: '选择题常见陷阱：题干问 $\\mathrm{pOH}$ 还是 $\\mathrm{pH}$？看清再作答，二者在 $25\\ ^\\circ\\mathrm{C}$ 下相加等于 $14$。',
  },
  'e-std': {
    formulas: [
      { label: '标准电动势定义', latex: '$E^{\\ominus} = \\varphi^{\\ominus}(\\text{正极}) - \\varphi^{\\ominus}(\\text{负极})$', condition: '标准态原电池，始终用高电势减低电势使 $E^{\\ominus} > 0$', calcTemplateId: 'ch4_nernst_cell', calcChapterId: 'ch4' },
      { label: '与标准吉布斯自由能关系', latex: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -nFE^{\\ominus}$', condition: '$F = 96485\\ \\mathrm{C\\cdot mol^{-1}}$（必背常数）', calcTemplateId: 'ch4_dg_k', calcChapterId: 'ch4' },
      { label: '与标准平衡常数关系', latex: '$\\lg K^{\\ominus} = \\dfrac{nE^{\\ominus}}{0.05917}$', condition: '$298.15\\ \\mathrm{K}$ 氧化还原总反应', calcTemplateId: 'ch4_dg_k', calcChapterId: 'ch4' },
      { label: '电池能斯特方程', latex: '$E = E^{\\ominus} - \\dfrac{0.05917}{n}\\lg Q$', condition: '$298.15\\ \\mathrm{K}$ 非标准态原电池', calcTemplateId: 'ch4_nernst_cell', calcChapterId: 'ch4' },
    ],
    workedExample: {
      title: '教材 $\\ce{Zn}/\\ce{Cu}$ 原电池 $E^{\\ominus}$ 与 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}$ 计算',
      given: '$298.15\\ \\mathrm{K}$ 时 $\\varphi^{\\ominus}(\\ce{Cu^{2+}/Cu}) = +0.340\\ \\mathrm{V}$，$\\varphi^{\\ominus}(\\ce{Zn^{2+}/Zn}) = -0.763\\ \\mathrm{V}$，$n = 2$。',
      substitute: '$E^{\\ominus} = 0.340 - (-0.763) = 1.103\\ \\mathrm{V}$；$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -2\\times 96485\\times 1.103 / 1000$',
      result: '$E^{\\ominus} = 1.103\\ \\mathrm{V}$，$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -212.85\\ \\mathrm{kJ\\cdot mol^{-1}}$',
      note: '再由 $\\lg K^{\\ominus} = 2\\times 1.103 / 0.05917 = 37.28$ 得 $K^{\\ominus} \\approx 1.9\\times 10^{37}$。',
    },
    confusableTip: '反应系数翻倍时 $E^{\\ominus}$ 不变（强度性质），但 $n$ 与 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}$ 随之翻倍。',
  },
  'phi-std': {
    formulas: [
      { label: '半反应能斯特方程', latex: '$\\varphi = \\varphi^{\\ominus} + \\dfrac{0.05917}{n}\\lg\\dfrac{a_{\\text{氧化态}}}{a_{\\text{还原态}}}$', condition: '$298.15\\ \\mathrm{K}$，氧化态在分子、还原态在分母，含氧酸根须计入 $\\ce{H+}$ 幂次', calcTemplateId: 'ch4_nernst_elec', calcChapterId: 'ch4' },
      { label: '标准电动势差值', latex: '$E^{\\ominus} = \\varphi^{\\ominus}(+) - \\varphi^{\\ominus}(-)$', condition: '标准态原电池正极减负极', calcTemplateId: 'ch4_nernst_cell', calcChapterId: 'ch4' },
    ],
    workedExample: {
      title: '教材 P162 第 10 题：$\\mathrm{pH}$ 对 $\\varphi(\\ce{MnO4-}/\\ce{Mn^{2+}})$ 的影响',
      given: '$298.15\\ \\mathrm{K}$ 时 $\\varphi^{\\ominus}(\\ce{MnO4-}/\\ce{Mn^{2+}}) = +1.507\\ \\mathrm{V}$，半反应 $\\ce{MnO4- + 8H+ + 5e- -> Mn^{2+} + 4H2O}$，除 $\\ce{H+}$ 外活度均为 $1$，求 $\\mathrm{pH}=4.0$ 时的 $\\varphi$。',
      substitute: '$\\varphi = 1.507 + \\dfrac{0.05917}{5}\\lg[10^{-4\\times 8}] = 1.507 - 0.09467\\times 4.0$',
      result: '$\\varphi = 1.128\\ \\mathrm{V}$',
      note: '酸性减弱（$\\mathrm{pH}$ 升高）导致 $\\ce{MnO4-}$ 电极电势大幅下降，氧化能力显著减弱。',
    },
    confusableTip: '半反应写加号（$\\varphi = \\varphi^{\\ominus} + \\frac{0.05917}{n}\\lg\\frac{\\text{氧}}{\\text{还}}$），电池总反应写减号（$E = E^{\\ominus} - \\frac{0.05917}{n}\\lg Q$），符号千万别搞反！',
  },
  'n-elec': {
    formulas: [
      { label: '电化学自由能', latex: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -nFE^{\\ominus}$', condition: '$n$ 为配平后电极反应或总反应中转移电子的物质的量', calcTemplateId: 'ch4_dg_k', calcChapterId: 'ch4' },
      { label: '理想气体状态方程', latex: '$pV = nRT$', condition: '低压力理想气体，$n$ 表示气体物质的量（$\\mathrm{mol}$）', calcTemplateId: 'ch1_ideal_gas', calcChapterId: 'ch1' },
      { label: '能斯特方程电子数项', latex: '$E = E^{\\ominus} - \\dfrac{0.05917}{n}\\lg Q$', condition: '$298.15\\ \\mathrm{K}$，$n$ 取总反应实际转移电子数', calcTemplateId: 'ch4_nernst_cell', calcChapterId: 'ch4' },
    ],
    workedExample: {
      title: '铜银原电池配平确定转移电子数 $n$',
      given: '负极 $\\ce{Cu -> Cu^{2+} + 2e-}$，正极 $\\ce{Ag+ + e- -> Ag}$，合并写出总反应并确定 $n$。',
      substitute: '将正极半反应乘以 $2$ 得 $\\ce{2Ag+ + 2e- -> 2Ag}$，相加消去电子得 $\\ce{Cu + 2Ag+ -> Cu^{2+} + 2Ag}$',
      result: '转移电子数 $n = 2$',
      note: '代入能斯特方程与 $\\lg K^{\\ominus} = nE^{\\ominus}/0.05917$ 时必须使用配平总反应的 $n = 2$，同时 $Q$ 中 $\\ce{Ag+}$ 须取平方！',
    },
    confusableTip: '符号 $n$ 在不同章含义不同：第 1 章为物质的量、第 4 章为转移电子数、第 5 章为主量子数，务必按场景识别。',
  },
  'faraday': {
    formulas: [
      { label: '法拉第常数定义', latex: '$F = N_{\\mathrm{A}} e = 96485\\ \\mathrm{C\\cdot mol^{-1}}$', condition: '老师明确强调考试不提供、必须背熟的常数之一！', calcTemplateId: 'ch4_dg_k', calcChapterId: 'ch4' },
      { label: '电化学自由能换算', latex: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -nFE^{\\ominus}$', condition: '结果单位为 $\\mathrm{J\\cdot mol^{-1}}$，换算成 $\\mathrm{kJ\\cdot mol^{-1}}$ 需除以 $1000$', calcTemplateId: 'ch4_dg_k', calcChapterId: 'ch4' },
    ],
    workedExample: {
      title: '由锡铅电池 $E^{\\ominus}$ 求 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}$',
      given: '$E^{\\ominus} = 0.012\\ \\mathrm{V}$，$n = 2$，$F = 96485\\ \\mathrm{C\\cdot mol^{-1}}$。',
      substitute: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -2 \\times 96485 \\times 0.012 = -2315.6\\ \\mathrm{J\\cdot mol^{-1}}$',
      result: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -2.32\\ \\mathrm{kJ\\cdot mol^{-1}}$',
      note: '因 $1\\ \\mathrm{C\\cdot V} = 1\\ \\mathrm{J}$，最终结果除以 $1000$ 即得 $\\mathrm{kJ\\cdot mol^{-1}}$。',
    },
    confusableTip: '考试不给 $F = 96485\\ \\mathrm{C\\cdot mol^{-1}}$ 与 $R = 8.314\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$，务必牢记数值与单位，别忘除以 $1000$ 变 $\\mathrm{kJ}$。',
  },
  'r-gas': {
    formulas: [
      { label: '理想气体状态方程', latex: '$pV = nRT$', condition: '老师强调考试不提供、必须背熟：$R = 8.314\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$', calcTemplateId: 'ch1_ideal_gas', calcChapterId: 'ch1' },
      { label: '等压等容反应热换算', latex: '$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}} - \\Delta_{\\mathrm{r}}U_{\\mathrm{m}} = \\Delta\\nu_{\\mathrm{g}} RT$', condition: '理想气体反应，除以 $1000$ 统一为 $\\mathrm{kJ}$', calcTemplateId: 'ch1_qp_qv', calcChapterId: 'ch1' },
      { label: '热力学平衡常数方程', latex: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -RT\\ln K^{\\ominus}$', condition: '$T$ 必须用开尔文 $\\mathrm{K} = t + 273.15$', calcTemplateId: 'ch2_dg_k', calcChapterId: 'ch2' },
    ],
    workedExample: {
      title: '用理想气体方程求收集氢气的物质的量',
      given: '$25\\ ^\\circ\\mathrm{C}$（$298.15\\ \\mathrm{K}$）下，$p(\\ce{H2}) = 95.53\\ \\mathrm{kPa}$，$V = 2.50\\ \\mathrm{L}$，$R = 8.314\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$。',
      substitute: '$n = \\dfrac{pV}{RT} = \\dfrac{95.53 \\times 2.50}{8.314 \\times 298.15}$',
      result: '$n = 0.0963\\ \\mathrm{mol}$',
      note: '因 $1\\ \\mathrm{kPa\\cdot L} = 1\\ \\mathrm{J}$，使用 $\\mathrm{kPa}$ 与 $\\mathrm{L}$ 时可直接配 $R = 8.314$，无需额外转换！',
    },
    confusableTip: '必背 $R = 8.314\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$；在热力学公式中与 $\\mathrm{kJ}$ 相加减时一定要除以 $1000$！',
  },
  'k-rate': {
    formulas: [
      { label: '质量作用定律速率方程', latex: '$v = k\\, c(\\mathrm{A})^x c(\\mathrm{B})^y$', condition: '反应级数 $x, y$ 由实验测定；仅基元反应等于计量系数', calcTemplateId: 'ch2_arrhenius', calcChapterId: 'ch2' },
      { label: '阿伦尼乌斯方程', latex: '$k = A e^{-E_{\\mathrm{a}}/(RT)}$', condition: '$k$ 仅随温度、催化剂与反应本性变化，不随反应物浓度改变', calcTemplateId: 'ch2_arrhenius', calcChapterId: 'ch2' },
    ],
    workedExample: {
      title: '由实验倍率确定速率方程级数',
      given: '速率方程 $v = k[c(\\mathrm{A})]^x[c(\\mathrm{B})]^y$，仅 $c(\\mathrm{A})$ 减半时 $v$ 降为 $1/4$；仅 $c(\\mathrm{B})$ 增至 $2$ 倍时 $v$ 增至 $1.41$ 倍。',
      substitute: '$(1/2)^x = 1/4 \\Rightarrow x = 2$；$2^y = 1.41 \\approx \\sqrt{2} \\Rightarrow y = 0.5$',
      result: '$x = 2,\\ y = 0.5$，总反应级数 $2.5$',
      note: '温度不变、未加催化剂时，改变浓度仅改变速率 $v$，速率常数 $k$ 保持不变。',
    },
    confusableTip: '小写 $k$ 是动力学速率常数（受催化剂影响），大写 $K^{\\ominus}$ 是热力学平衡常数（不受催化剂影响），绝不可混为一谈！',
  },
  'ea': {
    formulas: [
      { label: '阿伦尼乌斯指数式', latex: '$k = A e^{-E_{\\mathrm{a}}/(RT)}$', condition: '$E_{\\mathrm{a}}$ 越小反应越快；催化剂通过降低 $E_{\\mathrm{a}}$ 加速反应', calcTemplateId: 'ch2_arrhenius', calcChapterId: 'ch2' },
      { label: '双温度对比式', latex: '$\\ln\\dfrac{k_2}{k_1} = \\dfrac{E_{\\mathrm{a}}}{R}\\left(\\dfrac{1}{T_1} - \\dfrac{1}{T_2}\\right)$', condition: '本考纲对复杂阿伦尼乌斯计算降优先级，重点掌握定性规律', calcTemplateId: 'ch2_arrhenius', calcChapterId: 'ch2' },
      { label: '正逆反应活化能与焓变', latex: '$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}} = E_{\\mathrm{a,正}} - E_{\\mathrm{a,逆}}$', condition: '同一反应途径；催化剂同等数值降低 $E_{\\mathrm{a,正}}$ 与 $E_{\\mathrm{a,逆}}$', calcTemplateId: 'ch2_arrhenius', calcChapterId: 'ch2' },
    ],
    workedExample: {
      title: '催化剂对正逆活化能与焓变的影响判断',
      given: '某可逆放热反应 $E_{\\mathrm{a,正}} = 80\\ \\mathrm{kJ\\cdot mol^{-1}}$，$E_{\\mathrm{a,逆}} = 120\\ \\mathrm{kJ\\cdot mol^{-1}}$，加入催化剂使 $E_{\\mathrm{a,正}}$ 降至 $50\\ \\mathrm{kJ\\cdot mol^{-1}}$，求新的 $E_{\\mathrm{a,逆}}$ 与 $\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}$。',
      substitute: '$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}} = 80 - 120 = -40\\ \\mathrm{kJ\\cdot mol^{-1}}$（不变）；$E\'_{\\mathrm{a,逆}} = 50 - (-40)$',
      result: '$E\'_{\\mathrm{a,逆}} = 90\\ \\mathrm{kJ\\cdot mol^{-1}}$（正逆均降低 $30\\ \\mathrm{kJ\\cdot mol^{-1}}$）',
      note: '催化剂同等数值（不是同等倍数！）降低正逆活化能，不改变反应焓变与平衡位置。',
    },
    confusableTip: '易错：催化剂是使正逆活化能降低“相同数值”，而非“相同倍数”。',
  },
  'a-arrhenius': {
    formulas: [
      { label: '阿伦尼乌斯方程', latex: '$k = A e^{-E_{\\mathrm{a}}/(RT)}$', condition: '$A$ 为指前因子，与反应物本性及有效碰撞频率有关，单位与 $k$ 相同', calcTemplateId: 'ch2_arrhenius', calcChapterId: 'ch2' },
    ],
    workedExample: {
      title: '由 $\\ln k - 1/T$ 直线截距识别指前因子 $A$',
      given: '将阿伦尼乌斯方程取自然对数得 $\\ln k = \\ln A - \\dfrac{E_{\\mathrm{a}}}{R}\\cdot\\dfrac{1}{T}$。',
      substitute: '以 $\\ln k$ 对 $1/T$ 作图，直线纵轴截距即 $\\ln A$，斜率为 $-E_{\\mathrm{a}}/R$',
      result: '$A = e^{\\text{截距}}$',
      note: '温度无限升高（$T \\to \\infty$）时 $e^{-E_{\\mathrm{a}}/(RT)} \\to 1$，$A$ 即理论上可能达到的最大速率常数。',
    },
    confusableTip: '指前因子 $A$ 与反应级数有关，不同级数反应的 $A$ 单位不同（始终与速率常数 $k$ 同单位）。',
  },
  't-half': {
    formulas: [
      { label: '一级反应半衰期', latex: '$t_{1/2} = \\dfrac{\\ln 2}{k} = \\dfrac{0.693}{k}$', condition: '一级反应特有：半衰期与初始浓度 $c_0$ 无关！', calcTemplateId: 'ch2_arrhenius', calcChapterId: 'ch2' },
      { label: '零级反应半衰期', latex: '$t_{1/2} = \\dfrac{c_0}{2k}$', condition: '零级反应，与 $c_0$ 成正比', calcTemplateId: 'ch2_arrhenius', calcChapterId: 'ch2' },
    ],
    workedExample: {
      title: '由一级反应速率常数求半衰期',
      given: '某放射性核素按一级动力学衰变，速率常数 $k = 0.03465\\ \\mathrm{min^{-1}}$，求半衰期 $t_{1/2}$ 及经过 $40\\ \\mathrm{min}$ 后剩余比例。',
      substitute: '$t_{1/2} = \\dfrac{0.693}{0.03465} = 20.0\\ \\mathrm{min}$；$40\\ \\mathrm{min} = 2\\,t_{1/2}$，剩余 $(1/2)^2$',
      result: '$t_{1/2} = 20.0\\ \\mathrm{min}$，剩余 $25\\%$',
      note: '判别一级反应的常用特征：无论初始浓度多大，消耗一半所需时间始终相等。',
    },
    confusableTip: '只有一级反应的半衰期与起始浓度无关；零级与二级反应的 $t_{1/2}$ 均依赖 $c_0$。',
  },
  'qn-n': {
    formulas: [
      { label: '电子层轨道数与最多电子数', latex: '$\\text{轨道数} = n^2,\\quad \\text{最多电子数} = 2n^2$', condition: '$n = 1, 2, 3, \\dots$ 正整数；决定电子层与氢原子全部能量', calcTemplateId: 'ch5_quantum', calcChapterId: 'ch5' },
      { label: '波尔氢原子能级公式', latex: '$E_n = -\\dfrac{13.6}{n^2}\\ \\mathrm{eV}$', condition: '仅适用于氢原子及类氢离子', calcTemplateId: 'ch5_quantum', calcChapterId: 'ch5' },
    ],
    workedExample: {
      title: '确定第 3 电子层的亚层、轨道数与最大容量',
      given: '主量子数 $n = 3$（M 层），求允许的角量子数 $l$、总轨道数及最多容纳电子数。',
      substitute: '$l = 0, 1, 2$（对应 $3s, 3p, 3d$）；轨道数 $= 3^2 = 9$；最多电子数 $= 2\\times 3^2$',
      result: '共 $3$ 个亚层、$9$ 条原子轨道，最多容纳 $18$ 个电子',
      note: '口诀：“$n$ 定层、$l$ 定型、$m$ 定向、$m_s$ 定自旋”。',
    },
    confusableTip: '单电子氢原子能量仅取决于 $n$；多电子原子轨道能量由 $n$ 和 $l$ 共同决定（存在能级交错，如 $4s < 3d$）。',
  },
  'qn-l': {
    formulas: [
      { label: '角量子数取值约束', latex: '$l = 0, 1, 2, \\dots, n - 1$', condition: '$l = 0,1,2,3$ 依次对应 $s,p,d,f$ 亚层，决定电子云形状', calcTemplateId: 'ch5_quantum', calcChapterId: 'ch5' },
      { label: '亚层轨道数与容量', latex: '$\\text{轨道数} = 2l + 1,\\quad \\text{最多电子数} = 2(2l + 1)$', condition: '同一亚层内各轨道能量相等（简并轨道）', calcTemplateId: 'ch5_quantum', calcChapterId: 'ch5' },
      { label: '徐光宪能级近似规则', latex: '$E \\propto n + 0.7l$', condition: '判断多电子原子轨道近似填充次序（如 $4s: 4.0 < 3d: 4.4$）', calcTemplateId: 'ch5_quantum', calcChapterId: 'ch5' },
    ],
    workedExample: {
      title: '判断 $3d$ 亚层的量子数与最大电子数',
      given: '已知某原子轨道亚层为 $3d$，求其 $n, l$ 值、磁量子数 $m$ 取值及最多容纳电子数。',
      substitute: '$n = 3$，$d$ 亚层对应 $l = 2$；轨道数 $= 2\\times 2 + 1 = 5$；容量 $= 2\\times 5$',
      result: '$n = 3,\\ l = 2,\\ m = -2,-1,0,+1,+2$，最多容纳 $10$ 个电子',
      note: '角量子数最大值永远是 $n - 1$，因此不存在 $2d$ 或 $3f$ 轨道！',
    },
    confusableTip: '高频判断陷阱：“$n = 2$ 时 $l$ 可取 $0, 1, 2$”是错的！$l$ 最大只能取 $n - 1 = 1$。',
  },
  'qn-m': {
    formulas: [
      { label: '磁量子数取值范围', latex: '$m = 0, \\pm 1, \\pm 2, \\dots, \\pm l$', condition: '共 $2l + 1$ 个取值，决定原子轨道在空间的伸展方向', calcTemplateId: 'ch5_quantum', calcChapterId: 'ch5' },
    ],
    workedExample: {
      title: '检验量子数组合合法性',
      given: '判断量子数组合 $(3, 1, -2, +\\frac{1}{2})$ 是否合理。',
      substitute: '由 $|m| \\le l$，当 $l = 1$ 时 $m$ 只能取 $-1, 0, +1$，不能取 $-2$',
      result: '不合理（违背 $|m| \\le l$ 规则）',
      note: '例如 $p$ 亚层（$l=1$）对应 $m = -1,0,+1$ 共 $3$ 条等价轨道（$p_x, p_y, p_z$）。',
    },
    confusableTip: '磁量子数 $m$ 只决定空间取向，在无外磁场时不影响原子轨道能量（同亚层轨道简并）。',
  },
  'qn-ms': {
    formulas: [
      { label: '自旋磁量子数取值', latex: '$m_s = +\\dfrac{1}{2}\\ (\\uparrow)\\ \\text{或}\\ -\\dfrac{1}{2}\\ (\\downarrow)$', condition: '每条原子轨道（$n, l, m$ 相同）最多容纳 $2$ 个自旋相反的电子', calcTemplateId: 'ch5_quantum', calcChapterId: 'ch5' },
    ],
    workedExample: {
      title: '应用泡利不相容原理确定同轨道双电子状态',
      given: '氦原子 $1s^2$ 中两个电子的主、角、磁量子数均为 $(1, 0, 0)$，写出两者的完整四量子数组合。',
      substitute: '依据泡利不相容原理，两电子自旋必须相反',
      result: '$(1, 0, 0, +\\frac{1}{2})$ 与 $(1, 0, 0, -\\frac{1}{2})$',
      note: '四个量子数中，$(n, l, m)$ 确定一条原子轨道，加上 $m_s$ 才唯一确定一个电子的运动状态。',
    },
    confusableTip: '$m_s$ 只能取 $+\\frac{1}{2}$ 或 $-\\frac{1}{2}$，绝不可取 $0$ 或 $\\pm 1$。',
  },
  'sigma-bond': {
    formulas: [
      { label: '价层电子对速判公式', latex: '$\\text{VP} = \\sigma + \\text{LP},\\quad \\text{LP} = \\dfrac{V - B \\pm q}{2}$', condition: '$\\sigma$ 键数等于与中心原子相连的配位原子数；单键均为 $1\\sigma$，双键为 $1\\sigma+1\\pi$，三键为 $1\\sigma+2\\pi$', calcTemplateId: 'ch5_vsepr', calcChapterId: 'ch5' },
    ],
    workedExample: {
      title: '判断 $\\ce{CO2}$ 中的 $\\sigma$ 键数与杂化类型',
      given: '二氧化碳分子结构为 $\\ce{O=C=O}$，中心原子 $\\mathrm{C}$ 价电子数 $V = 4$。',
      substitute: '与 $\\mathrm{C}$ 相连的配位原子有 $2$ 个，故 $\\sigma = 2$；$\mathrm{O}$ 作配位原子按速判规则成键电子计 $0$，或 $\\text{LP} = (4 - 2\\times 2)/2 = 0$，价层电子对 $= 2$',
      result: '$\\ce{CO2}$ 含 $2$ 个 $\\sigma$ 键（和 $2$ 个 $\\pi$ 键），中心 $\\mathrm{C}$ 为 $sp$ 杂化，直线形',
      note: '$\\sigma$ 键沿键轴“头碰头”最大重叠，呈轴对称，可绕键轴自由旋转，键能较强。',
    },
    confusableTip: '确定杂化轨道类型只数 $\\sigma$ 键与孤对电子，绝不把 $\\pi$ 键算进杂化轨道数！',
  },
  'pi-bond': {
    formulas: [
      { label: '多重键构成规则', latex: '$\\text{双键} = 1\\sigma + 1\\pi,\\quad \\text{三键} = 1\\sigma + 2\\pi$', condition: '$\\pi$ 键由未参与杂化的平行 $p$ 轨道“肩并肩”重叠形成，不单独存在', calcTemplateId: 'ch5_vsepr', calcChapterId: 'ch5' },
    ],
    workedExample: {
      title: '统计乙烯 $\\ce{C2H4}$ 与乙炔 $\\ce{C2H2}$ 的 $\\sigma$ 键和 $\\pi$ 键数',
      given: '乙烯结构 $\\ce{H2C=CH2}$，乙炔结构 $\\ce{HC#CH}$。',
      substitute: '乙烯含 $4$ 个 $\\ce{C-H}$ 单键 + $1$ 个 $\\ce{C=C}$ 双键；乙炔含 $2$ 个 $\\ce{C-H}$ 单键 + $1$ 个 $\\ce{C#C}$ 三键',
      result: '乙烯：$5\\sigma + 1\\pi$；乙炔：$3\\sigma + 2\\pi$',
      note: '$\\pi$ 键电子云分布在键轴上下方，不能绕键轴自由旋转，重叠程度小于 $\\sigma$ 键故较易发生加成反应。',
    },
    confusableTip: '未杂化的 $p$ 轨道形成 $\\pi$ 键，不影响中心原子杂化类型；几何常数 $\\pi \\approx 3.14159$ 依语境区分。',
  },
  'z-star': {
    formulas: [
      { label: '有效核电荷数定义', latex: '$Z^* = Z - \\sigma_{\\text{屏}}$', condition: '$Z$ 为核电荷数（原子序数），$\\sigma_{\\text{屏}}$ 为其他电子对该电子的屏蔽常数', calcTemplateId: 'ch5_quantum', calcChapterId: 'ch5' },
    ],
    workedExample: {
      title: '比较同周期 $\\mathrm{Li}$ 与 $\\mathrm{F}$ 价电子受核吸引力大小',
      given: '第二周期 $\\mathrm{Li}(Z=3)$ 与 $\\mathrm{F}(Z=9)$，同层电子间屏蔽系数小于 $1$。',
      substitute: '从 $\\mathrm{Li}$ 到 $\\mathrm{F}$ 核电荷 $Z$ 每次增 $1$，而同层屏蔽 $\\sigma_{\\text{屏}}$ 仅增约 $0.35$，故 $Z^*$ 显著增大',
      result: '$Z^*(\\mathrm{F}) > Z^*(\\mathrm{Li})$，导致原子半径 $\\mathrm{F} < \\mathrm{Li}$、第一电离能 $\\mathrm{F} > \\mathrm{Li}$',
      note: '屏蔽效应与钻穿效应共同解释了多电子原子能级分裂（$E_{ns} < E_{np} < E_{nd} < E_{nf}$）与周期律趋势。',
    },
    confusableTip: '屏蔽常数 $\\sigma_{\\text{屏}}$ 与共价 $\\sigma$ 键共用希腊字母 $\\sigma$，注意结合章节语境区分。',
  },
  'c-conc': {
    formulas: [
      { label: '物质的量浓度定义', latex: '$c_{\\mathrm{B}} = \\dfrac{n_{\\mathrm{B}}}{V}$', condition: '单位 $\\mathrm{mol\\cdot L^{-1}}$（即 $\\mathrm{mol\\cdot dm^{-3}}$），$V$ 为溶液总体积', calcTemplateId: 'ch3_ph_acid', calcChapterId: 'ch3' },
      { label: '稀释定律', latex: '$c_1 V_1 = c_2 V_2$', condition: '溶液稀释前后溶质物质的量 $n_{\\mathrm{B}}$ 守恒', calcTemplateId: 'ch3_ph_acid', calcChapterId: 'ch3' },
    ],
    workedExample: {
      title: '混合溶液后总浓度计算',
      given: '将 $50.0\\ \\mathrm{mL}$、$0.20\\ \\mathrm{mol\\cdot L^{-1}}$ $\\ce{NH3}$ 与 $50.0\\ \\mathrm{mL}$、$0.20\\ \\mathrm{mol\\cdot L^{-1}}$ $\\ce{HCl}$ 混合（体积加和），求生成 $\\ce{NH4+}$ 的浓度。',
      substitute: '$n(\\ce{NH4+}) = 0.20 \\times 0.050 = 0.010\\ \\mathrm{mol}$，$V_{\\text{总}} = 100.0\\ \\mathrm{mL} = 0.100\\ \\mathrm{L}$',
      result: '$c(\\ce{NH4+}) = 0.010 / 0.100 = 0.10\\ \\mathrm{mol\\cdot L^{-1}}$',
      note: '酸碱混合求浓度时最常忘除以混合后总体积 $V_{\\text{总}}$！',
    },
    confusableTip: '物质的量浓度 $c$ 受温度影响（溶液热胀冷缩）；稀溶液沸点升高与凝固点降低公式必须用质量摩尔浓度 $b$（或 $m$），不能用 $c$！',
  },
  'b-molality': {
    formulas: [
      { label: '质量摩尔浓度定义', latex: '$b_{\\mathrm{B}} = \\dfrac{n_{\\mathrm{B}}}{m_{\\text{溶剂}}}$', condition: '单位 $\\mathrm{mol\\cdot kg^{-1}}$，分母是纯溶剂质量（$\\mathrm{kg}$），不受温度影响', calcTemplateId: 'ch3_colligative', calcChapterId: 'ch3' },
      { label: '沸点升高与凝固点降低', latex: '$\\Delta T_{\\mathrm{b}} = K_{\\mathrm{b}} b_{\\mathrm{B}},\\quad \\Delta T_{\\mathrm{f}} = K_{\\mathrm{f}} b_{\\mathrm{B}}$', condition: '难挥发非电解质稀溶液（电解质需乘有效粒子数 $i$）', calcTemplateId: 'ch3_colligative', calcChapterId: 'ch3' },
    ],
    workedExample: {
      title: '比较同质量摩尔浓度不同溶质的凝固点高低',
      given: '三份 $0.10\\ \\mathrm{mol\\cdot kg^{-1}}$ 水溶液：葡萄糖、$\\ce{NaCl}$、$\\ce{CaCl2}$，按凝固点由高到低排序。',
      substitute: '有效总质量摩尔浓度 $i\\cdot b$ 分别为：葡萄糖 $0.10$、$\\ce{NaCl}\\approx 0.20$、$\\ce{CaCl2}\\approx 0.30\\ \\mathrm{mol\\cdot kg^{-1}}$',
      result: '凝固点：葡萄糖 $>$ $\\ce{NaCl}$ $>$ $\\ce{CaCl2}$',
      note: '有效粒子数越多，$\\Delta T_{\\mathrm{f}}$ 越大，溶液凝固点越低。',
    },
    confusableTip: '质量摩尔浓度分母是“溶剂质量（kg）”而不是“溶液体积（L）”或“溶液总质量”！',
  },
  'x-molefrac': {
    formulas: [
      { label: '摩尔分数定义', latex: '$x_{\\mathrm{B}} = \\dfrac{n_{\\mathrm{B}}}{\\sum n_i},\\quad \\sum x_i = 1$', condition: '无量纲纯数，各组分摩尔分数之和恒等于 $1$', calcTemplateId: 'ch1_ideal_gas', calcChapterId: 'ch1' },
      { label: '道尔顿分压定律', latex: '$p_i = x_i p_{\\text{总}}$', condition: '理想混合气体，恒温恒容下分压与摩尔分数成正比', calcTemplateId: 'ch1_ideal_gas', calcChapterId: 'ch1' },
      { label: '拉乌尔定律', latex: '$\\Delta p = p^* x_{\\text{溶质}}$', condition: '难挥发非电解质稀溶液蒸气压下降', calcTemplateId: 'ch3_colligative', calcChapterId: 'ch3' },
    ],
    workedExample: {
      title: '混合气体组分分压计算',
      given: '容器中含 $2.0\\ \\mathrm{mol}\\ \\ce{O2}$、$3.0\\ \\mathrm{mol}\\ \\ce{N2}$、$1.0\\ \\mathrm{mol}\\ \\ce{Ar}$，总压 $120\\ \\mathrm{kPa}$，求 $p(\\ce{O2})$。',
      substitute: '$n_{\\text{总}} = 6.0\\ \\mathrm{mol}$，$x(\\ce{O2}) = 2.0 / 6.0 = 1/3$；$p(\\ce{O2}) = \\frac{1}{3}\\times 120$',
      result: '$p(\\ce{O2}) = 40\\ \\mathrm{kPa}$',
      note: '理想气体混合时，摩尔分数同时等于体积分数与分压分数。',
    },
    confusableTip: '拉乌尔定律中 $\\Delta p = p^* x_{\\text{溶质}}$ 用溶质摩尔分数，而溶液蒸气压 $p = p^* x_{\\text{溶剂}}$ 用溶剂摩尔分数，别代反！',
  },
  'pi-osmotic': {
    formulas: [
      { label: '范特霍夫渗透压公式', latex: '$\\Pi = cRT$', condition: '稀非电解质水溶液（强电解质需乘有效粒子数 $i$）；$c$ 用 $\\mathrm{mol\\cdot L^{-1}}$ 时 $\\Pi$ 单位为 $\\mathrm{kPa}$', calcTemplateId: 'ch3_osmotic', calcChapterId: 'ch3' },
    ],
    workedExample: {
      title: '计算等渗生理溶液渗透压',
      given: '$25\\ ^\\circ\\mathrm{C}$（$298.15\\ \\mathrm{K}$）下 $0.10\\ \\mathrm{mol\\cdot L^{-1}}$ 葡萄糖溶液，$R = 8.314\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$，求渗透压 $\\Pi$。',
      substitute: '$\\Pi = cRT = 0.10 \\times 8.314 \\times 298.15$',
      result: '$\\Pi = 247.9\\ \\mathrm{kPa}$',
      note: '渗透压法灵敏度极高，特别适合测定蛋白质等大分子溶质的摩尔质量。',
    },
    confusableTip: '渗透压用物质的量浓度 $c$（$\\mathrm{mol\\cdot L^{-1}}$），而沸点/凝固点公式用质量摩尔浓度 $b$（$\\mathrm{mol\\cdot kg^{-1}}$）。',
  },
  'sym-rev': {
    formulas: [
      { label: '可逆反应平衡示意', latex: '$a\\mathrm{A} + b\\mathrm{B} \\rightleftharpoons c\\mathrm{C} + d\\mathrm{D}$', condition: '正逆反应同时进行，平衡时 $v_{\\text{正}} = v_{\\text{逆}} \\ne 0$，各组分浓度恒定', calcTemplateId: 'ch2_dg_k', calcChapterId: 'ch2' },
    ],
    workedExample: {
      title: '由可逆方程式书写标准平衡常数',
      given: '可逆反应 $\\ce{C(s) + CO2(g) <=> 2CO(g)}$，写出 $K^{\\ominus}$ 表达式。',
      substitute: '纯固体 $\\ce{C(s)}$ 活度为 $1$ 不写入，气体以相对分压 $p/p^{\\ominus}$ 代入',
      result: '$K^{\\ominus} = \\dfrac{(p(\\ce{CO})/p^{\\ominus})^2}{p(\\ce{CO2})/p^{\\ominus}}$',
      note: '可逆平衡是动态平衡，改变条件破坏平衡后按勒夏特列原理向减弱该改变的方向移动。',
    },
    confusableTip: '平衡常数和反应商与可逆方程式的书写方向和系数一一绑定，改写方程式则 $K^{\\ominus}$ 同步改变。',
  },
  'sym-arrow': {
    formulas: [
      { label: '不可逆/指定方向反应', latex: '$\\text{反应物} \\longrightarrow \\text{生成物}$', condition: '标示主反应进行方向或电化学半反应方向', calcTemplateId: 'ch1_hess', calcChapterId: 'ch1' },
    ],
    workedExample: {
      title: '书写原电池两极半反应箭头方向',
      given: '$\\ce{Zn}/\\ce{Cu}$ 原电池中 $\\ce{Zn}$ 为负极、$\\ce{Cu}$ 为正极，写出两极反应式。',
      substitute: '负极失电子氧化，正极得电子还原',
      result: '负极：$\\ce{Zn -> Zn^{2+} + 2e-}$；正极：$\\ce{Cu^{2+} + 2e- -> Cu}$',
      note: '箭头方向直接决定了反应进度 $\\xi$ 与反应焓变 $\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}$ 的正负号。',
    },
    confusableTip: '热化学方程式逆转箭头方向时，$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}$、$\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus}$、$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}$ 全部变号，而平衡常数取倒数。',
  },
  'sym-gas-up': {
    formulas: [
      { label: '气体逸出标注', latex: '$\\ce{Zn(s) + 2H+(aq) -> Zn^{2+}(aq) + H2(g) ^}$', condition: '反应物无气体而产物生成气体逸出时标注（热化学方程式优先用 $(g)$ 标注物态）', calcTemplateId: 'ch1_qp_qv', calcChapterId: 'ch1' },
    ],
    workedExample: {
      title: '判断有气体逸出反应的熵变正负',
      given: '反应 $\\ce{CaCO3(s) -> CaO(s) + CO2(g) ^}$，定性判断 $\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus}$ 符号。',
      substitute: '固体分解生成气体，$\\Delta\\nu_{\\mathrm{g}} = +1 > 0$，体系混乱度大幅增加',
      result: '$\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus} > 0$',
      note: '在计算 $Q_p - Q_V = \\Delta\\nu_{\\mathrm{g}} RT$ 时，必须计入所有气态产物并注意其化学计量数。',
    },
    confusableTip: '热化学与热力学计算中务必明确写出 $(s), (l), (g), (aq)$ 物态，不能只靠 $\\uparrow$ 省略物态。',
  },
  'sym-ppt-down': {
    formulas: [
      { label: '沉淀析出标注', latex: '$\\ce{Ag+(aq) + Cl-(aq) -> AgCl(s) v}$', condition: '溶液中离子积 $Q > K_{\\mathrm{sp}}^{\\ominus}$ 时析出难溶固体', calcTemplateId: 'ch3_ksp', calcChapterId: 'ch3' },
    ],
    workedExample: {
      title: '用溶度积判据判断沉淀生成',
      given: '等体积混合 $2.0\\times 10^{-4}\\ \\mathrm{mol\\cdot L^{-1}}$ $\\ce{AgNO3}$ 与 $2.0\\times 10^{-4}\\ \\mathrm{mol\\cdot L^{-1}}$ $\\ce{NaCl}$（$K_{\\mathrm{sp}}^{\\ominus} = 1.77\\times 10^{-10}$）。',
      substitute: '混合后浓度减半均为 $1.0\\times 10^{-4}\\ \\mathrm{mol\\cdot L^{-1}}$，$Q = (1.0\\times 10^{-4})^2 = 1.0\\times 10^{-8}$',
      result: '$Q > K_{\\mathrm{sp}}^{\\ominus}$，有白色 $\\ce{AgCl v}$ 沉淀析出',
      note: '离子反应中生成沉淀会使离子浓度骤降，在电化学中甚至可改变电极电势与反应方向。',
    },
    confusableTip: '混合两溶液判沉淀时务必先按总体积折算混合后离子浓度，切勿直接拿原浓度相乘！',
  },
  'sym-heat': {
    formulas: [
      { label: '加热反应条件', latex: '$\\ce{CaCO3(s) ->[\\Delta] CaO(s) + CO2(g)}$', condition: '标注在反应箭头上方，表示需要加热提供能量或达到转变温度', calcTemplateId: 'ch2_gibbs', calcChapterId: 'ch2' },
    ],
    workedExample: {
      title: '区分加热符号 $\\triangle$ 与变化量算符 $\\Delta$',
      given: '碳酸钙高温热分解：$\\ce{CaCO3(s) ->[\\Delta] CaO(s) + CO2(g)}$，$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} = +178.32\\ \\mathrm{kJ\\cdot mol^{-1}}$。',
      substitute: '箭头上方的 $\\triangle$ 表示加热条件；$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}$ 中的 $\\Delta$ 表示“终态减始态”的变化量',
      result: '需加热至 $T > 1110\\ \\mathrm{K}$ 该反应方能在标准态下自发进行',
      note: '吸热且熵增（$\\Delta H > 0, \\Delta S > 0$）的反应属于高温自发反应，故通常需加热。',
    },
    confusableTip: '箭头上的 $\\triangle$ 表示“加热条件”，物理量前的 $\\Delta$ 表示“变化量（终态减始态）”，二者含义完全不同。',
  },
};

function defaultConditionFor(symItem, formula) {
  const txt = `${formula?.label || ''} ${formula?.latex || ''}`;
  if (/0\.05917|0\.0592/.test(txt)) return '适用于 $298.15\\ \\mathrm{K}$ 水溶液电化学体系';
  if (/\\Delta_?\{\\mathrm\{r\}\}|\\ominus|\\circ/.test(txt)) return '标准态条件（$p^{\\ominus} = 100\\ \\mathrm{kPa}$，$c^{\\ominus} = 1\\ \\mathrm{mol\\cdot L^{-1}}$）';
  if (/K_?\{\\mathrm\{a\}\}|K_a|K_?\{\\mathrm\{b\}\}|K_b/.test(txt)) return '稀水溶液弱电解质平衡（最简近似需 $c/K \\ge 500$）';
  if (/\\Delta T|K_f|K_b|\\Pi/.test(txt)) return '难挥发稀溶液（强电解质需乘有效粒子数 $i$）';
  if (/pV\s*=\s*nRT|\\Delta\\nu/.test(txt)) return '理想气体近似条件，$T$ 采用开尔文温标';
  if (/n\s*\+\s*0\.7l|2n\^2|2l\s*\+\s*1/.test(txt)) return '核外电子排布与原子轨道量子化规则';
  const chMap = {
    ch1: '适用于第 1 章热化学与封闭系统计算',
    ch2: '适用于第 2 章热力学方向、速率与化学平衡',
    ch3: '适用于第 3 章水溶液与酸碱平衡',
    ch4: '适用于第 4 章氧化还原与原电池电化学',
    ch5: '适用于第 5 章原子结构与化学键',
  };
  return chMap[symItem?.firstChapter] || '按标准化学计量与统一国际单位制适用';
}

function buildFallbackWorkedExample(symItem, arch, primaryFormula) {
  const sym = symItem?.symbol || '';
  const latex = symItem?.latex ? `$${symItem.latex}$` : sym;
  const name = symItem?.name || '该符号';
  const unit = symItem?.unit && symItem.unit !== '—' ? symItem.unit : '无量纲或依语境';
  const fmLatex = primaryFormula?.latex || latex;
  const firstVal = arch?.typicalValues?.[0] || '';
  const firstEx = arch?.examExamples?.[0]?.text || symItem?.example || '';

  return {
    title: `${name}（${sym}）课本标准应用示范`,
    given: firstVal
      ? `依据课本标准条件（${firstVal}），在涉及 ${latex} 的考题中明确已知量与聚集态。`
      : `已知题目给出涉及 ${latex}（${name}）的标准态条件与相关物质参数（常用单位：${unit}）。`,
    substitute: `套用核心关系式：${fmLatex}，代入统一单位后的已知量进行计算或判断。`,
    result: firstEx
      ? `结合本题关系可得规范结论：${firstEx}`
      : `得出 ${latex} 对应的目标物理量数值或定性结论，并核对正负号与单位（${unit}）。`,
    note: arch?.signConvention || arch?.mnemonic || `作答前务必确认 ${latex} 的适用前提与单位统一。`,
  };
}

/**
 * 统一增强器：保证全站 315+ 符号及动态兜底符号 100% 具备固定五段结构：
 * ① 意思（definition / reading / unit）
 * ② 核心公式给全（每条均带 condition 使用条件）
 * ③ 正常课本式四步例题（workedExample: given / substitute / result / note）
 * ④ 一句话易混提醒（confusableTip + confusable 数组）
 * ⑤ 出现位置链接（chapters + conceptLinks + exerciseLinks）
 */
export function enrichSymbolArchive(id, rawArchive, symItem) {
  const base = rawArchive ? { ...rawArchive } : {};
  const ped = CORE_PEDAGOGY[id] || null;

  // ② 核心公式：优先采用手写全套核心公式，再补齐已有不重复公式，并确保每条带 condition
  const rawFormulas = Array.isArray(base.formulas) ? base.formulas : [];
  let mergedFormulas;
  if (ped?.formulas?.length) {
    const seen = new Set(ped.formulas.map((f) => f.latex.replace(/\s+/g, '')));
    const extras = rawFormulas.filter((f) => f?.latex && !seen.has(f.latex.replace(/\s+/g, '')));
    mergedFormulas = [...ped.formulas, ...extras].map((f) => ({
      ...f,
      condition: f.condition || defaultConditionFor(symItem, f),
    }));
  } else {
    mergedFormulas = rawFormulas.map((f) => ({
      ...f,
      condition: f.condition || defaultConditionFor(symItem, f),
    }));
    if (mergedFormulas.length === 0 && symItem?.latex) {
      mergedFormulas.push({
        label: `${symItem.name} 标准记法`,
        latex: `$${symItem.latex}$`,
        condition: defaultConditionFor(symItem, {}),
      });
    }
  }

  // ③ 课本式四步例题
  const workedExample = ped?.workedExample || base.workedExample || buildFallbackWorkedExample(symItem, base, mergedFormulas[0]);

  // ④ 一句话易混提醒
  const confusable = Array.isArray(base.confusable) ? base.confusable : [];
  const confusableTip =
    ped?.confusableTip ||
    base.confusableTip ||
    (confusable[0]
      ? `易与 ${confusable[0].vsSymbol} 混淆：${confusable[0].diff}`
      : base.signConvention || `使用 ${symItem?.symbol || ''} 时务必核对上下标、正负号约定与单位换算。`);

  // ⑤ 出现位置链接（补全 193 个扩展符号的真实站内概念卡链接）
  const conceptLinks =
    Array.isArray(base.conceptLinks) && base.conceptLinks.length > 0
      ? base.conceptLinks
      : EXTRA_CONCEPT_LINKS[id] || [];

  const chapters =
    Array.isArray(base.chapters) && base.chapters.length > 0
      ? base.chapters
      : Array.from(new Set([symItem?.firstChapter, ...conceptLinks.map((c) => c.chapterId)].filter(Boolean)));

  return {
    ...base,
    formulas: mergedFormulas,
    workedExample,
    confusableTip,
    confusable,
    conceptLinks,
    chapters,
    exerciseLinks: Array.isArray(base.exerciseLinks) ? base.exerciseLinks : [],
  };
}
