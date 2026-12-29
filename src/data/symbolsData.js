/**
 * 普通化学（前五章）全站唯一化学与物理符号库（Single Source of Truth）
 *
 * 约定：
 * - 工具页（SymbolGuideView）、全站符号点选详情（SymbolDetailPopover）、
 *   以及自动符号标注引擎全部直接读取本文件导出的 SYMBOLS_DATA；
 * - 新增或修改任意条目后，全站点选详情与符号工具自动同步。
 */

export const SYMBOL_CATEGORIES = [
  { id: 'all', label: '全部符号' },
  { id: 'fav', label: '常用收藏' },
  { id: 'thermo', label: '热力学' },
  { id: 'equilibrium', label: '化学平衡' },
  { id: 'electrochem', label: '电化学' },
  { id: 'kinetics', label: '动力学' },
  { id: 'structure', label: '原子与分子结构' },
  { id: 'solution', label: '溶液与酸碱' },
  { id: 'reaction', label: '反应与相态' },
  { id: 'general', label: '通用物理量与常数' },
];

export const SYMBOL_CHAPTERS = [
  { id: 'all', label: '全部章节' },
  { id: 'ch1', label: '第 1 章 · 热化学' },
  { id: 'ch2', label: '第 2 章 · 动力学与平衡' },
  { id: 'ch3', label: '第 3 章 · 溶液与酸碱' },
  { id: 'ch4', label: '第 4 章 · 电化学' },
  { id: 'ch5', label: '第 5 章 · 物质结构' },
];

export const SYMBOLS_DATA = [
  // ======================== 一、热力学 ========================
  {
    id: 'delta-h',
    symbol: 'ΔH',
    latex: '\\Delta H',
    name: '焓变（反应热）',
    reading: 'Delta H / 德尔塔 H（Enthalpy change）',
    pinyin: 'hanbian fanyingre deltah dh',
    aliases: ['ΔH', 'dH', '焓变', '反应热', '焓'],
    category: 'thermo',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: 'kJ 或 kJ·mol⁻¹',
    meaning: '等压且仅做体积功条件下体系吸收或放出的热量，ΔH < 0 为放热，ΔH > 0 为吸热。',
    example: '等压反应热 $Q_p = \\Delta H$，状态函数仅取决于始态和终态。',
    mustHave: true,
    matchLatex: ['\\Delta H', '\\DeltaH'],
    matchText: ['ΔH'],
  },
  {
    id: 'delta-r-hm',
    symbol: 'ΔᵣHₘ⊖',
    latex: '\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}',
    name: '标准摩尔反应焓变',
    reading: 'Delta r H m standard',
    pinyin: 'biaozhunmoerfanyinghanbian drhm',
    aliases: ['ΔrHm⊖', 'ΔrHm°', '标准摩尔反应焓', '反应焓变'],
    category: 'thermo',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: 'kJ·mol⁻¹',
    meaning: '标准态下每进行 1 mol 反应进度时的焓变，可由生成焓或盖斯定律求算。',
    example: '$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} = \\sum \\nu_{\\mathrm{B}}\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}(\\mathrm{B})$。',
    matchLatex: [
      '\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}',
      '\\Delta_rH_{\\mathrm{m}}^{\\ominus}',
      '\\Delta_{\\mathrm{r}}H^{\\ominus}',
      '\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}',
      '\\Delta_{\\mathrm{r}}H',
      '\\Delta_rH',
    ],
    matchText: ['ΔᵣHₘ⊖', 'ΔrHm⊖', 'ΔrHm°'],
  },
  {
    id: 'delta-f-hm',
    symbol: 'ΔfHₘ⊖',
    latex: '\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}',
    name: '标准摩尔生成焓',
    reading: 'Delta f H m standard（Standard enthalpy of formation）',
    pinyin: 'biaozhunmoershengchenghan dfhm',
    aliases: ['ΔfHm⊖', 'ΔfHm°', '标准生成焓', '生成焓'],
    category: 'thermo',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: 'kJ·mol⁻¹',
    meaning: '标准态下由指定最稳定单质生成 1 mol 某物质的焓变，稳定单质规定为 0。',
    example: '附录查得 $\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}(\\ce{CO2,g}) = -393.51\\;\\mathrm{kJ\\cdot mol^{-1}}$。',
    matchLatex: [
      '\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}',
      '\\Delta_fH_{\\mathrm{m}}^{\\ominus}',
      '\\Delta_{\\mathrm{f}}H^{\\ominus}',
    ],
    matchText: ['ΔfHm⊖', 'ΔfHm°'],
  },
  {
    id: 'delta-c-hm',
    symbol: 'ΔcHₘ⊖',
    latex: '\\Delta_{\\mathrm{c}}H_{\\mathrm{m}}^{\\ominus}',
    name: '标准摩尔燃烧焓',
    reading: 'Delta c H m standard（Standard enthalpy of combustion）',
    pinyin: 'biaozhunmoerranshaohan dchm',
    aliases: ['ΔcHm⊖', 'ΔcHm°', '燃烧焓', '燃烧热'],
    category: 'thermo',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: 'kJ·mol⁻¹',
    meaning: '标准态下 1 mol 物质完全氧化生成指定稳定产物时的焓变。',
    example: '由燃烧焓算反应热：$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} = -\\sum \\nu_{\\mathrm{B}}\\Delta_{\\mathrm{c}}H_{\\mathrm{m}}^{\\ominus}(\\mathrm{B})$。',
    matchLatex: ['\\Delta_{\\mathrm{c}}H_{\\mathrm{m}}^{\\ominus}', '\\Delta_{\\mathrm{c}}U_{\\mathrm{m}}'],
    matchText: ['ΔcHm⊖', 'ΔcHm°'],
  },
  {
    id: 'delta-s',
    symbol: 'ΔS',
    latex: '\\Delta S',
    name: '熵变',
    reading: 'Delta S / 德尔塔 S（Entropy change）',
    pinyin: 'shangbian deltas ds',
    aliases: ['ΔS', 'dS', '熵变', '混乱度变化'],
    category: 'thermo',
    firstChapter: 'ch2',
    firstChapterLabel: '第 2 章 · 反应方向、速率与平衡',
    unit: 'J·K⁻¹ 或 J·mol⁻¹·K⁻¹',
    meaning: '体系微观混乱度（无序度）的变化量，气体分子数增加时通常 ΔS > 0。',
    example: '吉布斯方程：$\\Delta G = \\Delta H - T\\Delta S$（注意 $\\Delta S$ 单位常为 $\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$）。',
    mustHave: true,
    matchLatex: ['\\Delta S', '\\DeltaS'],
    matchText: ['ΔS'],
  },
  {
    id: 'sm-std',
    symbol: 'Sₘ⊖',
    latex: 'S_{\\mathrm{m}}^{\\ominus}',
    name: '标准摩尔熵',
    reading: 'S m standard（Standard molar entropy）',
    pinyin: 'biaozhunmoershang sm',
    aliases: ['Sₘ⊖', 'Sm⊖', 'Sm°', '标准熵', '规定熵'],
    category: 'thermo',
    firstChapter: 'ch2',
    firstChapterLabel: '第 2 章 · 反应方向、速率与平衡',
    unit: 'J·mol⁻¹·K⁻¹',
    meaning: '298.15 K、标准态下 1 mol 物质的绝对熵，所有纯物质在 T > 0 K 时均大于 0（单质也不为 0）。',
    example: '$\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus} = \\sum \\nu_{\\mathrm{B}}S_{\\mathrm{m}}^{\\ominus}(\\mathrm{B})$。',
    matchLatex: ['S_{\\mathrm{m}}^{\\ominus}', 'S^{\\ominus}', 'S_{\\mathrm{m}}'],
    matchText: ['Sₘ⊖', 'Sm⊖', 'Sm°'],
  },
  {
    id: 'delta-r-sm',
    symbol: 'ΔᵣSₘ⊖',
    latex: '\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus}',
    name: '标准摩尔反应熵变',
    reading: 'Delta r S m standard',
    pinyin: 'biaozhunmoerfanyingshangbian drsm',
    aliases: ['ΔrSm⊖', 'ΔrSm°', '反应熵变'],
    category: 'thermo',
    firstChapter: 'ch2',
    firstChapterLabel: '第 2 章 · 反应方向、速率与平衡',
    unit: 'J·mol⁻¹·K⁻¹',
    meaning: '标准态下每进行 1 mol 反应进度时的熵变。',
    example: '估算不同温度下的 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}(T) \\approx \\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} - T\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus}$。',
    matchLatex: [
      '\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus}',
      '\\Delta_rS_{\\mathrm{m}}^{\\ominus}',
      '\\Delta_{\\mathrm{r}}S^{\\ominus}',
      '\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}',
      '\\Delta_{\\mathrm{r}}S',
    ],
    matchText: ['ΔᵣSₘ⊖', 'ΔrSm⊖'],
  },
  {
    id: 'delta-g',
    symbol: 'ΔG',
    latex: '\\Delta G',
    name: '吉布斯自由能变',
    reading: 'Delta G / 德尔塔 G（Gibbs free energy change）',
    pinyin: 'jibusiziyounengbian deltag dg',
    aliases: ['ΔG', 'dG', '吉布斯自由能变', '自由能变', '自发判据'],
    category: 'thermo',
    firstChapter: 'ch2',
    firstChapterLabel: '第 2 章 · 反应方向、速率与平衡',
    unit: 'kJ 或 kJ·mol⁻¹',
    meaning: '等温等压无非体积功时反应自发性的总判据：ΔG < 0 正向自发，ΔG = 0 平衡，ΔG > 0 非自发。',
    example: '自发方向判据：$\\Delta G = \\Delta H - T\\Delta S < 0$。',
    mustHave: true,
    matchLatex: ['\\Delta G', '\\DeltaG', '\\Delta G^{\\ominus}', '\\DeltaG^{\\ominus}'],
    matchText: ['ΔG'],
  },
  {
    id: 'delta-r-gm',
    symbol: 'ΔᵣGₘ⊖',
    latex: '\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}',
    name: '标准摩尔反应吉布斯自由能变',
    reading: 'Delta r G m standard',
    pinyin: 'biaozhunmoerfanyingjibusiziyounengbian drgm',
    aliases: ['ΔrGm⊖', 'ΔrGm°', '标准反应吉布斯自由能变'],
    category: 'thermo',
    firstChapter: 'ch2',
    firstChapterLabel: '第 2 章 · 反应方向、速率与平衡',
    unit: 'kJ·mol⁻¹',
    meaning: '标准态下反应进行 1 mol 反应进度的自由能变，与平衡常数和标准电动势直接相连。',
    example: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -RT\\ln K^{\\ominus} = -nFE^{\\ominus}$。',
    matchLatex: [
      '\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}',
      '\\Delta_rG_{\\mathrm{m}}^{\\ominus}',
      '\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}',
      '\\Delta_{\\mathrm{r}}G',
      '\\Delta_rG',
    ],
    matchText: ['ΔᵣGₘ⊖', 'ΔrGm⊖', 'ΔrGm°'],
  },
  {
    id: 'delta-f-gm',
    symbol: 'ΔfGₘ⊖',
    latex: '\\Delta_{\\mathrm{f}}G_{\\mathrm{m}}^{\\ominus}',
    name: '标准摩尔生成吉布斯自由能',
    reading: 'Delta f G m standard',
    pinyin: 'biaozhunmoershengchengjibusiziyouneng dfgm',
    aliases: ['ΔfGm⊖', 'ΔfGm°', '标准生成自由能'],
    category: 'thermo',
    firstChapter: 'ch2',
    firstChapterLabel: '第 2 章 · 反应方向、速率与平衡',
    unit: 'kJ·mol⁻¹',
    meaning: '标准态下由稳定单质生成 1 mol 某物质的吉布斯自由能变，稳定单质规定为 0。',
    example: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = \\sum \\nu_{\\mathrm{B}}\\Delta_{\\mathrm{f}}G_{\\mathrm{m}}^{\\ominus}(\\mathrm{B})$。',
    matchLatex: ['\\Delta_{\\mathrm{f}}G_{\\mathrm{m}}^{\\ominus}', '\\Delta_fG_{\\mathrm{m}}^{\\ominus}'],
    matchText: ['ΔfGm⊖', 'ΔfGm°'],
  },
  {
    id: 'delta-u',
    symbol: 'ΔU',
    latex: '\\Delta U',
    name: '热力学能变（内能变）',
    reading: 'Delta U / 德尔塔 U（Internal energy change）',
    pinyin: 'relixuenengbian neinengbian deltau du',
    aliases: ['ΔU', 'dU', '内能变', '热力学能变', '内能'],
    category: 'thermo',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: 'kJ 或 kJ·mol⁻¹',
    meaning: '体系内部所有微粒动能与势能总和的变化量，等容反应热 $Q_V = \\Delta U$。',
    example: '热力学第一定律：$\\Delta U = Q + W$（或 $\\Delta U = q + w$）。',
    mustHave: true,
    matchLatex: ['\\Delta U', '\\DeltaU', '\\Delta_{\\mathrm{r}}U_{\\mathrm{m}}^{\\ominus}', '\\Delta_{\\mathrm{r}}U_{\\mathrm{m}}'],
    matchText: ['ΔU'],
  },
  {
    id: 'q-heat',
    symbol: 'q',
    latex: 'q',
    name: '热（热量）',
    reading: 'q / Heat',
    pinyin: 're reliang heat q',
    aliases: ['q', 'Q热', '热量', '吸热', '放热'],
    category: 'thermo',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: 'J 或 kJ',
    meaning: '体系与环境因温差传递的能量，体系吸热 $q > 0$，放热 $q < 0$（过程量，非状态函数）。',
    example: '热力学第一定律 $\\Delta U = q + w$；比热容算热 $q = cm\\Delta T$。',
    mustHave: true,
    matchLatex: ['q', 'q_{\\mathrm{m}}'],
  },
  {
    id: 'qp',
    symbol: 'Qp',
    latex: 'Q_p',
    name: '等压反应热',
    reading: 'Q sub p（Constant-pressure heat）',
    pinyin: 'dengyafanyingre qp',
    aliases: ['Qp', 'Q_p', '定压热', '等压热'],
    category: 'thermo',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: 'kJ 或 kJ·mol⁻¹',
    meaning: '恒压且不做非体积功时反应吸收或放出的热量，数值上等于焓变 $\\Delta H$。',
    example: '$Q_p = Q_V + \\Delta n_{\\mathrm{g}}RT = \\Delta H$。',
    matchLatex: ['Q_p', 'Q_{p}', 'Q_{p,\\mathrm{m}}'],
    matchText: ['Qp'],
  },
  {
    id: 'qv',
    symbol: 'QV',
    latex: 'Q_V',
    name: '等容反应热',
    reading: 'Q sub V（Constant-volume heat）',
    pinyin: 'dengrongfanyingre qv',
    aliases: ['QV', 'Qv', 'Q_V', '定容热', '等容热', '弹式量热计'],
    category: 'thermo',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: 'kJ 或 kJ·mol⁻¹',
    meaning: '恒容且不做非体积功时的反应热（如弹式量热计所测），数值上等于内能变 $\\Delta U$。',
    example: '弹式量热计测得 $Q_V = -C_{\\text{总}}\\Delta T = \\Delta U$。',
    matchLatex: ['Q_V', 'Q_{V}', 'Q_v', 'Q_{\\mathrm{V,m}}'],
    matchText: ['QV', 'Qv'],
  },
  {
    id: 'w-work',
    symbol: 'w',
    latex: 'w',
    name: '功（体系与环境交换的功）',
    reading: 'w / Work',
    pinyin: 'gong tijigong work w',
    aliases: ['w', 'W', '功', '体积功', '膨胀功'],
    category: 'thermo',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: 'J 或 kJ',
    meaning: '除热以外体系与环境交换的能量，环境对体系做功 $w > 0$，体积功 $w = -p_{\\text{外}}\\Delta V$。',
    example: '等外压膨胀做功：$W_{\\text{体}} = -p_{\\text{外}}\\Delta V$。',
    mustHave: true,
    matchLatex: ['w', 'W', 'W_{\\text{体}}', 'W_{\\text{max}}'],
  },
  {
    id: 'w-prime',
    symbol: "W'",
    latex: "W'",
    name: '非体积功（有用功）',
    reading: 'W prime（Non-expansion / Useful work）',
    pinyin: 'feitijigong youyonggong diangong wprime',
    aliases: ["W'", 'W′', '非体积功', '有用功', '最大电功'],
    category: 'thermo',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: 'J 或 kJ',
    meaning: '体积功之外的一切功（常见为原电池电功），等温等压下可逆最大非体积功等于 $-\\Delta G$。',
    example: '原电池对外所做最大电功 $-W_{\\max}\' = -\\Delta_{\\mathrm{r}}G_{\\mathrm{m}} = nFE$。',
    matchLatex: ["W'", 'W^{\\prime}'],
    matchText: ["W'", 'W′'],
  },
  {
    id: 'cp',
    symbol: 'Cp',
    latex: 'C_p',
    name: '等压热容',
    reading: 'C sub p（Heat capacity at constant pressure）',
    pinyin: 'dengyarerong dingyarerong cp',
    aliases: ['Cp', 'C_p', 'Cpm', '等压热容', '定压热容'],
    category: 'thermo',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: 'J·K⁻¹ 或 J·mol⁻¹·K⁻¹',
    meaning: '等压条件下体系温度升高 1 K 所吸收的热量，用于计算焓变随温度的变化。',
    example: '等压升温吸热 $Q_p = \\Delta H = C_p\\Delta T$；理想气体 $C_{p,\\mathrm{m}} - C_{V,\\mathrm{m}} = R$。',
    mustHave: true,
    matchLatex: ['C_p', 'C_{p}', 'C_{p,\\mathrm{m}}', 'C_{\\mathrm{p}}'],
    matchText: ['Cp'],
  },
  {
    id: 'cv',
    symbol: 'Cv',
    latex: 'C_V',
    name: '等容热容',
    reading: 'C sub V（Heat capacity at constant volume）',
    pinyin: 'dengrongrerong dingrongrerong cv',
    aliases: ['Cv', 'CV', 'C_v', 'C_V', 'Cvm', '等容热容', '定容热容'],
    category: 'thermo',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: 'J·K⁻¹ 或 J·mol⁻¹·K⁻¹',
    meaning: '等容条件下体系温度升高 1 K 所吸收的热量，用于计算热力学能随温度的变化。',
    example: '等容升温吸热 $Q_V = \\Delta U = C_V\\Delta T$。',
    mustHave: true,
    matchLatex: ['C_V', 'C_{V}', 'C_v', 'C_{v}', 'C_{V,\\mathrm{m}}', 'C_{\\mathrm{V}}'],
    matchText: ['Cv', 'CV'],
  },
  {
    id: 'xi',
    symbol: 'ξ',
    latex: '\\xi',
    name: '反应进度',
    reading: 'xi / 克西（Extent of reaction）',
    pinyin: 'fanyingjindu xi kexi',
    aliases: ['ξ', 'xi', '反应进度'],
    category: 'thermo',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: 'mol',
    meaning: '描述化学反应进行程度的统一量，对同一方程式中任意组分 $\\xi = \\Delta n_{\\mathrm{B}}/\\nu_{\\mathrm{B}}$ 均相等。',
    example: '$\\xi = \\dfrac{n_{\\mathrm{B}} - n_{\\mathrm{B},0}}{\\nu_{\\mathrm{B}}}$，其数值依赖于反应方程式的写法。',
    matchLatex: ['\\xi'],
    matchText: ['ξ'],
  },
  {
    id: 'nu-b',
    symbol: 'νB',
    latex: '\\nu_{\\mathrm{B}}',
    name: '化学计量数',
    reading: 'nu sub B（Stoichiometric number）',
    pinyin: 'huaxuejiliangshu nub',
    aliases: ['νB', 'ν_B', '计量数', '化学计量数'],
    category: 'thermo',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: '无量纲（纯数）',
    meaning: '化学方程式中各物质的系数，规定反应物取负值、生成物取正值。',
    example: '在 $\\ce{N2 + 3H2 <=> 2NH3}$ 中，$\\nu(\\ce{N2})=-1,\\;\\nu(\\ce{H2})=-3,\\;\\nu(\\ce{NH3})=+2$。',
    matchLatex: ['\\nu_{\\mathrm{B}}', '\\nu_B', '\\nu_{\\text{产}}', '\\nu_{\\text{反}}'],
    matchText: ['νB'],
  },
  {
    id: 't-turn',
    symbol: 'T转',
    latex: 'T_{\\text{转}}',
    name: '反应自发转变温度',
    reading: 'T zhuan（Transition temperature）',
    pinyin: 'zhuanbianwendu tzhuan',
    aliases: ['T转', '转变温度', '最低分解温度'],
    category: 'thermo',
    firstChapter: 'ch2',
    firstChapterLabel: '第 2 章 · 反应方向、速率与平衡',
    unit: 'K',
    meaning: '当 $\\Delta H$ 与 $\\Delta S$ 同号时，令 $\\Delta G = 0$ 求得的自发与非自发临界温度。',
    example: '$T_{\\text{转}} = \\dfrac{\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}}{\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus}}$（注意分子 kJ 换算为 J）。',
    matchLatex: ['T_{\\text{转}}'],
    matchText: ['T转'],
  },
  {
    id: 'delta-ng',
    symbol: 'Δng',
    latex: '\\Delta n_{\\mathrm{g}}',
    name: '气体物质的量变化',
    reading: 'Delta n g',
    pinyin: 'qitiwuzhidelianbianhua dng',
    aliases: ['Δng', 'Δn(g)', '气体计量数之差'],
    category: 'thermo',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: 'mol（或无量纲系数差）',
    meaning: '生成物与反应物中气态物质化学计量数之和的差值（不计固体与液体）。',
    example: '$Q_p - Q_V = \\Delta n_{\\mathrm{g}}RT$；$K_p = K_c(RT)^{\\Delta n_{\\mathrm{g}}}$。',
    matchLatex: ['\\Delta n_{\\mathrm{g}}', '\\Deltan_{\\mathrm{g}}', '\\Delta n', '\\Deltan'],
    matchText: ['Δng', 'Δn'],
  },
  {
    id: 'eta-eff',
    symbol: 'η',
    latex: '\\eta',
    name: '热机效率 / 电极超电势',
    reading: 'eta / 艾塔',
    pinyin: 'xiaolv chaodianshi eta aita',
    aliases: ['η', 'eta', '效率', '超电势', '过电势'],
    category: 'thermo',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: '%（效率）或 V（超电势）',
    meaning: '第 1 章表示能源利用/卡诺效率；第 4 章电解池中表示实际析出电势偏离理论电势的超电势。',
    example: '实际分解电压 $E_{\\text{实际}} = (\\varphi_{\\text{阳,平}} + \\eta_{\\text{阳}}) - (\\varphi_{\\text{阴,平}} - \\eta_{\\text{阴}})$。',
    matchLatex: ['\\eta', '\\eta_{\\text{阳}}', '\\eta_{\\text{阴}}'],
    matchText: ['η'],
  },

  // ======================== 二、化学平衡 ========================
  {
    id: 'kc',
    symbol: 'Kc',
    latex: 'K_c',
    name: '浓度平衡常数',
    reading: 'K sub c（Concentration equilibrium constant）',
    pinyin: 'nongdupinghengchangshu kc',
    aliases: ['Kc', 'K_c', '浓度平衡常数'],
    category: 'equilibrium',
    firstChapter: 'ch2',
    firstChapterLabel: '第 2 章 · 反应方向、速率与平衡',
    unit: '与反应计量数有关（或无量纲化）',
    meaning: '以平衡物质的量浓度表示的平衡常数，仅随温度变化。',
    example: '对 $\\ce{aA + bB <=> dD + eE}$，$K_c = \\dfrac{[\\mathrm{D}]^d[\\mathrm{E}]^e}{[\\mathrm{A}]^a[\\mathrm{B}]^b}$。',
    mustHave: true,
    matchLatex: ['K_c', 'K_{c}', 'K_{\\mathrm{c}}'],
    matchText: ['Kc'],
  },
  {
    id: 'kp',
    symbol: 'Kp',
    latex: 'K_p',
    name: '压力平衡常数',
    reading: 'K sub p（Pressure equilibrium constant）',
    pinyin: 'yalipinghengchangshu fenyapinghengchangshu kp',
    aliases: ['Kp', 'K_p', '压力平衡常数', '分压平衡常数'],
    category: 'equilibrium',
    firstChapter: 'ch2',
    firstChapterLabel: '第 2 章 · 反应方向、速率与平衡',
    unit: '与气体计量数差有关',
    meaning: '气相反应中以各气体平衡分压表示的平衡常数，仅是温度的函数。',
    example: '理想气体反应：$K_p = K_c(RT)^{\\Delta n_{\\mathrm{g}}}$。',
    mustHave: true,
    matchLatex: ['K_p', 'K_{p}', 'K_{\\mathrm{p}}'],
    matchText: ['Kp'],
  },
  {
    id: 'k-std',
    symbol: 'K⊖',
    latex: 'K^{\\ominus}',
    name: '标准平衡常数',
    reading: 'K standard / K theta（Standard equilibrium constant）',
    pinyin: 'biaozhunpinghengchangshu ktheta k0 kstd',
    aliases: ['Kθ', 'K⊖', 'K°', 'K^θ', '标准平衡常数', '热力学平衡常数'],
    category: 'equilibrium',
    firstChapter: 'ch2',
    firstChapterLabel: '第 2 章 · 反应方向、速率与平衡',
    unit: '无量纲（纯数）',
    meaning: '各组分以相对分压 $p/p^{\\ominus}$ 或相对浓度 $c/c^{\\ominus}$ 代入的平衡常数，纯固/纯液不写入表达式。',
    example: '范特霍夫等温式与平衡：$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -RT\\ln K^{\\ominus}$。',
    mustHave: true,
    matchLatex: ['K^{\\ominus}', 'K^{\\theta}', 'K^{\\circ}', 'K_1^{\\ominus}', 'K_2^{\\ominus}', 'K_{1}^{\\ominus}', 'K_{2}^{\\ominus}'],
    matchText: ['Kθ', 'K⊖', 'K°'],
  },
  {
    id: 'q-quotient',
    symbol: 'Q',
    latex: 'Q',
    name: '反应商',
    reading: 'Q / Reaction quotient（教材亦记作 J）',
    pinyin: 'fanyingshang q j qr',
    aliases: ['Q', 'J', 'Qr', '反应商'],
    category: 'equilibrium',
    firstChapter: 'ch2',
    firstChapterLabel: '第 2 章 · 反应方向、速率与平衡',
    unit: '无量纲（标准态形式）',
    meaning: '任意时刻按平衡常数形式写出的产物与反应物活度商：$Q < K^{\\ominus}$ 正向进行，$Q > K^{\\ominus}$ 逆向进行（注：第 1 章热化学中大写 $Q$ 常表热量）。',
    example: '化学反应等温式：$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}} = \\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} + RT\\ln Q = RT\\ln\\dfrac{Q}{K^{\\ominus}}$。',
    mustHave: true,
    matchLatex: ['Q', 'Q_r', 'Q_{\\mathrm{r}}', 'J'],
  },
  {
    id: 'ka',
    symbol: 'Ka',
    latex: 'K_{\\mathrm{a}}^{\\ominus}',
    name: '弱酸标准解离常数',
    reading: 'K sub a（Acid dissociation constant）',
    pinyin: 'ruosuanjielichangshu suandianlichangshu ka',
    aliases: ['Ka', 'Ka⊖', 'K_a', '酸解离常数', '电离常数'],
    category: 'equilibrium',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液中的平衡',
    unit: '无量纲',
    meaning: '衡量弱酸在水中给出质子能力的平衡常数，$K_{\\mathrm{a}}^{\\ominus}$ 越大酸性越强。',
    example: '一元弱酸近似公式：$[\\ce{H+}] \\approx \\sqrt{c\\cdot K_{\\mathrm{a}}^{\\ominus}}$（当 $c/K_{\\mathrm{a}}^{\\ominus} \\ge 500$）。',
    mustHave: true,
    matchLatex: ['K_{\\mathrm{a}}^{\\ominus}', 'K_a^{\\ominus}', 'K_{\\mathrm{a1}}^{\\ominus}', 'K_{\\mathrm{a2}}^{\\ominus}', 'K_{\\mathrm{a3}}^{\\ominus}', 'K_{\\mathrm{a}}', 'K_a'],
    matchText: ['Ka⊖', 'Ka'],
  },
  {
    id: 'kb',
    symbol: 'Kb',
    latex: 'K_{\\mathrm{b}}^{\\ominus}',
    name: '弱碱标准解离常数',
    reading: 'K sub b（Base dissociation constant）',
    pinyin: 'ruojianjielichangshu jiandianlichangshu kb',
    aliases: ['Kb', 'Kb⊖', 'K_b', '碱解离常数'],
    category: 'equilibrium',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液中的平衡',
    unit: '无量纲',
    meaning: '衡量弱碱在水中接受质子能力的平衡常数，共轭酸碱对满足 $K_{\\mathrm{a}}^{\\ominus}\\cdot K_{\\mathrm{b}}^{\\ominus} = K_{\\mathrm{w}}^{\\ominus}$。',
    example: '氨水在 $298\\;\\mathrm{K}$ 时 $K_{\\mathrm{b}}^{\\ominus}(\\ce{NH3}) = 1.8\\times 10^{-5}$。',
    mustHave: true,
    matchLatex: ['K_{\\mathrm{b}}^{\\ominus}', 'K_b^{\\ominus}'],
    matchText: ['Kb⊖'],
  },
  {
    id: 'kw',
    symbol: 'Kw',
    latex: 'K_{\\mathrm{w}}^{\\ominus}',
    name: '水的离子积常数',
    reading: 'K sub w（Ionic product of water）',
    pinyin: 'shuidelizijichangshu kw',
    aliases: ['Kw', 'Kw⊖', 'K_w', '水的离子积'],
    category: 'equilibrium',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液中的平衡',
    unit: '无量纲',
    meaning: '水自耦电离平衡 $\\ce{H2O <=> H+ + OH-}$ 的标准平衡常数，25 °C 时为 $1.0\\times 10^{-14}$。',
    example: '任何稀水溶液中均满足 $\\dfrac{[\\ce{H+}]}{c^{\\ominus}}\\cdot\\dfrac{[\\ce{OH-}]}{c^{\\ominus}} = K_{\\mathrm{w}}^{\\ominus} = 1.0\\times 10^{-14}\\;(25\\,{}^\\circ\\mathrm{C})$。',
    mustHave: true,
    matchLatex: ['K_{\\mathrm{w}}^{\\ominus}', 'K_w^{\\ominus}', 'K_{\\mathrm{w}}', 'K_w'],
    matchText: ['Kw⊖', 'Kw'],
  },
  {
    id: 'ksp',
    symbol: 'Ksp',
    latex: 'K_{\\mathrm{sp}}^{\\ominus}',
    name: '溶度积常数',
    reading: 'K sub sp（Solubility product constant，浙大教材亦作 Ks⊖）',
    pinyin: 'rongdujichangshu ksp ks',
    aliases: ['Ksp', 'Ksp⊖', 'Ks⊖', 'K_sp', 'K_s', '溶度积'],
    category: 'equilibrium',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液中的平衡',
    unit: '无量纲',
    meaning: '难溶电解质沉淀-溶解平衡常数，判断沉淀生成与溶解（$Q > K_{\\mathrm{sp}}^{\\ominus}$ 析出沉淀）。',
    example: 'AB 型难溶盐溶解度 $s = \\sqrt{K_{\\mathrm{sp}}^{\\ominus}}$；$\\ce{AB2}$ 型 $s = \\sqrt[3]{K_{\\mathrm{sp}}^{\\ominus}/4}$。',
    mustHave: true,
    matchLatex: ['K_{\\mathrm{sp}}^{\\ominus}', 'K_{sp}^{\\ominus}', 'K_{\\mathrm{sp}}', 'K_{sp}', 'K_{\\mathrm{s}}^{\\ominus}', 'K_s^{\\ominus}', 'K_{s}^{\\ominus}'],
    matchText: ['Ksp⊖', 'Ksp', 'Ks⊖'],
  },
  {
    id: 'alpha-deg',
    symbol: 'α',
    latex: '\\alpha',
    name: '解离度 / 转化率',
    reading: 'alpha / 阿尔法（Degree of dissociation）',
    pinyin: 'jielidu zhuanhualv alpha aerfa',
    aliases: ['α', 'alpha', '解离度', '电离度', '转化率'],
    category: 'equilibrium',
    firstChapter: 'ch2',
    firstChapterLabel: '第 2 章 · 反应方向、速率与平衡',
    unit: '无量纲（常用 % 表示）',
    meaning: '已解离（或已转化）的物质的量占初始总量的比例；弱电解质稀释定律 $\\alpha \\approx \\sqrt{K_{\\mathrm{a}}^{\\ominus}/c}$。',
    example: '奥斯特瓦尔德稀释定律：$K_{\\mathrm{a}}^{\\ominus} = \\dfrac{c\\alpha^2}{1-\\alpha}$。',
    mustHave: true,
    matchLatex: ['\\alpha'],
    matchText: ['α'],
  },
  {
    id: 'pka',
    symbol: 'pKa',
    latex: '\\mathrm{p}K_{\\mathrm{a}}^{\\ominus}',
    name: '酸解离常数负对数',
    reading: 'p K a',
    pinyin: 'pka suanjielichangshufuduishu',
    aliases: ['pKa', 'pK_a', 'pKa⊖'],
    category: 'equilibrium',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液中的平衡',
    unit: '无量纲',
    meaning: '$\\mathrm{p}K_{\\mathrm{a}}^{\\ominus} = -\\lg K_{\\mathrm{a}}^{\\ominus}$，数值越小酸性越强，直接用于缓冲溶液 pH 计算。',
    example: '缓冲溶液亨德森-哈塞尔巴尔赫方程：$\\mathrm{pH} = \\mathrm{p}K_{\\mathrm{a}}^{\\ominus} + \\lg\\dfrac{c_{\\text{碱}}}{c_{\\text{酸}}}$。',
    matchLatex: ['\\mathrm{p}K_{\\mathrm{a}}^{\\ominus}', '\\mathrm{p}K_{\\mathrm{a}}', 'pK_a', 'pK_{\\mathrm{a}}'],
    matchText: ['pKa'],
  },
  {
    id: 'pkb',
    symbol: 'pKb',
    latex: '\\mathrm{p}K_{\\mathrm{b}}^{\\ominus}',
    name: '碱解离常数负对数',
    reading: 'p K b',
    pinyin: 'pkb jianjielichangshufuduishu',
    aliases: ['pKb', 'pK_b', 'pKb⊖'],
    category: 'equilibrium',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液中的平衡',
    unit: '无量纲',
    meaning: '$\\mathrm{p}K_{\\mathrm{b}}^{\\ominus} = -\\lg K_{\\mathrm{b}}^{\\ominus}$，共轭酸碱对满足 $\\mathrm{p}K_{\\mathrm{a}}^{\\ominus} + \\mathrm{p}K_{\\mathrm{b}}^{\\ominus} = 14$（25 °C）。',
    example: '弱碱缓冲体系：$\\mathrm{pOH} = \\mathrm{p}K_{\\mathrm{b}}^{\\ominus} + \\lg\\dfrac{c_{\\text{酸}}}{c_{\\text{碱}}}$。',
    matchLatex: ['\\mathrm{p}K_{\\mathrm{b}}^{\\ominus}', '\\mathrm{p}K_{\\mathrm{b}}', 'pK_b', 'pK_{\\mathrm{b}}'],
    matchText: ['pKb'],
  },
  {
    id: 'kf-complex',
    symbol: 'Kf⊖',
    latex: 'K_{\\mathrm{f}}^{\\ominus}',
    name: '配合物标准稳定常数',
    reading: 'K sub f standard（Formation / Stability constant）',
    pinyin: 'peihewuwendingchangshu shengchengchangshu kf',
    aliases: ['Kf⊖', 'K_f⊖', '稳定常数', '配合物稳定常数'],
    category: 'equilibrium',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液中的平衡',
    unit: '无量纲',
    meaning: '中心离子与配体生成配离子的标准平衡常数，$K_{\\mathrm{f}}^{\\ominus}$ 越大配合物越稳定。',
    example: '配位溶解平衡常数 $K^{\\ominus} = K_{\\mathrm{sp}}^{\\ominus}\\cdot K_{\\mathrm{f}}^{\\ominus}$。',
    matchLatex: ['K_{\\mathrm{f}}^{\\ominus}', 'K_f^{\\ominus}'],
    matchText: ['Kf⊖'],
  },

  // ======================== 三、电化学 ========================
  {
    id: 'e-std',
    symbol: 'E°',
    latex: 'E^{\\ominus}',
    name: '标准电动势',
    reading: 'E standard / E naught（Standard EMF）',
    pinyin: 'biaozhundiandongshi e0 estd',
    aliases: ['E°', 'E⊖', 'Eθ', 'E^0', '标准电动势', '电动势'],
    category: 'electrochem',
    firstChapter: 'ch4',
    firstChapterLabel: '第 4 章 · 电化学基础',
    unit: 'V（伏特）',
    meaning: '标准态下原电池正极与负极标准电极电势之差，$E^{\\ominus} > 0$ 表示正向自发。',
    example: '$E^{\\ominus} = \\varphi^{\\ominus}_{(+)} - \\varphi^{\\ominus}_{(-)}$；$\\lg K^{\\ominus} = \\dfrac{nE^{\\ominus}}{0.05916}$。',
    mustHave: true,
    matchLatex: ['E^{\\ominus}', 'E^{\\circ}', 'E^{\\theta}', 'E_{\\mathrm{mf}}^{\\ominus}'],
    matchText: ['E°', 'E⊖'],
  },
  {
    id: 'e-cell',
    symbol: 'E',
    latex: 'E',
    name: '电池电动势（或能量）',
    reading: 'E / Electromotive force (or Energy)',
    pinyin: 'dianchidiandongshi nengliang e',
    aliases: ['E', 'Emf', '电动势', '能量'],
    category: 'electrochem',
    firstChapter: 'ch4',
    firstChapterLabel: '第 4 章 · 电化学基础',
    unit: 'V（电动势）或 J / eV（能量）',
    meaning: '第 4 章表示任意条件下的原电池电动势 $E = \\varphi_{(+)} - \\varphi_{(-)}$；第 5 章亦表光子/轨道能量。',
    example: '电池能斯特方程：$E = E^{\\ominus} - \\dfrac{0.05916}{n}\\lg Q$（298.15 K）。',
    matchLatex: ['E', 'E_{\\mathrm{mf}}', 'E_{\\text{cell}}'],
  },
  {
    id: 'phi-std',
    symbol: 'φ°',
    latex: '\\varphi^{\\ominus}',
    name: '标准电极电势',
    reading: 'phi standard / 斐零（Standard electrode potential）',
    pinyin: 'biaozhundianjidianshi phi fei',
    aliases: ['φ°', 'φ⊖', 'φθ', 'phi°', '标准电极电势', '电极电势'],
    category: 'electrochem',
    firstChapter: 'ch4',
    firstChapterLabel: '第 4 章 · 电化学基础',
    unit: 'V（伏特）',
    meaning: '298.15 K、标准态下某电极与标准氢电极（SHE，0.000 V）组成的电极电势；越大氧化型氧化性越强。',
    example: '元素电势图求未知电势：$(n_1+n_2)\\varphi_3^{\\ominus} = n_1\\varphi_1^{\\ominus} + n_2\\varphi_2^{\\ominus}$。',
    mustHave: true,
    matchLatex: [
      '\\varphi^{\\ominus}',
      '\\varphi^{\\circ}',
      '\\varphi^{\\theta}',
      '\\phi^{\\ominus}',
      '\\phi^{\\circ}',
      '\\varphi_1^{\\ominus}',
      '\\varphi_2^{\\ominus}',
      '\\varphi_3^{\\ominus}',
      '\\varphi_{1}^{\\ominus}',
      '\\varphi_{2}^{\\ominus}',
      '\\varphi_{3}^{\\ominus}',
    ],
    matchText: ['φ°', 'φ⊖', 'φθ'],
  },
  {
    id: 'phi-elec',
    symbol: 'φ',
    latex: '\\varphi',
    name: '电极电势',
    reading: 'phi / 斐（Electrode potential）',
    pinyin: 'dianjidianshi phi fei',
    aliases: ['φ', 'phi', '非标态电极电势'],
    category: 'electrochem',
    firstChapter: 'ch4',
    firstChapterLabel: '第 4 章 · 电化学基础',
    unit: 'V（伏特）',
    meaning: '任意浓度、分压或温度下的电极电势，由能斯特方程由 $\\varphi^{\\ominus}$ 修正求得。',
    example: '电极能斯特方程：$\\varphi = \\varphi^{\\ominus} + \\dfrac{0.05916}{n}\\lg\\dfrac{[\\text{氧化型}]^a}{[\\text{还原型}]^b}$。',
    matchLatex: ['\\varphi', '\\phi', '\\varphi_{\\text{阳}}', '\\varphi_{\\text{阴}}', '\\varphi_{\\text{阳,平}}', '\\varphi_{\\text{阴,平}}'],
    matchText: ['φ'],
  },
  {
    id: 'n-elec',
    symbol: 'n',
    latex: 'n',
    name: '转移电子数 / 物质的量',
    reading: 'n（Moles of electrons transferred / Amount of substance）',
    pinyin: 'zhuanyidianzishu wuzhidelian n z',
    aliases: ['n', 'z', '转移电子数', '得失电子数', '物质的量'],
    category: 'electrochem',
    firstChapter: 'ch4',
    firstChapterLabel: '第 4 章 · 电化学基础（亦见第 1 章）',
    unit: '无量纲（电子数）或 mol（物质的量）',
    meaning: '电化学中表示配平氧化还原反应或电极半反应中转移的电子数（亦作 z）；在理想气体/热化学中表物质的量。',
    example: '法拉第定律 $m = \\dfrac{MIt}{nF}$；吉布斯自由能 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -nFE^{\\ominus}$。',
    mustHave: true,
    matchLatex: ['n', 'n_{\\mathrm{B}}', 'n_{\\text{总}}', 'n_{\\text{平}}', 'n_{\\text{始}}'],
  },
  {
    id: 'faraday',
    symbol: 'F',
    latex: 'F',
    name: '法拉第常数',
    reading: 'F / Faraday constant',
    pinyin: 'faladichangshu f',
    aliases: ['F', '法拉第常数', '96485', '96500'],
    category: 'electrochem',
    firstChapter: 'ch4',
    firstChapterLabel: '第 4 章 · 电化学基础',
    unit: 'C·mol⁻¹',
    meaning: '1 mol 电子所带的电荷量，精确值 $F = N_{\\mathrm{A}}e = 96485\\;\\mathrm{C\\cdot mol^{-1}}$（常近似取 96500）。',
    example: '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -nFE^{\\ominus}$；电解质量 $m = \\dfrac{MIt}{nF}$。',
    mustHave: true,
    matchLatex: ['F'],
  },
  {
    id: 'i-current',
    symbol: 'I',
    latex: 'I',
    name: '电流强度',
    reading: 'I / Electric current',
    pinyin: 'dianliuqiangdu dianliu i',
    aliases: ['I', '电流', '电流强度'],
    category: 'electrochem',
    firstChapter: 'ch4',
    firstChapterLabel: '第 4 章 · 电化学基础',
    unit: 'A（安培）',
    meaning: '单位时间通过电解池截面的电荷量，$Q_{\\text{电}} = It$，用于法拉第电解定量计算。',
    example: '电解沉积金属质量：$m = \\dfrac{M\\cdot I\\cdot t}{n\\cdot F}$。',
    matchLatex: ['I'],
  },

  // ======================== 四、化学动力学 ========================
  {
    id: 'k-rate',
    symbol: 'k',
    latex: 'k',
    name: '反应速率常数',
    reading: 'k / Rate constant',
    pinyin: 'fanyingsulvchangshu sulvchangshu k',
    aliases: ['k', '速率常数', '反应速率常数'],
    category: 'kinetics',
    firstChapter: 'ch2',
    firstChapterLabel: '第 2 章 · 反应方向、速率与平衡',
    unit: '随反应级数变化（一级为 s⁻¹）',
    meaning: '速率方程中的比例系数，与反应物浓度无关，仅取决于反应本性、温度和催化剂。',
    example: '阿伦尼乌斯方程：$k = A\\mathrm{e}^{-E_{\\mathrm{a}}/(RT)}$。',
    mustHave: true,
    matchLatex: ['k', 'k_1', 'k_2', 'k_{1}', 'k_{2}', 'k_{\\text{正}}', 'k_{\\text{逆}}'],
  },
  {
    id: 'ea',
    symbol: 'Ea',
    latex: 'E_{\\mathrm{a}}',
    name: '活化能',
    reading: 'E sub a（Activation energy）',
    pinyin: 'huohuaneng ea',
    aliases: ['Ea', 'E_a', '活化能', '能垒'],
    category: 'kinetics',
    firstChapter: 'ch2',
    firstChapterLabel: '第 2 章 · 反应方向、速率与平衡',
    unit: 'kJ·mol⁻¹（代入 R 时换算为 J·mol⁻¹）',
    meaning: '活化分子平均能量与反应物分子平均能量之差；催化剂通过降低 $E_{\\mathrm{a}}$ 加快反应速率。',
    example: '$\\ln\\dfrac{k_2}{k_1} = \\dfrac{E_{\\mathrm{a}}}{R}\\left(\\dfrac{1}{T_1} - \\dfrac{1}{T_2}\\right)$。',
    mustHave: true,
    matchLatex: ['E_{\\mathrm{a}}', 'E_a', 'E_{\\mathrm{a1}}', 'E_{\\mathrm{a2}}'],
    matchText: ['Ea'],
  },
  {
    id: 'a-arrhenius',
    symbol: 'A',
    latex: 'A',
    name: '指前因子（频率因子）',
    reading: 'A / Pre-exponential factor（Arrhenius factor）',
    pinyin: 'zhiqianyinzi pinlvyinzi a',
    aliases: ['A', '指前因子', '频率因子', '阿伦尼乌斯常数'],
    category: 'kinetics',
    firstChapter: 'ch2',
    firstChapterLabel: '第 2 章 · 反应方向、速率与平衡',
    unit: '与速率常数 k 同单位',
    meaning: '阿伦尼乌斯公式中的比例常数，反映分子碰撞频率与空间取向（方位因子）的综合效应。',
    example: '阿伦尼乌斯公式：$k = A\\exp\\left(-\\dfrac{E_{\\mathrm{a}}}{RT}\\right)$。',
    mustHave: true,
    matchLatex: ['A'],
  },
  {
    id: 't-half',
    symbol: 't½',
    latex: 't_{1/2}',
    name: '半衰期',
    reading: 't half（Half-life）',
    pinyin: 'banshuaqi thalf t1/2',
    aliases: ['t½', 't1/2', 't_1/2', '半衰期'],
    category: 'kinetics',
    firstChapter: 'ch2',
    firstChapterLabel: '第 2 章 · 反应方向、速率与平衡',
    unit: 's、min、h 或 a',
    meaning: '反应物浓度消耗到初始浓度一半所需的时间；一级反应 $t_{1/2}$ 与初始浓度无关。',
    example: '一级反应半衰期：$t_{1/2} = \\dfrac{\\ln 2}{k} = \\dfrac{0.693}{k}$。',
    mustHave: true,
    matchLatex: ['t_{1/2}', 't_{\\frac{1}{2}}', 't_{\\mathrm{1/2}}'],
    matchText: ['t½', 't1/2'],
  },
  {
    id: 'v-rate',
    symbol: 'v',
    latex: 'v',
    name: '化学反应速率',
    reading: 'v / Reaction rate',
    pinyin: 'fanyingsulv sulv v',
    aliases: ['v', '反应速率', '速率'],
    category: 'kinetics',
    firstChapter: 'ch2',
    firstChapterLabel: '第 2 章 · 反应方向、速率与平衡',
    unit: 'mol·L⁻¹·s⁻¹',
    meaning: '单位时间内反应进度或某组分浓度的变化率，可由速率方程 $v = k c_{\\mathrm{A}}^a c_{\\mathrm{B}}^b$ 描述。',
    example: '基元反应 $\\ce{aA + bB -> 产物}$ 满足质量作用定律 $v = k c_{\\mathrm{A}}^a c_{\\mathrm{B}}^b$。',
    matchLatex: ['v', 'v_1', 'v_2', 'v_{1}', 'v_{2}'],
  },

  // ======================== 五、原子与分子结构 ========================
  {
    id: 'qn-n',
    symbol: 'n',
    latex: 'n',
    name: '主量子数',
    reading: 'n / Principal quantum number',
    pinyin: 'zhuliangzishu dianziceng n',
    aliases: ['n', '主量子数', '电子层'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 原子结构与分子结构',
    unit: '无量纲（正整数 1, 2, 3, …）',
    meaning: '决定电子层（K/L/M/N…）和电子离核平均距离，单电子体系能量仅由 $n$ 决定（口诀：n 定层）。',
    example: '第 $n$ 电子层最多容纳 $2n^2$ 个电子；氢原子能级 $E_n = -\\dfrac{13.6}{n^2}\\;\\mathrm{eV}$。',
    mustHave: true,
  },
  {
    id: 'qn-l',
    symbol: 'l',
    latex: 'l',
    name: '角量子数（副量子数）',
    reading: 'l / Azimuthal quantum number',
    pinyin: 'jiaoliangzishu fuliangzishu yaceng l',
    aliases: ['l', '角量子数', '副量子数', '轨道形状'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 原子结构与分子结构',
    unit: '无量纲（整数 0, 1, …, n−1）',
    meaning: '决定原子轨道的形状与亚层（0=s, 1=p, 2=d, 3=f），口诀：l 定型；多电子原子能量由 n 和 l 共同决定。',
    example: '当 $n = 3$ 时，$l$ 可取 $0, 1, 2$（对应 3s、3p、3d 亚层），徐光宪能级规则 $n + 0.7l$。',
    mustHave: true,
    matchLatex: ['l'],
  },
  {
    id: 'qn-m',
    symbol: 'm',
    latex: 'm',
    name: '磁量子数',
    reading: 'm / m sub l（Magnetic quantum number）',
    pinyin: 'ciliangzishu guidaofangxiang m ml',
    aliases: ['m', 'ml', 'm_l', '磁量子数', '轨道伸展方向'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 原子结构与分子结构',
    unit: '无量纲（整数 0, ±1, …, ±l）',
    meaning: '决定原子轨道在空间的伸展方向（口诀：m 定向），同一亚层共有 $2l+1$ 个简并轨道。',
    example: 'd 亚层 $l=2$，故 $m \\in \\{-2,-1,0,+1,+2\\}$，共 5 个 d 轨道。',
    mustHave: true,
    matchLatex: ['m_l', 'm_{l}'],
  },
  {
    id: 'qn-ms',
    symbol: 'ms',
    latex: 'm_s',
    name: '自旋磁量子数',
    reading: 'm sub s（Spin quantum number）',
    pinyin: 'zixuanciliangzishu zixuan ms',
    aliases: ['ms', 'm_s', '自旋磁量子数', '自旋量子数'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 原子结构与分子结构',
    unit: '无量纲（仅取 +1/2 或 −1/2）',
    meaning: '描述电子的两种自旋状态（口诀：ms 定自旋），同一轨道最多容纳 2 个自旋相反的电子（泡利原理）。',
    example: '任一电子的运动状态由 $(n, l, m, m_s)$ 四个量子数唯一确定，$m_s = \\pm\\dfrac{1}{2}$。',
    mustHave: true,
    matchLatex: ['m_s', 'm_{s}', 'm_{\\mathrm{s}}'],
    matchText: ['ms'],
  },
  {
    id: 'sigma-bond',
    symbol: 'σ',
    latex: '\\sigma',
    name: 'σ 键（西格玛键）/ 屏蔽常数',
    reading: 'sigma / 西格玛',
    pinyin: 'xigemajian pingbichangshu sigma',
    aliases: ['σ', 'sigma', 'σ键', '头碰头', '屏蔽常数'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 原子结构与分子结构',
    unit: '无量纲',
    meaning: '共价键中原子轨道沿键轴“头碰头”重叠形成的键（呈轴对称，单键必为 σ 键）；在斯莱特规则中亦表屏蔽常数。',
    example: '价层电子对数 = $\\sigma$ 键数 + 孤电子对数；有效核电荷 $Z^* = Z - \\sigma$。',
    mustHave: true,
    matchLatex: ['\\sigma'],
    matchText: ['σ'],
  },
  {
    id: 'pi-bond',
    symbol: 'π',
    latex: '\\pi',
    name: 'π 键（派键）/ 圆周率',
    reading: 'pi / 派',
    pinyin: 'paijian yuanzhoulv pi',
    aliases: ['π', 'pi', 'π键', '肩并肩', '圆周率'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 原子结构与分子结构',
    unit: '无量纲',
    meaning: '原子轨道侧面“肩并肩”平行重叠形成的共价键，双键含 1σ+1π，三键含 1σ+2π，不能单独存在。',
    example: '乙烯 $\\ce{C2H4}$ 双键由 1 个 $\\sigma$ 键和 1 个 $\\pi$ 键构成，不可自由旋转。',
    mustHave: true,
    matchLatex: ['\\pi'],
    matchText: ['π'],
  },
  {
    id: 'z-star',
    symbol: 'Z*',
    latex: 'Z^*',
    name: '有效核电荷数',
    reading: 'Z star（Effective nuclear charge）',
    pinyin: 'youxiaohedianheshu zstar z*',
    aliases: ['Z*', 'Z^*', '有效核电荷', '有效核电荷数'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 原子结构与分子结构',
    unit: '无量纲（核电荷单位）',
    meaning: '多电子原子中某电子因其余电子屏蔽后实际感受到的净核电荷：$Z^* = Z - \\sigma$。',
    example: '同周期从左到右 $Z^*$ 增大，原子半径减小、电离能和电负性总体增大。',
    mustHave: true,
    matchLatex: ['Z^*', 'Z^{*}', 'Z_{\\text{eff}}'],
    matchText: ['Z*'],
  },
  {
    id: 'psi',
    symbol: 'ψ',
    latex: '\\psi',
    name: '波函数（原子轨道）',
    reading: 'psi / 普西（Wave function）',
    pinyin: 'bohanshu yuanziguidao psi puxi',
    aliases: ['ψ', 'psi', '波函数', '原子轨道'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 原子结构与分子结构',
    unit: 'm⁻³/²',
    meaning: '薛定谔方程的合理解，描述微观电子的运动状态，每组确定的 $(n,l,m)$ 对应一条原子轨道 $\\psi_{n,l,m}$。',
    example: '波函数本身无直接几何意义，$\\psi$ 的正负号表示相位，成键需同号重叠。',
    matchLatex: ['\\psi', '\\psi_{n,l,m}'],
    matchText: ['ψ'],
  },
  {
    id: 'psi-sq',
    symbol: 'ψ²',
    latex: '|\\psi|^2',
    name: '概率密度（电子云密度）',
    reading: 'psi squared（Probability density）',
    pinyin: 'gailvmidu dianziyunmidu psi2',
    aliases: ['ψ²', '|ψ|²', '概率密度', '电子云'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 原子结构与分子结构',
    unit: 'm⁻³',
    meaning: '核外空间某点单位体积内电子出现的概率，用疏密不同的小黑点形象表示即为电子云。',
    example: '电子云等密度面通常取包含 90% 电子出现概率的界面图。',
    matchLatex: ['|\\psi|^2', '\\psi^2', '\\psi^{2}'],
    matchText: ['ψ²', '|ψ|²'],
  },
  {
    id: 'lambda',
    symbol: 'λ',
    latex: '\\lambda',
    name: '波长',
    reading: 'lambda / 兰姆达（Wavelength）',
    pinyin: 'bochang lambda lanmuda',
    aliases: ['λ', 'lambda', '波长', '德布罗意波长'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 原子结构与分子结构',
    unit: 'm 或 nm（1 nm = 10⁻⁹ m）',
    meaning: '电磁波或实物微粒德布罗意波的相邻同相点间距。',
    example: '德布罗意关系 $\\lambda = \\dfrac{h}{mv}$；布拉格方程 $2d\\sin\\theta = n\\lambda$。',
    matchLatex: ['\\lambda'],
    matchText: ['λ'],
  },
  {
    id: 'nu-freq',
    symbol: 'ν',
    latex: '\\nu',
    name: '频率',
    reading: 'nu / 纽（Frequency）',
    pinyin: 'pinlv nu niu',
    aliases: ['ν', 'nu', '频率', '光子频率'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 原子结构与分子结构',
    unit: 'Hz（s⁻¹）',
    meaning: '光波每秒振动的次数，与光速和波长满足 $c = \\lambda\\nu$。',
    example: '普朗克光子能量公式：$E = h\\nu = \\dfrac{hc}{\\lambda}$。',
    matchLatex: ['\\nu'],
    matchText: ['ν'],
  },
  {
    id: 'mu-dipole',
    symbol: 'μ',
    latex: '\\mu',
    name: '偶极矩',
    reading: 'mu / 缪（Dipole moment）',
    pinyin: 'oujiju fenzi jixing mu miu',
    aliases: ['μ', 'mu', '偶极矩', '极性'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 原子结构与分子结构',
    unit: 'C·m 或 D（德拜）',
    meaning: '衡量分子极性强弱的矢量，$\\mu = q\\cdot d$；$\\mu = 0$ 为非极性分子，$\\mu > 0$ 为极性分子。',
    example: '$\\ce{CO2}$ 直线对称 $\\mu = 0$（非极性）；$\\ce{H2O}$ V 形不对称 $\\mu > 0$（极性）。',
    matchLatex: ['\\mu', '\\mu_i', '\\mu_{\\text{总}}'],
    matchText: ['μ'],
  },
  {
    id: 'h-planck',
    symbol: 'h',
    latex: 'h',
    name: '普朗克常数',
    reading: 'h / Planck constant',
    pinyin: 'pulangkechangshu h',
    aliases: ['h', '普朗克常数', '6.626'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 原子结构与分子结构',
    unit: 'J·s',
    meaning: '量子力学基本常数，$h = 6.626\\times 10^{-34}\\;\\mathrm{J\\cdot s}$，连接微观能量与波粒二象性。',
    example: '光子能量 $E = h\\nu$；海森堡测不准原理 $\\Delta x\\cdot\\Delta p_x \\ge \\dfrac{h}{4\\pi}$。',
    matchLatex: ['h'],
  },
  {
    id: 'chi-en',
    symbol: 'χ',
    latex: '\\chi',
    name: '电负性',
    reading: 'chi / 凯（Electronegativity）',
    pinyin: 'dianfuxing chi kai en',
    aliases: ['χ', 'chi', 'EN', '电负性'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 原子结构与分子结构',
    unit: '无量纲（鲍林标度）',
    meaning: '分子中原子吸引成键电子的能力，氟最大（$\\chi = 3.98$），两原子 $\\Delta\\chi > 1.7$ 倾向形成离子键。',
    example: '同周期电负性 $\\chi$ 从左到右递增，同主族从上到下递减。',
    matchLatex: ['\\chi', '\\mathrm{EN}'],
    matchText: ['χ'],
  },
  {
    id: 'ie-energy',
    symbol: 'I₁',
    latex: 'I_1',
    name: '第一电离能',
    reading: 'I one / IE（First ionization energy）',
    pinyin: 'diyidianlineng dianlineng i1 ie',
    aliases: ['I1', 'I₁', 'IE', '电离能', '第一电离能'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 原子结构与分子结构',
    unit: 'kJ·mol⁻¹',
    meaning: '气态基态原子失去 1 个电子成为 +1 价气态阳离子所需最低能量，半满/全满构型存在反常极大值。',
    example: '因 2p³ 半满稳定，第一电离能 $I_1(\\mathrm{N}) > I_1(\\mathrm{O})$。',
    matchLatex: ['I_1', 'I_{1}', '\\mathrm{IE}_1', '\\mathrm{IE}'],
    matchText: ['I₁', 'IE₁'],
  },
  {
    id: 'hyb-sp',
    symbol: 'sp',
    latex: '\\mathrm{sp}',
    name: 'sp 杂化轨道',
    reading: 's p hybridization',
    pinyin: 'spzahuo zhixianxing',
    aliases: ['sp', 'sp杂化', '直线形'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 原子结构与分子结构',
    unit: '无量纲（键角 180°）',
    meaning: '1 条 s 轨道与 1 条 p 轨道混杂形成 2 条等价杂化轨道，呈直线形分布，键角 $180^\\circ$。',
    example: '典型代表：$\\ce{BeCl2}$、$\\ce{CO2}$、乙炔 $\\ce{C2H2}$。',
    matchLatex: ['\\mathrm{sp}'],
  },
  {
    id: 'hyb-sp2',
    symbol: 'sp²',
    latex: '\\mathrm{sp}^2',
    name: 'sp² 杂化轨道',
    reading: 's p two hybridization',
    pinyin: 'sp2zahuo pingmiansanjiaoxing',
    aliases: ['sp2', 'sp²', 'sp2杂化', '平面三角形'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 原子结构与分子结构',
    unit: '无量纲（键角 120°）',
    meaning: '1 条 s 轨道与 2 条 p 轨道混杂形成 3 条等价杂化轨道，呈平面正三角形，键角 $120^\\circ$。',
    example: '典型代表：$\\ce{BF3}$、$\\ce{SO3}$、$\\ce{C2H4}$；含 1 对孤对电子时如 $\\ce{SO2}$ 呈 V 形。',
    matchLatex: ['\\mathrm{sp}^2', 'sp^2', 'sp^{2}'],
    matchText: ['sp²'],
  },
  {
    id: 'hyb-sp3',
    symbol: 'sp³',
    latex: '\\mathrm{sp}^3',
    name: 'sp³ 杂化轨道',
    reading: 's p three hybridization',
    pinyin: 'sp3zahuo zhengsimianti',
    aliases: ['sp3', 'sp³', 'sp3杂化', '正四面体'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 原子结构与分子结构',
    unit: '无量纲（键角 109°28′）',
    meaning: '1 条 s 轨道与 3 条 p 轨道混杂形成 4 条杂化轨道，等性杂化呈正四面体（$109.5^\\circ$）。',
    example: '等性：$\\ce{CH4}$；不等性：$\\ce{NH3}$（三角锥 $107^\\circ$）、$\\ce{H2O}$（V 形 $104.5^\\circ$）。',
    matchLatex: ['\\mathrm{sp}^3', 'sp^3', 'sp^{3}'],
    matchText: ['sp³'],
  },
  {
    id: 'hyb-sp3d',
    symbol: 'sp³d',
    latex: '\\mathrm{sp}^3\\mathrm{d}',
    name: 'sp³d 杂化轨道',
    reading: 's p three d hybridization',
    pinyin: 'sp3dzahuo sanjiaoshuangzhui',
    aliases: ['sp3d', 'sp³d', 'sp3d杂化', '三角双锥'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 原子结构与分子结构',
    unit: '无量纲（键角 90° / 120°）',
    meaning: '1 条 s、3 条 p 与 1 条 d 轨道混杂形成 5 条杂化轨道，空间构型为三角双锥。',
    example: '典型代表：$\\ce{PCl5}$（赤道面键角 $120^\\circ$，轴向键角 $90^\\circ$）。',
    matchLatex: ['\\mathrm{sp}^3\\mathrm{d}', 'sp^3d'],
    matchText: ['sp³d'],
  },
  {
    id: 'hyb-sp3d2',
    symbol: 'sp³d²',
    latex: '\\mathrm{sp}^3\\mathrm{d}^2',
    name: 'sp³d² 杂化轨道',
    reading: 's p three d two hybridization',
    pinyin: 'sp3d2zahuo zhengbamianti',
    aliases: ['sp3d2', 'sp³d²', 'sp3d2杂化', '正八面体'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 原子结构与分子结构',
    unit: '无量纲（键角 90° / 180°）',
    meaning: '1 条 s、3 条 p 与 2 条 d 轨道混杂形成 6 条杂化轨道，空间构型为正八面体。',
    example: '典型代表：$\\ce{SF6}$ 及外轨型八面体配合物如 $\\ce{[FeF6]^3-}$。',
    matchLatex: ['\\mathrm{sp}^3\\mathrm{d}^2', 'sp^3d^2'],
    matchText: ['sp³d²'],
  },
  {
    id: 'theta-bragg',
    symbol: 'θ',
    latex: '\\theta',
    name: '衍射角 / 键角',
    reading: 'theta / 西塔',
    pinyin: 'yanshejiao jianjiao theta xita',
    aliases: ['θ', 'theta', '布拉格角', '衍射角'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 原子结构与分子结构',
    unit: '°（度）或 rad',
    meaning: 'X 射线晶体衍射中入射射线与晶面的夹角（布拉格角）；作上标时某些教材用作标准态记号。',
    example: '布拉格方程：$2d\\sin\\theta = n\\lambda$。',
    matchLatex: ['\\theta'],
    matchText: ['θ'],
  },
  {
    id: 'd-spacing',
    symbol: 'd',
    latex: 'd',
    name: '晶面间距 / 核间距',
    reading: 'd / Interplanar spacing',
    pinyin: 'jingmianjianju hejianju d',
    aliases: ['d', '晶面间距', '偶极长'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 原子结构与分子结构',
    unit: 'pm 或 nm',
    meaning: '晶体中相邻平行晶面之间的垂直距离（布拉格公式）；在偶极矩中表示正负电荷中心间距。',
    example: '布拉格衍射公式：$2d\\sin\\theta = n\\lambda$。',
    matchLatex: ['d'],
  },
  {
    id: 'delocalized-pi',
    symbol: 'Πₘⁿ',
    latex: '\\Pi_m^n',
    name: '离域大 π 键',
    reading: 'Pi m n（Delocalized pi bond）',
    pinyin: 'liyudapijian dapi',
    aliases: ['Πmn', 'Π66', 'Π46', 'Π34', '离域π键', '大π键'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 原子结构与分子结构',
    unit: '无量纲',
    meaning: '下标 $m$ 为参与共轭的原子数，上标 $n$ 为共享的 $\\pi$ 电子总数，使分子键长平均化且更稳定。',
    example: '苯环具 $\\Pi_6^6$ 离域大 $\\pi$ 键；$\\ce{CO3^2-}$、$\\ce{NO3-}$ 具 $\\Pi_4^6$；$\\ce{O3}$、$\\ce{SO2}$ 具 $\\Pi_3^4$。',
    matchLatex: ['\\Pi_6^6', '\\Pi_4^6', '\\Pi_3^4', '\\Pi_m^n'],
    matchText: ['Π₆⁶', 'Π₄⁶', 'Π₃⁴'],
  },
  {
    id: 'r-ion',
    symbol: 'r₊ / r₋',
    latex: 'r_+,\\;r_-',
    name: '正负离子半径',
    reading: 'r plus / r minus（Ionic radii）',
    pinyin: 'lizibanjing r+ r- banjingbi',
    aliases: ['r+', 'r-', 'r+/r-', '离子半径', '半径比'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 原子结构与分子结构',
    unit: 'pm（皮米，10⁻¹² m）',
    meaning: '离子晶体中正、负离子的有效半径，半径比 $r_+/r_-$ 决定离子晶体的配位数与晶格类型。',
    example: 'NaCl 型配位数为 6，对应半径比 $0.414 \\le r_+/r_- < 0.732$。',
    matchLatex: ['r_{\\mathrm{+}}', 'r_{\\mathrm{-}}', 'r_+', 'r_-'],
    matchText: ['r+/r-'],
  },

  // ======================== 六、溶液与酸碱 ========================
  {
    id: 'c-conc',
    symbol: 'c',
    latex: 'c',
    name: '物质的量浓度',
    reading: 'c / Molarity（Molar concentration）',
    pinyin: 'wuzhideliannongdu nongdu c cb',
    aliases: ['c', 'cB', 'c_B', '物质的量浓度', '摩尔浓度', '浓度'],
    category: 'solution',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液中的平衡',
    unit: 'mol·L⁻¹（或 mol·dm⁻³）',
    meaning: '单位体积溶液中所含溶质 B 的物质的量：$c_{\\mathrm{B}} = n_{\\mathrm{B}} / V$。',
    example: '渗透压范特霍夫公式：$\\Pi = cRT$；缓冲比 $\\mathrm{pH} = \\mathrm{p}K_{\\mathrm{a}}^{\\ominus} + \\lg(c_{\\text{碱}}/c_{\\text{酸}})$。',
    mustHave: true,
    matchLatex: ['c', 'c_{\\mathrm{B}}', 'c_B', 'c_0', 'c_{0}', 'c_t', 'c^{\\mathrm{eq}}', 'c_{\\text{总}}', 'c_{\\text{酸}}', 'c_{\\text{碱}}'],
  },
  {
    id: 'b-molality',
    symbol: 'b',
    latex: 'b',
    name: '质量摩尔浓度',
    reading: 'b / Molality',
    pinyin: 'zhiliangmoernongdu b bb',
    aliases: ['b', 'bB', 'b_B', '质量摩尔浓度'],
    category: 'solution',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液中的平衡',
    unit: 'mol·kg⁻¹',
    meaning: '每 1 kg 溶剂中所含溶质的物质的量，不随温度变化，专用于沸点升高与凝固点降低计算。',
    example: '稀溶液依数性：$\\Delta T_{\\mathrm{f}} = K_{\\mathrm{f}}\\cdot b_{\\mathrm{B}}$，$\\Delta T_{\\mathrm{b}} = K_{\\mathrm{b}}\\cdot b_{\\mathrm{B}}$。',
    mustHave: true,
    matchLatex: ['b', 'b_{\\mathrm{B}}', 'b_B', 'b_{\\text{总}}'],
  },
  {
    id: 'x-molefrac',
    symbol: 'x',
    latex: 'x',
    name: '摩尔分数',
    reading: 'x / Mole fraction',
    pinyin: 'moerfenshu x xb',
    aliases: ['x', 'xB', 'x_B', '摩尔分数'],
    category: 'solution',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液中的平衡',
    unit: '无量纲（0 ~ 1）',
    meaning: '某组分物质的量占混合物总物质的量之比，$\\sum x_i = 1$；拉乌尔定律核心变量。',
    example: '拉乌尔定律：$\\Delta p = p^*\\cdot x_{\\mathrm{B}}$（难挥发非电解质稀溶液）。',
    mustHave: true,
    matchLatex: ['x', 'x_{\\mathrm{B}}', 'x_B', 'x_{\\mathrm{A}}'],
  },
  {
    id: 'pi-osmotic',
    symbol: 'Π',
    latex: '\\Pi',
    name: '渗透压',
    reading: 'Capital Pi / 大写派（Osmotic pressure）',
    pinyin: 'shentouya pi dapie',
    aliases: ['Π', 'Pi', '渗透压'],
    category: 'solution',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液中的平衡',
    unit: 'Pa 或 kPa',
    meaning: '为阻止纯溶剂经半透膜向溶液渗透所需施加的额外压力，常用于测定高分子摩尔质量。',
    example: '范特霍夫渗透压公式：$\\Pi = cRT = \\dfrac{m}{MV}RT$。',
    mustHave: true,
    matchLatex: ['\\Pi'],
    matchText: ['Π'],
  },
  {
    id: 'ph',
    symbol: 'pH',
    latex: '\\mathrm{pH}',
    name: '氢离子浓度负对数（酸碱度）',
    reading: 'p H',
    pinyin: 'ph suanjiandu qinglizifuduishu',
    aliases: ['pH', '酸碱度'],
    category: 'solution',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液中的平衡',
    unit: '无量纲',
    meaning: '$\\mathrm{pH} = -\\lg\\left([\\ce{H+}]/c^{\\ominus}\\right)$，25 °C 时 7 为中性，<7 酸性，>7 碱性。',
    example: '$0.01\\;\\mathrm{mol\\cdot L^{-1}}$ 强酸溶液 $\\mathrm{pH} = -\\lg(0.01) = 2.00$。',
    matchLatex: ['\\mathrm{pH}', 'pH'],
    matchText: ['pH'],
  },
  {
    id: 'poh',
    symbol: 'pOH',
    latex: '\\mathrm{pOH}',
    name: '氢氧根离子浓度负对数',
    reading: 'p O H',
    pinyin: 'poh qingyanggenfuduishu',
    aliases: ['pOH'],
    category: 'solution',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液中的平衡',
    unit: '无量纲',
    meaning: '$\\mathrm{pOH} = -\\lg\\left([\\ce{OH-}]/c^{\\ominus}\\right)$，25 °C 水溶液中满足 $\\mathrm{pH} + \\mathrm{pOH} = 14$。',
    example: '一元弱碱先求 $[\\ce{OH-}] = \\sqrt{cK_{\\mathrm{b}}^{\\ominus}}$ 得 $\\mathrm{pOH}$，再用 $14 - \\mathrm{pOH}$ 得 $\\mathrm{pH}$。',
    matchLatex: ['\\mathrm{pOH}', 'pOH'],
    matchText: ['pOH'],
  },
  {
    id: 'delta-tf',
    symbol: 'ΔTf',
    latex: '\\Delta T_{\\mathrm{f}}',
    name: '凝固点降低值',
    reading: 'Delta T sub f（Freezing point depression）',
    pinyin: 'ninggudianjiangdizhi dtf',
    aliases: ['ΔTf', 'ΔT_f', '凝固点降低'],
    category: 'solution',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液中的平衡',
    unit: 'K 或 °C',
    meaning: '纯溶剂凝固点减去稀溶液凝固点之差（取正值），与溶质总粒子质量摩尔浓度成正比。',
    example: '$\\Delta T_{\\mathrm{f}} = T_{\\mathrm{f}}^* - T_{\\mathrm{f}} = K_{\\mathrm{f}}\\cdot b_{\\mathrm{B}}$。',
    matchLatex: ['\\Delta T_{\\mathrm{f}}', '\\DeltaT_{\\mathrm{f}}', '\\Delta T_f', '\\DeltaT_f'],
    matchText: ['ΔTf'],
  },
  {
    id: 'delta-tb',
    symbol: 'ΔTb',
    latex: '\\Delta T_{\\mathrm{b}}',
    name: '沸点升高值',
    reading: 'Delta T sub b（Boiling point elevation）',
    pinyin: 'feidianshenggaozhi dtb',
    aliases: ['ΔTb', 'ΔT_b', '沸点升高'],
    category: 'solution',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液中的平衡',
    unit: 'K 或 °C',
    meaning: '难挥发溶质稀溶液的沸点高于纯溶剂沸点的数值。',
    example: '$\\Delta T_{\\mathrm{b}} = T_{\\mathrm{b}} - T_{\\mathrm{b}}^* = K_{\\mathrm{b}}\\cdot b_{\\mathrm{B}}$。',
    matchLatex: ['\\Delta T_{\\mathrm{b}}', '\\DeltaT_{\\mathrm{b}}', '\\Delta T_b', '\\DeltaT_b'],
    matchText: ['ΔTb'],
  },
  {
    id: 'kf-cryo',
    symbol: 'Kf',
    latex: 'K_{\\mathrm{f}}',
    name: '摩尔凝固点降低常数',
    reading: 'K sub f（Cryoscopic constant）',
    pinyin: 'moerninggudianjiangdichangshu kf',
    aliases: ['Kf', 'K_f', '凝固点常数'],
    category: 'solution',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液中的平衡',
    unit: 'K·kg·mol⁻¹',
    meaning: '仅由溶剂本性决定的依数性常数，水的 $K_{\\mathrm{f}} = 1.86\\;\\mathrm{K\\cdot kg\\cdot mol^{-1}}$。',
    example: '防冻液降温计算：$\\Delta T_{\\mathrm{f}} = K_{\\mathrm{f}} b_{\\mathrm{B}}$。',
    matchLatex: ['K_{\\mathrm{f}}', 'K_f'],
    matchText: ['Kf'],
  },
  {
    id: 'kb-ebull',
    symbol: 'Kb（依数性）',
    latex: 'K_{\\mathrm{b}}',
    name: '摩尔沸点升高常数',
    reading: 'K sub b（Ebullioscopic constant）',
    pinyin: 'moerfeidianshenggaochangshu kb',
    aliases: ['Kb沸点', '沸点升高常数'],
    category: 'solution',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液中的平衡',
    unit: 'K·kg·mol⁻¹',
    meaning: '仅由溶剂本性决定的依数性常数，水的 $K_{\\mathrm{b}} = 0.512\\;\\mathrm{K\\cdot kg\\cdot mol^{-1}}$（注意与弱碱 $K_{\\mathrm{b}}^{\\ominus}$ 区分）。',
    example: '稀水溶液沸点升高：$\\Delta T_{\\mathrm{b}} = 0.512\\times b_{\\mathrm{B}}$。',
    matchLatex: ['K_{\\mathrm{b}}', 'K_b'],
  },
  {
    id: 'delta-p',
    symbol: 'Δp',
    latex: '\\Delta p',
    name: '蒸气压下降值',
    reading: 'Delta p（Vapor pressure lowering）',
    pinyin: 'zhengqiyaxiajiangzhi dp',
    aliases: ['Δp', '蒸气压下降'],
    category: 'solution',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液中的平衡',
    unit: 'Pa 或 kPa',
    meaning: '难挥发溶质稀溶液蒸气压低于纯溶剂饱和蒸气压的差值。',
    example: '拉乌尔定律：$\\Delta p = p^* - p = p^* x_{\\mathrm{B}}$。',
    matchLatex: ['\\Delta p', '\\Deltap'],
    matchText: ['Δp'],
  },
  {
    id: 'p-star',
    symbol: 'p*',
    latex: 'p^*',
    name: '纯溶剂饱和蒸气压',
    reading: 'p star',
    pinyin: 'chunrongjibaohezhengqiya pstar p*',
    aliases: ['p*', 'p^*', '饱和蒸气压'],
    category: 'solution',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液中的平衡',
    unit: 'Pa 或 kPa',
    meaning: '同温度下纯溶剂的饱和蒸气压，稀溶液蒸气压 $p = p^* x_{\\mathrm{A}}$。',
    example: '拉乌尔定律中 $\\Delta p = p^* x_{\\mathrm{B}}$，溶剂越易挥发 $p^*$ 越大。',
    matchLatex: ['p^*', 'p^{*}'],
    matchText: ['p*'],
  },
  {
    id: 'c-std',
    symbol: 'c⊖',
    latex: 'c^{\\ominus}',
    name: '标准浓度',
    reading: 'c standard',
    pinyin: 'biaozhunnongdu c0 cstd',
    aliases: ['c⊖', 'c°', '标准浓度'],
    category: 'solution',
    firstChapter: 'ch2',
    firstChapterLabel: '第 2 章 · 反应方向、速率与平衡',
    unit: '1.0 mol·L⁻¹',
    meaning: '热力学标准态规定的参考浓度 $c^{\\ominus} = 1.0\\;\\mathrm{mol\\cdot L^{-1}}$，使平衡常数与能斯特对数项无量纲化。',
    example: '标准平衡常数中溶液组分均写作 $c_{\\mathrm{B}}/c^{\\ominus}$。',
    matchLatex: ['c^{\\ominus}', 'c^{\\circ}'],
    matchText: ['c⊖', 'c°'],
  },
  {
    id: 'rho-conc',
    symbol: 'ρ',
    latex: '\\rho',
    name: '密度 / 质量浓度',
    reading: 'rho / 柔（Density）',
    pinyin: 'midu zhiliangnongdu rho rou',
    aliases: ['ρ', 'rho', '密度', '质量浓度'],
    category: 'solution',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液中的平衡',
    unit: 'g·cm⁻³ 或 g·L⁻¹',
    meaning: '单位体积溶液或物质的质量，常用于质量分数与物质的量浓度之间的换算。',
    example: '浓度换算：$c = \\dfrac{1000\\rho w}{M}$。',
    matchLatex: ['\\rho', '\\rho_{\\mathrm{B}}'],
    matchText: ['ρ'],
  },

  // ======================== 七、反应与相态符号 ========================
  {
    id: 'sym-rev',
    symbol: '⇌',
    latex: '\\rightleftharpoons',
    name: '可逆反应符号',
    reading: 'Reversible reaction arrow（双箭头）',
    pinyin: 'kenifanying shuangjiantou pingheng',
    aliases: ['⇌', '<=>', '可逆', '可逆符号', '平衡箭头'],
    category: 'reaction',
    firstChapter: 'ch2',
    firstChapterLabel: '第 2 章 · 反应方向、速率与平衡',
    unit: '—',
    meaning: '表示同条件下正、逆反应同时进行并能建立化学平衡的反应过程。',
    example: '合成氨平衡：$\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$。',
    mustHave: true,
    matchLatex: ['\\rightleftharpoons'],
    matchText: ['⇌'],
  },
  {
    id: 'sym-arrow',
    symbol: '→',
    latex: '\\rightarrow',
    name: '反应进行箭头（生成）',
    reading: 'Yields / Reaction arrow',
    pinyin: 'fanyingjiantou shengcheng',
    aliases: ['→', '->', '箭头', '生成'],
    category: 'reaction',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: '—',
    meaning: '表示反应物转化为生成物的方向，不可逆或写明单向转化时使用。',
    example: '燃烧热化学方程式：$\\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)}$。',
    mustHave: true,
    matchLatex: ['\\rightarrow', '\\to', '\\longrightarrow'],
    matchText: ['→'],
  },
  {
    id: 'sym-gas-up',
    symbol: '↑',
    latex: '\\uparrow',
    name: '气体逸出符号',
    reading: 'Gas evolved（上箭头）',
    pinyin: 'qitiyichu shangjiantou qiti',
    aliases: ['↑', '气体符号', '气体逸出'],
    category: 'reaction',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: '—',
    meaning: '标于溶液或固相反应生成物之后，表示有气体逸出（反应物中已有气体时通常不标）。',
    example: '碳酸盐与强酸反应：$\\ce{CaCO3(s) + 2H+(aq) -> Ca^{2+}(aq) + H2O(l) + CO2(g) ^}$。',
    mustHave: true,
    matchLatex: ['\\uparrow'],
    matchText: ['↑'],
  },
  {
    id: 'sym-ppt-down',
    symbol: '↓',
    latex: '\\downarrow',
    name: '沉淀析出符号',
    reading: 'Precipitate formed（下箭头）',
    pinyin: 'chendianxichu xiajiantou chendian',
    aliases: ['↓', '沉淀符号', '沉淀析出'],
    category: 'reaction',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液中的平衡',
    unit: '—',
    meaning: '标于溶液反应难溶生成物之后，表示有难溶固体沉淀析出。',
    example: '卤化银沉淀：$\\ce{Ag+(aq) + Cl-(aq) -> AgCl(s) v}$。',
    mustHave: true,
    matchLatex: ['\\downarrow'],
    matchText: ['↓'],
  },
  {
    id: 'sym-heat',
    symbol: '△',
    latex: '\\triangle',
    name: '加热反应条件',
    reading: 'Heat / Triangle（空心三角，区别于变化量 Δ）',
    pinyin: 'jiare fangyingtiaojian sanjiao',
    aliases: ['△', '加热', '加热符号'],
    category: 'reaction',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: '—',
    meaning: '标在化学反应箭头上方，表示该反应需要加热才能进行（区别于物理量变化算符 $\\Delta$）。',
    example: '热分解反应：$\\ce{CaCO3(s) ->[\\triangle] CaO(s) + CO2(g) ^}$。',
    mustHave: true,
    matchLatex: ['\\triangle'],
    matchText: ['△'],
  },
  {
    id: 'state-aq',
    symbol: '(aq)',
    latex: '\\mathrm{(aq)}',
    name: '水溶液态',
    reading: 'aqueous（水溶液）',
    pinyin: 'shuirongyetai shuirongye aq',
    aliases: ['aq', '(aq)', '水溶液', '水溶液态'],
    category: 'reaction',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: '—',
    meaning: '表示物质溶解在水中形成的水溶液相态，热化学方程式与离子方程式中必须标明。',
    example: '中和反应：$\\ce{H+(aq) + OH-(aq) -> H2O(l)}$。',
    mustHave: true,
    matchLatex: ['\\mathrm{(aq)}', '\\text{(aq)}'],
    matchText: ['(aq)'],
  },
  {
    id: 'state-s',
    symbol: '(s)',
    latex: '\\mathrm{(s)}',
    name: '固态',
    reading: 'solid（固体）',
    pinyin: 'gutai guti s',
    aliases: ['s', '(s)', '固态', '固体'],
    category: 'reaction',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: '—',
    meaning: '表示纯固态物质；纯固体活度为 1，不写入标准平衡常数 $K^{\\ominus}$ 与反应商 $Q$ 表达式。',
    example: '石灰石分解 $\\ce{CaCO3(s) <=> CaO(s) + CO2(g)}$ 中 $K^{\\ominus} = p(\\ce{CO2})/p^{\\ominus}$。',
    mustHave: true,
    matchLatex: ['\\mathrm{(s)}', '\\text{(s)}'],
    matchText: ['(s)'],
  },
  {
    id: 'state-l',
    symbol: '(l)',
    latex: '\\mathrm{(l)}',
    name: '液态',
    reading: 'liquid（液体）',
    pinyin: 'yetai yeti l',
    aliases: ['l', '(l)', '液态', '液体'],
    category: 'reaction',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: '—',
    meaning: '表示纯液态物质（如 $\\ce{H2O(l)}$）；纯液体活度为 1，热化学中 $\\ce{H2O(l)}$ 与 $\\ce{H2O(g)}$ 焓值不同。',
    example: '燃烧焓指定产物水为液态 $\\ce{H2O(l)}$，不可与气态混淆。',
    mustHave: true,
    matchLatex: ['\\mathrm{(l)}', '\\text{(l)}'],
    matchText: ['(l)'],
  },
  {
    id: 'state-g',
    symbol: '(g)',
    latex: '\\mathrm{(g)}',
    name: '气态',
    reading: 'gas（气体）',
    pinyin: 'qitai qiti g',
    aliases: ['g', '(g)', '气态', '气体'],
    category: 'reaction',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: '—',
    meaning: '表示气态物质，平衡常数中以相对分压 $p_{\\mathrm{B}}/p^{\\ominus}$ 计入，且决定 $\\Delta n_{\\mathrm{g}}$。',
    example: '$\\ce{2SO2(g) + O2(g) <=> 2SO3(g)}$ 中 $\\Delta n_{\\mathrm{g}} = 2 - 3 = -1$。',
    mustHave: true,
    matchLatex: ['\\mathrm{(g)}', '\\text{(g)}'],
    matchText: ['(g)'],
  },

  // ======================== 八、通用物理量与常数 ========================
  {
    id: 'std-state',
    symbol: '⊖',
    latex: '^{\\ominus}',
    name: '标准态上标',
    reading: 'Plimsoll / Standard state（亦作 ° 或 θ）',
    pinyin: 'biaozhuntai shangbiao ominus',
    aliases: ['⊖', '°', '标准态', '标态'],
    category: 'general',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: '—',
    meaning: '标明热力学或电化学处于标准态：气体 $p^{\\ominus}=100\\;\\mathrm{kPa}$、溶液 $c^{\\ominus}=1\\;\\mathrm{mol\\cdot L^{-1}}$、纯固/纯液。',
    example: '注意标准态未强制限定温度，未注明时默认 298.15 K（25 °C）。',
    matchText: ['⊖'],
  },
  {
    id: 'r-gas',
    symbol: 'R',
    latex: 'R',
    name: '摩尔气体常数',
    reading: 'R / Ideal gas constant',
    pinyin: 'moerqitichangshu qitichangshu r 8.314',
    aliases: ['R', '气体常数', '8.314'],
    category: 'general',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: '8.314 J·mol⁻¹·K⁻¹（或 kPa·L·mol⁻¹·K⁻¹）',
    meaning: '理想气体状态方程与热力学、动力学、渗透压、能斯特方程中高频出现的基本常数。',
    example: '$pV = nRT$；$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -RT\\ln K^{\\ominus}$。',
    matchLatex: ['R'],
  },
  {
    id: 't-temp',
    symbol: 'T',
    latex: 'T',
    name: '热力学温度',
    reading: 'T / Thermodynamic temperature（Kelvin）',
    pinyin: 'relixuewendu wendu kaiwen t',
    aliases: ['T', '温度', '绝对温度', '开尔文'],
    category: 'general',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: 'K（开尔文）',
    meaning: '绝对温标温度，$T/\\mathrm{K} = t/^\\circ\\mathrm{C} + 273.15$，凡化学公式中的 $T$ 必须代入开尔文温度。',
    example: '常温 $25\\,{}^\\circ\\mathrm{C}$ 对应 $T = 298.15\\;\\mathrm{K}$。',
    matchLatex: ['T', 'T_1', 'T_2', 'T_{1}', 'T_{2}', 'T_{\\mathrm{f}}', 'T_{\\mathrm{b}}'],
  },
  {
    id: 'p-press',
    symbol: 'p',
    latex: 'p',
    name: '压力 / 分压',
    reading: 'p / Pressure（Partial pressure）',
    pinyin: 'yali fenya yabi p',
    aliases: ['p', 'P', '压力', '压强', '分压', 'p⊖'],
    category: 'general',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: 'Pa 或 kPa（标态 p⊖ = 100 kPa）',
    meaning: '气体施加于器壁单位面积的力，混合气体中某组分的分压满足道尔顿分压定律 $p_{\\mathrm{B}} = p_{\\text{总}} x_{\\mathrm{B}}$。',
    example: '气相反应平衡常数以相对分压 $p_{\\mathrm{B}}/p^{\\ominus}$ 代入。',
    matchLatex: ['p', 'p^{\\ominus}', 'p_{\\mathrm{B}}', 'p_{\\text{总}}', 'p_{\\text{外}}', 'p_{\\text{平}}', 'p_{\\text{始}}'],
  },
  {
    id: 'v-vol',
    symbol: 'V',
    latex: 'V',
    name: '体积',
    reading: 'V / Volume',
    pinyin: 'tiji rongji v',
    aliases: ['V', '体积', 'ΔV'],
    category: 'general',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: 'L（dm³）或 m³',
    meaning: '气体或溶液所占据的空间体积，等压膨胀体积功 $W_{\\text{体}} = -p_{\\text{外}}\\Delta V$。',
    example: '理想气体状态方程 $pV = nRT$；稀释定律 $c_1 V_1 = c_2 V_2$。',
    matchLatex: ['V', '\\Delta V', '\\DeltaV', 'V_{\\text{总}}'],
  },
  {
    id: 'm-mass',
    symbol: 'm（质量）',
    latex: 'm',
    name: '质量',
    reading: 'm / Mass',
    pinyin: 'zhiliang m',
    aliases: ['m质量', '质量'],
    category: 'general',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: 'g 或 kg',
    meaning: '物质所含质量的多少，与物质的量关系为 $n = m / M$（注意与第 5 章磁量子数 $m$ 区分）。',
    example: '电解析出质量 $m = \\dfrac{MIt}{nF}$；量热计吸热 $Q = cm\\Delta T$。',
    matchLatex: ['m', 'm_{\\text{水}}', 'm_{\\text{煤}}'],
  },
  {
    id: 'm-molar',
    symbol: 'M',
    latex: 'M',
    name: '摩尔质量',
    reading: 'M / Molar mass',
    pinyin: 'moerzhiliang fenzi liang m',
    aliases: ['M', '摩尔质量', '相对分子质量'],
    category: 'general',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: 'g·mol⁻¹',
    meaning: '1 mol 物质的质量，数值上等于其相对原子质量或相对分子质量。',
    example: '渗透压测高分子摩尔质量：$M = \\dfrac{mRT}{\\Pi V}$。',
    matchLatex: ['M'],
  },
  {
    id: 'na-const',
    symbol: 'NA',
    latex: 'N_{\\mathrm{A}}',
    name: '阿伏伽德罗常数',
    reading: 'N sub A（Avogadro constant）',
    pinyin: 'afuqiadeluochangshu na 6.022',
    aliases: ['NA', 'N_A', '阿伏伽德罗常数', '6.022'],
    category: 'general',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: 'mol⁻¹',
    meaning: '1 mol 任何微观粒子所含的粒子数，$N_{\\mathrm{A}} = 6.022\\times 10^{23}\\;\\mathrm{mol^{-1}}$。',
    example: '法拉第常数 $F = N_{\\mathrm{A}}\\cdot e = 96485\\;\\mathrm{C\\cdot mol^{-1}}$。',
    matchLatex: ['N_{\\mathrm{A}}', 'N_A'],
    matchText: ['NA'],
  },
  {
    id: 'c-light',
    symbol: 'c（光速）',
    latex: 'c_0',
    name: '真空光速',
    reading: 'c / Speed of light',
    pinyin: 'zhenkongguangsu guangsu c0',
    aliases: ['光速', '真空光速', 'c0'],
    category: 'general',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 原子结构与分子结构',
    unit: '2.998×10⁸ m·s⁻¹',
    meaning: '电磁波在真空中的传播速度，精确值 $2.9979\\times 10^8\\;\\mathrm{m\\cdot s^{-1}}$（常取 $3.00\\times 10^8$）。',
    example: '光子能量与波长换算：$E = \\dfrac{hc}{\\lambda}$。',
  },
  {
    id: 'delta-op',
    symbol: 'Δ',
    latex: '\\Delta',
    name: '变化量算符',
    reading: 'Capital Delta / 德尔塔（Change / Difference）',
    pinyin: 'bianhualiang suanfu delta deerta',
    aliases: ['Δ', 'Delta', '变化量', '差值'],
    category: 'general',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: '与后续物理量相同',
    meaning: '表示某物理量的有限变化量，统一规定为「终态值 − 始态值」（反应中为生成物之和减反应物之和）。',
    example: '温差 $\\Delta T = T_2 - T_1$；状态函数变化 $\\Delta H = H_{\\text{终}} - H_{\\text{始}}$。',
    matchLatex: ['\\Delta T', '\\DeltaT'],
    matchText: ['Δ'],
  },
  // ======================== 九、资料库与前五章增补全量符号（18 个） ========================
  {
    id: 'vant-hoff-i',
    symbol: 'i',
    latex: 'i',
    name: '范特霍夫因子',
    reading: 'van\'t Hoff factor i / 依数性校正因子 i',
    pinyin: 'fantehuofuyinzi vant hoff i',
    aliases: ['i', '范特霍夫因子', '依数性因子', '有效粒子数因子'],
    category: 'solution',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液化学',
    unit: '无量纲（1）',
    meaning: '电解质溶液中实际溶质微粒总浓度与名义浓度之比，用于校正稀溶液依数性公式。',
    example: '强电解质稀溶液渗透压 $\\Pi = i c R T$，如 $0.1\\ \\mathrm{mol\\cdot L^{-1}}$ $\\ce{AlCl3}$ 近似 $i \\approx 4$。',
    mustHave: true,
    matchLatex: [],
    matchText: ['范特霍夫因子'],
  },
  {
    id: 'solubility-s',
    symbol: 's',
    latex: 's',
    name: '摩尔溶解度',
    reading: 'Molar solubility s / 溶解度 s',
    pinyin: 'moerrongjiedu rongjiedu s',
    aliases: ['s', '溶解度', '摩尔溶解度'],
    category: 'equilibrium',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液化学',
    unit: 'mol·L⁻¹（常用质量溶解度 g/100g 水）',
    meaning: '一定温度下饱和溶液中难溶电解质的物质的量浓度，由溶度积 $K_{\\mathrm{sp}}^{\\ominus}$ 换算求得。',
    example: '对 $\\mathrm{AB}$ 型难溶盐（如 $\\ce{AgCl}$），$s = \\sqrt{K_{\\mathrm{sp}}^{\\ominus}}$；对 $\\mathrm{A_2B}$ 型（如 $\\ce{Ag2CrO4}$），$s = \\sqrt[3]{K_{\\mathrm{sp}}^{\\ominus}/4}$。',
    mustHave: true,
    matchLatex: [],
    matchText: ['摩尔溶解度'],
  },
  {
    id: 'activity-a',
    symbol: 'a',
    latex: 'a',
    name: '活度',
    reading: 'Activity a / 有效浓度 a',
    pinyin: 'huodu youxiaonongdu activity a',
    aliases: ['a', '活度', '有效浓度', 'aB'],
    category: 'solution',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液化学',
    unit: '无量纲（1）',
    meaning: '考虑粒子间静电相互作用校正后的有效浓度，$a_{\\mathrm{B}} = \\gamma_{\\mathrm{B}}(c_{\\mathrm{B}}/c^{\\ominus})$，极稀溶液中 $a_{\\mathrm{B}} \\approx c_{\\mathrm{B}}/c^{\\ominus}$。',
    example: '高浓度电解质溶液中因离子氛牵制，$\\gamma < 1$，活度小于表观浓度。',
    matchLatex: ['a_{\\mathrm{B}}', 'a_B'],
    matchText: ['活度'],
  },
  {
    id: 'activity-gamma',
    symbol: 'γ',
    latex: '\\gamma',
    name: '活度系数',
    reading: 'Gamma / 活度系数（Activity coefficient）',
    pinyin: 'huoduxishu gamma',
    aliases: ['γ', 'gamma', '活度系数', 'γB'],
    category: 'solution',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液化学',
    unit: '无量纲（1）',
    meaning: '衡量真实溶液偏离理想稀溶液程度的校正因子，无限稀释时 $\\gamma \\to 1$。',
    example: '$a_{\\mathrm{B}} = \\gamma_{\\mathrm{B}} \\cdot (c_{\\mathrm{B}}/c^{\\ominus})$，离子强度增大时 $\\gamma_{\\mathrm{B}}$ 偏离 $1$ 越显著。',
    matchLatex: ['\\gamma_{\\mathrm{B}}', '\\gamma_B', '\\gamma_{\\pm}', '\\gamma'],
    matchText: ['γ', '活度系数'],
  },
  {
    id: 'buffer-beta',
    symbol: 'β',
    latex: '\\beta',
    name: '缓冲容量',
    reading: 'Beta / 缓冲容量（Buffer capacity）',
    pinyin: 'huanchongrongliang beta',
    aliases: ['β', 'beta', '缓冲容量'],
    category: 'solution',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液化学',
    unit: 'mol·L⁻¹',
    meaning: '使 $1\\ \\mathrm{L}$ 缓冲溶液 $\\mathrm{pH}$ 改变 $1$ 个单位所需加入的一元强酸或强碱的物质的量。',
    example: '总浓度越大、共轭酸碱比越接近 $1:1$（$\\mathrm{pH}=\\mathrm{p}K_{\\mathrm{a}}$），缓冲容量 $\\beta$ 越大。',
    matchLatex: ['\\beta'],
    matchText: ['β', '缓冲容量'],
  },
  {
    id: 'mass-frac-w',
    symbol: 'wB',
    latex: 'w_{\\mathrm{B}}',
    name: '质量分数',
    reading: 'Mass fraction w B',
    pinyin: 'zhiliangfenshu wb',
    aliases: ['wB', 'w(B)', '质量分数', '质量百分比'],
    category: 'solution',
    firstChapter: 'ch3',
    firstChapterLabel: '第 3 章 · 水溶液化学',
    unit: '无量纲（1 或 %）',
    meaning: '溶质 B 的质量与溶液总质量之比，$w_{\\mathrm{B}} = m_{\\mathrm{B}} / m_{\\text{总}}$。',
    example: '浓盐酸质量分数 $w(\\ce{HCl}) = 37\\%$，换算物质的量浓度 $c = 1000\\rho w / M$。',
    matchLatex: ['w_{\\mathrm{B}}', 'w_B'],
    matchText: ['wB', 'w(B)', '质量分数'],
  },
  {
    id: 'bond-order',
    symbol: 'BO',
    latex: '\\mathrm{BO}',
    name: '键级',
    reading: 'Bond order / 键级 BO',
    pinyin: 'jianji bond order bo',
    aliases: ['BO', '键级'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 物质结构基础',
    unit: '无量纲（1）',
    meaning: '分子轨道理论中衡量两原子间净成键强弱的指标，$\\mathrm{BO} = (n_{\\text{成键}} - n_{\\text{反键}})/2$。',
    example: '$\\ce{N2}$ 键级 $\\mathrm{BO}=3$（叁键极稳定），$\\ce{O2}$ 键级 $\\mathrm{BO}=2$，$\\ce{He2}$ 键级为 $0$ 不能稳定存在。',
    mustHave: true,
    matchLatex: ['\\mathrm{BO}'],
    matchText: ['BO', '键级'],
  },
  {
    id: 'bond-energy',
    symbol: 'E键',
    latex: 'E_{\\text{键}}',
    name: '键能',
    reading: 'Bond energy / 键能',
    pinyin: 'jianneng bond energy',
    aliases: ['E键', '键能', '键解离能', 'D(A-B)'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 物质结构基础',
    unit: 'kJ·mol⁻¹',
    meaning: '标准态下气态分子拆开 $1\\ \\mathrm{mol}$ 某共价键成气态原子所需吸收的平均能量。',
    example: '键级越大、键长越短，键能 $E_{\\text{键}}$ 越大；用键能估算反应焓变 $\\Delta_{\\mathrm{r}}H \\approx \\sum E(\\text{断}) - \\sum E(\\text{成})$。',
    matchLatex: ['E_{\\text{键}}', 'E_{\\mathrm{b}}'],
    matchText: ['键能'],
  },
  {
    id: 'bond-length',
    symbol: 'r₀',
    latex: 'r_0',
    name: '键长',
    reading: 'Bond length r naught',
    pinyin: 'jianchang bond length r0',
    aliases: ['r0', 'r₀', '键长'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 物质结构基础',
    unit: 'pm（皮米）或 nm',
    meaning: '分子中成键两原子核间的平衡距离，键级越高通常键长越短。',
    example: '碳碳键长顺序：$r_0(\\ce{C-C}) > r_0(\\ce{C=C}) > r_0(\\ce{C#C})$（$154 > 134 > 120\\ \\mathrm{pm}$）。',
    matchLatex: ['r_0'],
    matchText: ['r₀', '键长'],
  },
  {
    id: 'lattice-u',
    symbol: 'U晶',
    latex: 'U_{\\text{晶}}',
    name: '晶格能',
    reading: 'Lattice energy U',
    pinyin: 'jinggeneng lattice energy',
    aliases: ['U晶', '晶格能'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 物质结构基础',
    unit: 'kJ·mol⁻¹',
    meaning: '$1\\ \\mathrm{mol}$ 离子晶体拆成气态自由正、负离子所吸收的能量（或逆过程放出的能量）。',
    example: '离子电荷越高、半径越小，晶格能越大，离子晶体熔点越高、硬度越大（如 $\\ce{MgO} > \\ce{NaCl}$）。',
    matchLatex: ['U_{\\text{晶}}'],
    matchText: ['晶格能'],
  },
  {
    id: 'slater-sigma',
    symbol: 'σ屏',
    latex: '\\sigma_{\\text{屏}}',
    name: '屏蔽常数（斯莱特常数）',
    reading: 'Shielding constant sigma / Slater constant',
    pinyin: 'pingbichangshu silaiteshangshu sigma',
    aliases: ['σ屏', '屏蔽常数', '斯莱特屏蔽常数'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 物质结构基础',
    unit: '无量纲（1）',
    meaning: '表征其余核外电子对指定电子排斥抵消核电荷的程度，$Z^* = Z - \\sigma$。',
    example: '同层电子屏蔽较弱，内层电子屏蔽较强，故钻穿效应越强则 $\\sigma$ 越小、轨道能越低。',
    matchLatex: ['\\sigma_{\\text{屏}}'],
    matchText: ['屏蔽常数'],
  },
  {
    id: 'electron-aff',
    symbol: 'EA',
    latex: 'E_{\\mathrm{A}}',
    name: '第一电子亲和能',
    reading: 'Electron affinity E A',
    pinyin: 'dianziqinheneng ea',
    aliases: ['EA', 'Y1', '电子亲和能', '第一电子亲和能'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 物质结构基础',
    unit: 'kJ·mol⁻¹ 或 eV',
    meaning: '气态电中性基态原子获得 $1$ 个电子变为气态 $-1$ 价负离子时的能量变化（$\ce{Cl}$ 绝对值大于 $\ce{F}$）。',
    example: '卤素电子亲和能释放热量最大，但因 $\\ce{F}$ 原子半径过小电子间斥力强，$|E_{\\mathrm{A}}(\\ce{Cl})| > |E_{\\mathrm{A}}(\\ce{F})|$。',
    matchLatex: ['E_{\\mathrm{A}}', 'E_A'],
    matchText: ['EA', '电子亲和能'],
  },
  {
    id: 'rydberg-rh',
    symbol: 'RH',
    latex: 'R_{\\mathrm{H}}',
    name: '里德伯常数',
    reading: 'Rydberg constant R H',
    pinyin: 'lidebochangshu rh',
    aliases: ['RH', 'R_H', '里德伯常数'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 物质结构基础',
    unit: 'm⁻¹（或能量形式 J / eV）',
    meaning: '氢原子光谱波数公式与玻尔能级公式中的基本物理常数。',
    example: '氢原子能级 $E_n = -\\dfrac{2.18\\times 10^{-18}}{n^2}\\ \\mathrm{J} = -\\dfrac{13.6}{n^2}\\ \\mathrm{eV}$，$R_{\\mathrm{H}} = 1.097\\times 10^7\\ \\mathrm{m^{-1}}$。',
    matchLatex: ['R_{\\mathrm{H}}', 'R_H'],
    matchText: ['RH', '里德伯常数'],
  },
  {
    id: 'bohr-a0',
    symbol: 'a₀',
    latex: 'a_0',
    name: '玻尔半径',
    reading: 'Bohr radius a naught',
    pinyin: 'boerbanjing a0',
    aliases: ['a0', 'a₀', '玻尔半径'],
    category: 'structure',
    firstChapter: 'ch5',
    firstChapterLabel: '第 5 章 · 物质结构基础',
    unit: 'pm 或 m',
    meaning: '基态氢原子 $1\\mathrm{s}$ 电子径向概率分布极大值处距核的距离，$a_0 = 52.9\\ \\mathrm{pm}$。',
    example: '氢原子 $1\\mathrm{s}$ 轨道径向分布函数 $D(r)$ 在 $r = a_0 = 52.9\\ \\mathrm{pm}$ 处出现唯一峰值。',
    matchLatex: ['a_0'],
    matchText: ['a₀', '玻尔半径'],
  },
  {
    id: 'boltzmann-kb',
    symbol: 'kB',
    latex: 'k_{\\mathrm{B}}',
    name: '玻尔兹曼常数',
    reading: 'Boltzmann constant k B',
    pinyin: 'boerzimanchangshu kb',
    aliases: ['kB', 'k_B', '玻尔兹曼常数'],
    category: 'general',
    firstChapter: 'ch2',
    firstChapterLabel: '第 2 章 · 反应方向、速率与平衡',
    unit: 'J·K⁻¹',
    meaning: '宏观气体常数 $R$ 与阿伏伽德罗常数 $N_{\\mathrm{A}}$ 之比，$k_{\\mathrm{B}} = R/N_{\\mathrm{A}} = 1.381\\times 10^{-23}\\ \\mathrm{J\\cdot K^{-1}}$。',
    example: '玻尔兹曼熵公式 $S = k_{\\mathrm{B}}\\ln \\Omega$，揭示熵与微观状态数 $\\Omega$ 的统计本质。',
    matchLatex: ['k_{\\mathrm{B}}'],
    matchText: ['kB', '玻尔兹曼常数'],
  },
  {
    id: 'elem-charge-e',
    symbol: 'e',
    latex: 'e',
    name: '元电荷（基本电荷）',
    reading: 'Elementary charge e',
    pinyin: 'yuandianhe jibiandianhe e',
    aliases: ['e', '元电荷', '基本电荷', '电子电荷'],
    category: 'general',
    firstChapter: 'ch4',
    firstChapterLabel: '第 4 章 · 电化学与金属腐蚀',
    unit: 'C（库仑）',
    meaning: '单个质子或电子所带电荷量的绝对值，$e = 1.602\\times 10^{-19}\\ \\mathrm{C}$。',
    example: '法拉第常数 $F = N_{\\mathrm{A}} \\cdot e \\approx 96485\\ \\mathrm{C\\cdot mol^{-1}}$。',
    matchLatex: [],
    matchText: ['元电荷'],
  },
  {
    id: 'critical-tc',
    symbol: 'Tc',
    latex: 'T_{\\mathrm{c}}',
    name: '临界温度',
    reading: 'Critical temperature T c',
    pinyin: 'linjiewendu tc',
    aliases: ['Tc', 'T_c', '临界温度'],
    category: 'general',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    unit: 'K 或 °C',
    meaning: '气体能够仅靠加压实现液化的最高温度，温度高于 $T_{\\mathrm{c}}$ 时无论施加多大压力均不能液化。',
    example: '$\\ce{CO2}$ 临界温度 $T_{\\mathrm{c}} = 31.1\\ ^\\circ\\mathrm{C}$，室温下加压即可液化；$\\ce{N2}$ 的 $T_{\\mathrm{c}} = -147\\ ^\\circ\\mathrm{C}$。',
    matchLatex: ['T_{\\mathrm{c}}', 'T_c'],
    matchText: ['Tc', '临界温度'],
  },
  {
    id: 'reaction-j',
    symbol: 'J',
    latex: 'J',
    name: '反应商（记法 J）',
    reading: 'Reaction quotient J',
    pinyin: 'fanyingshang j',
    aliases: ['J', '反应商J', 'Jp', 'Jc'],
    category: 'equilibrium',
    firstChapter: 'ch2',
    firstChapterLabel: '第 2 章 · 反应方向、速率与平衡',
    unit: '无量纲（1）',
    meaning: '部分教材和高校无机题库中用以表示反应商的符号（与 $Q$ 完全等价），比较 $J$ 与 $K^{\\ominus}$ 判断反应方向。',
    example: '等温式 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}} = \\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} + RT\\ln J$，$J < K^{\\ominus}$ 正向自发，$J = K^{\\ominus}$ 平衡。',
    matchLatex: ['J_p', 'J_c'],
    matchText: ['反应商J'],
  },
];

// O(1) ID 查找表
export const SYMBOL_MAP = new Map(SYMBOLS_DATA.map((item) => [item.id, item]));

export function getSymbolById(id) {
  return SYMBOL_MAP.get(id) || null;
}

// ======================== 基于单一数据源动态生成的标注引擎 ========================

let _latexRules = null;
let _textRules = null;
let _textRegex = null;

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function getLatexRules() {
  if (_latexRules) return _latexRules;
  const pairs = [];
  for (const item of SYMBOLS_DATA) {
    if (!Array.isArray(item.matchLatex)) continue;
    for (const pat of item.matchLatex) {
      if (!pat) continue;
      pairs.push({ pat, id: item.id, isSingleAscii: /^[A-Za-z]$/.test(pat) });
    }
  }
  // 最长优先，避免子串抢先匹配（例如 \Delta_{\mathrm{r}}H_{\mathrm{m}}^{\ominus} 优先于 \Delta H）
  pairs.sort((a, b) => b.pat.length - a.pat.length);
  _latexRules = pairs;
  return _latexRules;
}

function getTextMatcher() {
  if (_textRegex !== null) return { regex: _textRegex, map: _textRules };
  const map = new Map();
  const patterns = [];
  for (const item of SYMBOLS_DATA) {
    if (!Array.isArray(item.matchText)) continue;
    for (const txt of item.matchText) {
      if (!txt) continue;
      if (!map.has(txt)) {
        map.set(txt, item.id);
        patterns.push(txt);
      }
    }
  }
  patterns.sort((a, b) => b.length - a.length);
  // 纯字母多字符词（如 Ka, Kb, Kw, Ksp, Kc, Kp, Cp, Cv, Ea, Qp, QV, pH, pOH, pKa, pKb, ms, NA）要求左右不紧接 ASCII 字母
  const branches = patterns.map((p) => {
    const esc = escapeRegex(p);
    if (/^[A-Za-z0-9]+$/.test(p)) {
      return `(?<![A-Za-z0-9])${esc}(?![A-Za-z0-9])`;
    }
    if (/^[A-Za-z]/.test(p) && /[A-Za-z]$/.test(p)) {
      return `(?<![A-Za-z])${esc}(?![A-Za-z])`;
    }
    return esc;
  });
  _textRules = map;
  _textRegex = branches.length ? new RegExp(branches.join('|'), 'g') : null;
  return { regex: _textRegex, map: _textRules };
}

// 常见物理/化学单位词：出现在 \mathrm{...} 内部或紧跟在数字后面时不作为物理量符号匹配
const UNIT_WORDS = new Set([
  'mol', 'kJ', 'J', 'L', 'm', 's', 'K', 'g', 'kg', 'cm', 'mm', 'nm', 'pm', 'dm',
  'Pa', 'kPa', 'MPa', 'atm', 'bar', 'V', 'mV', 'A', 'C', 'W', 'N', 'Hz', 'eV',
  'min', 'h', 'd', 'a', 'cal', 'kcal', 'D', 'r', 'f', 'c', 'b', 'w', 'eq', 'max', 'min',
]);

function skipBracedGroup(str, openIdx) {
  if (str[openIdx] !== '{') return openIdx;
  let depth = 0;
  for (let i = openIdx; i < str.length; i += 1) {
    if (str[i] === '\\') {
      i += 1;
      continue;
    }
    if (str[i] === '{') depth += 1;
    else if (str[i] === '}') {
      depth -= 1;
      if (depth === 0) return i + 1;
    }
  }
  return str.length;
}

function isIdentChar(ch) {
  return ch ? /[A-Za-z0-9\\]/.test(ch) : false;
}

function isRightAfterNumber(out) {
  // 例如 25 K、1.0 mol、298 K、10^{-3} M 中的单位字母
  return /(?:\d|\^\{?-?\d+\}?)\s*(?:\\;|\\,|\\:|\\ )?$/.test(out);
}

/**
 * 在不破坏任何 KaTeX / mhchem 语法的前提下，为 LaTeX 数学表达式中的化学/物理符号
 * 注入原生的 \htmlData{sym=<id>}{...} 标记，使全站所有公式内的符号天然支持点选看详情。
 */
export function annotateLatexSymbols(expr) {
  if (!expr || typeof expr !== 'string') return expr;
  if (expr.includes('\\htmlData')) return expr;

  const rules = getLatexRules();
  const n = expr.length;
  let i = 0;
  let out = '';

  while (i < n) {
    // 1. 跳过 \ce{...} 完整块（mhchem 不支持内部 \htmlData，其内部反应箭头与相态由渲染后 HTML 标注）
    if (expr.startsWith('\\ce{', i)) {
      const end = skipBracedGroup(expr, i + 3);
      out += expr.slice(i, end);
      i = end;
      continue;
    }

    // 2. 跳过 \begin{...} / \end{...} / \text{...} / \color{...}
    if (
      expr.startsWith('\\begin{', i) ||
      expr.startsWith('\\end{', i) ||
      expr.startsWith('\\text{', i) ||
      expr.startsWith('\\color{', i)
    ) {
      const bracePos = expr.indexOf('{', i);
      const end = skipBracedGroup(expr, bracePos);
      out += expr.slice(i, end);
      i = end;
      continue;
    }

    // 3. 遇到 \mathrm{...} 时，先检查是否匹配复合规则（如 \mathrm{pH}、\mathrm{sp}^3），否则若是单位块直接整块跳过
    if (expr.startsWith('\\mathrm{', i)) {
      let matchedRule = null;
      for (let r = 0; r < rules.length; r += 1) {
        const rule = rules[r];
        if (rule.pat.startsWith('\\mathrm{') && expr.startsWith(rule.pat, i)) {
          const after = expr[i + rule.pat.length];
          if (!after || !/[A-Za-z0-9]/.test(after)) {
            matchedRule = rule;
            break;
          }
        }
      }
      if (matchedRule) {
        out += `\\htmlData{sym=${matchedRule.id}}{${matchedRule.pat}}`;
        i += matchedRule.pat.length;
        continue;
      }
      const end = skipBracedGroup(expr, i + 7);
      out += expr.slice(i, end);
      i = end;
      continue;
    }

    // 4. 若当前紧跟在 ^ 或 _ 后（说明是上标/下标参数），直接原样输出该上下标组，防止截断上下标语法
    if (expr[i] === '^' || expr[i] === '_') {
      if (expr[i + 1] === '{') {
        const end = skipBracedGroup(expr, i + 1);
        out += expr.slice(i, end);
        i = end;
      } else if (expr[i + 1] === '\\') {
        let j = i + 2;
        while (j < n && /[A-Za-z]/.test(expr[j])) j += 1;
        out += expr.slice(i, j);
        i = j;
      } else {
        out += expr.slice(i, Math.min(n, i + 2));
        i += Math.min(2, n - i);
      }
      continue;
    }

    // 5. 尝试按最长优先匹配符号表
    let hit = null;
    const prevCh = i > 0 ? expr[i - 1] : '';

    for (let r = 0; r < rules.length; r += 1) {
      const rule = rules[r];
      const pat = rule.pat;
      if (!expr.startsWith(pat, i)) continue;

      const endIdx = i + pat.length;
      const nextCh = endIdx < n ? expr[endIdx] : '';

      // 含上下标的物理量（如 E^{\ominus}、K^{\ominus}、c_{\mathrm{B}}）在乘积中（如 -nFE^{\ominus}）允许紧接在另一个物理量字母后；
      // 纯字母多字符词（如 pH, pOH, sp, Ka）才严格要求左右不接字母
      const isPureAsciiWord = /^[A-Za-z]+$/.test(pat);
      if (!rule.isSingleAscii) {
        if (/[A-Za-z]$/.test(pat) && nextCh && /[A-Za-z]/.test(nextCh)) continue;
        if (isPureAsciiWord && isIdentChar(prevCh)) continue;
        if (/^[A-Za-z]/.test(pat) && prevCh === '\\') continue;
      } else {
        if (prevCh === '\\') continue;
        // 若与紧邻字母构成常见英文词/单位词（如 ln, lg, log, sin, cos, exp, mol, kJ, eq, max, min, cell, pH, sp），跳过
        if (/[A-Za-z]/.test(prevCh) || /[A-Za-z]/.test(nextCh)) {
          // 向前向后扫出连续 ASCII 字母串，若是已知英文函数/单位词则整体跳过
          let wStart = i;
          while (wStart > 0 && /[A-Za-z]/.test(expr[wStart - 1])) wStart -= 1;
          let wEnd = endIdx;
          while (wEnd < n && /[A-Za-z]/.test(expr[wEnd])) wEnd += 1;
          const word = expr.slice(wStart, wEnd);
          const lower = word.toLowerCase();
          if (
            UNIT_WORDS.has(word) ||
            UNIT_WORDS.has(lower) ||
            /^(?:ln|lg|log|sin|cos|tan|exp|lim|inf|sup|det|dim|ker|deg|arg|mod|max|min|eff|cell|sol|vap|sub|fus|dil|ion|std|eq|aq|atm|bar|cal|kcal|mol|ph|poh|sp|vsepr|she|emf|ie|ea|en)$/.test(lower)
          ) {
            continue;
          }
        }
      }

      // 单字母物理量额外保护：
      if (rule.isSingleAscii) {
        // 后面若紧跟 _ 或 ^（且未被更长复合规则吸收），跳过以免拆坏基数与上下标结合
        if (nextCh === '_' || nextCh === '^') continue;
        // 紧跟在数字后往往是单位（如 25 K、2 A、10 V、5 g）或倍乘单位，跳过常见单位字母
        if (UNIT_WORDS.has(pat) && isRightAfterNumber(out)) continue;
        // 若前后有小数点/百分号/单引号，跳过
        if (prevCh === '.' || nextCh === '.') continue;
      } else {
        // 非单字母规则若后面紧跟 _ 或 ^ 且自身不含对应的上下标，避免在 \htmlData 外残留悬空上下标导致 KaTeX 报错
        if ((nextCh === '_' && !pat.includes('_')) || (nextCh === '^' && !pat.includes('^'))) {
          continue;
        }
      }

      hit = rule;
      break;
    }

    if (hit) {
      out += `\\htmlData{sym=${hit.id}}{${hit.pat}}`;
      i += hit.pat.length;
      continue;
    }

    // 6. 普通 LaTeX 控制序列整段跳过（避免扫描其命令名内部字母）
    if (expr[i] === '\\' && i + 1 < n && /[A-Za-z]/.test(expr[i + 1])) {
      let j = i + 2;
      while (j < n && /[A-Za-z]/.test(expr[j])) j += 1;
      out += expr.slice(i, j);
      i = j;
      continue;
    }

    out += expr[i];
    i += 1;
  }

  return out;
}

/**
 * 对 KaTeX 渲染后的 HTML（仅针对 .katex-html 视觉层）补充标注 \ce{...} 中的反应符号与相态：
 * ⇌、→、↑、↓、(aq)、(s)、(l)、(g)
 */
const CE_RENDERED_STATE_RE = /\((aq|s|l|g)\)/g;
const CE_STATE_TO_ID = {
  aq: 'state-aq',
  s: 'state-s',
  l: 'state-l',
  g: 'state-g',
};

export function annotateKatexHtml(renderedHtml) {
  if (!renderedHtml || typeof renderedHtml !== 'string') return renderedHtml;
  const splitToken = '<span class="katex-html"';
  const idx = renderedHtml.indexOf(splitToken);
  if (idx === -1) return renderedHtml;

  const head = renderedHtml.slice(0, idx);
  let body = renderedHtml.slice(idx);

  // 标注未包裹在 data-sym 中的箭头 / 相态（按标签切片，仅改纯文本节点，绝对安全不破 HTML 标签）
  const chunks = body.split(/(<[^>]+>)/g);
  let insideSymDepth = 0;
  let tagStack = [];

  for (let i = 0; i < chunks.length; i += 1) {
    const ch = chunks[i];
    if (!ch) continue;
    if (ch.startsWith('<')) {
      if (ch.startsWith('</')) {
        const popped = tagStack.pop();
        if (popped) insideSymDepth = Math.max(0, insideSymDepth - 1);
      } else if (!ch.endsWith('/>')) {
        const isSym = ch.includes('data-sym=');
        tagStack.push(isSym);
        if (isSym) insideSymDepth += 1;
      }
      continue;
    }
    if (insideSymDepth > 0) continue;

    // 检查纯文本节点中的箭头 / 沉淀气体 / 相态符号
    let replaced = ch;
    if (replaced.includes('⇌')) {
      replaced = replaced.replace(/⇌/g, '<span class="chem-sym-hit" data-sym="sym-rev">⇌</span>');
    }
    if (replaced.includes('→')) {
      replaced = replaced.replace(/→/g, '<span class="chem-sym-hit" data-sym="sym-arrow">→</span>');
    }
    if (replaced.includes('↑')) {
      replaced = replaced.replace(/↑/g, '<span class="chem-sym-hit" data-sym="sym-gas-up">↑</span>');
    }
    if (replaced.includes('↓')) {
      replaced = replaced.replace(/↓/g, '<span class="chem-sym-hit" data-sym="sym-ppt-down">↓</span>');
    }
    if (replaced.includes('△')) {
      replaced = replaced.replace(/△/g, '<span class="chem-sym-hit" data-sym="sym-heat">△</span>');
    }
    // 处理 (aq)/(s)/(l)/(g)（当它们作为连续文本节点出现时）
    if (replaced.includes('(')) {
      replaced = replaced.replace(
        CE_RENDERED_STATE_RE,
        (_, st) => `<span class="chem-sym-hit" data-sym="${CE_STATE_TO_ID[st]}">(${st})</span>`
      );
    }
    chunks[i] = replaced;
  }

  body = chunks.join('');
  // 处理 mhchem 把 "(aq)" / "(s)" / "(l)" / "(g)" 拆成多个 span（带 style 或外层 .mord）的情况
  body = body.replace(
    /<span class="mopen">\(<\/span>(?:<span class="mord">)?<span class="mord(?: mathrm)?"[^>]*>(aq|s|l|g)<\/span>(?:<\/span>)?<span class="mclose">\)<\/span>/g,
    (m, st) => `<span class="chem-sym-hit" data-sym="${CE_STATE_TO_ID[st]}">${m}</span>`
  );
  // mhchem 箭头使用 .x-arrow：含 halfarrow-left 为可逆反应 ⇌，否则为单向反应 →
  body = body.replace(
    /<span class="([^"]*\bx-arrow\b[^"]*)"(?![^>]*data-sym=)>/g,
    (fullMatch, cls, offset, str) => {
      const lookahead = str.slice(offset, offset + 1200);
      const symId = lookahead.includes('halfarrow-left') ? 'sym-rev' : 'sym-arrow';
      return `<span class="${cls} chem-sym-hit" data-sym="${symId}">`;
    }
  );

  return head + body;
}

/**
 * 为已 HTML 转义的普通正文段（非 $...$）安全标注可点选化学符号
 */
export function annotateEscapedPlainText(escapedText) {
  if (!escapedText || typeof escapedText !== 'string') return escapedText;
  const { regex, map } = getTextMatcher();
  if (!regex) return escapedText;
  regex.lastIndex = 0;
  return escapedText.replace(regex, (match) => {
    const id = map.get(match);
    if (!id) return match;
    return `<span class="chem-sym-hit" data-sym="${id}" role="button" tabindex="0">${match}</span>`;
  });
}
