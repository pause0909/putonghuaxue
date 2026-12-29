/**
 * 普通化学（前五章）全部 122 个符号完整深度档案（按需懒加载 chunk，首屏 0 KB）
 * - 每条覆盖 14 项完整档案：英文全称、严谨定义、可点击代入计算器的核心公式、单位换算、
 *   典型数值/标准值、易混辨析（支持互相跳转）、正负号与方向约定、站内真题例句、
 *   出现章节、直达概念卡/课后习题链接与记忆口诀。
 */

import { EXTRA_SYMBOL_ARCHIVES } from './symbolExtraArchives.js';
import { getDynamicArchiveById } from './dynamicSymbolRegistry.js';

const CORE_SYMBOL_ARCHIVES = {
  "delta-h": {
    "englishName": "Enthalpy Change",
    "definition": "系统从始态变到终态时焓的增量 $\\Delta H = H_2 - H_1$。在恒压且仅做体积功（$W'=0$）条件下，数值上等于恒压反应热 $Q_p$；焓为状态函数，与变化途径无关。",
    "formulas": [
      {
        "label": "恒压反应热关系",
        "latex": "$Q_p = \\Delta H = \\Delta U + p\\Delta V$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "恒压/恒容反应热换算"
      },
      {
        "label": "由生成焓求反应焓变",
        "latex": "$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} = \\sum \\nu_{\\mathrm{B}}\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}(\\mathrm{B})$",
        "calcTemplateId": "ch1_hess",
        "calcChapterId": "ch1",
        "calcLabel": "标准摩尔生成焓求 ΔrHm⊖"
      },
      {
        "label": "吉布斯方程联立",
        "latex": "$\\Delta G = \\Delta H - T\\Delta S$",
        "calcTemplateId": "ch2_gibbs",
        "calcChapterId": "ch2",
        "calcLabel": "吉布斯-亥姆霍兹方程"
      }
    ],
    "unitConversion": "$1\\ \\mathrm{kJ} = 1000\\ \\mathrm{J}$；$1\\ \\mathrm{kcal} = 4.184\\ \\mathrm{kJ}$；摩尔焓变单位 $\\mathrm{kJ\\cdot mol^{-1}}$（代入 $\\Delta G = \\Delta H - T\\Delta S$ 时务必与 $\\Delta S$ 的 $\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$ 统一单位！）",
    "typicalValues": [
      "碳完全燃烧：$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}(\\ce{C(s) + O2(g) -> CO2(g)}) = -393.51\\ \\mathrm{kJ\\cdot mol^{-1}}$",
      "液态水生成焓：$\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}(\\ce{H2O,l}) = -285.83\\ \\mathrm{kJ\\cdot mol^{-1}}$",
      "强酸强碱稀溶液中和热：$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} \\approx -57.3\\ \\mathrm{kJ\\cdot mol^{-1}}$"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔU",
        "vsId": "delta-u",
        "diff": "$\\Delta U = Q_V$（恒容无非体积功），$\\Delta H = Q_p$（恒压无非体积功），二者相差 $\\Delta n(\\mathrm{g})RT$。"
      },
      {
        "vsSymbol": "Qp",
        "vsId": "qp",
        "diff": "$Q_p$ 是过程途径量，仅在恒压且 $W'=0$ 时才等于状态函数变化量 $\\Delta H$。"
      },
      {
        "vsSymbol": "ΔG",
        "vsId": "delta-g",
        "diff": "$\\Delta H < 0$ 只说明放热，不等于自发；等温等压自发判据是 $\\Delta G < 0$。"
      }
    ],
    "signConvention": "系统吸热 $\\Delta H > 0$（正号，吸热反应）；系统放热 $\\Delta H < 0$（负号，放热反应）。方程式反写则 $\\Delta H$ 反号，系数乘 $k$ 则 $\\Delta H$ 乘 $k$。",
    "examExamples": [
      {
        "text": "等压反应热 $Q_p = \\Delta H$，状态函数仅取决于始态和终态。",
        "source": "第 1 章 · 热化学与能源"
      },
      {
        "text": "判断下列叙述是否正确，正确的填“+”，错误的填“−”。",
        "source": "教材课后习题 1-1"
      }
    ],
    "chapters": [
      "ch1",
      "ch2"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c2",
        "label": "1.1 反应进度 ξ 与化学计量数 $\\nu_{\\m"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "conceptId": "1.2_c0",
        "label": "1.2 热力学第一定律与体积功"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "conceptId": "1.2_c1",
        "label": "1.2 焓（H）的定义与 $Q_{p} = \\Del"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-1",
        "label": "习题 1-1"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-2",
        "label": "习题 1-2"
      }
    ],
    "mnemonic": "恒压无杂功，$Q_p$ 等 $\\Delta H$；放负吸为正，只看始与终。"
  },
  "delta-r-hm": {
    "englishName": "Standard Molar Enthalpy of Reaction",
    "definition": "在标准压力 $p^{\\ominus}=100\\ \\mathrm{kPa}$ 和指定温度下，按所写化学反应计量方程式进行 $1\\ \\mathrm{mol}$ 反应进度时的焓变。其数值严格依赖于所写方程式的计量系数和物质聚集态。",
    "formulas": [
      {
        "label": "生成焓算法（产减反）",
        "latex": "$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} = \\sum \\nu_{\\mathrm{B}}\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}(\\text{产}) - \\sum |\\nu_{\\mathrm{B}}|\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}(\\text{反})$",
        "calcTemplateId": "ch1_hess",
        "calcChapterId": "ch1",
        "calcLabel": "生成焓求 ΔrHm⊖"
      },
      {
        "label": "燃烧焓算法（反减产）",
        "latex": "$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} = -\\sum \\nu_{\\mathrm{B}}\\Delta_{\\mathrm{c}}H_{\\mathrm{m}}^{\\ominus}(\\mathrm{B})$",
        "calcTemplateId": "ch1_hess",
        "calcChapterId": "ch1",
        "calcLabel": "燃烧焓求反应焓变"
      },
      {
        "label": "范特霍夫方程",
        "latex": "$\\ln\\dfrac{K_2^{\\ominus}}{K_1^{\\ominus}} = -\\dfrac{\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}}{R}\\left(\\dfrac{1}{T_2}-\\dfrac{1}{T_1}\\right)$",
        "calcTemplateId": "ch2_vant_hoff",
        "calcChapterId": "ch2",
        "calcLabel": "范特霍夫方程"
      }
    ],
    "unitConversion": "标准单位 $\\mathrm{kJ\\cdot mol^{-1}}$（$\\mathrm{mol^{-1}}$ 指每摩尔反应进度 $\\xi=1\\ \\mathrm{mol}$）。代入范特霍夫方程时须乘 $10^3$ 化为 $\\mathrm{J\\cdot mol^{-1}}$ 以匹配 $R=8.314\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$。",
    "typicalValues": [
      "合成氨（$\\ce{N2 + 3H2 -> 2NH3}$）：$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} = -92.22\\ \\mathrm{kJ\\cdot mol^{-1}}$",
      "碳酸钙分解：$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} = +178.3\\ \\mathrm{kJ\\cdot mol^{-1}}$"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔfHₘ⊖",
        "vsId": "delta-f-hm",
        "diff": "$\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}$ 特指“最稳定单质生成 $1\\ \\mathrm{mol}$ 某物质”的反应，是 $\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}$ 的特例。"
      },
      {
        "vsSymbol": "ΔcHₘ⊖",
        "vsId": "delta-c-hm",
        "diff": "$\\Delta_{\\mathrm{c}}H_{\\mathrm{m}}^{\\ominus}$ 特指 $1\\ \\mathrm{mol}$ 物质完全氧化燃烧的焓变，用其算 $\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}$ 时是“反减产”。"
      }
    ],
    "signConvention": "放热反应 $< 0$，吸热反应 $> 0$；同一化学变化若方程式系数翻倍，$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}$ 也必须翻倍。",
    "examExamples": [
      {
        "text": "$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} = \\sum \\nu_{\\mathrm{B}}\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}(\\mathrm{B})$。",
        "source": "第 1 章 · 热化学与能源"
      },
      {
        "text": "判断下列叙述是否正确，正确的填“+”，错误的填“−”。",
        "source": "教材课后习题 1-1"
      }
    ],
    "chapters": [
      "ch1",
      "ch2"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c2",
        "label": "1.1 反应进度 ξ 与化学计量数 $\\nu_{\\m"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "conceptId": "1.2_c0",
        "label": "1.2 热力学第一定律与体积功"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "conceptId": "1.2_c1",
        "label": "1.2 焓（H）的定义与 $Q_{p} = \\Del"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-1",
        "label": "习题 1-1"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "exerciseId": "1-3",
        "label": "习题 1-3"
      }
    ],
    "mnemonic": "生成产减反，燃烧反减产；系数若翻倍，焓变跟着翻。"
  },
  "delta-f-hm": {
    "englishName": "Standard Molar Enthalpy of Formation",
    "definition": "标准压力和指定温度（通常 $298.15\\ \\mathrm{K}$）下，由参考状态最稳定单质生成 $1\\ \\mathrm{mol}$ 某纯物质 B 时的标准摩尔反应焓变。",
    "formulas": [
      {
        "label": "盖斯定律求反应焓变",
        "latex": "$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} = \\sum \\nu_{\\mathrm{B}}\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}(\\mathrm{B})$",
        "calcTemplateId": "ch1_hess",
        "calcChapterId": "ch1",
        "calcLabel": "由生成焓求反应焓变"
      }
    ],
    "unitConversion": "$\\mathrm{kJ\\cdot mol^{-1}}$（$1\\ \\mathrm{kJ\\cdot mol^{-1}} = 1000\\ \\mathrm{J\\cdot mol^{-1}}$）。",
    "typicalValues": [
      "最稳定单质（如 $\\ce{C(石墨)}$、$\\ce{O2(g)}$、$\\ce{Br2(l)}$）：$0\\ \\mathrm{kJ\\cdot mol^{-1}}$",
      "$\\ce{CO2(g)}$：$-393.51\\ \\mathrm{kJ\\cdot mol^{-1}}$；$\\ce{H2O(l)}$：$-285.83\\ \\mathrm{kJ\\cdot mol^{-1}}$；$\\ce{H2O(g)}$：$-241.82\\ \\mathrm{kJ\\cdot mol^{-1}}$",
      "水合氢离子 $\\ce{H+(aq)}$：规定为 $0$"
    ],
    "confusable": [
      {
        "vsSymbol": "Sₘ⊖",
        "vsId": "sm-std",
        "diff": "最稳定单质的 $\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus} = 0$、$\\Delta_{\\mathrm{f}}G_{\\mathrm{m}}^{\\ominus} = 0$，但标准摩尔熵 $S_{\\mathrm{m}}^{\\ominus} > 0$（绝不为零）！"
      },
      {
        "vsSymbol": "ΔcHₘ⊖",
        "vsId": "delta-c-hm",
        "diff": "生成焓“由单质生成该物质”，燃烧焓“该物质烧成稳定产物”，计算反应焓时加减方向相反。"
      }
    ],
    "signConvention": "多数稳定化合物生成时放热，故 $\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus} < 0$；吸热化合物（如 $\\ce{NO}$、$\\ce{C2H2}$）为正值。",
    "examExamples": [
      {
        "text": "附录查得 $\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}(\\ce{CO2,g}) = -393.51\\;\\mathrm{kJ\\cdot mol^{-1}}$。",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "conceptId": "1.2_c0",
        "label": "1.2 热力学第一定律与体积功"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "conceptId": "1.2_c1",
        "label": "1.2 焓（H）的定义与 $Q_{p} = \\Del"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "conceptId": "1.2_c2",
        "label": "1.2 $Q_{p}$ 与 $Q_{V}$ 的差值判"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "exerciseId": "1-10",
        "label": "习题 1-10"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "exerciseId": "1-11",
        "label": "习题 1-11"
      }
    ],
    "mnemonic": "稳单生成焓为零，石墨为零金刚非；水液水气差四四，查表相态盯仔细。"
  },
  "delta-c-hm": {
    "englishName": "Standard enthalpy of combustion",
    "definition": "标准态下 1 mol 物质完全氧化生成指定稳定产物时的焓变。",
    "formulas": [
      {
        "label": "质量热值与标准煤折算",
        "latex": "$q_m = \\dfrac{|\\Delta_{\\mathrm{c}}H_{\\mathrm{m}}^{\\ominus}|}{M}$",
        "calcTemplateId": "ch1_coal",
        "calcChapterId": "ch1",
        "calcLabel": "燃料热值与标准煤折算"
      }
    ],
    "unitConversion": "标准/常用单位：kJ·mol⁻¹。热化学常用 $1\\ \\mathrm{kJ} = 1000\\ \\mathrm{J}$，$1\\ \\mathrm{kPa\\cdot L} = 1\\ \\mathrm{J}$；$\\Delta S$ 常以 $\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$ 给出，联算时须统一量纲。",
    "typicalValues": [
      "常用单位：kJ·mol⁻¹；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔG",
        "vsId": "delta-g",
        "diff": "注意结合所在章节（第 1 章 · 热化学与能源）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "热力学统一以系统为视角：能量进入系统（吸热、环境对系统做功）取正号，离开系统（放热、系统对外做功）取负号。",
    "examExamples": [
      {
        "text": "由燃烧焓算反应热：$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} = -\\sum \\nu_{\\mathrm{B}}\\Delta_{\\mathrm{c}}H_{\\mathrm{m}}^{\\ominus}(\\mathrm{B})$。",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "conceptId": "1.2_c0",
        "label": "1.2 热力学第一定律与体积功"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "conceptId": "1.2_c1",
        "label": "1.2 焓（H）的定义与 $Q_{p} = \\Del"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "conceptId": "1.2_c2",
        "label": "1.2 $Q_{p}$ 与 $Q_{V}$ 的差值判"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "exerciseId": "1-17",
        "label": "习题 1-17"
      }
    ],
    "mnemonic": "标准摩尔燃烧焓记作 $\\Delta_{\\mathrm{c}}H_{\\mathrm{m}}^{\\ominus}$，抓准单位与前提（热化学与能源）。"
  },
  "delta-s": {
    "englishName": "Entropy Change",
    "definition": "体系熵（微观混乱度/无序度）的变化量 $\\Delta S = S_2 - S_1$。统计意义上 $S = k_{\\mathrm{B}}\\ln\\Omega$，可逆过程 $\\mathrm{d}S = \\delta Q_{\\mathrm{rev}}/T$。",
    "formulas": [
      {
        "label": "反应标准熵变",
        "latex": "$\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus} = \\sum \\nu_{\\mathrm{B}}S_{\\mathrm{m}}^{\\ominus}(\\mathrm{B})$",
        "calcTemplateId": "ch2_gibbs",
        "calcChapterId": "ch2",
        "calcLabel": "吉布斯方程 ΔG = ΔH - TΔS"
      },
      {
        "label": "吉布斯自由能联立",
        "latex": "$\\Delta G = \\Delta H - T\\Delta S$",
        "calcTemplateId": "ch2_gibbs",
        "calcChapterId": "ch2",
        "calcLabel": "吉布斯-亥姆霍兹方程"
      }
    ],
    "unitConversion": "通常给 $\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$，代入 $\\Delta G = \\Delta H - T\\Delta S$ 与 $\\mathrm{kJ\\cdot mol^{-1}}$ 联算时**必须除以 $1000$**！",
    "typicalValues": [
      "固→液→气熵显著增大：$S_{\\mathrm{m}}^{\\ominus}(\\ce{H2O,g}) = 188.8 > S_{\\mathrm{m}}^{\\ominus}(\\ce{H2O,l}) = 69.91\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$",
      "每净增 $1\\ \\mathrm{mol}$ 气体，反应熵变约 $+100 \\sim +180\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$"
    ],
    "confusable": [
      {
        "vsSymbol": "Sₘ⊖",
        "vsId": "sm-std",
        "diff": "$S_{\\mathrm{m}}^{\\ominus}$ 是绝对规定熵（永远 $>0$），$\\Delta S$ 是变化量（可正可负可零）。"
      },
      {
        "vsSymbol": "ΔG",
        "vsId": "delta-g",
        "diff": "孤立体系自发判据是 $\\Delta S_{\\text{孤}} > 0$；等温等压封闭体系不能单看 $\\Delta S_{\\text{系}} > 0$，必须看 $\\Delta G < 0$！"
      }
    ],
    "signConvention": "体系变混乱（气体分子数增多 $\\Delta n(\\mathrm{g})>0$、熔化、汽化、升温、溶解）$\\Delta S > 0$；变有序则 $\\Delta S < 0$。",
    "examExamples": [
      {
        "text": "吉布斯方程：$\\Delta G = \\Delta H - T\\Delta S$（注意 $\\Delta S$ 单位常为 $\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$）。",
        "source": "第 2 章 · 反应方向、速率与平衡"
      },
      {
        "text": "是非题（对的在括号内填“+”号，错的填“−”号）",
        "source": "教材课后习题 2-1"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c0",
        "label": "2.1 熵（S）与标准摩尔熵 $S_{\\mathrm"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-1",
        "label": "习题 2-1"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-5",
        "label": "习题 2-5"
      }
    ],
    "mnemonic": "熵是混乱度，气增熵必正；单位常用焦，算G别忘除一千。"
  },
  "sm-std": {
    "englishName": "Standard molar entropy",
    "definition": "298.15 K、标准态下 1 mol 物质的绝对熵，所有纯物质在 T > 0 K 时均大于 0（单质也不为 0）。",
    "formulas": [
      {
        "label": "反应标准熵变",
        "latex": "$\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus} = \\sum \\nu_{\\mathrm{B}}S_{\\mathrm{m}}^{\\ominus}(\\mathrm{B})$",
        "calcTemplateId": "ch2_gibbs",
        "calcChapterId": "ch2",
        "calcLabel": "吉布斯方程"
      }
    ],
    "unitConversion": "标准/常用单位：J·mol⁻¹·K⁻¹。热化学常用 $1\\ \\mathrm{kJ} = 1000\\ \\mathrm{J}$，$1\\ \\mathrm{kPa\\cdot L} = 1\\ \\mathrm{J}$；$\\Delta S$ 常以 $\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$ 给出，联算时须统一量纲。",
    "typicalValues": [
      "常用单位：J·mol⁻¹·K⁻¹；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔG",
        "vsId": "delta-g",
        "diff": "注意结合所在章节（第 2 章 · 反应方向、速率与平衡）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "热力学统一以系统为视角：能量进入系统（吸热、环境对系统做功）取正号，离开系统（放热、系统对外做功）取负号。",
    "examExamples": [
      {
        "text": "$\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus} = \\sum \\nu_{\\mathrm{B}}S_{\\mathrm{m}}^{\\ominus}(\\mathrm{B})$。",
        "source": "第 2 章 · 反应方向、速率与平衡"
      },
      {
        "text": "选择题（将正确答案的标号填入括号内）",
        "source": "教材课后习题 2-2"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c0",
        "label": "2.1 熵（S）与标准摩尔熵 $S_{\\mathrm"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c1",
        "label": "2.1 吉布斯函数（G）与最大非体积功"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c2",
        "label": "2.1 标准态判据与非标准态判据"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-2",
        "label": "习题 2-2"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-3",
        "label": "习题 2-3"
      }
    ],
    "mnemonic": "标准摩尔熵记作 $S_{\\mathrm{m}}^{\\ominus}$，抓准单位与前提（反应方向、速率与平衡）。"
  },
  "delta-r-sm": {
    "englishName": "Delta r S m standard",
    "definition": "标准态下每进行 1 mol 反应进度时的熵变。",
    "formulas": [
      {
        "label": "吉布斯-亥姆霍兹方程",
        "latex": "$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = \\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} - T\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus}$",
        "calcTemplateId": "ch2_gibbs",
        "calcChapterId": "ch2",
        "calcLabel": "吉布斯-亥姆霍兹方程"
      }
    ],
    "unitConversion": "标准/常用单位：J·mol⁻¹·K⁻¹。热化学常用 $1\\ \\mathrm{kJ} = 1000\\ \\mathrm{J}$，$1\\ \\mathrm{kPa\\cdot L} = 1\\ \\mathrm{J}$；$\\Delta S$ 常以 $\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$ 给出，联算时须统一量纲。",
    "typicalValues": [
      "常用单位：J·mol⁻¹·K⁻¹；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔG",
        "vsId": "delta-g",
        "diff": "注意结合所在章节（第 2 章 · 反应方向、速率与平衡）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "热力学统一以系统为视角：能量进入系统（吸热、环境对系统做功）取正号，离开系统（放热、系统对外做功）取负号。",
    "examExamples": [
      {
        "text": "估算不同温度下的 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}(T) \\approx \\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} - T\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus}$。",
        "source": "第 2 章 · 反应方向、速率与平衡"
      },
      {
        "text": "选择题（将正确答案的标号填入括号内）",
        "source": "教材课后习题 2-2"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c0",
        "label": "2.1 熵（S）与标准摩尔熵 $S_{\\mathrm"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c1",
        "label": "2.1 吉布斯函数（G）与最大非体积功"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c2",
        "label": "2.1 标准态判据与非标准态判据"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-2",
        "label": "习题 2-2"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-3",
        "label": "习题 2-3"
      }
    ],
    "mnemonic": "标准摩尔反应熵变记作 $\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus}$，抓准单位与前提（反应方向、速率与平衡）。"
  },
  "delta-g": {
    "englishName": "Gibbs Free Energy Change",
    "definition": "等温等压且无非体积功（$W'=0$）条件下化学反应与相变方向的根本判据，定义 $G = H - TS$，等温下 $\\Delta G = \\Delta H - T\\Delta S$；其负值等于体系所能做的最大非体积功（如电功）。",
    "formulas": [
      {
        "label": "吉布斯-亥姆霍兹方程",
        "latex": "$\\Delta G = \\Delta H - T\\Delta S$",
        "calcTemplateId": "ch2_gibbs",
        "calcChapterId": "ch2",
        "calcLabel": "吉布斯方程判自发"
      },
      {
        "label": "化学反应等温式",
        "latex": "$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}} = \\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} + RT\\ln Q$",
        "calcTemplateId": "ch2_isotherm",
        "calcChapterId": "ch2",
        "calcLabel": "反应等温式判方向"
      },
      {
        "label": "与平衡常数关系",
        "latex": "$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -RT\\ln K^{\\ominus}$",
        "calcTemplateId": "ch2_dg_k",
        "calcChapterId": "ch2",
        "calcLabel": "ΔG⊖ 与 K⊖ 互算"
      },
      {
        "label": "与原电池电动势关系",
        "latex": "$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}} = -nFE$",
        "calcTemplateId": "ch4_dg_emf",
        "calcChapterId": "ch4",
        "calcLabel": "ΔG 与电动势 E 换算"
      }
    ],
    "unitConversion": "$\\mathrm{kJ\\cdot mol^{-1}} = 1000\\ \\mathrm{J\\cdot mol^{-1}}$；联立 $-RT\\ln K^{\\ominus}$ 或 $-nFE$ 时注意 $\\mathrm{J}$ 与 $\\mathrm{kJ}$ 换算（$1\\ \\mathrm{V\\cdot C} = 1\\ \\mathrm{J}$）。",
    "typicalValues": [
      "$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} < -40\\ \\mathrm{kJ\\cdot mol^{-1}}$：标准态下通常可自发进行较完全",
      "$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} > +40\\ \\mathrm{kJ\\cdot mol^{-1}}$：标准态下正向基本不进行",
      "298.15 K 时每变化 $5.708\\ \\mathrm{kJ\\cdot mol^{-1}}$ 对应 $K^{\\ominus}$ 改变 $10$ 倍"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔᵣGₘ⊖",
        "vsId": "delta-r-gm",
        "diff": "判断**任意非标准态**反应方向必须用 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}$（含 $RT\\ln Q$），不能直接拿标准态 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}$ 代替！"
      },
      {
        "vsSymbol": "Ea",
        "vsId": "ea",
        "diff": "$\\Delta G < 0$ 只说明热力学可行（趋势），不代表速率快；速率快慢取决于活化能 $E_{\\mathrm{a}}$。"
      }
    ],
    "signConvention": "等温等压无非体积功时：$\\Delta G < 0$ 正向自发；$\\Delta G = 0$ 平衡态；$\\Delta G > 0$ 逆向自发（正向非自发）。",
    "examExamples": [
      {
        "text": "自发方向判据：$\\Delta G = \\Delta H - T\\Delta S < 0$。",
        "source": "第 2 章 · 反应方向、速率与平衡"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c1",
        "label": "2.1 吉布斯函数（G）与最大非体积功"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-1",
        "label": "习题 2-1"
      }
    ],
    "mnemonic": "小于零自发，等于零平衡；任意看ΔG，标准看ΔG⊖。"
  },
  "delta-r-gm": {
    "englishName": "Delta r G m standard",
    "definition": "标准态下反应进行 1 mol 反应进度的自由能变，与平衡常数和标准电动势直接相连。",
    "formulas": [
      {
        "label": "由标准生成自由能求算",
        "latex": "$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = \\sum \\nu_{\\mathrm{B}}\\Delta_{\\mathrm{f}}G_{\\mathrm{m}}^{\\ominus}(\\mathrm{B})$",
        "calcTemplateId": "ch2_dg_k",
        "calcChapterId": "ch2",
        "calcLabel": "ΔG⊖ 与 K⊖ 互算"
      },
      {
        "label": "与平衡常数关系",
        "latex": "$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -RT\\ln K^{\\ominus}$",
        "calcTemplateId": "ch2_dg_k",
        "calcChapterId": "ch2",
        "calcLabel": "由 ΔG⊖ 求 K⊖"
      }
    ],
    "unitConversion": "标准/常用单位：kJ·mol⁻¹。热化学常用 $1\\ \\mathrm{kJ} = 1000\\ \\mathrm{J}$，$1\\ \\mathrm{kPa\\cdot L} = 1\\ \\mathrm{J}$；$\\Delta S$ 常以 $\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$ 给出，联算时须统一量纲。",
    "typicalValues": [
      "常用单位：kJ·mol⁻¹；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔG",
        "vsId": "delta-g",
        "diff": "注意结合所在章节（第 2 章 · 反应方向、速率与平衡）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "热力学统一以系统为视角：能量进入系统（吸热、环境对系统做功）取正号，离开系统（放热、系统对外做功）取负号。",
    "examExamples": [
      {
        "text": "$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -RT\\ln K^{\\ominus} = -nFE^{\\ominus}$。",
        "source": "第 2 章 · 反应方向、速率与平衡"
      },
      {
        "text": "是非题（对的在括号内填“+”号，错的填“−”号）",
        "source": "教材课后习题 2-1"
      }
    ],
    "chapters": [
      "ch2",
      "ch3",
      "ch4"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c0",
        "label": "2.1 熵（S）与标准摩尔熵 $S_{\\mathrm"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c1",
        "label": "2.1 吉布斯函数（G）与最大非体积功"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c2",
        "label": "2.1 标准态判据与非标准态判据"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-1",
        "label": "习题 2-1"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-2",
        "label": "习题 2-2"
      }
    ],
    "mnemonic": "标准摩尔反应吉布斯自由能变记作 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}$，抓准单位与前提（反应方向、速率与平衡）。"
  },
  "delta-f-gm": {
    "englishName": "Delta f G m standard",
    "definition": "标准态下由稳定单质生成 1 mol 某物质的吉布斯自由能变，稳定单质规定为 0。",
    "formulas": [
      {
        "label": "由生成自由能求反应 ΔrGm⊖",
        "latex": "$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = \\sum \\nu_{\\mathrm{B}}\\Delta_{\\mathrm{f}}G_{\\mathrm{m}}^{\\ominus}(\\mathrm{B})$",
        "calcTemplateId": "ch2_gibbs",
        "calcChapterId": "ch2",
        "calcLabel": "吉布斯自由能计算"
      }
    ],
    "unitConversion": "标准/常用单位：kJ·mol⁻¹。热化学常用 $1\\ \\mathrm{kJ} = 1000\\ \\mathrm{J}$，$1\\ \\mathrm{kPa\\cdot L} = 1\\ \\mathrm{J}$；$\\Delta S$ 常以 $\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$ 给出，联算时须统一量纲。",
    "typicalValues": [
      "常用单位：kJ·mol⁻¹；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔG",
        "vsId": "delta-g",
        "diff": "注意结合所在章节（第 2 章 · 反应方向、速率与平衡）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "热力学统一以系统为视角：能量进入系统（吸热、环境对系统做功）取正号，离开系统（放热、系统对外做功）取负号。",
    "examExamples": [
      {
        "text": "$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = \\sum \\nu_{\\mathrm{B}}\\Delta_{\\mathrm{f}}G_{\\mathrm{m}}^{\\ominus}(\\mathrm{B})$。",
        "source": "第 2 章 · 反应方向、速率与平衡"
      },
      {
        "text": "应用标准热力学数据计算 $298.15\\ \\mathrm{K}$ 时 $\\ce{AgCl}$ 的溶度积常数。",
        "source": "教材课后习题 3-20"
      }
    ],
    "chapters": [
      "ch2",
      "ch3"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c0",
        "label": "2.1 熵（S）与标准摩尔熵 $S_{\\mathrm"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c1",
        "label": "2.1 吉布斯函数（G）与最大非体积功"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c2",
        "label": "2.1 标准态判据与非标准态判据"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-7",
        "label": "习题 2-7"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-8",
        "label": "习题 2-8"
      }
    ],
    "mnemonic": "标准摩尔生成吉布斯自由能记作 $\\Delta_{\\mathrm{f}}G_{\\mathrm{m}}^{\\ominus}$，抓准单位与前提（反应方向、速率与平衡）。"
  },
  "delta-u": {
    "englishName": "Internal Energy Change",
    "definition": "体系内部所有微粒动能与相互作用势能总和的变化量，热力学第一定律给出 $\\Delta U = Q + W$。在恒容且无非体积功条件下 $\\Delta U = Q_V$。",
    "formulas": [
      {
        "label": "热力学第一定律",
        "latex": "$\\Delta U = Q + W = Q - p_{\\text{外}}\\Delta V$",
        "calcTemplateId": "ch1_first_law",
        "calcChapterId": "ch1",
        "calcLabel": "热力学第一定律"
      },
      {
        "label": "恒压与恒容热换算",
        "latex": "$\\Delta H = \\Delta U + \\Delta n(\\mathrm{g})RT$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "Qp 与 QV 换算"
      }
    ],
    "unitConversion": "$1\\ \\mathrm{kJ} = 1000\\ \\mathrm{J}$；$1\\ \\mathrm{kPa\\cdot L} = 1\\ \\mathrm{J}$。",
    "typicalValues": [
      "理想气体恒温过程：$\\Delta U = 0$（理想气体内能仅是温度的函数）",
      "绝热恒容弹式热量计测得热量即为 $\\Delta U = Q_V$"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "恒容用 $\\Delta U = Q_V$，恒压用 $\\Delta H = Q_p$；固液相反应 $\\Delta n(\\mathrm{g})=0$ 时二者近似相等。"
      }
    ],
    "signConvention": "$\\Delta U > 0$ 体系热力学能增加；$\\Delta U < 0$ 体系热力学能减少。",
    "examExamples": [
      {
        "text": "热力学第一定律：$\\Delta U = Q + W$（或 $\\Delta U = q + w$）。",
        "source": "第 1 章 · 热化学与能源"
      },
      {
        "text": "判断下列叙述是否正确，正确的填“+”，错误的填“−”。",
        "source": "教材课后习题 1-1"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "conceptId": "1.2_c0",
        "label": "1.2 热力学第一定律与体积功"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "conceptId": "1.2_c1",
        "label": "1.2 焓（H）的定义与 $Q_{p} = \\Del"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "conceptId": "1.2_c2",
        "label": "1.2 $Q_{p}$ 与 $Q_{V}$ 的差值判"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-1",
        "label": "习题 1-1"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "exerciseId": "1-7",
        "label": "习题 1-7"
      }
    ],
    "mnemonic": "进账正出账负，ΔU等Q加W；弹式恒容测QV，理想恒温ΔU为零。"
  },
  "q-heat": {
    "englishName": "Heat",
    "definition": "体系与环境因温差传递的能量，体系吸热 $q > 0$，放热 $q < 0$（过程量，非状态函数）。",
    "formulas": [
      {
        "label": "热（热量）核心关系式",
        "latex": "$\\Delta U = q + w$",
        "calcTemplateId": "ch1_first_law",
        "calcChapterId": "ch1",
        "calcLabel": "热化学模板计算"
      }
    ],
    "unitConversion": "标准/常用单位：J 或 kJ。热化学常用 $1\\ \\mathrm{kJ} = 1000\\ \\mathrm{J}$，$1\\ \\mathrm{kPa\\cdot L} = 1\\ \\mathrm{J}$；$\\Delta S$ 常以 $\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$ 给出，联算时须统一量纲。",
    "typicalValues": [
      "常用单位：J 或 kJ；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "Q",
        "vsId": "q-quotient",
        "diff": "热化学中 $q/Q$ 表热量（途径函数），平衡章节中大写 $Q$ 表反应商。"
      }
    ],
    "signConvention": "热力学统一以系统为视角：能量进入系统（吸热、环境对系统做功）取正号，离开系统（放热、系统对外做功）取负号。",
    "examExamples": [
      {
        "text": "热力学第一定律 $\\Delta U = q + w$；比热容算热 $q = cm\\Delta T$。",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.3",
        "conceptId": "1.3_c0",
        "label": "1.3 标准煤与工业热衡算"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.3",
        "conceptId": "1.3_c1",
        "label": "1.3 摩尔燃烧焓 vs 质量热值"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.3",
        "conceptId": "1.3_c2",
        "label": "1.3 洁净煤技术与氢能/太阳能"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-1",
        "label": "习题 1-1"
      }
    ],
    "mnemonic": "热（热量）记作 $q$，抓准单位与前提（热化学与能源）。"
  },
  "qp": {
    "englishName": "Constant-pressure heat",
    "definition": "恒压且不做非体积功时反应吸收或放出的热量，数值上等于焓变 $\\Delta H$。",
    "formulas": [
      {
        "label": "Qp 与 QV 换算",
        "latex": "$Q_p = Q_V + \\Delta n(\\mathrm{g})RT$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "Qp 与 QV 换算"
      }
    ],
    "unitConversion": "标准/常用单位：kJ 或 kJ·mol⁻¹。热化学常用 $1\\ \\mathrm{kJ} = 1000\\ \\mathrm{J}$，$1\\ \\mathrm{kPa\\cdot L} = 1\\ \\mathrm{J}$；$\\Delta S$ 常以 $\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$ 给出，联算时须统一量纲。",
    "typicalValues": [
      "常用单位：kJ 或 kJ·mol⁻¹；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔG",
        "vsId": "delta-g",
        "diff": "注意结合所在章节（第 1 章 · 热化学与能源）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "热力学统一以系统为视角：能量进入系统（吸热、环境对系统做功）取正号，离开系统（放热、系统对外做功）取负号。",
    "examExamples": [
      {
        "text": "$Q_p = Q_V + \\Delta n_{\\mathrm{g}}RT = \\Delta H$。",
        "source": "第 1 章 · 热化学与能源"
      },
      {
        "text": "判断下列叙述是否正确，正确的填“+”，错误的填“−”。",
        "source": "教材课后习题 1-1"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "conceptId": "1.2_c0",
        "label": "1.2 热力学第一定律与体积功"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "conceptId": "1.2_c1",
        "label": "1.2 焓（H）的定义与 $Q_{p} = \\Del"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "conceptId": "1.2_c2",
        "label": "1.2 $Q_{p}$ 与 $Q_{V}$ 的差值判"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-1",
        "label": "习题 1-1"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-2",
        "label": "习题 1-2"
      }
    ],
    "mnemonic": "等压反应热记作 $Q_p$，抓准单位与前提（热化学与能源）。"
  },
  "qv": {
    "englishName": "Constant-volume heat",
    "definition": "恒容且不做非体积功时的反应热（如弹式量热计所测），数值上等于内能变 $\\Delta U$。",
    "formulas": [
      {
        "label": "弹式热量计测恒容热",
        "latex": "$Q_V = -C_{\\text{计}}\\Delta T$",
        "calcTemplateId": "ch1_calorimeter",
        "calcChapterId": "ch1",
        "calcLabel": "弹式热量计计算"
      }
    ],
    "unitConversion": "标准/常用单位：kJ 或 kJ·mol⁻¹。热化学常用 $1\\ \\mathrm{kJ} = 1000\\ \\mathrm{J}$，$1\\ \\mathrm{kPa\\cdot L} = 1\\ \\mathrm{J}$；$\\Delta S$ 常以 $\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$ 给出，联算时须统一量纲。",
    "typicalValues": [
      "常用单位：kJ 或 kJ·mol⁻¹；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔG",
        "vsId": "delta-g",
        "diff": "注意结合所在章节（第 1 章 · 热化学与能源）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "热力学统一以系统为视角：能量进入系统（吸热、环境对系统做功）取正号，离开系统（放热、系统对外做功）取负号。",
    "examExamples": [
      {
        "text": "弹式量热计测得 $Q_V = -C_{\\text{总}}\\Delta T = \\Delta U$。",
        "source": "第 1 章 · 热化学与能源"
      },
      {
        "text": "判断下列叙述是否正确，正确的填“+”，错误的填“−”。",
        "source": "教材课后习题 1-1"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c0",
        "label": "1.1 系统、环境与三类边界"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c1",
        "label": "1.1 状态函数 vs 途径函数"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c2",
        "label": "1.1 反应进度 ξ 与化学计量数 $\\nu_{\\m"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-1",
        "label": "习题 1-1"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-2",
        "label": "习题 1-2"
      }
    ],
    "mnemonic": "等容反应热记作 $Q_V$，抓准单位与前提（热化学与能源）。"
  },
  "w-work": {
    "englishName": "Work",
    "definition": "除热以外体系与环境交换的能量，环境对体系做功 $w > 0$，体积功 $w = -p_{\\text{外}}\\Delta V$。",
    "formulas": [
      {
        "label": "功（体系与环境交换的功）核心关系式",
        "latex": "$W_{\\text{体}} = -p_{\\text{外}}\\Delta V$",
        "calcTemplateId": "ch1_first_law",
        "calcChapterId": "ch1",
        "calcLabel": "热化学模板计算"
      }
    ],
    "unitConversion": "标准/常用单位：J 或 kJ。热化学常用 $1\\ \\mathrm{kJ} = 1000\\ \\mathrm{J}$，$1\\ \\mathrm{kPa\\cdot L} = 1\\ \\mathrm{J}$；$\\Delta S$ 常以 $\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$ 给出，联算时须统一量纲。",
    "typicalValues": [
      "常用单位：J 或 kJ；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "W'",
        "vsId": "w-prime",
        "diff": "$W = W_{\\text{体}} + W'$，其中 $W_{\\text{体}} = -p_{\\text{外}}\\Delta V$ 为体积功，$W'$ 为电功等非体积功。"
      }
    ],
    "signConvention": "热力学统一以系统为视角：能量进入系统（吸热、环境对系统做功）取正号，离开系统（放热、系统对外做功）取负号。",
    "examExamples": [
      {
        "text": "等外压膨胀做功：$W_{\\text{体}} = -p_{\\text{外}}\\Delta V$。",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c0",
        "label": "1.1 系统、环境与三类边界"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-1",
        "label": "习题 1-1"
      }
    ],
    "mnemonic": "功（体系与环境交换的功）记作 $w$，抓准单位与前提（热化学与能源）。"
  },
  "w-prime": {
    "englishName": "Non-expansion / Useful work",
    "definition": "体积功之外的一切功（常见为原电池电功），等温等压下可逆最大非体积功等于 $-\\Delta G$。",
    "formulas": [
      {
        "label": "非体积功（有用功）核心关系式",
        "latex": "$-W_{\\max}' = -\\Delta_{\\mathrm{r}}G_{\\mathrm{m}} = nFE$",
        "calcTemplateId": "ch1_first_law",
        "calcChapterId": "ch1",
        "calcLabel": "热化学模板计算"
      }
    ],
    "unitConversion": "标准/常用单位：J 或 kJ。热化学常用 $1\\ \\mathrm{kJ} = 1000\\ \\mathrm{J}$，$1\\ \\mathrm{kPa\\cdot L} = 1\\ \\mathrm{J}$；$\\Delta S$ 常以 $\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$ 给出，联算时须统一量纲。",
    "typicalValues": [
      "常用单位：J 或 kJ；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔG",
        "vsId": "delta-g",
        "diff": "注意结合所在章节（第 1 章 · 热化学与能源）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "热力学统一以系统为视角：能量进入系统（吸热、环境对系统做功）取正号，离开系统（放热、系统对外做功）取负号。",
    "examExamples": [
      {
        "text": "原电池对外所做最大电功 $-W_{\\max}' = -\\Delta_{\\mathrm{r}}G_{\\mathrm{m}} = nFE$。",
        "source": "第 1 章 · 热化学与能源"
      },
      {
        "text": "判断下列叙述是否正确，正确的填“+”，错误的填“−”。",
        "source": "教材课后习题 1-1"
      }
    ],
    "chapters": [
      "ch1",
      "ch2"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "conceptId": "1.2_c0",
        "label": "1.2 热力学第一定律与体积功"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "conceptId": "1.2_c1",
        "label": "1.2 焓（H）的定义与 $Q_{p} = \\Del"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "conceptId": "1.2_c2",
        "label": "1.2 $Q_{p}$ 与 $Q_{V}$ 的差值判"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-1",
        "label": "习题 1-1"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-2",
        "label": "习题 1-2"
      }
    ],
    "mnemonic": "非体积功（有用功）记作 $W'$，抓准单位与前提（热化学与能源）。"
  },
  "cp": {
    "englishName": "Heat capacity at constant pressure",
    "definition": "等压条件下体系温度升高 1 K 所吸收的热量，用于计算焓变随温度的变化。",
    "formulas": [
      {
        "label": "等压热容核心关系式",
        "latex": "$Q_p = \\Delta H = C_p\\Delta T$",
        "calcTemplateId": "ch1_first_law",
        "calcChapterId": "ch1",
        "calcLabel": "热化学模板计算"
      }
    ],
    "unitConversion": "标准/常用单位：J·K⁻¹ 或 J·mol⁻¹·K⁻¹。热化学常用 $1\\ \\mathrm{kJ} = 1000\\ \\mathrm{J}$，$1\\ \\mathrm{kPa\\cdot L} = 1\\ \\mathrm{J}$；$\\Delta S$ 常以 $\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$ 给出，联算时须统一量纲。",
    "typicalValues": [
      "常用单位：J·K⁻¹ 或 J·mol⁻¹·K⁻¹；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "Cv",
        "vsId": "cv",
        "diff": "对 $1\\ \\mathrm{mol}$ 理想气体，$C_{p,\\mathrm{m}} - C_{V,\\mathrm{m}} = R = 8.314\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$，恒压热容总是更大（需额外做膨胀功）。"
      }
    ],
    "signConvention": "热力学统一以系统为视角：能量进入系统（吸热、环境对系统做功）取正号，离开系统（放热、系统对外做功）取负号。",
    "examExamples": [
      {
        "text": "等压升温吸热 $Q_p = \\Delta H = C_p\\Delta T$；理想气体 $C_{p,\\mathrm{m}} - C_{V,\\mathrm{m}} = R$。",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c0",
        "label": "1.1 系统、环境与三类边界"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-1",
        "label": "习题 1-1"
      }
    ],
    "mnemonic": "等压热容记作 $C_p$，抓准单位与前提（热化学与能源）。"
  },
  "cv": {
    "englishName": "Heat capacity at constant volume",
    "definition": "等容条件下体系温度升高 1 K 所吸收的热量，用于计算热力学能随温度的变化。",
    "formulas": [
      {
        "label": "等容热容核心关系式",
        "latex": "$Q_V = \\Delta U = C_V\\Delta T$",
        "calcTemplateId": "ch1_first_law",
        "calcChapterId": "ch1",
        "calcLabel": "热化学模板计算"
      }
    ],
    "unitConversion": "标准/常用单位：J·K⁻¹ 或 J·mol⁻¹·K⁻¹。热化学常用 $1\\ \\mathrm{kJ} = 1000\\ \\mathrm{J}$，$1\\ \\mathrm{kPa\\cdot L} = 1\\ \\mathrm{J}$；$\\Delta S$ 常以 $\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$ 给出，联算时须统一量纲。",
    "typicalValues": [
      "常用单位：J·K⁻¹ 或 J·mol⁻¹·K⁻¹；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "Cp",
        "vsId": "cp",
        "diff": "恒容加热全部用于增加内能，$\\Delta U = nC_{V,\\mathrm{m}}\\Delta T$；恒压加热则 $\\Delta H = nC_{p,\\mathrm{m}}\\Delta T$。"
      }
    ],
    "signConvention": "热力学统一以系统为视角：能量进入系统（吸热、环境对系统做功）取正号，离开系统（放热、系统对外做功）取负号。",
    "examExamples": [
      {
        "text": "等容升温吸热 $Q_V = \\Delta U = C_V\\Delta T$。",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c0",
        "label": "1.1 系统、环境与三类边界"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-1",
        "label": "习题 1-1"
      }
    ],
    "mnemonic": "等容热容记作 $C_V$，抓准单位与前提（热化学与能源）。"
  },
  "xi": {
    "englishName": "Extent of reaction",
    "definition": "描述化学反应进行程度的统一量，对同一方程式中任意组分 $\\xi = \\Delta n_{\\mathrm{B}}/\\nu_{\\mathrm{B}}$ 均相等。",
    "formulas": [
      {
        "label": "反应进度与反应热",
        "latex": "$\\xi = \\dfrac{\\Delta n_{\\mathrm{B}}}{\\nu_{\\mathrm{B}}},\\quad Q_p = \\xi \\cdot \\Delta_{\\mathrm{r}}H_{\\mathrm{m}}$",
        "calcTemplateId": "ch1_extent",
        "calcChapterId": "ch1",
        "calcLabel": "反应进度与反应热"
      }
    ],
    "unitConversion": "标准/常用单位：mol。热化学常用 $1\\ \\mathrm{kJ} = 1000\\ \\mathrm{J}$，$1\\ \\mathrm{kPa\\cdot L} = 1\\ \\mathrm{J}$；$\\Delta S$ 常以 $\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$ 给出，联算时须统一量纲。",
    "typicalValues": [
      "常用单位：mol；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔG",
        "vsId": "delta-g",
        "diff": "注意结合所在章节（第 1 章 · 热化学与能源）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "热力学统一以系统为视角：能量进入系统（吸热、环境对系统做功）取正号，离开系统（放热、系统对外做功）取负号。",
    "examExamples": [
      {
        "text": "$\\xi = \\dfrac{n_{\\mathrm{B}} - n_{\\mathrm{B},0}}{\\nu_{\\mathrm{B}}}$，其数值依赖于反应方程式的写法。",
        "source": "第 1 章 · 热化学与能源"
      },
      {
        "text": "判断下列叙述是否正确，正确的填“+”，错误的填“−”。",
        "source": "教材课后习题 1-1"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c0",
        "label": "1.1 系统、环境与三类边界"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c1",
        "label": "1.1 状态函数 vs 途径函数"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c2",
        "label": "1.1 反应进度 ξ 与化学计量数 $\\nu_{\\m"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-1",
        "label": "习题 1-1"
      }
    ],
    "mnemonic": "反应进度记作 $\\xi$，抓准单位与前提（热化学与能源）。"
  },
  "nu-b": {
    "englishName": "Stoichiometric number",
    "definition": "化学方程式中各物质的系数，规定反应物取负值、生成物取正值。",
    "formulas": [
      {
        "label": "反应进度定义",
        "latex": "$\\Delta n_{\\mathrm{B}} = \\nu_{\\mathrm{B}}\\xi$",
        "calcTemplateId": "ch1_extent",
        "calcChapterId": "ch1",
        "calcLabel": "反应进度计算"
      }
    ],
    "unitConversion": "标准/常用单位：无量纲（纯数）。热化学常用 $1\\ \\mathrm{kJ} = 1000\\ \\mathrm{J}$，$1\\ \\mathrm{kPa\\cdot L} = 1\\ \\mathrm{J}$；$\\Delta S$ 常以 $\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$ 给出，联算时须统一量纲。",
    "typicalValues": [
      "常用单位：无量纲（纯数）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔG",
        "vsId": "delta-g",
        "diff": "注意结合所在章节（第 1 章 · 热化学与能源）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "热力学统一以系统为视角：能量进入系统（吸热、环境对系统做功）取正号，离开系统（放热、系统对外做功）取负号。",
    "examExamples": [
      {
        "text": "在 $\\ce{N2 + 3H2 <=> 2NH3}$ 中，$\\nu(\\ce{N2})=-1,\\;\\nu(\\ce{H2})=-3,\\;\\nu(\\ce{NH3})=+2$。",
        "source": "第 1 章 · 热化学与能源"
      },
      {
        "text": "判断下列叙述是否正确，正确的填“+”，错误的填“−”。",
        "source": "教材课后习题 1-1"
      }
    ],
    "chapters": [
      "ch1",
      "ch2",
      "ch3",
      "ch4"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c0",
        "label": "1.1 系统、环境与三类边界"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c1",
        "label": "1.1 状态函数 vs 途径函数"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c2",
        "label": "1.1 反应进度 ξ 与化学计量数 $\\nu_{\\m"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-1",
        "label": "习题 1-1"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-8",
        "label": "习题 1-8"
      }
    ],
    "mnemonic": "化学计量数记作 $\\nu_{\\mathrm{B}}$，抓准单位与前提（热化学与能源）。"
  },
  "t-turn": {
    "englishName": "Transition temperature",
    "definition": "当 $\\Delta H$ 与 $\\Delta S$ 同号时，令 $\\Delta G = 0$ 求得的自发与非自发临界温度。",
    "formulas": [
      {
        "label": "热力学转向温度",
        "latex": "$T_{\\text{转}} = \\dfrac{\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}}{\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus}}$",
        "calcTemplateId": "ch2_gibbs",
        "calcChapterId": "ch2",
        "calcLabel": "吉布斯方程与转向温度"
      }
    ],
    "unitConversion": "标准/常用单位：K。热化学常用 $1\\ \\mathrm{kJ} = 1000\\ \\mathrm{J}$，$1\\ \\mathrm{kPa\\cdot L} = 1\\ \\mathrm{J}$；$\\Delta S$ 常以 $\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$ 给出，联算时须统一量纲。",
    "typicalValues": [
      "常用单位：K；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔG",
        "vsId": "delta-g",
        "diff": "注意结合所在章节（第 2 章 · 反应方向、速率与平衡）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "热力学统一以系统为视角：能量进入系统（吸热、环境对系统做功）取正号，离开系统（放热、系统对外做功）取负号。",
    "examExamples": [
      {
        "text": "$T_{\\text{转}} = \\dfrac{\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}}{\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus}}$（注意分子 kJ 换算为 J）。",
        "source": "第 2 章 · 反应方向、速率与平衡"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c0",
        "label": "2.1 熵（S）与标准摩尔熵 $S_{\\mathrm"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c1",
        "label": "2.1 吉布斯函数（G）与最大非体积功"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c2",
        "label": "2.1 标准态判据与非标准态判据"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-9",
        "label": "习题 2-9"
      }
    ],
    "mnemonic": "反应自发转变温度记作 $T_{\\text{转}}$，抓准单位与前提（反应方向、速率与平衡）。"
  },
  "delta-ng": {
    "englishName": "Delta n g",
    "definition": "生成物与反应物中气态物质化学计量数之和的差值（不计固体与液体）。",
    "formulas": [
      {
        "label": "恒压与恒容反应热差",
        "latex": "$Q_p - Q_V = \\Delta n(\\mathrm{g})RT$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "Qp 与 QV 换算"
      }
    ],
    "unitConversion": "标准/常用单位：mol（或无量纲系数差）。热化学常用 $1\\ \\mathrm{kJ} = 1000\\ \\mathrm{J}$，$1\\ \\mathrm{kPa\\cdot L} = 1\\ \\mathrm{J}$；$\\Delta S$ 常以 $\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$ 给出，联算时须统一量纲。",
    "typicalValues": [
      "常用单位：mol（或无量纲系数差）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔG",
        "vsId": "delta-g",
        "diff": "注意结合所在章节（第 1 章 · 热化学与能源）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "热力学统一以系统为视角：能量进入系统（吸热、环境对系统做功）取正号，离开系统（放热、系统对外做功）取负号。",
    "examExamples": [
      {
        "text": "$Q_p - Q_V = \\Delta n_{\\mathrm{g}}RT$；$K_p = K_c(RT)^{\\Delta n_{\\mathrm{g}}}$。",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c0",
        "label": "1.1 系统、环境与三类边界"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-1",
        "label": "习题 1-1"
      }
    ],
    "mnemonic": "气体物质的量变化记作 $\\Delta n_{\\mathrm{g}}$，抓准单位与前提（热化学与能源）。"
  },
  "eta-eff": {
    "englishName": "eta",
    "definition": "第 1 章表示能源利用/卡诺效率；第 4 章电解池中表示实际析出电势偏离理论电势的超电势。",
    "formulas": [
      {
        "label": "热机效率 / 电极超电势核心关系式",
        "latex": "$E_{\\text{实际}} = (\\varphi_{\\text{阳,平}} + \\eta_{\\text{阳}}) - (\\varphi_{\\text{阴,平}} - \\eta_{\\text{阴}})$",
        "calcTemplateId": "ch1_first_law",
        "calcChapterId": "ch1",
        "calcLabel": "热化学模板计算"
      }
    ],
    "unitConversion": "标准/常用单位：%（效率）或 V（超电势）。热化学常用 $1\\ \\mathrm{kJ} = 1000\\ \\mathrm{J}$，$1\\ \\mathrm{kPa\\cdot L} = 1\\ \\mathrm{J}$；$\\Delta S$ 常以 $\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$ 给出，联算时须统一量纲。",
    "typicalValues": [
      "常用单位：%（效率）或 V（超电势）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔG",
        "vsId": "delta-g",
        "diff": "注意结合所在章节（第 1 章 · 热化学与能源）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "热力学统一以系统为视角：能量进入系统（吸热、环境对系统做功）取正号，离开系统（放热、系统对外做功）取负号。",
    "examExamples": [
      {
        "text": "实际分解电压 $E_{\\text{实际}} = (\\varphi_{\\text{阳,平}} + \\eta_{\\text{阳}}) - (\\varphi_{\\text{阴,平}} - \\eta_{\\text{阴}})$。",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1",
      "ch4"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.3",
        "conceptId": "1.3_c0",
        "label": "1.3 标准煤与工业热衡算"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.3",
        "conceptId": "1.3_c1",
        "label": "1.3 摩尔燃烧焓 vs 质量热值"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.3",
        "conceptId": "1.3_c2",
        "label": "1.3 洁净煤技术与氢能/太阳能"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-1",
        "label": "习题 1-1"
      }
    ],
    "mnemonic": "热机效率 / 电极超电势记作 $\\eta$，抓准单位与前提（热化学与能源）。"
  },
  "kc": {
    "englishName": "Concentration equilibrium constant",
    "definition": "以平衡物质的量浓度表示的平衡常数，仅随温度变化。",
    "formulas": [
      {
        "label": "浓度平衡常数核心关系式",
        "latex": "$\\ce{aA + bB <=> dD + eE}$",
        "calcTemplateId": "ch2_dg_k",
        "calcChapterId": "ch2",
        "calcLabel": "平衡常数与 ΔG⊖ 联算"
      }
    ],
    "unitConversion": "标准/常用单位：与反应计量数有关（或无量纲化）。标准平衡常数（$K^{\\ominus}, K_{\\mathrm{a}}^{\\ominus}, K_{\\mathrm{b}}^{\\ominus}, K_{\\mathrm{w}}^{\\ominus}, K_{\\mathrm{sp}}^{\\ominus}$）均为无量纲纯数；对数形式 $\\mathrm{p}K = -\\lg K$。",
    "typicalValues": [
      "常用单位：与反应计量数有关（或无量纲化）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "Kp",
        "vsId": "kp",
        "diff": "$K_c$ 用浓度表示，$K_p$ 用分压表示，只有 $\\Delta n(\\mathrm{g})=0$ 时二者数值相等。"
      }
    ],
    "signConvention": "平衡常数恒为正值，仅随温度与反应计量式改变，不受浓度、压力与催化剂影响。",
    "examExamples": [
      {
        "text": "对 $\\ce{aA + bB <=> dD + eE}$，$K_c = \\dfrac{[\\mathrm{D}]^d[\\mathrm{E}]^e}{[\\mathrm{A}]^a[\\mathrm{B}]^b}$。",
        "source": "第 2 章 · 反应方向、速率与平衡"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c0",
        "label": "2.1 熵（S）与标准摩尔熵 $S_{\\mathrm"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-1",
        "label": "习题 2-1"
      }
    ],
    "mnemonic": "浓度平衡常数记作 $K_c$，抓准单位与前提（反应方向、速率与平衡）。"
  },
  "kp": {
    "englishName": "Pressure equilibrium constant",
    "definition": "气相反应中以各气体平衡分压表示的平衡常数，仅是温度的函数。",
    "formulas": [
      {
        "label": "压力平衡常数核心关系式",
        "latex": "$K_p = K_c(RT)^{\\Delta n_{\\mathrm{g}}}$",
        "calcTemplateId": "ch2_dg_k",
        "calcChapterId": "ch2",
        "calcLabel": "平衡常数与 ΔG⊖ 联算"
      }
    ],
    "unitConversion": "标准/常用单位：与气体计量数差有关。标准平衡常数（$K^{\\ominus}, K_{\\mathrm{a}}^{\\ominus}, K_{\\mathrm{b}}^{\\ominus}, K_{\\mathrm{w}}^{\\ominus}, K_{\\mathrm{sp}}^{\\ominus}$）均为无量纲纯数；对数形式 $\\mathrm{p}K = -\\lg K$。",
    "typicalValues": [
      "常用单位：与气体计量数差有关；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "Kc",
        "vsId": "kc",
        "diff": "$K_p = K_c(RT)^{\\Delta n(\\mathrm{g})}$；二者均带量纲，标准无量纲平衡常数统一记作 $K^{\\ominus}$。"
      }
    ],
    "signConvention": "平衡常数恒为正值，仅随温度与反应计量式改变，不受浓度、压力与催化剂影响。",
    "examExamples": [
      {
        "text": "理想气体反应：$K_p = K_c(RT)^{\\Delta n_{\\mathrm{g}}}$。",
        "source": "第 2 章 · 反应方向、速率与平衡"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c0",
        "label": "2.1 熵（S）与标准摩尔熵 $S_{\\mathrm"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-1",
        "label": "习题 2-1"
      }
    ],
    "mnemonic": "压力平衡常数记作 $K_p$，抓准单位与前提（反应方向、速率与平衡）。"
  },
  "k-std": {
    "englishName": "Standard Equilibrium Constant",
    "definition": "以标准压力 $p^{\\ominus}=100\\ \\mathrm{kPa}$ 和标准浓度 $c^{\\ominus}=1\\ \\mathrm{mol\\cdot L^{-1}}$ 为基准定义的无量纲平衡常数，仅是温度和反应计量式的函数，与浓度、压力、催化剂无关。",
    "formulas": [
      {
        "label": "与标准吉布斯自由能变",
        "latex": "$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -RT\\ln K^{\\ominus}$",
        "calcTemplateId": "ch2_dg_k",
        "calcChapterId": "ch2",
        "calcLabel": "ΔG⊖ 与 K⊖ 互算"
      },
      {
        "label": "范特霍夫方程",
        "latex": "$\\ln\\dfrac{K_2^{\\ominus}}{K_1^{\\ominus}} = -\\dfrac{\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}}{R}\\left(\\dfrac{1}{T_2}-\\dfrac{1}{T_1}\\right)$",
        "calcTemplateId": "ch2_vant_hoff",
        "calcChapterId": "ch2",
        "calcLabel": "温度对 K⊖ 的影响"
      },
      {
        "label": "与标准电动势联算",
        "latex": "$\\lg K^{\\ominus} = \\dfrac{nE^{\\ominus}}{0.0592}\\;(298.15\\ \\mathrm{K})$",
        "calcTemplateId": "ch4_emf_k",
        "calcChapterId": "ch4",
        "calcLabel": "由 E⊖ 求 K⊖"
      }
    ],
    "unitConversion": "纯无量纲数（$1$），表达式中所有气体分压除以 $p^{\\ominus}$，溶液浓度除以 $c^{\\ominus}$，纯固体与纯液体不写入。",
    "typicalValues": [
      "$K^{\\ominus} > 10^5$：反应进行很完全",
      "$K^{\\ominus} < 10^{-5}$：反应几乎不进行",
      "多重平衡：方程式相加则 $K^{\\ominus} = K_1^{\\ominus}\\cdot K_2^{\\ominus}$，反写则取倒数，乘 $n$ 则取 $n$ 次方"
    ],
    "confusable": [
      {
        "vsSymbol": "Q",
        "vsId": "q-quotient",
        "diff": "$Q$ 是任意时刻的浓度/分压商，$K^{\\ominus}$ 是平衡态定值；$Q < K^{\\ominus}$ 正向，$Q > K^{\\ominus}$ 逆向。"
      },
      {
        "vsSymbol": "k",
        "vsId": "k-rate",
        "diff": "大写 $K^{\\ominus}$ 是热力学平衡常数（不受催化剂影响）；小写 $k$ 是动力学速率常数（催化剂能显著增大 $k$）！"
      }
    ],
    "signConvention": "$K^{\\ominus}$ 永远为正数（$>0$）。吸热反应升温 $K^{\\ominus}$ 增大；放热反应升温 $K^{\\ominus}$ 减小。",
    "examExamples": [
      {
        "text": "范特霍夫等温式与平衡：$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -RT\\ln K^{\\ominus}$。",
        "source": "第 2 章 · 反应方向、速率与平衡"
      },
      {
        "text": "是非题（对的在括号内填“+”号，错的填“−”号）",
        "source": "教材课后习题 2-1"
      }
    ],
    "chapters": [
      "ch2",
      "ch3",
      "ch4"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.2",
        "conceptId": "2.2_c0",
        "label": "2.2 标准平衡常数 $K^{\\ominus}$"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.2",
        "conceptId": "2.2_c1",
        "label": "2.2 多重平衡规则"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.2",
        "conceptId": "2.2_c2",
        "label": "2.2 化学平衡移动与吕·查德里原理"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-1",
        "label": "习题 2-1"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-2",
        "label": "习题 2-2"
      }
    ],
    "mnemonic": "大K只认温与式，纯固纯液不写入；方程相加K相乘，催不改K只改k。"
  },
  "q-quotient": {
    "englishName": "Reaction Quotient",
    "definition": "化学反应在任意时刻（不一定是平衡态）按计量式书写的产物与反应物相对分压或相对浓度的幂次商，用于与 $K^{\\ominus}$ 对比判断反应方向。",
    "formulas": [
      {
        "label": "化学反应等温式",
        "latex": "$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}} = RT\\ln\\dfrac{Q}{K^{\\ominus}}$",
        "calcTemplateId": "ch2_isotherm",
        "calcChapterId": "ch2",
        "calcLabel": "Q 与 K⊖ 判方向"
      },
      {
        "label": "能斯特方程",
        "latex": "$E = E^{\\ominus} - \\dfrac{0.0592}{n}\\lg Q$",
        "calcTemplateId": "ch4_nernst_cell",
        "calcChapterId": "ch4",
        "calcLabel": "非标准态原电池电动势"
      }
    ],
    "unitConversion": "无量纲（分压除以 $100\\ \\mathrm{kPa}$，浓度除以 $1\\ \\mathrm{mol\\cdot L^{-1}}$，纯固/纯液计为 $1$）。",
    "typicalValues": [
      "全部组分处于标准态时 $Q = 1$，此时 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}} = \\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}$",
      "沉淀判断：$Q_i > K_{\\mathrm{sp}}^{\\ominus}$ 析出沉淀，$Q_i < K_{\\mathrm{sp}}^{\\ominus}$ 沉淀溶解"
    ],
    "confusable": [
      {
        "vsSymbol": "K⊖",
        "vsId": "k-std",
        "diff": "$Q$ 随反应进程不断变化，直至 $Q = K^{\\ominus}$ 达到平衡。"
      },
      {
        "vsSymbol": "J",
        "vsId": "reaction-j",
        "diff": "部分无机化学教材将反应商记作 $J$，与 $Q$ 定义和用法完全相同。"
      },
      {
        "vsSymbol": "q",
        "vsId": "q-heat",
        "diff": "小写 $q$ 或 $Q$ 在热化学中表热量，在平衡/电化学中 $Q$ 表反应商，注意语境区分。"
      }
    ],
    "signConvention": "恒正（$Q > 0$）。$Q < K^{\\ominus}$ 正向自发；$Q = K^{\\ominus}$ 平衡；$Q > K^{\\ominus}$ 逆向自发。",
    "examExamples": [
      {
        "text": "化学反应等温式：$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}} = \\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} + RT\\ln Q = RT\\ln\\dfrac{Q}{K^{\\ominus}}$。",
        "source": "第 2 章 · 反应方向、速率与平衡"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.2",
        "conceptId": "2.2_c0",
        "label": "2.2 标准平衡常数 $K^{\\ominus}$"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-1",
        "label": "习题 2-1"
      }
    ],
    "mnemonic": "小于K正着走，大于K倒着走，等于K正平衡。"
  },
  "ka": {
    "englishName": "Acid Dissociation Constant",
    "definition": "弱酸在水溶液中质子解离平衡的标准平衡常数，$K_{\\mathrm{a}}^{\\ominus} = \\dfrac{[\\ce{H+}][\\ce{A-}]}{[\\ce{HA}]}$，定量衡量弱酸给出质子能力的强弱。",
    "formulas": [
      {
        "label": "一元弱酸近似公式",
        "latex": "$c(\\ce{H+}) \\approx \\sqrt{c \\cdot K_{\\mathrm{a}}^{\\ominus}}\\quad(c/K_{\\mathrm{a}}^{\\ominus} \\ge 500)$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "一元弱酸 pH 计算"
      },
      {
        "label": "共轭酸碱关系",
        "latex": "$K_{\\mathrm{a}}^{\\ominus} \\cdot K_{\\mathrm{b}}^{\\ominus} = K_{\\mathrm{w}}^{\\ominus} = 1.0\\times 10^{-14}\\;(25\\ ^\\circ\\mathrm{C})$",
        "calcExpr": "1e-14 / 1.75e-5",
        "calcLabel": "由 Ka 求共轭碱 Kb"
      }
    ],
    "unitConversion": "标准解离常数无量纲；对数形式 $\\mathrm{p}K_{\\mathrm{a}}^{\\ominus} = -\\lg K_{\\mathrm{a}}^{\\ominus}$。",
    "typicalValues": [
      "醋酸 $\\ce{HAc}$：$K_{\\mathrm{a}}^{\\ominus} = 1.75\\times 10^{-5}$（$\\mathrm{p}K_{\\mathrm{a}} = 4.76$）",
      "碳酸 $\\ce{H2CO3}$：$K_{\\mathrm{a}1}^{\\ominus} = 4.5\\times 10^{-7}$，$K_{\\mathrm{a}2}^{\\ominus} = 4.7\\times 10^{-11}$",
      "氢氟酸 $\\ce{HF}$：$K_{\\mathrm{a}}^{\\ominus} = 6.3\\times 10^{-4}$；$\\ce{HCN}$：$6.2\\times 10^{-10}$"
    ],
    "confusable": [
      {
        "vsSymbol": "Kb",
        "vsId": "kb",
        "diff": "同一共轭酸碱对满足 $K_{\\mathrm{a}}K_{\\mathrm{b}}=K_{\\mathrm{w}}$，酸越弱其共轭碱越强。"
      },
      {
        "vsSymbol": "α",
        "vsId": "alpha-deg",
        "diff": "$K_{\\mathrm{a}}^{\\ominus}$ 只受温度影响，稀释不变；解离度 $\\alpha \\approx \\sqrt{K_{\\mathrm{a}}^{\\ominus}/c}$ 越稀越大！"
      }
    ],
    "signConvention": "恒正；$K_{\\mathrm{a}}^{\\ominus}$ 越大（$\\mathrm{p}K_{\\mathrm{a}}$ 越小），酸性越强；多元酸总是 $K_{\\mathrm{a}1} \\gg K_{\\mathrm{a}2} \\gg K_{\\mathrm{a}3}$。",
    "examExamples": [
      {
        "text": "一元弱酸近似公式：$[\\ce{H+}] \\approx \\sqrt{c\\cdot K_{\\mathrm{a}}^{\\ominus}}$（当 $c/K_{\\mathrm{a}}^{\\ominus} \\ge 500$）。",
        "source": "第 3 章 · 水溶液中的平衡"
      },
      {
        "text": "是非题（对的在括号内填“+”号，错的填“−”号）",
        "source": "教材课后习题 3-1"
      }
    ],
    "chapters": [
      "ch3",
      "ch4"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "conceptId": "3.2_c0",
        "label": "3.2 酸碱质子理论与共轭酸碱对"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "conceptId": "3.2_c1",
        "label": "3.2 一元弱酸/弱碱解离平衡与最简式判据"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "conceptId": "3.2_c2",
        "label": "3.2 同离子效应与缓冲溶液抗酸抗碱机制"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "exerciseId": "3-1",
        "label": "习题 3-1"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "exerciseId": "3-3",
        "label": "习题 3-3"
      }
    ],
    "mnemonic": "Ka大酸更强，稀释Ka不动弹；共轭相乘等于Kw。"
  },
  "kb": {
    "englishName": "Base dissociation constant",
    "definition": "衡量弱碱在水中接受质子能力的平衡常数，共轭酸碱对满足 $K_{\\mathrm{a}}^{\\ominus}\\cdot K_{\\mathrm{b}}^{\\ominus} = K_{\\mathrm{w}}^{\\ominus}$。",
    "formulas": [
      {
        "label": "一元弱碱 pOH / pH",
        "latex": "$c(\\ce{OH-}) \\approx \\sqrt{c\\cdot K_{\\mathrm{b}}^{\\ominus}}$",
        "calcTemplateId": "ch3_ph_base",
        "calcChapterId": "ch3",
        "calcLabel": "碱溶液 pH 计算"
      }
    ],
    "unitConversion": "标准/常用单位：无量纲。标准平衡常数（$K^{\\ominus}, K_{\\mathrm{a}}^{\\ominus}, K_{\\mathrm{b}}^{\\ominus}, K_{\\mathrm{w}}^{\\ominus}, K_{\\mathrm{sp}}^{\\ominus}$）均为无量纲纯数；对数形式 $\\mathrm{p}K = -\\lg K$。",
    "typicalValues": [
      "常用单位：无量纲；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "Kb（依数性）",
        "vsId": "kb-ebull",
        "diff": "下标为正体 $\\mathrm{b}$ 的 $K_{\\mathrm{b}}^{\\ominus}$ 是弱碱解离常数；沸点升高常数 $K_{\\mathrm{b}}$ 单位为 $\\mathrm{K\\cdot kg\\cdot mol^{-1}}$！"
      }
    ],
    "signConvention": "平衡常数恒为正值，仅随温度与反应计量式改变，不受浓度、压力与催化剂影响。",
    "examExamples": [
      {
        "text": "氨水在 $298\\;\\mathrm{K}$ 时 $K_{\\mathrm{b}}^{\\ominus}(\\ce{NH3}) = 1.8\\times 10^{-5}$。",
        "source": "第 3 章 · 水溶液中的平衡"
      },
      {
        "text": "是非题（对的在括号内填“+”号，错的填“−”号）",
        "source": "教材课后习题 3-1"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "conceptId": "3.2_c0",
        "label": "3.2 酸碱质子理论与共轭酸碱对"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "conceptId": "3.2_c1",
        "label": "3.2 一元弱酸/弱碱解离平衡与最简式判据"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "conceptId": "3.2_c2",
        "label": "3.2 同离子效应与缓冲溶液抗酸抗碱机制"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "exerciseId": "3-1",
        "label": "习题 3-1"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "exerciseId": "3-2",
        "label": "习题 3-2"
      }
    ],
    "mnemonic": "弱碱标准解离常数记作 $K_{\\mathrm{b}}^{\\ominus}$，抓准单位与前提（水溶液中的平衡）。"
  },
  "kw": {
    "englishName": "Ionic product of water",
    "definition": "水自耦电离平衡 $\\ce{H2O <=> H+ + OH-}$ 的标准平衡常数，25 °C 时为 $1.0\\times 10^{-14}$。",
    "formulas": [
      {
        "label": "水的离子积常数核心关系式",
        "latex": "$\\dfrac{[\\ce{H+}]}{c^{\\ominus}}\\cdot\\dfrac{[\\ce{OH-}]}{c^{\\ominus}} = K_{\\mathrm{w}}^{\\ominus} = 1.0\\times 10^{-14}\\;(25\\,{}^\\circ\\mathrm{C})$",
        "calcTemplateId": "ch2_dg_k",
        "calcChapterId": "ch2",
        "calcLabel": "平衡常数与 ΔG⊖ 联算"
      }
    ],
    "unitConversion": "标准/常用单位：无量纲。标准平衡常数（$K^{\\ominus}, K_{\\mathrm{a}}^{\\ominus}, K_{\\mathrm{b}}^{\\ominus}, K_{\\mathrm{w}}^{\\ominus}, K_{\\mathrm{sp}}^{\\ominus}$）均为无量纲纯数；对数形式 $\\mathrm{p}K = -\\lg K$。",
    "typicalValues": [
      "常用单位：无量纲；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "K⊖",
        "vsId": "k-std",
        "diff": "注意结合所在章节（第 3 章 · 水溶液中的平衡）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "平衡常数恒为正值，仅随温度与反应计量式改变，不受浓度、压力与催化剂影响。",
    "examExamples": [
      {
        "text": "任何稀水溶液中均满足 $\\dfrac{[\\ce{H+}]}{c^{\\ominus}}\\cdot\\dfrac{[\\ce{OH-}]}{c^{\\ominus}} = K_{\\mathrm{w}}^{\\ominus} = 1.0\\times 10^{-14}\\;(25\\,{}^\\circ\\mathrm{C})$。",
        "source": "第 3 章 · 水溶液中的平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "conceptId": "3.2_c0",
        "label": "3.2 酸碱质子理论与共轭酸碱对"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "conceptId": "3.2_c1",
        "label": "3.2 一元弱酸/弱碱解离平衡与最简式判据"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "conceptId": "3.2_c2",
        "label": "3.2 同离子效应与缓冲溶液抗酸抗碱机制"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "exerciseId": "3-1",
        "label": "习题 3-1"
      }
    ],
    "mnemonic": "水的离子积常数记作 $K_{\\mathrm{w}}^{\\ominus}$，抓准单位与前提（水溶液中的平衡）。"
  },
  "ksp": {
    "englishName": "Solubility Product Constant",
    "definition": "一定温度下难溶电解质饱和水溶液中，各离子相对浓度以其化学计量数为幂次的乘积，反映难溶电解质的溶解能力。",
    "formulas": [
      {
        "label": "溶度积与溶解度换算",
        "latex": "$K_{\\mathrm{sp}}^{\\ominus}(\\mathrm{A}_m\\mathrm{B}_n) = (ms)^m(ns)^n = m^m n^n s^{m+n}$",
        "calcTemplateId": "ch3_ksp",
        "calcChapterId": "ch3",
        "calcLabel": "溶度积与溶解度互算"
      }
    ],
    "unitConversion": "标准溶度积无量纲；溶解度 $s$ 单位 $\\mathrm{mol\\cdot L^{-1}}$，乘摩尔质量 $M$ 得 $\\mathrm{g\\cdot L^{-1}}$。",
    "typicalValues": [
      "$\\ce{AgCl}$：$1.77\\times 10^{-10}$；$\\ce{AgBr}$：$5.35\\times 10^{-13}$；$\\ce{AgI}$：$8.52\\times 10^{-17}$",
      "$\\ce{BaSO4}$：$1.07\\times 10^{-10}$；$\\ce{CaCO3}$：$3.36\\times 10^{-9}$",
      "$\\ce{Ag2CrO4}$：$1.12\\times 10^{-12}$（虽 $K_{\\mathrm{sp}}$ 小于 $\\ce{AgCl}$，但因 $\\mathrm{A_2B}$ 型，其溶解度 $s$ 反而更大！）"
    ],
    "confusable": [
      {
        "vsSymbol": "s",
        "vsId": "solubility-s",
        "diff": "只有**同类型**难溶盐（如 $\\ce{AgCl}$ 与 $\\ce{AgBr}$）才能直接比 $K_{\\mathrm{sp}}$ 大小看溶解度；不同类型必须算出 $s$ 再比！"
      },
      {
        "vsSymbol": "Q",
        "vsId": "q-quotient",
        "diff": "离子积 $Q_i > K_{\\mathrm{sp}}^{\\ominus}$ 才析出沉淀，$Q_i = K_{\\mathrm{sp}}^{\\ominus}$ 饱和，$Q_i < K_{\\mathrm{sp}}^{\\ominus}$ 不饱和。"
      }
    ],
    "signConvention": "恒正，仅取决于难溶盐本性与温度，不受同离子效应改变（同离子只降 $s$ 不改 $K_{\\mathrm{sp}}$）。",
    "examExamples": [
      {
        "text": "AB 型难溶盐溶解度 $s = \\sqrt{K_{\\mathrm{sp}}^{\\ominus}}$；$\\ce{AB2}$ 型 $s = \\sqrt[3]{K_{\\mathrm{sp}}^{\\ominus}/4}$。",
        "source": "第 3 章 · 水溶液中的平衡"
      },
      {
        "text": "应用标准热力学数据计算 $298.15\\ \\mathrm{K}$ 时 $\\ce{AgCl}$ 的溶度积常数。",
        "source": "教材课后习题 3-20"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c0",
        "label": "3.1 稀溶液的依数性（四效应）"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.3",
        "exerciseId": "3-20",
        "label": "习题 3-20"
      }
    ],
    "mnemonic": "同型比Ksp，异型必算s；同离子降溶解，Ksp只认温。"
  },
  "alpha-deg": {
    "englishName": "Degree of dissociation",
    "definition": "已解离（或已转化）的物质的量占初始总量的比例；弱电解质稀释定律 $\\alpha \\approx \\sqrt{K_{\\mathrm{a}}^{\\ominus}/c}$。",
    "formulas": [
      {
        "label": "解离度 / 转化率核心关系式",
        "latex": "$K_{\\mathrm{a}}^{\\ominus} = \\dfrac{c\\alpha^2}{1-\\alpha}$",
        "calcTemplateId": "ch2_dg_k",
        "calcChapterId": "ch2",
        "calcLabel": "平衡常数与 ΔG⊖ 联算"
      }
    ],
    "unitConversion": "标准/常用单位：无量纲（常用 % 表示）。标准平衡常数（$K^{\\ominus}, K_{\\mathrm{a}}^{\\ominus}, K_{\\mathrm{b}}^{\\ominus}, K_{\\mathrm{w}}^{\\ominus}, K_{\\mathrm{sp}}^{\\ominus}$）均为无量纲纯数；对数形式 $\\mathrm{p}K = -\\lg K$。",
    "typicalValues": [
      "常用单位：无量纲（常用 % 表示）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "K⊖",
        "vsId": "k-std",
        "diff": "注意结合所在章节（第 2 章 · 反应方向、速率与平衡）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "平衡常数恒为正值，仅随温度与反应计量式改变，不受浓度、压力与催化剂影响。",
    "examExamples": [
      {
        "text": "奥斯特瓦尔德稀释定律：$K_{\\mathrm{a}}^{\\ominus} = \\dfrac{c\\alpha^2}{1-\\alpha}$。",
        "source": "第 2 章 · 反应方向、速率与平衡"
      },
      {
        "text": "在某温度下 $0.10\\ \\mathrm{mol\\cdot dm^{-3}}$ 氢氰酸（$\\ce{HCN}$）溶液的解离度为 0.007%，试求在该温度时 $\\ce{HCN}$ 的解离常数。",
        "source": "教材课后习题 3-9"
      }
    ],
    "chapters": [
      "ch2",
      "ch3"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.2",
        "conceptId": "2.2_c0",
        "label": "2.2 标准平衡常数 $K^{\\ominus}$"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.2",
        "conceptId": "2.2_c1",
        "label": "2.2 多重平衡规则"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.2",
        "conceptId": "2.2_c2",
        "label": "2.2 化学平衡移动与吕·查德里原理"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "exerciseId": "3-9",
        "label": "习题 3-9"
      }
    ],
    "mnemonic": "解离度 / 转化率记作 $\\alpha$，抓准单位与前提（反应方向、速率与平衡）。"
  },
  "pka": {
    "englishName": "p K a",
    "definition": "$\\mathrm{p}K_{\\mathrm{a}}^{\\ominus} = -\\lg K_{\\mathrm{a}}^{\\ominus}$，数值越小酸性越强，直接用于缓冲溶液 pH 计算。",
    "formulas": [
      {
        "label": "亨德森缓冲方程",
        "latex": "$\\mathrm{pH} = \\mathrm{p}K_{\\mathrm{a}}^{\\ominus} + \\lg\\dfrac{c(\\text{碱})}{c(\\text{酸})}$",
        "calcTemplateId": "ch3_buffer",
        "calcChapterId": "ch3",
        "calcLabel": "缓冲溶液 pH 计算"
      }
    ],
    "unitConversion": "标准/常用单位：无量纲。标准平衡常数（$K^{\\ominus}, K_{\\mathrm{a}}^{\\ominus}, K_{\\mathrm{b}}^{\\ominus}, K_{\\mathrm{w}}^{\\ominus}, K_{\\mathrm{sp}}^{\\ominus}$）均为无量纲纯数；对数形式 $\\mathrm{p}K = -\\lg K$。",
    "typicalValues": [
      "常用单位：无量纲；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "K⊖",
        "vsId": "k-std",
        "diff": "注意结合所在章节（第 3 章 · 水溶液中的平衡）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "平衡常数恒为正值，仅随温度与反应计量式改变，不受浓度、压力与催化剂影响。",
    "examExamples": [
      {
        "text": "缓冲溶液亨德森-哈塞尔巴尔赫方程：$\\mathrm{pH} = \\mathrm{p}K_{\\mathrm{a}}^{\\ominus} + \\lg\\dfrac{c_{\\text{碱}}}{c_{\\text{酸}}}$。",
        "source": "第 3 章 · 水溶液中的平衡"
      },
      {
        "text": "2. 选择题（将正确答案的标号填入括号内）",
        "source": "教材课后习题 4-2"
      }
    ],
    "chapters": [
      "ch3",
      "ch4"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "conceptId": "3.2_c0",
        "label": "3.2 酸碱质子理论与共轭酸碱对"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "conceptId": "3.2_c1",
        "label": "3.2 一元弱酸/弱碱解离平衡与最简式判据"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "conceptId": "3.2_c2",
        "label": "3.2 同离子效应与缓冲溶液抗酸抗碱机制"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "exerciseId": "3-16",
        "label": "习题 3-16"
      },
      {
        "chapterId": "ch4",
        "sectionId": "4.2",
        "exerciseId": "4-2",
        "label": "习题 4-2"
      }
    ],
    "mnemonic": "酸解离常数负对数记作 $\\mathrm{p}K_{\\mathrm{a}}^{\\ominus}$，抓准单位与前提（水溶液中的平衡）。"
  },
  "pkb": {
    "englishName": "p K b",
    "definition": "$\\mathrm{p}K_{\\mathrm{b}}^{\\ominus} = -\\lg K_{\\mathrm{b}}^{\\ominus}$，共轭酸碱对满足 $\\mathrm{p}K_{\\mathrm{a}}^{\\ominus} + \\mathrm{p}K_{\\mathrm{b}}^{\\ominus} = 14$（25 °C）。",
    "formulas": [
      {
        "label": "碱解离常数负对数核心关系式",
        "latex": "$\\mathrm{pOH} = \\mathrm{p}K_{\\mathrm{b}}^{\\ominus} + \\lg\\dfrac{c_{\\text{酸}}}{c_{\\text{碱}}}$",
        "calcTemplateId": "ch2_dg_k",
        "calcChapterId": "ch2",
        "calcLabel": "平衡常数与 ΔG⊖ 联算"
      }
    ],
    "unitConversion": "标准/常用单位：无量纲。标准平衡常数（$K^{\\ominus}, K_{\\mathrm{a}}^{\\ominus}, K_{\\mathrm{b}}^{\\ominus}, K_{\\mathrm{w}}^{\\ominus}, K_{\\mathrm{sp}}^{\\ominus}$）均为无量纲纯数；对数形式 $\\mathrm{p}K = -\\lg K$。",
    "typicalValues": [
      "常用单位：无量纲；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "K⊖",
        "vsId": "k-std",
        "diff": "注意结合所在章节（第 3 章 · 水溶液中的平衡）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "平衡常数恒为正值，仅随温度与反应计量式改变，不受浓度、压力与催化剂影响。",
    "examExamples": [
      {
        "text": "弱碱缓冲体系：$\\mathrm{pOH} = \\mathrm{p}K_{\\mathrm{b}}^{\\ominus} + \\lg\\dfrac{c_{\\text{酸}}}{c_{\\text{碱}}}$。",
        "source": "第 3 章 · 水溶液中的平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c0",
        "label": "3.1 稀溶液的依数性（四效应）"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "exerciseId": "3-15",
        "label": "习题 3-15"
      }
    ],
    "mnemonic": "碱解离常数负对数记作 $\\mathrm{p}K_{\\mathrm{b}}^{\\ominus}$，抓准单位与前提（水溶液中的平衡）。"
  },
  "kf-complex": {
    "englishName": "Formation / Stability constant",
    "definition": "中心离子与配体生成配离子的标准平衡常数，$K_{\\mathrm{f}}^{\\ominus}$ 越大配合物越稳定。",
    "formulas": [
      {
        "label": "配合物标准稳定常数核心关系式",
        "latex": "$K^{\\ominus} = K_{\\mathrm{sp}}^{\\ominus}\\cdot K_{\\mathrm{f}}^{\\ominus}$",
        "calcTemplateId": "ch2_dg_k",
        "calcChapterId": "ch2",
        "calcLabel": "平衡常数与 ΔG⊖ 联算"
      }
    ],
    "unitConversion": "标准/常用单位：无量纲。标准平衡常数（$K^{\\ominus}, K_{\\mathrm{a}}^{\\ominus}, K_{\\mathrm{b}}^{\\ominus}, K_{\\mathrm{w}}^{\\ominus}, K_{\\mathrm{sp}}^{\\ominus}$）均为无量纲纯数；对数形式 $\\mathrm{p}K = -\\lg K$。",
    "typicalValues": [
      "常用单位：无量纲；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "K⊖",
        "vsId": "k-std",
        "diff": "注意结合所在章节（第 3 章 · 水溶液中的平衡）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "平衡常数恒为正值，仅随温度与反应计量式改变，不受浓度、压力与催化剂影响。",
    "examExamples": [
      {
        "text": "配位溶解平衡常数 $K^{\\ominus} = K_{\\mathrm{sp}}^{\\ominus}\\cdot K_{\\mathrm{f}}^{\\ominus}$。",
        "source": "第 3 章 · 水溶液中的平衡"
      },
      {
        "text": "选择题（将正确答案的标号填入括号内）",
        "source": "教材课后习题 3-2"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.3",
        "conceptId": "3.3_c0",
        "label": "3.3 溶度积 $K_{s}^{\\ominus}$ "
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.3",
        "conceptId": "3.3_c1",
        "label": "3.3 多相平衡中的同离子效应"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.3",
        "conceptId": "3.3_c2",
        "label": "3.3 溶度积规则与沉淀转化/配位溶解"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "exerciseId": "3-2",
        "label": "习题 3-2"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.3",
        "exerciseId": "3-18",
        "label": "习题 3-18"
      }
    ],
    "mnemonic": "配合物标准稳定常数记作 $K_{\\mathrm{f}}^{\\ominus}$，抓准单位与前提（水溶液中的平衡）。"
  },
  "e-std": {
    "englishName": "Standard Cell Potential (EMF)",
    "definition": "原电池所有组分均处于标准态时的电动势，$E^{\\ominus} = \\varphi^{\\ominus}(\\text{正极}) - \\varphi^{\\ominus}(\\text{负极})$，衡量标准态氧化还原反应的自发趋势。",
    "formulas": [
      {
        "label": "正负极电势差",
        "latex": "$E^{\\ominus} = \\varphi^{\\ominus}(+) - \\varphi^{\\ominus}(-)$",
        "calcTemplateId": "ch4_emf",
        "calcChapterId": "ch4",
        "calcLabel": "原电池标准电动势"
      },
      {
        "label": "与 ΔG⊖ 关系",
        "latex": "$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -nFE^{\\ominus}$",
        "calcTemplateId": "ch4_dg_emf",
        "calcChapterId": "ch4",
        "calcLabel": "电动势与 ΔG⊖ 互算"
      },
      {
        "label": "与平衡常数 K⊖ 关系",
        "latex": "$\\lg K^{\\ominus} = \\dfrac{nE^{\\ominus}}{0.0592}\\;(298.15\\ \\mathrm{K})$",
        "calcTemplateId": "ch4_emf_k",
        "calcChapterId": "ch4",
        "calcLabel": "由 E⊖ 求平衡常数"
      }
    ],
    "unitConversion": "$1\\ \\mathrm{V} = 1000\\ \\mathrm{mV} = 1\\ \\mathrm{J\\cdot C^{-1}}$。",
    "typicalValues": [
      "铜锌丹尼尔电池：$E^{\\ominus} = 0.3419 - (-0.7618) = +1.1037\\ \\mathrm{V}$",
      "$E^{\\ominus} > 0.2\\ \\mathrm{V}$ 时标准态氧化还原反应通常自发较彻底"
    ],
    "confusable": [
      {
        "vsSymbol": "φ°",
        "vsId": "phi-std",
        "diff": "$\\varphi^{\\ominus}$ 是单个半电池的电极电势，$E^{\\ominus}$ 是两个电极之差（电池电动势）；半反应乘倍数时 $\\varphi^{\\ominus}$ 与 $E^{\\ominus}$ 均不变！"
      },
      {
        "vsSymbol": "E",
        "vsId": "e-cell",
        "diff": "非标准浓度/分压下必须用能斯特方程求实际电动势 $E$。"
      }
    ],
    "signConvention": "$E > 0$（对应 $\\Delta G < 0$）电池反应正向自发；$E = 0$ 电池放电达平衡；$E < 0$ 反应逆向自发。",
    "examExamples": [
      {
        "text": "$E^{\\ominus} = \\varphi^{\\ominus}_{(+)} - \\varphi^{\\ominus}_{(-)}$；$\\lg K^{\\ominus} = \\dfrac{nE^{\\ominus}}{0.05916}$。",
        "source": "第 4 章 · 电化学基础"
      },
      {
        "text": "1. 是非题（对的在括号内填“+”号，错的填“−”号）",
        "source": "教材课后习题 4-1"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch4",
        "sectionId": "4.1",
        "conceptId": "4.1_c0",
        "label": "4.1 原电池电极与电子流向"
      },
      {
        "chapterId": "ch4",
        "sectionId": "4.1",
        "conceptId": "4.1_c1",
        "label": "4.1 原电池图式书写规则"
      },
      {
        "chapterId": "ch4",
        "sectionId": "4.1",
        "conceptId": "4.1_c2",
        "label": "4.1 原电池热力学关系"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch4",
        "sectionId": "4.1",
        "exerciseId": "4-1",
        "label": "习题 4-1"
      },
      {
        "chapterId": "ch4",
        "sectionId": "4.2",
        "exerciseId": "4-2",
        "label": "习题 4-2"
      }
    ],
    "mnemonic": "大减正极小减负，正减负得电动势；方程加倍电势定，乘n进ΔG才变。"
  },
  "e-cell": {
    "englishName": "or Energy",
    "definition": "第 4 章表示任意条件下的原电池电动势 $E = \\varphi_{(+)} - \\varphi_{(-)}$；第 5 章亦表光子/轨道能量。",
    "formulas": [
      {
        "label": "非标准态原电池电动势",
        "latex": "$E = E^{\\ominus} - \\dfrac{0.0592}{n}\\lg Q$",
        "calcTemplateId": "ch4_nernst_cell",
        "calcChapterId": "ch4",
        "calcLabel": "非标准态原电池电动势"
      }
    ],
    "unitConversion": "标准/常用单位：V（电动势）或 J / eV（能量）。电势单位 $\\mathrm{V}$（$1\\ \\mathrm{V} = 1000\\ \\mathrm{mV} = 1\\ \\mathrm{J\\cdot C^{-1}}$）；电量 $Q = I\\cdot t$（$1\\ \\mathrm{C} = 1\\ \\mathrm{A\\cdot s}$）。",
    "typicalValues": [
      "常用单位：V（电动势）或 J / eV（能量）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "E°",
        "vsId": "e-std",
        "diff": "注意结合所在章节（第 4 章 · 电化学基础）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "还原电势 $\\varphi$ 越高氧化性越强；原电池正极发生还原、负极发生氧化，$E = \\varphi(+) - \\varphi(-) > 0$ 时正向自发。",
    "examExamples": [
      {
        "text": "电池能斯特方程：$E = E^{\\ominus} - \\dfrac{0.05916}{n}\\lg Q$（298.15 K）。",
        "source": "第 4 章 · 电化学基础"
      },
      {
        "text": "1. 是非题（对的在括号内填“+”号，错的填“−”号）",
        "source": "教材课后习题 4-1"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch4",
        "sectionId": "4.1",
        "conceptId": "4.1_c0",
        "label": "4.1 原电池电极与电子流向"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch4",
        "sectionId": "4.1",
        "exerciseId": "4-1",
        "label": "习题 4-1"
      },
      {
        "chapterId": "ch4",
        "sectionId": "4.2",
        "exerciseId": "4-2",
        "label": "习题 4-2"
      }
    ],
    "mnemonic": "电池电动势（或能量）记作 $E$，抓准单位与前提（电化学基础）。"
  },
  "phi-std": {
    "englishName": "Standard Electrode Potential",
    "definition": "电对各物质均处于标准态（$298.15\\ \\mathrm{K}$、$c=1\\ \\mathrm{mol\\cdot L^{-1}}$、$p=100\\ \\mathrm{kPa}$）时，与标准氢电极（SHE，规定 $\\varphi^{\\ominus}=0\\ \\mathrm{V}$）组成电池测得的还原电极电势。",
    "formulas": [
      {
        "label": "能斯特方程（298.15 K）",
        "latex": "$\\varphi = \\varphi^{\\ominus} + \\dfrac{0.0592}{z}\\lg\\dfrac{[\\text{氧化型}]^a}{[\\text{还原型}]^b}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "电极电势能斯特方程"
      },
      {
        "label": "原电池标准电动势",
        "latex": "$E^{\\ominus} = \\varphi^{\\ominus}(+) - \\varphi^{\\ominus}(-)$",
        "calcTemplateId": "ch4_emf",
        "calcChapterId": "ch4",
        "calcLabel": "计算标准电动势"
      }
    ],
    "unitConversion": "单位伏特 $\\mathrm{V}$（$1\\ \\mathrm{V} = 1000\\ \\mathrm{mV}$）。",
    "typicalValues": [
      "$\\varphi^{\\ominus}(\\ce{H+/H2}) = 0.0000\\ \\mathrm{V}$（基准）",
      "$\\varphi^{\\ominus}(\\ce{Zn^2+/Zn}) = -0.7618\\ \\mathrm{V}$；$\\varphi^{\\ominus}(\\ce{Cu^2+/Cu}) = +0.3419\\ \\mathrm{V}$",
      "$\\varphi^{\\ominus}(\\ce{Fe^3+/Fe^2+}) = +0.771\\ \\mathrm{V}$；$\\varphi^{\\ominus}(\\ce{MnO4-/Mn^2+}) = +1.507\\ \\mathrm{V}$"
    ],
    "confusable": [
      {
        "vsSymbol": "φ",
        "vsId": "phi-elec",
        "diff": "浓度改变、酸度（pH）改变、生成沉淀或配合物都会改变实际 $\\varphi$，但不改变 $\\varphi^{\\ominus}$！"
      },
      {
        "vsSymbol": "E°",
        "vsId": "e-std",
        "diff": "$\\varphi^{\\ominus}$ 针对单个半反应（电对），$E^{\\ominus}$ 针对整个原电池。"
      }
    ],
    "signConvention": "$\\varphi^{\\ominus}$ 越大，氧化型越易得电子、氧化性越强；$\\varphi^{\\ominus}$ 越负，还原型越易失电子、还原性越强。属于强度性质，与计量系数无关！",
    "examExamples": [
      {
        "text": "元素电势图求未知电势：$(n_1+n_2)\\varphi_3^{\\ominus} = n_1\\varphi_1^{\\ominus} + n_2\\varphi_2^{\\ominus}$。",
        "source": "第 4 章 · 电化学基础"
      },
      {
        "text": "1. 是非题（对的在括号内填“+”号，错的填“−”号）",
        "source": "教材课后习题 4-1"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch4",
        "sectionId": "4.2",
        "conceptId": "4.2_c0",
        "label": "4.2 标准氢电极（SHE）与标准电极电势 $\\va"
      },
      {
        "chapterId": "ch4",
        "sectionId": "4.2",
        "conceptId": "4.2_c1",
        "label": "4.2 电极电势的能斯特方程"
      },
      {
        "chapterId": "ch4",
        "sectionId": "4.2",
        "conceptId": "4.2_c2",
        "label": "4.2 浓差电池与极性翻转"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch4",
        "sectionId": "4.1",
        "exerciseId": "4-1",
        "label": "习题 4-1"
      },
      {
        "chapterId": "ch4",
        "sectionId": "4.2",
        "exerciseId": "4-2",
        "label": "习题 4-2"
      }
    ],
    "mnemonic": "电势高氧化强，电势低还原旺；氢标零伏作准星，配平加倍它不变。"
  },
  "phi-elec": {
    "englishName": "Electrode potential",
    "definition": "任意浓度、分压或温度下的电极电势，由能斯特方程由 $\\varphi^{\\ominus}$ 修正求得。",
    "formulas": [
      {
        "label": "电极电势能斯特方程",
        "latex": "$\\varphi = \\varphi^{\\ominus} + \\dfrac{0.0592}{z}\\lg\\dfrac{[\\text{氧化型}]^a}{[\\text{还原型}]^b}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "能斯特方程"
      }
    ],
    "unitConversion": "标准/常用单位：V（伏特）。电势单位 $\\mathrm{V}$（$1\\ \\mathrm{V} = 1000\\ \\mathrm{mV} = 1\\ \\mathrm{J\\cdot C^{-1}}$）；电量 $Q = I\\cdot t$（$1\\ \\mathrm{C} = 1\\ \\mathrm{A\\cdot s}$）。",
    "typicalValues": [
      "常用单位：V（伏特）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "E°",
        "vsId": "e-std",
        "diff": "注意结合所在章节（第 4 章 · 电化学基础）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "还原电势 $\\varphi$ 越高氧化性越强；原电池正极发生还原、负极发生氧化，$E = \\varphi(+) - \\varphi(-) > 0$ 时正向自发。",
    "examExamples": [
      {
        "text": "电极能斯特方程：$\\varphi = \\varphi^{\\ominus} + \\dfrac{0.05916}{n}\\lg\\dfrac{[\\text{氧化型}]^a}{[\\text{还原型}]^b}$。",
        "source": "第 4 章 · 电化学基础"
      },
      {
        "text": "1. 是非题（对的在括号内填“+”号，错的填“−”号）",
        "source": "教材课后习题 4-1"
      }
    ],
    "chapters": [
      "ch4",
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch4",
        "sectionId": "4.1",
        "conceptId": "4.1_c0",
        "label": "4.1 原电池电极与电子流向"
      },
      {
        "chapterId": "ch4",
        "sectionId": "4.1",
        "conceptId": "4.1_c1",
        "label": "4.1 原电池图式书写规则"
      },
      {
        "chapterId": "ch4",
        "sectionId": "4.1",
        "conceptId": "4.1_c2",
        "label": "4.1 原电池热力学关系"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch4",
        "sectionId": "4.1",
        "exerciseId": "4-1",
        "label": "习题 4-1"
      },
      {
        "chapterId": "ch4",
        "sectionId": "4.2",
        "exerciseId": "4-2",
        "label": "习题 4-2"
      }
    ],
    "mnemonic": "电极电势记作 $\\varphi$，抓准单位与前提（电化学基础）。"
  },
  "n-elec": {
    "englishName": "Moles of electrons transferred / Amount of substance",
    "definition": "电化学中表示配平氧化还原反应或电极半反应中转移的电子数（亦作 z）；在理想气体/热化学中表物质的量。",
    "formulas": [
      {
        "label": "电动势与 ΔG 换算",
        "latex": "$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}} = -nFE$",
        "calcTemplateId": "ch4_dg_emf",
        "calcChapterId": "ch4",
        "calcLabel": "ΔG 与电动势换算"
      }
    ],
    "unitConversion": "标准/常用单位：无量纲（电子数）或 mol（物质的量）。电势单位 $\\mathrm{V}$（$1\\ \\mathrm{V} = 1000\\ \\mathrm{mV} = 1\\ \\mathrm{J\\cdot C^{-1}}$）；电量 $Q = I\\cdot t$（$1\\ \\mathrm{C} = 1\\ \\mathrm{A\\cdot s}$）。",
    "typicalValues": [
      "常用单位：无量纲（电子数）或 mol（物质的量）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "E°",
        "vsId": "e-std",
        "diff": "注意结合所在章节（第 4 章 · 电化学基础（亦见第 1 章））与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "还原电势 $\\varphi$ 越高氧化性越强；原电池正极发生还原、负极发生氧化，$E = \\varphi(+) - \\varphi(-) > 0$ 时正向自发。",
    "examExamples": [
      {
        "text": "法拉第定律 $m = \\dfrac{MIt}{nF}$；吉布斯自由能 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -nFE^{\\ominus}$。",
        "source": "第 4 章 · 电化学基础（亦见第 1 章）"
      },
      {
        "text": "判断下列叙述是否正确，正确的填“+”，错误的填“−”。",
        "source": "教材课后习题 1-1"
      }
    ],
    "chapters": [
      "ch1",
      "ch2",
      "ch4"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c0",
        "label": "1.1 系统、环境与三类边界"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c1",
        "label": "1.1 状态函数 vs 途径函数"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c2",
        "label": "1.1 反应进度 ξ 与化学计量数 $\\nu_{\\m"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-1",
        "label": "习题 1-1"
      }
    ],
    "mnemonic": "转移电子数 / 物质的量记作 $n$，抓准单位与前提（电化学基础（亦见第 1 章））。"
  },
  "faraday": {
    "englishName": "Faraday Constant",
    "definition": "$1\\ \\mathrm{mol}$ 电子所带电荷量的绝对值，$F = N_{\\mathrm{A}} \\cdot e = 96485.33\\ \\mathrm{C\\cdot mol^{-1}}$，是连接热力学能与电化学电势的核心桥梁常数。",
    "formulas": [
      {
        "label": "法拉第电解定律",
        "latex": "$m = \\dfrac{M \\cdot I \\cdot t}{z F}$",
        "calcTemplateId": "ch4_faraday",
        "calcChapterId": "ch4",
        "calcLabel": "法拉第电解质量计算"
      },
      {
        "label": "吉布斯自由能与电动势",
        "latex": "$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}} = -nFE$",
        "calcTemplateId": "ch4_dg_emf",
        "calcChapterId": "ch4",
        "calcLabel": "ΔG 与 E 联算"
      }
    ],
    "unitConversion": "$F \\approx 96485\\ \\mathrm{C\\cdot mol^{-1}} = 96.485\\ \\mathrm{kJ\\cdot V^{-1}\\cdot mol^{-1}}$（算 $\\mathrm{kJ}$ 时直接用 $96.485$ 超省事！）。",
    "typicalValues": [
      "精确值：$96485.33212\\ \\mathrm{C\\cdot mol^{-1}}$，工程/考试常取 $96500$ 或 $96485$",
      "298.15 K 下 $\\dfrac{2.303 RT}{F} = 0.05916 \\approx 0.0592\\ \\mathrm{V}$"
    ],
    "confusable": [
      {
        "vsSymbol": "e",
        "vsId": "elem-charge-e",
        "diff": "$e = 1.602\\times 10^{-19}\\ \\mathrm{C}$ 是单个电子电荷；$F$ 是 $1\\ \\mathrm{mol}$ 电子总电荷，$F = N_{\\mathrm{A}}e$。"
      }
    ],
    "signConvention": "正物理常数；公式中电子转移数 $n$（或 $z$）始终取正值。",
    "examExamples": [
      {
        "text": "$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -nFE^{\\ominus}$；电解质量 $m = \\dfrac{MIt}{nF}$。",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch4",
        "sectionId": "4.1",
        "conceptId": "4.1_c0",
        "label": "4.1 原电池电极与电子流向"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch4",
        "sectionId": "4.1",
        "exerciseId": "4-1",
        "label": "习题 4-1"
      }
    ],
    "mnemonic": "一摩电子九六四八五，库仑每摩算电功；折千焦就用96.5。"
  },
  "i-current": {
    "englishName": "Electric current",
    "definition": "单位时间通过电解池截面的电荷量，$Q_{\\text{电}} = It$，用于法拉第电解定量计算。",
    "formulas": [
      {
        "label": "法拉第电解定律",
        "latex": "$m = \\dfrac{M \\cdot I \\cdot t}{z F}$",
        "calcTemplateId": "ch4_faraday",
        "calcChapterId": "ch4",
        "calcLabel": "法拉第电解计算"
      }
    ],
    "unitConversion": "标准/常用单位：A（安培）。电势单位 $\\mathrm{V}$（$1\\ \\mathrm{V} = 1000\\ \\mathrm{mV} = 1\\ \\mathrm{J\\cdot C^{-1}}$）；电量 $Q = I\\cdot t$（$1\\ \\mathrm{C} = 1\\ \\mathrm{A\\cdot s}$）。",
    "typicalValues": [
      "常用单位：A（安培）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "E°",
        "vsId": "e-std",
        "diff": "注意结合所在章节（第 4 章 · 电化学基础）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "还原电势 $\\varphi$ 越高氧化性越强；原电池正极发生还原、负极发生氧化，$E = \\varphi(+) - \\varphi(-) > 0$ 时正向自发。",
    "examExamples": [
      {
        "text": "电解沉积金属质量：$m = \\dfrac{M\\cdot I\\cdot t}{n\\cdot F}$。",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch4",
        "sectionId": "4.1",
        "conceptId": "4.1_c0",
        "label": "4.1 原电池电极与电子流向"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch4",
        "sectionId": "4.1",
        "exerciseId": "4-1",
        "label": "习题 4-1"
      }
    ],
    "mnemonic": "电流强度记作 $I$，抓准单位与前提（电化学基础）。"
  },
  "k-rate": {
    "englishName": "Rate Constant",
    "definition": "速率方程 $v = k c_{\\mathrm{A}}^m c_{\\mathrm{B}}^n$ 中的比例系数，数值上等于各反应物浓度均为 $1\\ \\mathrm{mol\\cdot L^{-1}}$ 时的反应速率；由反应本性、温度和催化剂决定，与反应物浓度无关。",
    "formulas": [
      {
        "label": "阿伦尼乌斯方程",
        "latex": "$k = A\\mathrm{e}^{-E_{\\mathrm{a}}/(RT)}$",
        "calcTemplateId": "ch2_arrhenius",
        "calcChapterId": "ch2",
        "calcLabel": "阿伦尼乌斯方程"
      },
      {
        "label": "一级反应半衰期",
        "latex": "$t_{1/2} = \\dfrac{\\ln 2}{k} \\approx \\dfrac{0.693}{k}$",
        "calcTemplateId": "ch2_first_order",
        "calcChapterId": "ch2",
        "calcLabel": "一级反应衰减与半衰期"
      }
    ],
    "unitConversion": "单位随反应总级数 $n$ 变化：$\\mathrm{(mol\\cdot L^{-1})^{1-n}\\cdot s^{-1}}$（零级 $\\mathrm{mol\\cdot L^{-1}\\cdot s^{-1}}$，一级 $\\mathrm{s^{-1}}$，二级 $\\mathrm{L\\cdot mol^{-1}\\cdot s^{-1}}$）。",
    "typicalValues": [
      "由 $k$ 的单位可直接反推反应级数（例如看到 $\\mathrm{min^{-1}}$ 立断一级反应）！"
    ],
    "confusable": [
      {
        "vsSymbol": "K⊖",
        "vsId": "k-std",
        "diff": "小写 $k$ 是动力学速率常数，催化剂使之剧增、升温几乎必增；大写 $K^{\\ominus}$ 是平衡常数，催化剂不改、放热升温反降！"
      },
      {
        "vsSymbol": "v",
        "vsId": "v-rate",
        "diff": "浓度增大能加快速率 $v$，但绝不改变速率常数 $k$。"
      }
    ],
    "signConvention": "恒正（$k > 0$），温度升高通常显著增大。",
    "examExamples": [
      {
        "text": "阿伦尼乌斯方程：$k = A\\mathrm{e}^{-E_{\\mathrm{a}}/(RT)}$。",
        "source": "第 2 章 · 反应方向、速率与平衡"
      },
      {
        "text": "是非题（对的在括号内填“+”号，错的填“−”号）",
        "source": "教材课后习题 2-1"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c0",
        "label": "2.1 熵（S）与标准摩尔熵 $S_{\\mathrm"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-1",
        "label": "习题 2-1"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.3",
        "exerciseId": "2-19",
        "label": "习题 2-19"
      }
    ],
    "mnemonic": "小k只看温与催，浓度再变k不动；看k单位辨级数，秒负一次必一级。"
  },
  "ea": {
    "englishName": "Activation Energy",
    "definition": "反应物分子达到过渡态（活化络合物）所需跨越的最低能量势垒，决定化学反应速率常数 $k$ 对温度的敏感程度。",
    "formulas": [
      {
        "label": "阿伦尼乌斯方程",
        "latex": "$k = A\\mathrm{e}^{-E_{\\mathrm{a}}/(RT)}$",
        "calcTemplateId": "ch2_arrhenius",
        "calcChapterId": "ch2",
        "calcLabel": "阿伦尼乌斯方程"
      },
      {
        "label": "两温度联立求 Ea",
        "latex": "$\\ln\\dfrac{k_2}{k_1} = \\dfrac{E_{\\mathrm{a}}}{R}\\left(\\dfrac{1}{T_1} - \\dfrac{1}{T_2}\\right)$",
        "calcTemplateId": "ch2_arrhenius",
        "calcChapterId": "ch2",
        "calcLabel": "两温度求活化能 Ea"
      }
    ],
    "unitConversion": "常用 $\\mathrm{kJ\\cdot mol^{-1}}$；代入阿伦尼乌斯方程时**必须乘 $10^3$ 化为 $\\mathrm{J\\cdot mol^{-1}}$** 与 $R=8.314\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$ 匹配！",
    "typicalValues": [
      "一般均相化学反应：$E_{\\mathrm{a}} \\approx 40 \\sim 250\\ \\mathrm{kJ\\cdot mol^{-1}}$",
      "催化剂通过改变反应途径显著降低 $E_{\\mathrm{a}}$，同等幅度加快正逆反应速率"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "基元反应中 $\\Delta H = E_{\\mathrm{a}}(\\text{正}) - E_{\\mathrm{a}}(\\text{逆})$；催化剂降 $E_{\\mathrm{a}}$ 但绝不改 $\\Delta H$ 与 $K^{\\ominus}$！"
      },
      {
        "vsSymbol": "EA",
        "vsId": "electron-aff",
        "diff": "小写下标 $E_{\\mathrm{a}}$ 是动力学活化能，大写下标 $E_{\\mathrm{A}}$ 是原子结构中的电子亲和能！"
      }
    ],
    "signConvention": "一般基元反应 $E_{\\mathrm{a}} > 0$；$E_{\\mathrm{a}}$ 越大，反应越慢但升温提速效果越显著！",
    "examExamples": [
      {
        "text": "$\\ln\\dfrac{k_2}{k_1} = \\dfrac{E_{\\mathrm{a}}}{R}\\left(\\dfrac{1}{T_1} - \\dfrac{1}{T_2}\\right)$。",
        "source": "第 2 章 · 反应方向、速率与平衡"
      },
      {
        "text": "是非题（对的在括号内填“+”号，错的填“−”号）",
        "source": "教材课后习题 2-1"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c3",
        "label": "2.1 热力学稳定 vs 动力学稳定"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.3",
        "conceptId": "2.3_c0",
        "label": "2.3 基元反应、质量作用定律与反应级数"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.3",
        "conceptId": "2.3_c1",
        "label": "2.3 一级反应的半衰期与有效期"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-1",
        "label": "习题 2-1"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-2",
        "label": "习题 2-2"
      }
    ],
    "mnemonic": "活化能是山头高，催化削山不改谷；Ea越大温越灵，算式莫忘焦化千。"
  },
  "a-arrhenius": {
    "englishName": "Arrhenius factor",
    "definition": "阿伦尼乌斯公式中的比例常数，反映分子碰撞频率与空间取向（方位因子）的综合效应。",
    "formulas": [
      {
        "label": "指前因子（频率因子）核心关系式",
        "latex": "$k = A\\exp\\left(-\\dfrac{E_{\\mathrm{a}}}{RT}\\right)$",
        "calcTemplateId": "ch2_arrhenius",
        "calcChapterId": "ch2",
        "calcLabel": "动力学阿伦尼乌斯计算"
      }
    ],
    "unitConversion": "标准/常用单位：与速率常数 k 同单位。时间常用 $\\mathrm{s}$、$\\mathrm{min}$、$\\mathrm{h}$；活化能 $E_{\\mathrm{a}}$ 常用 $\\mathrm{kJ\\cdot mol^{-1}}$，代入指数项须化为 $\\mathrm{J\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：与速率常数 k 同单位；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "k",
        "vsId": "k-rate",
        "diff": "注意结合所在章节（第 2 章 · 反应方向、速率与平衡）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "反应速率 $v$、速率常数 $k$、半衰期 $t_{1/2}$ 均为正值；反应物浓度随时间减小取负导数 $-\\mathrm{d}c/\\mathrm{d}t$。",
    "examExamples": [
      {
        "text": "阿伦尼乌斯公式：$k = A\\exp\\left(-\\dfrac{E_{\\mathrm{a}}}{RT}\\right)$。",
        "source": "第 2 章 · 反应方向、速率与平衡"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c0",
        "label": "2.1 熵（S）与标准摩尔熵 $S_{\\mathrm"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-1",
        "label": "习题 2-1"
      }
    ],
    "mnemonic": "指前因子（频率因子）记作 $A$，抓准单位与前提（反应方向、速率与平衡）。"
  },
  "t-half": {
    "englishName": "Half-life",
    "definition": "反应物浓度消耗到初始浓度一半所需的时间 $t_{1/2}$，是化学动力学与放射性衰变的重要特征量。",
    "formulas": [
      {
        "label": "一级反应半衰期",
        "latex": "$t_{1/2} = \\dfrac{\\ln 2}{k} \\approx \\dfrac{0.693}{k}$",
        "calcTemplateId": "ch2_first_order",
        "calcChapterId": "ch2",
        "calcLabel": "一级反应浓度与半衰期"
      }
    ],
    "unitConversion": "时间单位 $\\mathrm{s}$、$\\mathrm{min}$、$\\mathrm{h}$、$\\mathrm{d}$ 或 $\\mathrm{a}$（年），与速率常数 $k$ 的时间单位互为倒数。",
    "typicalValues": [
      "一级反应（如放射性同位素 $^{14}\\mathrm{C}$ 衰变）：$t_{1/2}$ **与初始浓度 $c_0$ 无关**！",
      "零级反应 $t_{1/2} = c_0/(2k)$（与 $c_0$ 成正比）；二级反应 $t_{1/2} = 1/(kc_0)$（与 $c_0$ 成反比）"
    ],
    "confusable": [
      {
        "vsSymbol": "k",
        "vsId": "k-rate",
        "diff": "一级反应中 $t_{1/2}$ 与 $k$ 成严格反比，$k$ 越大半衰期越短、反应越快。"
      }
    ],
    "signConvention": "恒正；经过 $n$ 个半衰期后，一级反应剩余浓度 $c = c_0 / 2^n$。",
    "examExamples": [
      {
        "text": "一级反应半衰期：$t_{1/2} = \\dfrac{\\ln 2}{k} = \\dfrac{0.693}{k}$。",
        "source": "第 2 章 · 反应方向、速率与平衡"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.3",
        "conceptId": "2.3_c0",
        "label": "2.3 基元反应、质量作用定律与反应级数"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.3",
        "conceptId": "2.3_c1",
        "label": "2.3 一级反应的半衰期与有效期"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.3",
        "conceptId": "2.3_c2",
        "label": "2.3 活化能（$E_{\\mathrm{a}}$）与"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-1",
        "label": "习题 2-1"
      }
    ],
    "mnemonic": "一级半衰恒定值，0.693除以k；跟初浓全无关，看表一眼辨一级。"
  },
  "v-rate": {
    "englishName": "Reaction rate",
    "definition": "单位时间内反应进度或某组分浓度的变化率，可由速率方程 $v = k c_{\\mathrm{A}}^a c_{\\mathrm{B}}^b$ 描述。",
    "formulas": [
      {
        "label": "化学反应速率核心关系式",
        "latex": "$\\ce{aA + bB -> 产物}$",
        "calcTemplateId": "ch2_arrhenius",
        "calcChapterId": "ch2",
        "calcLabel": "动力学阿伦尼乌斯计算"
      }
    ],
    "unitConversion": "标准/常用单位：mol·L⁻¹·s⁻¹。时间常用 $\\mathrm{s}$、$\\mathrm{min}$、$\\mathrm{h}$；活化能 $E_{\\mathrm{a}}$ 常用 $\\mathrm{kJ\\cdot mol^{-1}}$，代入指数项须化为 $\\mathrm{J\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：mol·L⁻¹·s⁻¹；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "k",
        "vsId": "k-rate",
        "diff": "注意结合所在章节（第 2 章 · 反应方向、速率与平衡）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "反应速率 $v$、速率常数 $k$、半衰期 $t_{1/2}$ 均为正值；反应物浓度随时间减小取负导数 $-\\mathrm{d}c/\\mathrm{d}t$。",
    "examExamples": [
      {
        "text": "基元反应 $\\ce{aA + bB -> 产物}$ 满足质量作用定律 $v = k c_{\\mathrm{A}}^a c_{\\mathrm{B}}^b$。",
        "source": "第 2 章 · 反应方向、速率与平衡"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.3",
        "conceptId": "2.3_c0",
        "label": "2.3 基元反应、质量作用定律与反应级数"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.3",
        "conceptId": "2.3_c1",
        "label": "2.3 一级反应的半衰期与有效期"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.3",
        "conceptId": "2.3_c2",
        "label": "2.3 活化能（$E_{\\mathrm{a}}$）与"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-1",
        "label": "习题 2-1"
      }
    ],
    "mnemonic": "化学反应速率记作 $v$，抓准单位与前提（反应方向、速率与平衡）。"
  },
  "qn-n": {
    "englishName": "Principal Quantum Number",
    "definition": "决定原子轨道电子层（壳层）大小与氢原子能级高低的第一个量子数，取值正整数 $n = 1, 2, 3, \\dots$（对应 K、L、M、N 壳层）。",
    "formulas": [
      {
        "label": "单层最大电子容量",
        "latex": "$N_{\\max} = 2n^2$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数容量与能级指标"
      },
      {
        "label": "氢原子玻尔能级",
        "latex": "$E_n = -\\dfrac{13.6}{n^2}\\ \\mathrm{eV}$",
        "calcTemplateId": "ch5_bohr",
        "calcChapterId": "ch5",
        "calcLabel": "氢原子能级与跃迁"
      }
    ],
    "unitConversion": "无量纲正整数（$n \\in \\{1, 2, 3, \\dots\\}$）。",
    "typicalValues": [
      "$n=1$（K层）最多 $2$ 电子；$n=2$（L层）最多 $8$；$n=3$（M层）最多 $18$；$n=4$（N层）最多 $32$",
      "氢原子能级仅由 $n$ 决定；多电子原子轨道能量由 $n$ 和 $l$ 共同决定（$n + 0.7l$）"
    ],
    "confusable": [
      {
        "vsSymbol": "n",
        "vsId": "n-elec",
        "diff": "电化学中 $n$（或 $z$）表电子转移数，热化学中 $n$ 表物质的量，原子结构中 $n$ 表主量子数。"
      },
      {
        "vsSymbol": "l",
        "vsId": "qn-l",
        "diff": "角量子数最大只能取到 $n-1$，绝不能等于 $n$（例如 $n=2$ 时不存在 $l=2$ 的 $2\\mathrm{d}$ 轨道！）。"
      }
    ],
    "signConvention": "仅取正整数 $1, 2, 3, \\dots$，不能取 $0$ 或负数。",
    "examExamples": [
      {
        "text": "第 $n$ 电子层最多容纳 $2n^2$ 个电子；氢原子能级 $E_n = -\\dfrac{13.6}{n^2}\\;\\mathrm{eV}$。",
        "source": "第 5 章 · 原子结构与分子结构"
      },
      {
        "text": "1. 是非题（对的在括号内填“+”号，错的填“-”号）",
        "source": "教材课后习题 5-1"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "conceptId": "5.1_c2",
        "label": "5.1 四个量子数 (n, l, m, $m_{s}"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "exerciseId": "5-1",
        "label": "习题 5-1"
      }
    ],
    "mnemonic": "n定层与大，氢能全靠它；容量二n方，l顶多n减一。"
  },
  "qn-l": {
    "englishName": "Azimuthal (Angular Momentum) Quantum Number",
    "definition": "决定原子轨道（电子云）空间形状与亚层类型的量子数，受 $n$ 限制取 $l = 0, 1, 2, \\dots, n-1$，依次对应 $\\mathrm{s, p, d, f}$ 亚层。",
    "formulas": [
      {
        "label": "亚层轨道数与电子容量",
        "latex": "$\\text{轨道数} = 2l+1,\\quad \\text{最多电子数} = 2(2l+1)$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数轨道容量"
      },
      {
        "label": "鲍林近似能级指标",
        "latex": "$E_{\\text{序}} \\propto n + 0.7l$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "鲍林 n+0.7l 能级排序"
      }
    ],
    "unitConversion": "无量纲非负整数（$0 \\le l \\le n-1$）。",
    "typicalValues": [
      "$l=0$（$\\mathrm{s}$ 球形，1轨2e）；$l=1$（$\\mathrm{p}$ 哑铃形，3轨6e）",
      "$l=2$（$\\mathrm{d}$ 花瓣形，5轨10e）；$l=3$（$\\mathrm{f}$，7轨14e）"
    ],
    "confusable": [
      {
        "vsSymbol": "m",
        "vsId": "qn-m",
        "diff": "$l$ 定轨道形状，不能为负；$m$ 定空间伸展方向，可取 $-l \\sim +l$ 的正负整数。"
      }
    ],
    "signConvention": "非负整数 $0, 1, \\dots, n-1$；径向节面数 $n-l-1$，角节面数等于 $l$，总节面数 $n-1$。",
    "examExamples": [
      {
        "text": "当 $n = 3$ 时，$l$ 可取 $0, 1, 2$（对应 3s、3p、3d 亚层），徐光宪能级规则 $n + 0.7l$。",
        "source": "第 5 章 · 原子结构与分子结构"
      },
      {
        "text": "1. 是非题（对的在括号内填“+”号，错的填“-”号）",
        "source": "教材课后习题 5-1"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "conceptId": "5.1_c2",
        "label": "5.1 四个量子数 (n, l, m, $m_{s}"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "exerciseId": "5-1",
        "label": "习题 5-1"
      }
    ],
    "mnemonic": "l定形状分亚层，0s 1p 2d 3f；最大不过n减一，节面角度正是l。"
  },
  "qn-m": {
    "englishName": "Magnetic Quantum Number",
    "definition": "决定原子轨道在三维空间伸展取向的量子数，受 $l$ 限制取 $m = 0, \\pm 1, \\dots, \\pm l$，共有 $2l+1$ 个取值，对应同一亚层的 $2l+1$ 条简并轨道。",
    "formulas": [
      {
        "label": "简并轨道数",
        "latex": "$|m| \\le l \\implies \\text{共}\\ 2l+1\\ \\text{个取向}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数计算"
      }
    ],
    "unitConversion": "无量纲整数。",
    "typicalValues": [
      "$\\mathrm{s}$ 轨道（$l=0$）：$m=0$（1个）",
      "$\\mathrm{p}$ 轨道（$l=1$）：$m=-1, 0, +1$（对应 $\\mathrm{p}_x, \\mathrm{p}_y, \\mathrm{p}_z$）",
      "$\\mathrm{d}$ 轨道（$l=2$）：$m=-2,-1,0,+1,+2$（5条简并轨道）"
    ],
    "confusable": [
      {
        "vsSymbol": "m（质量）",
        "vsId": "m-mass",
        "diff": "量子数 $m$（常记 $m_l$）无单位且取整数；热力学/溶液中的 $m$ 是质量（单位 $\\mathrm{g}$ 或 $\\mathrm{kg}$）。"
      }
    ],
    "signConvention": "可正、可负、可零，绝对值严格不超过 $l$（例如 $l=1$ 时绝不能取 $m=2$）。",
    "examExamples": [
      {
        "text": "d 亚层 $l=2$，故 $m \\in \\{-2,-1,0,+1,+2\\}$，共 5 个 d 轨道。",
        "source": "第 5 章 · 原子结构与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "conceptId": "5.1_c2",
        "label": "5.1 四个量子数 (n, l, m, $m_{s}"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "exerciseId": "5-1",
        "label": "习题 5-1"
      }
    ],
    "mnemonic": "m定取向简并数，负l到正l共2l加1；绝对值绝不超l。"
  },
  "qn-ms": {
    "englishName": "Spin Quantum Number",
    "definition": "描述电子自身两种相反自旋状态的量子数，仅有两个取值 $m_s = +\\frac{1}{2}$ 或 $-\\frac{1}{2}$。同一原子轨道内最多容纳两个自旋相反的电子（泡利不相容原理）。",
    "formulas": [
      {
        "label": "单轨道容量",
        "latex": "$m_s \\in \\left\\{+\\dfrac{1}{2},\\ -\\dfrac{1}{2}\\right\\}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数计算"
      }
    ],
    "unitConversion": "无量纲半整数（仅 $+1/2$ 与 $-1/2$）。",
    "typicalValues": [
      "同轨道两电子：$n, l, m$ 相同，但 $m_s$ 必须一正一负",
      "简并轨道分占（洪特规则）：优先分占不同轨道且 $m_s$ 相同（自旋平行）"
    ],
    "confusable": [
      {
        "vsSymbol": "m",
        "vsId": "qn-m",
        "diff": "前三个量子数 $(n,l,m)$ 确定一条原子轨道（波函数 $\\psi_{n,l,m}$），加上 $m_s$ 才确定一个电子的完整运动状态！"
      }
    ],
    "signConvention": "只能取 $+1/2$ 或 $-1/2$，取 $0$ 或 $\\pm 1$ 必错！",
    "examExamples": [
      {
        "text": "任一电子的运动状态由 $(n, l, m, m_s)$ 四个量子数唯一确定，$m_s = \\pm\\dfrac{1}{2}$。",
        "source": "第 5 章 · 原子结构与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "conceptId": "5.1_c2",
        "label": "5.1 四个量子数 (n, l, m, $m_{s}"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "exerciseId": "5-1",
        "label": "习题 5-1"
      }
    ],
    "mnemonic": "ms只取正负二分之一，一轨两电自旋反；前仨定轨四定电。"
  },
  "sigma-bond": {
    "englishName": "Sigma Bond",
    "definition": "两原子轨道沿核间连线方向“头碰头”同号重叠形成的共价键，电子云对键轴呈圆柱轴对称，可绕键轴自由旋转，重叠程度大、键能较强。",
    "formulas": [
      {
        "label": "VSEPR 价层电子对计数",
        "latex": "$\\text{VP} = n_{\\sigma} + \\text{孤对电子数}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "孤对电子与杂化速算"
      }
    ],
    "unitConversion": "键数无量纲（单键 = $1\\sigma$；双键 = $1\\sigma + 1\\pi$；叁键 = $1\\sigma + 2\\pi$）。",
    "typicalValues": [
      "任意两个成键原子之间**有且仅有 $1$ 条 $\\sigma$ 键**，其余多重键均为 $\\pi$ 键",
      "杂化轨道只用来形成 $\\sigma$ 键和容纳孤对电子，绝不形成 $\\pi$ 键！"
    ],
    "confusable": [
      {
        "vsSymbol": "π",
        "vsId": "pi-bond",
        "diff": "$\\sigma$ 键头碰头轴对称可自由旋转；$\\pi$ 键肩并肩镜面对称不能自由旋转且只能伴随 $\\sigma$ 键存在。"
      },
      {
        "vsSymbol": "σ屏",
        "vsId": "slater-sigma",
        "diff": "原子结构中的 $\\sigma$ 是斯莱特屏蔽常数（$Z^* = Z - \\sigma$），注意与共价 $\\sigma$ 键区分！"
      }
    ],
    "signConvention": "键数取非负整数；确定中心原子杂化类型时只计 $\\sigma$ 键与孤对电子，不计 $\\pi$ 键。",
    "examExamples": [
      {
        "text": "价层电子对数 = $\\sigma$ 键数 + 孤电子对数；有效核电荷 $Z^* = Z - \\sigma$。",
        "source": "第 5 章 · 原子结构与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.2",
        "conceptId": "5.2_c0",
        "label": "5.2 屏蔽效应、钻穿效应与能级交错"
      },
      {
        "chapterId": "ch5",
        "sectionId": "5.2",
        "conceptId": "5.2_c1",
        "label": "5.2 核外电子排布三原则与洪特规则特例"
      },
      {
        "chapterId": "ch5",
        "sectionId": "5.2",
        "conceptId": "5.2_c2",
        "label": "5.2 过渡金属阳离子失电子顺序与离子构型"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "exerciseId": "5-1",
        "label": "习题 5-1"
      }
    ],
    "mnemonic": "σ头碰头轴对称，单双叁键各一条；杂化只管σ和孤对。"
  },
  "pi-bond": {
    "englishName": "Pi Bond",
    "definition": "两原子未杂化的平行 $\\mathrm{p}$ 轨道垂直于核间连线“肩并肩”同号重叠形成的共价键，电子云分布在键轴上下两侧呈镜面对称，存在通过键轴的节面。",
    "formulas": [
      {
        "label": "多重键组成",
        "latex": "$\\text{双键}=1\\sigma+1\\pi,\\quad \\text{叁键}=1\\sigma+2\\pi$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "分子杂化与成键分析"
      }
    ],
    "unitConversion": "无量纲整数。",
    "typicalValues": [
      "$\\ce{C2H4}$（乙烯）：$1$ 条 $\\mathrm{C=C}$ 含 $1\\sigma + 1\\pi$，分子平面刚性不可旋转",
      "$\\ce{N2}$、$\\ce{C2H2}$：含 $1\\sigma + 2\\pi$（两条 $\\pi$ 键互相垂直）"
    ],
    "confusable": [
      {
        "vsSymbol": "σ",
        "vsId": "sigma-bond",
        "diff": "$\\pi$ 键不能单独存在，重叠程度小于 $\\sigma$ 键，化学性质更活泼易发生加成。"
      },
      {
        "vsSymbol": "Πₘⁿ",
        "vsId": "delocalized-pi",
        "diff": "多于两个原子共享平行 $\\mathrm{p}$ 轨道时形成离域大 $\\Pi_m^n$ 键（如苯环 $\\Pi_6^6$、$\\ce{CO3^2-}$ $\\Pi_4^6$）。"
      }
    ],
    "signConvention": "只由未参与杂化的 $\\mathrm{p}$（或 $\\mathrm{d}$）轨道形成，不计入杂化轨道总数。",
    "examExamples": [
      {
        "text": "乙烯 $\\ce{C2H4}$ 双键由 1 个 $\\sigma$ 键和 1 个 $\\pi$ 键构成，不可自由旋转。",
        "source": "第 5 章 · 原子结构与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "conceptId": "5.1_c0",
        "label": "5.1 波函数 ψ 与原子轨道"
      },
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "conceptId": "5.1_c1",
        "label": "5.1 电子云与概率密度 $|\\psi|^2$"
      },
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "conceptId": "5.1_c2",
        "label": "5.1 四个量子数 (n, l, m, $m_{s}"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "exerciseId": "5-1",
        "label": "习题 5-1"
      }
    ],
    "mnemonic": "π肩并肩镜对称，不能独存不能转；双键一π叁键俩。"
  },
  "z-star": {
    "englishName": "Effective Nuclear Charge",
    "definition": "多电子原子中，考虑其他电子的屏蔽作用后，某一电子实际感受到的净核电荷数 $Z^* = Z - \\sigma$。",
    "formulas": [
      {
        "label": "斯莱特屏蔽关系",
        "latex": "$Z^* = Z - \\sigma$",
        "calcExpr": "11 - 8.8",
        "calcLabel": "计算有效核电荷 Z*"
      }
    ],
    "unitConversion": "无量纲正实数（以元电荷 $e$ 为单位）。",
    "typicalValues": [
      "同周期从左到右，$Z$ 每次增 $1$ 而同层屏蔽仅增约 $0.35$，故 $Z^*$ 递增、原子半径递减、电离能总体递增",
      "对同一电子层，钻穿能力 $\\mathrm{ns > np > nd > nf}$，故 $\\sigma$ 递增、$Z^*$ 递减、能量 $E_{\\mathrm{ns}} < E_{\\mathrm{np}} < E_{\\mathrm{nd}}$"
    ],
    "confusable": [
      {
        "vsSymbol": "σ屏",
        "vsId": "slater-sigma",
        "diff": "$Z$ 是核电荷数（原子序数），$\\sigma$ 是屏蔽常数，二者之差才是有效核电荷 $Z^*$。"
      }
    ],
    "signConvention": "恒正且 $Z^* \\le Z$（仅氢原子单电子无屏蔽时 $Z^* = Z = 1$）。",
    "examExamples": [
      {
        "text": "同周期从左到右 $Z^*$ 增大，原子半径减小、电离能和电负性总体增大。",
        "source": "第 5 章 · 原子结构与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.2",
        "conceptId": "5.2_c0",
        "label": "5.2 屏蔽效应、钻穿效应与能级交错"
      },
      {
        "chapterId": "ch5",
        "sectionId": "5.2",
        "conceptId": "5.2_c1",
        "label": "5.2 核外电子排布三原则与洪特规则特例"
      },
      {
        "chapterId": "ch5",
        "sectionId": "5.2",
        "conceptId": "5.2_c2",
        "label": "5.2 过渡金属阳离子失电子顺序与离子构型"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "exerciseId": "5-1",
        "label": "习题 5-1"
      }
    ],
    "mnemonic": "实感核电Z减σ，同周期右移Z*升；钻穿越深屏蔽小，轨道能量越偏低。"
  },
  "psi": {
    "englishName": "Wave function",
    "definition": "薛定谔方程的合理解，描述微观电子的运动状态，每组确定的 $(n,l,m)$ 对应一条原子轨道 $\\psi_{n,l,m}$。",
    "formulas": [
      {
        "label": "波函数（原子轨道）核心关系式",
        "latex": "$\\psi$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "原子与分子结构计算"
      }
    ],
    "unitConversion": "标准/常用单位：m⁻³/²。长度常用 $1\\ \\mathrm{nm} = 10^3\\ \\mathrm{pm} = 10^{-9}\\ \\mathrm{m}$；能量 $1\\ \\mathrm{eV} = 1.602\\times 10^{-19}\\ \\mathrm{J} = 96.485\\ \\mathrm{kJ\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：m⁻³/²；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ψ²",
        "vsId": "psi-sq",
        "diff": "波函数 $\\psi$ 有正负号（相位）本身无直接几何概率意义；$|\\psi|^2$ 恒非负，才代表电子概率密度！"
      }
    ],
    "signConvention": "量子数 $n\\ge1$、$0\\le l\\le n-1$、$|m|\\le l$、$m_s=\\pm1/2$；束缚态电子能级取负值，电离能取正值。",
    "examExamples": [
      {
        "text": "波函数本身无直接几何意义，$\\psi$ 的正负号表示相位，成键需同号重叠。",
        "source": "第 5 章 · 原子结构与分子结构"
      },
      {
        "text": "1. 是非题（对的在括号内填“+”号，错的填“-”号）",
        "source": "教材课后习题 5-1"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "conceptId": "5.1_c0",
        "label": "5.1 波函数 ψ 与原子轨道"
      },
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "conceptId": "5.1_c1",
        "label": "5.1 电子云与概率密度 $|\\psi|^2$"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "exerciseId": "5-1",
        "label": "习题 5-1"
      }
    ],
    "mnemonic": "波函数（原子轨道）记作 $\\psi$，抓准单位与前提（原子结构与分子结构）。"
  },
  "psi-sq": {
    "englishName": "Probability density",
    "definition": "核外空间某点单位体积内电子出现的概率，用疏密不同的小黑点形象表示即为电子云。",
    "formulas": [
      {
        "label": "概率密度（电子云密度）核心关系式",
        "latex": "$|\\psi|^2$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "原子与分子结构计算"
      }
    ],
    "unitConversion": "标准/常用单位：m⁻³。长度常用 $1\\ \\mathrm{nm} = 10^3\\ \\mathrm{pm} = 10^{-9}\\ \\mathrm{m}$；能量 $1\\ \\mathrm{eV} = 1.602\\times 10^{-19}\\ \\mathrm{J} = 96.485\\ \\mathrm{kJ\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：m⁻³；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ψ",
        "vsId": "psi",
        "diff": "轨道成键需要波函数 $\\psi$ **同号重叠**，而电子云疏密看的是 $|\\psi|^2$。"
      }
    ],
    "signConvention": "量子数 $n\\ge1$、$0\\le l\\le n-1$、$|m|\\le l$、$m_s=\\pm1/2$；束缚态电子能级取负值，电离能取正值。",
    "examExamples": [
      {
        "text": "电子云等密度面通常取包含 90% 电子出现概率的界面图。",
        "source": "第 5 章 · 原子结构与分子结构"
      },
      {
        "text": "1. 是非题（对的在括号内填“+”号，错的填“-”号）",
        "source": "教材课后习题 5-1"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "conceptId": "5.1_c1",
        "label": "5.1 电子云与概率密度 $|\\psi|^2$"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "exerciseId": "5-1",
        "label": "习题 5-1"
      }
    ],
    "mnemonic": "概率密度（电子云密度）记作 $|\\psi|^2$，抓准单位与前提（原子结构与分子结构）。"
  },
  "lambda": {
    "englishName": "Wavelength",
    "definition": "电磁波或实物微粒德布罗意波的相邻同相点间距。",
    "formulas": [
      {
        "label": "光子能量与波长",
        "latex": "$E = h\\nu = \\dfrac{hc}{\\lambda}$",
        "calcTemplateId": "ch5_photon",
        "calcChapterId": "ch5",
        "calcLabel": "光子能量与波长换算"
      },
      {
        "label": "德布罗意物质波",
        "latex": "$\\lambda = \\dfrac{h}{mv}$",
        "calcTemplateId": "ch5_debroglie",
        "calcChapterId": "ch5",
        "calcLabel": "德布罗意波长计算"
      }
    ],
    "unitConversion": "标准/常用单位：m 或 nm（1 nm = 10⁻⁹ m）。长度常用 $1\\ \\mathrm{nm} = 10^3\\ \\mathrm{pm} = 10^{-9}\\ \\mathrm{m}$；能量 $1\\ \\mathrm{eV} = 1.602\\times 10^{-19}\\ \\mathrm{J} = 96.485\\ \\mathrm{kJ\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：m 或 nm（1 nm = 10⁻⁹ m）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 5 章 · 原子结构与分子结构）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "量子数 $n\\ge1$、$0\\le l\\le n-1$、$|m|\\le l$、$m_s=\\pm1/2$；束缚态电子能级取负值，电离能取正值。",
    "examExamples": [
      {
        "text": "德布罗意关系 $\\lambda = \\dfrac{h}{mv}$；布拉格方程 $2d\\sin\\theta = n\\lambda$。",
        "source": "第 5 章 · 原子结构与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "conceptId": "5.1_c0",
        "label": "5.1 波函数 ψ 与原子轨道"
      },
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "conceptId": "5.1_c1",
        "label": "5.1 电子云与概率密度 $|\\psi|^2$"
      },
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "conceptId": "5.1_c2",
        "label": "5.1 四个量子数 (n, l, m, $m_{s}"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "exerciseId": "5-1",
        "label": "习题 5-1"
      }
    ],
    "mnemonic": "波长记作 $\\lambda$，抓准单位与前提（原子结构与分子结构）。"
  },
  "nu-freq": {
    "englishName": "Frequency",
    "definition": "光波每秒振动的次数，与光速和波长满足 $c = \\lambda\\nu$。",
    "formulas": [
      {
        "label": "普朗克光子能量",
        "latex": "$E = h\\nu = \\dfrac{hc}{\\lambda}$",
        "calcTemplateId": "ch5_photon",
        "calcChapterId": "ch5",
        "calcLabel": "光子能量与频率换算"
      }
    ],
    "unitConversion": "标准/常用单位：Hz（s⁻¹）。长度常用 $1\\ \\mathrm{nm} = 10^3\\ \\mathrm{pm} = 10^{-9}\\ \\mathrm{m}$；能量 $1\\ \\mathrm{eV} = 1.602\\times 10^{-19}\\ \\mathrm{J} = 96.485\\ \\mathrm{kJ\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：Hz（s⁻¹）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 5 章 · 原子结构与分子结构）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "量子数 $n\\ge1$、$0\\le l\\le n-1$、$|m|\\le l$、$m_s=\\pm1/2$；束缚态电子能级取负值，电离能取正值。",
    "examExamples": [
      {
        "text": "普朗克光子能量公式：$E = h\\nu = \\dfrac{hc}{\\lambda}$。",
        "source": "第 5 章 · 原子结构与分子结构"
      },
      {
        "text": "判断下列叙述是否正确，正确的填“+”，错误的填“−”。",
        "source": "教材课后习题 1-1"
      }
    ],
    "chapters": [
      "ch1",
      "ch2",
      "ch3",
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c0",
        "label": "1.1 系统、环境与三类边界"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c1",
        "label": "1.1 状态函数 vs 途径函数"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c2",
        "label": "1.1 反应进度 ξ 与化学计量数 $\\nu_{\\m"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-1",
        "label": "习题 1-1"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-8",
        "label": "习题 1-8"
      }
    ],
    "mnemonic": "频率记作 $\\nu$，抓准单位与前提（原子结构与分子结构）。"
  },
  "mu-dipole": {
    "englishName": "Dipole moment",
    "definition": "衡量分子极性强弱的矢量，$\\mu = q\\cdot d$；$\\mu = 0$ 为非极性分子，$\\mu > 0$ 为极性分子。",
    "formulas": [
      {
        "label": "偶极矩核心关系式",
        "latex": "$\\ce{CO2}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "原子与分子结构计算"
      }
    ],
    "unitConversion": "标准/常用单位：C·m 或 D（德拜）。长度常用 $1\\ \\mathrm{nm} = 10^3\\ \\mathrm{pm} = 10^{-9}\\ \\mathrm{m}$；能量 $1\\ \\mathrm{eV} = 1.602\\times 10^{-19}\\ \\mathrm{J} = 96.485\\ \\mathrm{kJ\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：C·m 或 D（德拜）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 5 章 · 原子结构与分子结构）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "量子数 $n\\ge1$、$0\\le l\\le n-1$、$|m|\\le l$、$m_s=\\pm1/2$；束缚态电子能级取负值，电离能取正值。",
    "examExamples": [
      {
        "text": "$\\ce{CO2}$ 直线对称 $\\mu = 0$（非极性）；$\\ce{H2O}$ V 形不对称 $\\mu > 0$（极性）。",
        "source": "第 5 章 · 原子结构与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.3",
        "conceptId": "5.3_c0",
        "label": "5.3 键参数（键长、键角、键能）"
      },
      {
        "chapterId": "ch5",
        "sectionId": "5.3",
        "conceptId": "5.3_c1",
        "label": "5.3 极性键与极性分子的区分"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "exerciseId": "5-1",
        "label": "习题 5-1"
      }
    ],
    "mnemonic": "偶极矩记作 $\\mu$，抓准单位与前提（原子结构与分子结构）。"
  },
  "h-planck": {
    "englishName": "Planck constant",
    "definition": "量子力学基本常数，$h = 6.626\\times 10^{-34}\\;\\mathrm{J\\cdot s}$，连接微观能量与波粒二象性。",
    "formulas": [
      {
        "label": "普朗克方程与德布罗意波",
        "latex": "$E = h\\nu,\\quad \\lambda = \\dfrac{h}{p}$",
        "calcTemplateId": "ch5_photon",
        "calcChapterId": "ch5",
        "calcLabel": "光子能量计算"
      }
    ],
    "unitConversion": "标准/常用单位：J·s。长度常用 $1\\ \\mathrm{nm} = 10^3\\ \\mathrm{pm} = 10^{-9}\\ \\mathrm{m}$；能量 $1\\ \\mathrm{eV} = 1.602\\times 10^{-19}\\ \\mathrm{J} = 96.485\\ \\mathrm{kJ\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：J·s；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 5 章 · 原子结构与分子结构）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "量子数 $n\\ge1$、$0\\le l\\le n-1$、$|m|\\le l$、$m_s=\\pm1/2$；束缚态电子能级取负值，电离能取正值。",
    "examExamples": [
      {
        "text": "光子能量 $E = h\\nu$；海森堡测不准原理 $\\Delta x\\cdot\\Delta p_x \\ge \\dfrac{h}{4\\pi}$。",
        "source": "第 5 章 · 原子结构与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "conceptId": "5.1_c0",
        "label": "5.1 波函数 ψ 与原子轨道"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "exerciseId": "5-1",
        "label": "习题 5-1"
      }
    ],
    "mnemonic": "普朗克常数记作 $h$，抓准单位与前提（原子结构与分子结构）。"
  },
  "chi-en": {
    "englishName": "Electronegativity",
    "definition": "分子中原子吸引成键电子的能力，氟最大（$\\chi = 3.98$），两原子 $\\Delta\\chi > 1.7$ 倾向形成离子键。",
    "formulas": [
      {
        "label": "电负性核心关系式",
        "latex": "$\\chi$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "原子与分子结构计算"
      }
    ],
    "unitConversion": "标准/常用单位：无量纲（鲍林标度）。长度常用 $1\\ \\mathrm{nm} = 10^3\\ \\mathrm{pm} = 10^{-9}\\ \\mathrm{m}$；能量 $1\\ \\mathrm{eV} = 1.602\\times 10^{-19}\\ \\mathrm{J} = 96.485\\ \\mathrm{kJ\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：无量纲（鲍林标度）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 5 章 · 原子结构与分子结构）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "量子数 $n\\ge1$、$0\\le l\\le n-1$、$|m|\\le l$、$m_s=\\pm1/2$；束缚态电子能级取负值，电离能取正值。",
    "examExamples": [
      {
        "text": "同周期电负性 $\\chi$ 从左到右递增，同主族从上到下递减。",
        "source": "第 5 章 · 原子结构与分子结构"
      },
      {
        "text": "2. 下列各种含氢的化合物中含有氢键的是（　）",
        "source": "教材课后习题 5-2"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.6",
        "conceptId": "5.6_c1",
        "label": "5.6 氢键的形成条件与宏观效应"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.6",
        "exerciseId": "5-2",
        "label": "习题 5-2"
      }
    ],
    "mnemonic": "电负性记作 $\\chi$，抓准单位与前提（原子结构与分子结构）。"
  },
  "ie-energy": {
    "englishName": "First ionization energy",
    "definition": "气态基态原子失去 1 个电子成为 +1 价气态阳离子所需最低能量，半满/全满构型存在反常极大值。",
    "formulas": [
      {
        "label": "第一电离能核心关系式",
        "latex": "$I_1(\\mathrm{N}) > I_1(\\mathrm{O})$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "原子与分子结构计算"
      }
    ],
    "unitConversion": "标准/常用单位：kJ·mol⁻¹。长度常用 $1\\ \\mathrm{nm} = 10^3\\ \\mathrm{pm} = 10^{-9}\\ \\mathrm{m}$；能量 $1\\ \\mathrm{eV} = 1.602\\times 10^{-19}\\ \\mathrm{J} = 96.485\\ \\mathrm{kJ\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：kJ·mol⁻¹；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 5 章 · 原子结构与分子结构）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "量子数 $n\\ge1$、$0\\le l\\le n-1$、$|m|\\le l$、$m_s=\\pm1/2$；束缚态电子能级取负值，电离能取正值。",
    "examExamples": [
      {
        "text": "因 2p³ 半满稳定，第一电离能 $I_1(\\mathrm{N}) > I_1(\\mathrm{O})$。",
        "source": "第 5 章 · 原子结构与分子结构"
      },
      {
        "text": "9. 第二周期元素的第一电离能（数据参见图 5.11），为什么在 Be 和 B，以及 N 和 O 之间出现转折？为什么说电离能除了说明金属的活泼性之外，还可以说明元素呈现的氧化态？[提示：可参阅一般《无机化学》教材或参考书。]",
        "source": "教材课后习题 5-9"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.2",
        "conceptId": "5.2_c3",
        "label": "5.2 第一电离能周期性转折与逐级电离能突跃"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.2",
        "exerciseId": "5-9",
        "label": "习题 5-9"
      }
    ],
    "mnemonic": "第一电离能记作 $I_1$，抓准单位与前提（原子结构与分子结构）。"
  },
  "hyb-sp": {
    "englishName": "s p hybridization",
    "definition": "1 条 s 轨道与 1 条 p 轨道混杂形成 2 条等价杂化轨道，呈直线形分布，键角 $180^\\circ$。",
    "formulas": [
      {
        "label": "杂化与孤对电子速判",
        "latex": "$\\text{LP} = \\dfrac{V - X \\pm q}{2},\\quad \\mathrm{VP}=2\\Rightarrow \\mathrm{sp}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "杂化类型速算"
      }
    ],
    "unitConversion": "标准/常用单位：无量纲（键角 180°）。长度常用 $1\\ \\mathrm{nm} = 10^3\\ \\mathrm{pm} = 10^{-9}\\ \\mathrm{m}$；能量 $1\\ \\mathrm{eV} = 1.602\\times 10^{-19}\\ \\mathrm{J} = 96.485\\ \\mathrm{kJ\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：无量纲（键角 180°）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 5 章 · 原子结构与分子结构）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "量子数 $n\\ge1$、$0\\le l\\le n-1$、$|m|\\le l$、$m_s=\\pm1/2$；束缚态电子能级取负值，电离能取正值。",
    "examExamples": [
      {
        "text": "典型代表：$\\ce{BeCl2}$、$\\ce{CO2}$、乙炔 $\\ce{C2H2}$。",
        "source": "第 5 章 · 原子结构与分子结构"
      },
      {
        "text": "11. 试写出下列各化合物分子的空间构型，成键时中心原子的杂化轨道类型。<br>(1) $\\ce{SiH4}$　(2) $\\ce{H2S}$　(3) $\\ce{BCl3}$　(4) $\\ce{BeCl2}$　(5) $\\ce{PH3}$",
        "source": "教材课后习题 5-11"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.4",
        "conceptId": "5.4_c2",
        "label": "5.4 等性杂化与不等性杂化"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.3",
        "exerciseId": "5-11",
        "label": "习题 5-11"
      },
      {
        "chapterId": "ch5",
        "sectionId": "5.3",
        "exerciseId": "5-12",
        "label": "习题 5-12"
      }
    ],
    "mnemonic": "sp 杂化轨道记作 $\\mathrm{sp}$，抓准单位与前提（原子结构与分子结构）。"
  },
  "hyb-sp2": {
    "englishName": "s p two hybridization",
    "definition": "1 条 s 轨道与 2 条 p 轨道混杂形成 3 条等价杂化轨道，呈平面正三角形，键角 $120^\\circ$。",
    "formulas": [
      {
        "label": "杂化与孤对电子速判",
        "latex": "$\\mathrm{VP}=3\\Rightarrow \\mathrm{sp}^2\\;(120^\\circ)$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "杂化类型速算"
      }
    ],
    "unitConversion": "标准/常用单位：无量纲（键角 120°）。长度常用 $1\\ \\mathrm{nm} = 10^3\\ \\mathrm{pm} = 10^{-9}\\ \\mathrm{m}$；能量 $1\\ \\mathrm{eV} = 1.602\\times 10^{-19}\\ \\mathrm{J} = 96.485\\ \\mathrm{kJ\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：无量纲（键角 120°）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 5 章 · 原子结构与分子结构）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "量子数 $n\\ge1$、$0\\le l\\le n-1$、$|m|\\le l$、$m_s=\\pm1/2$；束缚态电子能级取负值，电离能取正值。",
    "examExamples": [
      {
        "text": "典型代表：$\\ce{BF3}$、$\\ce{SO3}$、$\\ce{C2H4}$；含 1 对孤对电子时如 $\\ce{SO2}$ 呈 V 形。",
        "source": "第 5 章 · 原子结构与分子结构"
      },
      {
        "text": "11. 试写出下列各化合物分子的空间构型，成键时中心原子的杂化轨道类型。<br>(1) $\\ce{SiH4}$　(2) $\\ce{H2S}$　(3) $\\ce{BCl3}$　(4) $\\ce{BeCl2}$　(5) $\\ce{PH3}$",
        "source": "教材课后习题 5-11"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.4",
        "conceptId": "5.4_c2",
        "label": "5.4 等性杂化与不等性杂化"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.3",
        "exerciseId": "5-11",
        "label": "习题 5-11"
      },
      {
        "chapterId": "ch5",
        "sectionId": "5.3",
        "exerciseId": "5-12",
        "label": "习题 5-12"
      }
    ],
    "mnemonic": "sp² 杂化轨道记作 $\\mathrm{sp}^2$，抓准单位与前提（原子结构与分子结构）。"
  },
  "hyb-sp3": {
    "englishName": "s p three hybridization",
    "definition": "1 条 s 轨道与 3 条 p 轨道混杂形成 4 条杂化轨道，等性杂化呈正四面体（$109.5^\\circ$）。",
    "formulas": [
      {
        "label": "杂化与孤对电子速判",
        "latex": "$\\mathrm{VP}=4\\Rightarrow \\mathrm{sp}^3\\;(109^\\circ 28')$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "杂化类型速算"
      }
    ],
    "unitConversion": "标准/常用单位：无量纲（键角 109°28′）。长度常用 $1\\ \\mathrm{nm} = 10^3\\ \\mathrm{pm} = 10^{-9}\\ \\mathrm{m}$；能量 $1\\ \\mathrm{eV} = 1.602\\times 10^{-19}\\ \\mathrm{J} = 96.485\\ \\mathrm{kJ\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：无量纲（键角 109°28′）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 5 章 · 原子结构与分子结构）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "量子数 $n\\ge1$、$0\\le l\\le n-1$、$|m|\\le l$、$m_s=\\pm1/2$；束缚态电子能级取负值，电离能取正值。",
    "examExamples": [
      {
        "text": "等性：$\\ce{CH4}$；不等性：$\\ce{NH3}$（三角锥 $107^\\circ$）、$\\ce{H2O}$（V 形 $104.5^\\circ$）。",
        "source": "第 5 章 · 原子结构与分子结构"
      },
      {
        "text": "11. 试写出下列各化合物分子的空间构型，成键时中心原子的杂化轨道类型。<br>(1) $\\ce{SiH4}$　(2) $\\ce{H2S}$　(3) $\\ce{BCl3}$　(4) $\\ce{BeCl2}$　(5) $\\ce{PH3}$",
        "source": "教材课后习题 5-11"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.4",
        "conceptId": "5.4_c2",
        "label": "5.4 等性杂化与不等性杂化"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.3",
        "exerciseId": "5-11",
        "label": "习题 5-11"
      },
      {
        "chapterId": "ch5",
        "sectionId": "5.3",
        "exerciseId": "5-12",
        "label": "习题 5-12"
      }
    ],
    "mnemonic": "sp³ 杂化轨道记作 $\\mathrm{sp}^3$，抓准单位与前提（原子结构与分子结构）。"
  },
  "hyb-sp3d": {
    "englishName": "s p three d hybridization",
    "definition": "1 条 s、3 条 p 与 1 条 d 轨道混杂形成 5 条杂化轨道，空间构型为三角双锥。",
    "formulas": [
      {
        "label": "杂化与孤对电子速判",
        "latex": "$\\mathrm{VP}=5\\Rightarrow \\mathrm{sp}^3\\mathrm{d}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "杂化类型速算"
      }
    ],
    "unitConversion": "标准/常用单位：无量纲（键角 90° / 120°）。长度常用 $1\\ \\mathrm{nm} = 10^3\\ \\mathrm{pm} = 10^{-9}\\ \\mathrm{m}$；能量 $1\\ \\mathrm{eV} = 1.602\\times 10^{-19}\\ \\mathrm{J} = 96.485\\ \\mathrm{kJ\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：无量纲（键角 90° / 120°）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 5 章 · 原子结构与分子结构）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "量子数 $n\\ge1$、$0\\le l\\le n-1$、$|m|\\le l$、$m_s=\\pm1/2$；束缚态电子能级取负值，电离能取正值。",
    "examExamples": [
      {
        "text": "典型代表：$\\ce{PCl5}$（赤道面键角 $120^\\circ$，轴向键角 $90^\\circ$）。",
        "source": "第 5 章 · 原子结构与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "conceptId": "5.1_c0",
        "label": "5.1 波函数 ψ 与原子轨道"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "exerciseId": "5-1",
        "label": "习题 5-1"
      }
    ],
    "mnemonic": "sp³d 杂化轨道记作 $\\mathrm{sp}^3\\mathrm{d}$，抓准单位与前提（原子结构与分子结构）。"
  },
  "hyb-sp3d2": {
    "englishName": "s p three d two hybridization",
    "definition": "1 条 s、3 条 p 与 2 条 d 轨道混杂形成 6 条杂化轨道，空间构型为正八面体。",
    "formulas": [
      {
        "label": "杂化与孤对电子速判",
        "latex": "$\\mathrm{VP}=6\\Rightarrow \\mathrm{sp}^3\\mathrm{d}^2\\;(90^\\circ)$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "杂化类型速算"
      }
    ],
    "unitConversion": "标准/常用单位：无量纲（键角 90° / 180°）。长度常用 $1\\ \\mathrm{nm} = 10^3\\ \\mathrm{pm} = 10^{-9}\\ \\mathrm{m}$；能量 $1\\ \\mathrm{eV} = 1.602\\times 10^{-19}\\ \\mathrm{J} = 96.485\\ \\mathrm{kJ\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：无量纲（键角 90° / 180°）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 5 章 · 原子结构与分子结构）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "量子数 $n\\ge1$、$0\\le l\\le n-1$、$|m|\\le l$、$m_s=\\pm1/2$；束缚态电子能级取负值，电离能取正值。",
    "examExamples": [
      {
        "text": "典型代表：$\\ce{SF6}$ 及外轨型八面体配合物如 $\\ce{[FeF6]^3-}$。",
        "source": "第 5 章 · 原子结构与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "conceptId": "5.1_c0",
        "label": "5.1 波函数 ψ 与原子轨道"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "exerciseId": "5-1",
        "label": "习题 5-1"
      }
    ],
    "mnemonic": "sp³d² 杂化轨道记作 $\\mathrm{sp}^3\\mathrm{d}^2$，抓准单位与前提（原子结构与分子结构）。"
  },
  "theta-bragg": {
    "englishName": "theta",
    "definition": "X 射线晶体衍射中入射射线与晶面的夹角（布拉格角）；作上标时某些教材用作标准态记号。",
    "formulas": [
      {
        "label": "布拉格 X 射线衍射方程",
        "latex": "$2d\\sin\\theta = n\\lambda$",
        "calcTemplateId": "ch5_bragg",
        "calcChapterId": "ch5",
        "calcLabel": "布拉格方程计算"
      }
    ],
    "unitConversion": "标准/常用单位：°（度）或 rad。长度常用 $1\\ \\mathrm{nm} = 10^3\\ \\mathrm{pm} = 10^{-9}\\ \\mathrm{m}$；能量 $1\\ \\mathrm{eV} = 1.602\\times 10^{-19}\\ \\mathrm{J} = 96.485\\ \\mathrm{kJ\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：°（度）或 rad；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 5 章 · 原子结构与分子结构）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "量子数 $n\\ge1$、$0\\le l\\le n-1$、$|m|\\le l$、$m_s=\\pm1/2$；束缚态电子能级取负值，电离能取正值。",
    "examExamples": [
      {
        "text": "布拉格方程：$2d\\sin\\theta = n\\lambda$。",
        "source": "第 5 章 · 原子结构与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "conceptId": "5.1_c1",
        "label": "5.1 电子云与概率密度 $|\\psi|^2$"
      },
      {
        "chapterId": "ch5",
        "sectionId": "5.5",
        "conceptId": "5.5_c0",
        "label": "5.5 四大基本晶体类型及其熔点规律"
      },
      {
        "chapterId": "ch5",
        "sectionId": "5.5",
        "conceptId": "5.5_c1",
        "label": "5.5 晶体结构测定（X 射线衍射）"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "exerciseId": "5-1",
        "label": "习题 5-1"
      }
    ],
    "mnemonic": "衍射角 / 键角记作 $\\theta$，抓准单位与前提（原子结构与分子结构）。"
  },
  "d-spacing": {
    "englishName": "Interplanar spacing",
    "definition": "晶体中相邻平行晶面之间的垂直距离（布拉格公式）；在偶极矩中表示正负电荷中心间距。",
    "formulas": [
      {
        "label": "布拉格方程",
        "latex": "$2d\\sin\\theta = n\\lambda$",
        "calcTemplateId": "ch5_bragg",
        "calcChapterId": "ch5",
        "calcLabel": "布拉格方程计算"
      }
    ],
    "unitConversion": "标准/常用单位：pm 或 nm。长度常用 $1\\ \\mathrm{nm} = 10^3\\ \\mathrm{pm} = 10^{-9}\\ \\mathrm{m}$；能量 $1\\ \\mathrm{eV} = 1.602\\times 10^{-19}\\ \\mathrm{J} = 96.485\\ \\mathrm{kJ\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：pm 或 nm；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 5 章 · 原子结构与分子结构）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "量子数 $n\\ge1$、$0\\le l\\le n-1$、$|m|\\le l$、$m_s=\\pm1/2$；束缚态电子能级取负值，电离能取正值。",
    "examExamples": [
      {
        "text": "布拉格衍射公式：$2d\\sin\\theta = n\\lambda$。",
        "source": "第 5 章 · 原子结构与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "conceptId": "5.1_c0",
        "label": "5.1 波函数 ψ 与原子轨道"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "exerciseId": "5-1",
        "label": "习题 5-1"
      }
    ],
    "mnemonic": "晶面间距 / 核间距记作 $d$，抓准单位与前提（原子结构与分子结构）。"
  },
  "delocalized-pi": {
    "englishName": "Delocalized pi bond",
    "definition": "下标 $m$ 为参与共轭的原子数，上标 $n$ 为共享的 $\\pi$ 电子总数，使分子键长平均化且更稳定。",
    "formulas": [
      {
        "label": "离域大 π 键核心关系式",
        "latex": "$\\Pi_6^6$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "原子与分子结构计算"
      }
    ],
    "unitConversion": "标准/常用单位：无量纲。长度常用 $1\\ \\mathrm{nm} = 10^3\\ \\mathrm{pm} = 10^{-9}\\ \\mathrm{m}$；能量 $1\\ \\mathrm{eV} = 1.602\\times 10^{-19}\\ \\mathrm{J} = 96.485\\ \\mathrm{kJ\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：无量纲；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 5 章 · 原子结构与分子结构）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "量子数 $n\\ge1$、$0\\le l\\le n-1$、$|m|\\le l$、$m_s=\\pm1/2$；束缚态电子能级取负值，电离能取正值。",
    "examExamples": [
      {
        "text": "苯环具 $\\Pi_6^6$ 离域大 $\\pi$ 键；$\\ce{CO3^2-}$、$\\ce{NO3-}$ 具 $\\Pi_4^6$；$\\ce{O3}$、$\\ce{SO2}$ 具 $\\Pi_3^4$。",
        "source": "第 5 章 · 原子结构与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "conceptId": "5.1_c0",
        "label": "5.1 波函数 ψ 与原子轨道"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "exerciseId": "5-1",
        "label": "习题 5-1"
      }
    ],
    "mnemonic": "离域大 π 键记作 $\\Pi_m^n$，抓准单位与前提（原子结构与分子结构）。"
  },
  "r-ion": {
    "englishName": "Ionic radii",
    "definition": "离子晶体中正、负离子的有效半径，半径比 $r_+/r_-$ 决定离子晶体的配位数与晶格类型。",
    "formulas": [
      {
        "label": "正负离子半径核心关系式",
        "latex": "$0.414 \\le r_+/r_- < 0.732$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "原子与分子结构计算"
      }
    ],
    "unitConversion": "标准/常用单位：pm（皮米，10⁻¹² m）。长度常用 $1\\ \\mathrm{nm} = 10^3\\ \\mathrm{pm} = 10^{-9}\\ \\mathrm{m}$；能量 $1\\ \\mathrm{eV} = 1.602\\times 10^{-19}\\ \\mathrm{J} = 96.485\\ \\mathrm{kJ\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：pm（皮米，10⁻¹² m）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 5 章 · 原子结构与分子结构）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "量子数 $n\\ge1$、$0\\le l\\le n-1$、$|m|\\le l$、$m_s=\\pm1/2$；束缚态电子能级取负值，电离能取正值。",
    "examExamples": [
      {
        "text": "NaCl 型配位数为 6，对应半径比 $0.414 \\le r_+/r_- < 0.732$。",
        "source": "第 5 章 · 原子结构与分子结构"
      },
      {
        "text": "16. 判断下列各组中两种物质的熔点高低。<br>(1) NaF、$\\ce{MgO}$　(2) BaO、$\\ce{CaO}$　(3) SiC、$\\ce{SiCl4}$　(4) $\\ce{NH3}$、$\\ce{PH3}$",
        "source": "教材课后习题 5-16"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.6",
        "conceptId": "5.6_c2",
        "label": "5.6 离子间作用与晶格能（玻恩—朗德估算规律）"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.5",
        "exerciseId": "5-16",
        "label": "习题 5-16"
      }
    ],
    "mnemonic": "正负离子半径记作 $r_+,\\;r_-$，抓准单位与前提（原子结构与分子结构）。"
  },
  "c-conc": {
    "englishName": "Molar concentration",
    "definition": "单位体积溶液中所含溶质 B 的物质的量：$c_{\\mathrm{B}} = n_{\\mathrm{B}} / V$。",
    "formulas": [
      {
        "label": "物质的量浓度核心关系式",
        "latex": "$\\Pi = cRT$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "水溶液与酸碱计算"
      }
    ],
    "unitConversion": "标准/常用单位：mol·L⁻¹（或 mol·dm⁻³）。$1\\ \\mathrm{L} = 1000\\ \\mathrm{mL}$；稀水溶液近似 $\\rho \\approx 1.0\\ \\mathrm{g\\cdot mL^{-1}}$，故 $c \\approx b$；$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：mol·L⁻¹（或 mol·dm⁻³）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "b",
        "vsId": "b-molality",
        "diff": "$c$ 分母是**溶液体积（L）**，受温度热胀冷缩影响；$b$ 分母是**溶剂质量（kg）**，不受温度影响。"
      },
      {
        "vsSymbol": "c（光速）",
        "vsId": "c-light",
        "diff": "溶液章节 $c$ 表物质的量浓度，量子力学章节 $c = 2.998\\times 10^8\\ \\mathrm{m\\cdot s^{-1}}$ 表真空光速。"
      }
    ],
    "signConvention": "浓度与依数性变化幅度均为正值；注意 $\\Delta T_{\\mathrm{f}} = T_{\\mathrm{f}}^* - T_{\\mathrm{f}} > 0$（凝固点降低），$\\Delta T_{\\mathrm{b}} = T_{\\mathrm{b}} - T_{\\mathrm{b}}^* > 0$（沸点升高）。",
    "examExamples": [
      {
        "text": "渗透压范特霍夫公式：$\\Pi = cRT$；缓冲比 $\\mathrm{pH} = \\mathrm{p}K_{\\mathrm{a}}^{\\ominus} + \\lg(c_{\\text{碱}}/c_{\\text{酸}})$。",
        "source": "第 3 章 · 水溶液中的平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c0",
        "label": "3.1 稀溶液的依数性（四效应）"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c1",
        "label": "3.1 电解质溶液的粒子数校正与离子氛"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c2",
        "label": "3.1 反渗透与表面活性剂胶束"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "exerciseId": "3-1",
        "label": "习题 3-1"
      }
    ],
    "mnemonic": "物质的量浓度记作 $c$，抓准单位与前提（水溶液中的平衡）。"
  },
  "b-molality": {
    "englishName": "Molality",
    "definition": "每 1 kg 溶剂中所含溶质的物质的量，不随温度变化，专用于沸点升高与凝固点降低计算。",
    "formulas": [
      {
        "label": "质量摩尔浓度核心关系式",
        "latex": "$\\Delta T_{\\mathrm{f}} = K_{\\mathrm{f}}\\cdot b_{\\mathrm{B}}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "水溶液与酸碱计算"
      }
    ],
    "unitConversion": "标准/常用单位：mol·kg⁻¹。$1\\ \\mathrm{L} = 1000\\ \\mathrm{mL}$；稀水溶液近似 $\\rho \\approx 1.0\\ \\mathrm{g\\cdot mL^{-1}}$，故 $c \\approx b$；$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：mol·kg⁻¹；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "c",
        "vsId": "c-conc",
        "diff": "凝固点降低 $\\Delta T_{\\mathrm{f}} = K_{\\mathrm{f}}b$ 与沸点升高必须用质量摩尔浓度 $b$，渗透压 $\\Pi=cRT$ 用物质的量浓度 $c$。"
      }
    ],
    "signConvention": "浓度与依数性变化幅度均为正值；注意 $\\Delta T_{\\mathrm{f}} = T_{\\mathrm{f}}^* - T_{\\mathrm{f}} > 0$（凝固点降低），$\\Delta T_{\\mathrm{b}} = T_{\\mathrm{b}} - T_{\\mathrm{b}}^* > 0$（沸点升高）。",
    "examExamples": [
      {
        "text": "稀溶液依数性：$\\Delta T_{\\mathrm{f}} = K_{\\mathrm{f}}\\cdot b_{\\mathrm{B}}$，$\\Delta T_{\\mathrm{b}} = K_{\\mathrm{b}}\\cdot b_{\\mathrm{B}}$。",
        "source": "第 3 章 · 水溶液中的平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c0",
        "label": "3.1 稀溶液的依数性（四效应）"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c1",
        "label": "3.1 电解质溶液的粒子数校正与离子氛"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c2",
        "label": "3.1 反渗透与表面活性剂胶束"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "exerciseId": "3-4",
        "label": "习题 3-4"
      }
    ],
    "mnemonic": "质量摩尔浓度记作 $b$，抓准单位与前提（水溶液中的平衡）。"
  },
  "x-molefrac": {
    "englishName": "Mole fraction",
    "definition": "某组分物质的量占混合物总物质的量之比，$\\sum x_i = 1$；拉乌尔定律核心变量。",
    "formulas": [
      {
        "label": "摩尔分数核心关系式",
        "latex": "$\\Delta p = p^*\\cdot x_{\\mathrm{B}}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "水溶液与酸碱计算"
      }
    ],
    "unitConversion": "标准/常用单位：无量纲（0 ~ 1）。$1\\ \\mathrm{L} = 1000\\ \\mathrm{mL}$；稀水溶液近似 $\\rho \\approx 1.0\\ \\mathrm{g\\cdot mL^{-1}}$，故 $c \\approx b$；$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：无量纲（0 ~ 1）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "注意结合所在章节（第 3 章 · 水溶液中的平衡）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "浓度与依数性变化幅度均为正值；注意 $\\Delta T_{\\mathrm{f}} = T_{\\mathrm{f}}^* - T_{\\mathrm{f}} > 0$（凝固点降低），$\\Delta T_{\\mathrm{b}} = T_{\\mathrm{b}} - T_{\\mathrm{b}}^* > 0$（沸点升高）。",
    "examExamples": [
      {
        "text": "拉乌尔定律：$\\Delta p = p^*\\cdot x_{\\mathrm{B}}$（难挥发非电解质稀溶液）。",
        "source": "第 3 章 · 水溶液中的平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c0",
        "label": "3.1 稀溶液的依数性（四效应）"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c1",
        "label": "3.1 电解质溶液的粒子数校正与离子氛"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c2",
        "label": "3.1 反渗透与表面活性剂胶束"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "exerciseId": "3-1",
        "label": "习题 3-1"
      }
    ],
    "mnemonic": "摩尔分数记作 $x$，抓准单位与前提（水溶液中的平衡）。"
  },
  "pi-osmotic": {
    "englishName": "Osmotic Pressure",
    "definition": "为阻止纯溶剂通过半透膜向溶液渗透而在溶液液面上施加的最小额外压力，属于稀溶液四大依数性之一，常用于测定高分子（如蛋白质）的摩尔质量。",
    "formulas": [
      {
        "label": "范特霍夫渗透压公式",
        "latex": "$\\Pi = cRT = \\dfrac{m_{\\mathrm{B}}RT}{M_{\\mathrm{B}}V}$",
        "calcTemplateId": "ch3_osmotic",
        "calcChapterId": "ch3",
        "calcLabel": "稀溶液渗透压计算"
      },
      {
        "label": "电解质稀溶液校正",
        "latex": "$\\Pi = i c R T$",
        "calcTemplateId": "ch3_osmotic",
        "calcChapterId": "ch3",
        "calcLabel": "电解质渗透压计算"
      }
    ],
    "unitConversion": "当 $c$ 用 $\\mathrm{mol\\cdot L^{-1}}$、$R=8.314\\ \\mathrm{kPa\\cdot L\\cdot mol^{-1}\\cdot K^{-1}}$ 时，$\\Pi$ 单位为 $\\mathrm{kPa}$；$1\\ \\mathrm{kPa} = 1000\\ \\mathrm{Pa}$，$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "37 °C 人体血浆等渗压：$\\Pi \\approx 770\\ \\mathrm{kPa}$（对应 $0.9\\%$ 生理盐水或 $5\\%$ 葡萄糖溶液）",
      "同浓度 $0.1\\ \\mathrm{mol\\cdot L^{-1}}$ 渗透压排序：$\\ce{AlCl3}(i\\approx4) > \\ce{CaCl2}(3) > \\ce{NaCl}(2) > \\ce{C6H12O6}(1)$"
    ],
    "confusable": [
      {
        "vsSymbol": "π",
        "vsId": "pi-bond",
        "diff": "大写 $\\Pi$ 是渗透压（或离域大 $\\Pi$ 键），小写 $\\pi$ 是圆周率或肩并肩 $\\pi$ 键！"
      },
      {
        "vsSymbol": "ΔTf",
        "vsId": "delta-tf",
        "diff": "渗透压公式用的是物质的量浓度 $c$（$\\mathrm{mol\\cdot L^{-1}}$），而 $\\Delta T_{\\mathrm{f}}/\\Delta T_{\\mathrm{b}}$ 用的是质量摩尔浓度 $b$（$\\mathrm{mol\\cdot kg^{-1}}$）！"
      }
    ],
    "signConvention": "恒正；水分子总是自发从低渗（稀）溶液向高渗（浓）溶液渗透。",
    "examExamples": [
      {
        "text": "范特霍夫渗透压公式：$\\Pi = cRT = \\dfrac{m}{MV}RT$。",
        "source": "第 3 章 · 水溶液中的平衡"
      },
      {
        "text": "选择题（将正确答案的标号填入括号内）",
        "source": "教材课后习题 3-2"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c0",
        "label": "3.1 稀溶液的依数性（四效应）"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c1",
        "label": "3.1 电解质溶液的粒子数校正与离子氛"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c2",
        "label": "3.1 反渗透与表面活性剂胶束"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "exerciseId": "3-2",
        "label": "习题 3-2"
      }
    ],
    "mnemonic": "渗透压用大Π记，icRT莫忘i；红细胞高渗皱缩，低渗胀破溶血。"
  },
  "ph": {
    "englishName": "Potential of Hydrogen (pH)",
    "definition": "水溶液中氢离子相对浓度的负常用对数，$\\mathrm{pH} = -\\lg\\{c(\\ce{H+})/c^{\\ominus}\\}$，用于便捷表征溶液的酸碱性强弱。",
    "formulas": [
      {
        "label": "强酸/一元弱酸 pH",
        "latex": "$\\mathrm{pH} = -\\lg c(\\ce{H+})$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "酸溶液 pH 计算"
      },
      {
        "label": "缓冲溶液亨德森方程",
        "latex": "$\\mathrm{pH} = \\mathrm{p}K_{\\mathrm{a}}^{\\ominus} + \\lg\\dfrac{c(\\text{碱})}{c(\\text{酸})}$",
        "calcTemplateId": "ch3_buffer",
        "calcChapterId": "ch3",
        "calcLabel": "缓冲溶液 pH 计算"
      },
      {
        "label": "25 °C 酸碱互补",
        "latex": "$\\mathrm{pH} + \\mathrm{pOH} = 14.00$",
        "calcTemplateId": "ch3_ph_base",
        "calcChapterId": "ch3",
        "calcLabel": "碱溶液 pH 计算"
      }
    ],
    "unitConversion": "无量纲。$\\mathrm{pH}$ 每减少 $1$ 个单位，$c(\\ce{H+})$ 增大 $10$ 倍；有效数字只看小数点后的位数！",
    "typicalValues": [
      "25 °C 纯水（中性）：$\\mathrm{pH} = 7.00$；100 °C 纯水（中性）：$\\mathrm{pH} \\approx 6.14$",
      "$0.01\\ \\mathrm{mol\\cdot L^{-1}}$ $\\ce{HCl}$：$\\mathrm{pH} = 2.00$",
      "人体血液缓冲体系：$\\mathrm{pH} = 7.35 \\sim 7.45$"
    ],
    "confusable": [
      {
        "vsSymbol": "pOH",
        "vsId": "poh",
        "diff": "$\\mathrm{pOH} = -\\lg c(\\ce{OH-})$；碱溶液先算 $\\mathrm{pOH}$ 再用 $14 - \\mathrm{pOH}$ 得 $\\mathrm{pH}$。"
      },
      {
        "vsSymbol": "pKa",
        "vsId": "pka",
        "diff": "$\\mathrm{p}K_{\\mathrm{a}}$ 是弱酸本身的常数，仅随温度变；$\\mathrm{pH}$ 随溶液浓度和配比变化。"
      }
    ],
    "signConvention": "25 °C 下 $\\mathrm{pH} < 7$ 酸性，$=7$ 中性，$>7$ 碱性；极浓强酸（$c > 1\\ \\mathrm{mol\\cdot L^{-1}}$）可出现负 $\\mathrm{pH}$。注意高温下中性点并非 7！",
    "examExamples": [
      {
        "text": "$0.01\\;\\mathrm{mol\\cdot L^{-1}}$ 强酸溶液 $\\mathrm{pH} = -\\lg(0.01) = 2.00$。",
        "source": "第 3 章 · 水溶液中的平衡"
      },
      {
        "text": "是非题（对的在括号内填“+”号，错的填“−”号）",
        "source": "教材课后习题 3-1"
      }
    ],
    "chapters": [
      "ch2",
      "ch3",
      "ch4"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.4",
        "conceptId": "2.4_c0",
        "label": "2.4 三大全球性大气环境问题"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "conceptId": "3.2_c0",
        "label": "3.2 酸碱质子理论与共轭酸碱对"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "conceptId": "3.2_c1",
        "label": "3.2 一元弱酸/弱碱解离平衡与最简式判据"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-3",
        "label": "习题 2-3"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "exerciseId": "3-1",
        "label": "习题 3-1"
      }
    ],
    "mnemonic": "负对氢浓度，小1浓十倍；酸碱有效数，只数小数位。"
  },
  "poh": {
    "englishName": "p O H",
    "definition": "$\\mathrm{pOH} = -\\lg\\left([\\ce{OH-}]/c^{\\ominus}\\right)$，25 °C 水溶液中满足 $\\mathrm{pH} + \\mathrm{pOH} = 14$。",
    "formulas": [
      {
        "label": "碱溶液 pH 换算",
        "latex": "$\\mathrm{pOH} = -\\lg c(\\ce{OH-}),\\quad \\mathrm{pH} = 14 - \\mathrm{pOH}$",
        "calcTemplateId": "ch3_ph_base",
        "calcChapterId": "ch3",
        "calcLabel": "强碱/弱碱 pH 计算"
      }
    ],
    "unitConversion": "标准/常用单位：无量纲。$1\\ \\mathrm{L} = 1000\\ \\mathrm{mL}$；稀水溶液近似 $\\rho \\approx 1.0\\ \\mathrm{g\\cdot mL^{-1}}$，故 $c \\approx b$；$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：无量纲；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "注意结合所在章节（第 3 章 · 水溶液中的平衡）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "浓度与依数性变化幅度均为正值；注意 $\\Delta T_{\\mathrm{f}} = T_{\\mathrm{f}}^* - T_{\\mathrm{f}} > 0$（凝固点降低），$\\Delta T_{\\mathrm{b}} = T_{\\mathrm{b}} - T_{\\mathrm{b}}^* > 0$（沸点升高）。",
    "examExamples": [
      {
        "text": "一元弱碱先求 $[\\ce{OH-}] = \\sqrt{cK_{\\mathrm{b}}^{\\ominus}}$ 得 $\\mathrm{pOH}$，再用 $14 - \\mathrm{pOH}$ 得 $\\mathrm{pH}$。",
        "source": "第 3 章 · 水溶液中的平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c0",
        "label": "3.1 稀溶液的依数性（四效应）"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "exerciseId": "3-15",
        "label": "习题 3-15"
      }
    ],
    "mnemonic": "氢氧根离子浓度负对数记作 $\\mathrm{pOH}$，抓准单位与前提（水溶液中的平衡）。"
  },
  "delta-tf": {
    "englishName": "Freezing point depression",
    "definition": "纯溶剂凝固点减去稀溶液凝固点之差（取正值），与溶质总粒子质量摩尔浓度成正比。",
    "formulas": [
      {
        "label": "稀溶液凝固点降低",
        "latex": "$\\Delta T_{\\mathrm{f}} = K_{\\mathrm{f}} \\cdot b_{\\mathrm{B}}$",
        "calcTemplateId": "ch3_colligative",
        "calcChapterId": "ch3",
        "calcLabel": "凝固点降低/沸点升高"
      }
    ],
    "unitConversion": "标准/常用单位：K 或 °C。$1\\ \\mathrm{L} = 1000\\ \\mathrm{mL}$；稀水溶液近似 $\\rho \\approx 1.0\\ \\mathrm{g\\cdot mL^{-1}}$，故 $c \\approx b$；$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：K 或 °C；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "注意结合所在章节（第 3 章 · 水溶液中的平衡）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "浓度与依数性变化幅度均为正值；注意 $\\Delta T_{\\mathrm{f}} = T_{\\mathrm{f}}^* - T_{\\mathrm{f}} > 0$（凝固点降低），$\\Delta T_{\\mathrm{b}} = T_{\\mathrm{b}} - T_{\\mathrm{b}}^* > 0$（沸点升高）。",
    "examExamples": [
      {
        "text": "$\\Delta T_{\\mathrm{f}} = T_{\\mathrm{f}}^* - T_{\\mathrm{f}} = K_{\\mathrm{f}}\\cdot b_{\\mathrm{B}}$。",
        "source": "第 3 章 · 水溶液中的平衡"
      },
      {
        "text": "对极稀的同浓度溶液来说，$\\ce{MgSO4}$ 的摩尔电导率差不多是 $\\ce{NaCl}$ 摩尔电导率的两倍。而凝固点降低却大致相同，试解释之。",
        "source": "教材课后习题 3-5"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c0",
        "label": "3.1 稀溶液的依数性（四效应）"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c1",
        "label": "3.1 电解质溶液的粒子数校正与离子氛"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c2",
        "label": "3.1 反渗透与表面活性剂胶束"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "exerciseId": "3-4",
        "label": "习题 3-4"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "exerciseId": "3-5",
        "label": "习题 3-5"
      }
    ],
    "mnemonic": "凝固点降低值记作 $\\Delta T_{\\mathrm{f}}$，抓准单位与前提（水溶液中的平衡）。"
  },
  "delta-tb": {
    "englishName": "Boiling point elevation",
    "definition": "难挥发溶质稀溶液的沸点高于纯溶剂沸点的数值。",
    "formulas": [
      {
        "label": "稀溶液沸点升高",
        "latex": "$\\Delta T_{\\mathrm{b}} = K_{\\mathrm{b}} \\cdot b_{\\mathrm{B}}$",
        "calcTemplateId": "ch3_colligative",
        "calcChapterId": "ch3",
        "calcLabel": "沸点升高计算"
      }
    ],
    "unitConversion": "标准/常用单位：K 或 °C。$1\\ \\mathrm{L} = 1000\\ \\mathrm{mL}$；稀水溶液近似 $\\rho \\approx 1.0\\ \\mathrm{g\\cdot mL^{-1}}$，故 $c \\approx b$；$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：K 或 °C；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "注意结合所在章节（第 3 章 · 水溶液中的平衡）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "浓度与依数性变化幅度均为正值；注意 $\\Delta T_{\\mathrm{f}} = T_{\\mathrm{f}}^* - T_{\\mathrm{f}} > 0$（凝固点降低），$\\Delta T_{\\mathrm{b}} = T_{\\mathrm{b}} - T_{\\mathrm{b}}^* > 0$（沸点升高）。",
    "examExamples": [
      {
        "text": "$\\Delta T_{\\mathrm{b}} = T_{\\mathrm{b}} - T_{\\mathrm{b}}^* = K_{\\mathrm{b}}\\cdot b_{\\mathrm{B}}$。",
        "source": "第 3 章 · 水溶液中的平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c0",
        "label": "3.1 稀溶液的依数性（四效应）"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c1",
        "label": "3.1 电解质溶液的粒子数校正与离子氛"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c2",
        "label": "3.1 反渗透与表面活性剂胶束"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "exerciseId": "3-6",
        "label": "习题 3-6"
      }
    ],
    "mnemonic": "沸点升高值记作 $\\Delta T_{\\mathrm{b}}$，抓准单位与前提（水溶液中的平衡）。"
  },
  "kf-cryo": {
    "englishName": "Cryoscopic constant",
    "definition": "仅由溶剂本性决定的依数性常数，水的 $K_{\\mathrm{f}} = 1.86\\;\\mathrm{K\\cdot kg\\cdot mol^{-1}}$。",
    "formulas": [
      {
        "label": "凝固点降低公式",
        "latex": "$\\Delta T_{\\mathrm{f}} = K_{\\mathrm{f}} \\cdot b_{\\mathrm{B}}$",
        "calcTemplateId": "ch3_colligative",
        "calcChapterId": "ch3",
        "calcLabel": "依数性计算"
      }
    ],
    "unitConversion": "标准/常用单位：K·kg·mol⁻¹。$1\\ \\mathrm{L} = 1000\\ \\mathrm{mL}$；稀水溶液近似 $\\rho \\approx 1.0\\ \\mathrm{g\\cdot mL^{-1}}$，故 $c \\approx b$；$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：K·kg·mol⁻¹；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "Kf⊖",
        "vsId": "kf-complex",
        "diff": "凝固点降低常数 $K_{\\mathrm{f}}$（水为 $1.86\\ \\mathrm{K\\cdot kg\\cdot mol^{-1}}$）仅取决于溶剂，不同于配合物稳定常数 $K_{\\mathrm{f}}^{\\ominus}$。"
      }
    ],
    "signConvention": "浓度与依数性变化幅度均为正值；注意 $\\Delta T_{\\mathrm{f}} = T_{\\mathrm{f}}^* - T_{\\mathrm{f}} > 0$（凝固点降低），$\\Delta T_{\\mathrm{b}} = T_{\\mathrm{b}} - T_{\\mathrm{b}}^* > 0$（沸点升高）。",
    "examExamples": [
      {
        "text": "防冻液降温计算：$\\Delta T_{\\mathrm{f}} = K_{\\mathrm{f}} b_{\\mathrm{B}}$。",
        "source": "第 3 章 · 水溶液中的平衡"
      },
      {
        "text": "选择题（将正确答案的标号填入括号内）",
        "source": "教材课后习题 3-2"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c0",
        "label": "3.1 稀溶液的依数性（四效应）"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c1",
        "label": "3.1 电解质溶液的粒子数校正与离子氛"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c2",
        "label": "3.1 反渗透与表面活性剂胶束"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "exerciseId": "3-2",
        "label": "习题 3-2"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "exerciseId": "3-4",
        "label": "习题 3-4"
      }
    ],
    "mnemonic": "摩尔凝固点降低常数记作 $K_{\\mathrm{f}}$，抓准单位与前提（水溶液中的平衡）。"
  },
  "kb-ebull": {
    "englishName": "Ebullioscopic constant",
    "definition": "仅由溶剂本性决定的依数性常数，水的 $K_{\\mathrm{b}} = 0.512\\;\\mathrm{K\\cdot kg\\cdot mol^{-1}}$（注意与弱碱 $K_{\\mathrm{b}}^{\\ominus}$ 区分）。",
    "formulas": [
      {
        "label": "沸点升高公式",
        "latex": "$\\Delta T_{\\mathrm{b}} = K_{\\mathrm{b}} \\cdot b_{\\mathrm{B}}$",
        "calcTemplateId": "ch3_colligative",
        "calcChapterId": "ch3",
        "calcLabel": "依数性计算"
      }
    ],
    "unitConversion": "标准/常用单位：K·kg·mol⁻¹。$1\\ \\mathrm{L} = 1000\\ \\mathrm{mL}$；稀水溶液近似 $\\rho \\approx 1.0\\ \\mathrm{g\\cdot mL^{-1}}$，故 $c \\approx b$；$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：K·kg·mol⁻¹；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "Kb",
        "vsId": "kb",
        "diff": "依数性 $K_{\\mathrm{b}}$ 仅取决于溶剂（水为 $0.512\\ \\mathrm{K\\cdot kg\\cdot mol^{-1}}$），切勿与弱碱解离常数 $K_{\\mathrm{b}}^{\\ominus}$ 混淆！"
      }
    ],
    "signConvention": "浓度与依数性变化幅度均为正值；注意 $\\Delta T_{\\mathrm{f}} = T_{\\mathrm{f}}^* - T_{\\mathrm{f}} > 0$（凝固点降低），$\\Delta T_{\\mathrm{b}} = T_{\\mathrm{b}} - T_{\\mathrm{b}}^* > 0$（沸点升高）。",
    "examExamples": [
      {
        "text": "稀水溶液沸点升高：$\\Delta T_{\\mathrm{b}} = 0.512\\times b_{\\mathrm{B}}$。",
        "source": "第 3 章 · 水溶液中的平衡"
      },
      {
        "text": "是非题（对的在括号内填“+”号，错的填“−”号）",
        "source": "教材课后习题 3-1"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c0",
        "label": "3.1 稀溶液的依数性（四效应）"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c1",
        "label": "3.1 电解质溶液的粒子数校正与离子氛"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c2",
        "label": "3.1 反渗透与表面活性剂胶束"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "exerciseId": "3-1",
        "label": "习题 3-1"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "exerciseId": "3-2",
        "label": "习题 3-2"
      }
    ],
    "mnemonic": "摩尔沸点升高常数记作 $K_{\\mathrm{b}}$，抓准单位与前提（水溶液中的平衡）。"
  },
  "delta-p": {
    "englishName": "Vapor pressure lowering",
    "definition": "难挥发溶质稀溶液蒸气压低于纯溶剂饱和蒸气压的差值。",
    "formulas": [
      {
        "label": "蒸气压下降值核心关系式",
        "latex": "$\\Delta p = p^* - p = p^* x_{\\mathrm{B}}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "水溶液与酸碱计算"
      }
    ],
    "unitConversion": "标准/常用单位：Pa 或 kPa。$1\\ \\mathrm{L} = 1000\\ \\mathrm{mL}$；稀水溶液近似 $\\rho \\approx 1.0\\ \\mathrm{g\\cdot mL^{-1}}$，故 $c \\approx b$；$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：Pa 或 kPa；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "注意结合所在章节（第 3 章 · 水溶液中的平衡）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "浓度与依数性变化幅度均为正值；注意 $\\Delta T_{\\mathrm{f}} = T_{\\mathrm{f}}^* - T_{\\mathrm{f}} > 0$（凝固点降低），$\\Delta T_{\\mathrm{b}} = T_{\\mathrm{b}} - T_{\\mathrm{b}}^* > 0$（沸点升高）。",
    "examExamples": [
      {
        "text": "拉乌尔定律：$\\Delta p = p^* - p = p^* x_{\\mathrm{B}}$。",
        "source": "第 3 章 · 水溶液中的平衡"
      }
    ],
    "chapters": [
      "ch3",
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c0",
        "label": "3.1 稀溶液的依数性（四效应）"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c1",
        "label": "3.1 电解质溶液的粒子数校正与离子氛"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c2",
        "label": "3.1 反渗透与表面活性剂胶束"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "exerciseId": "3-1",
        "label": "习题 3-1"
      }
    ],
    "mnemonic": "蒸气压下降值记作 $\\Delta p$，抓准单位与前提（水溶液中的平衡）。"
  },
  "p-star": {
    "englishName": "p star",
    "definition": "同温度下纯溶剂的饱和蒸气压，稀溶液蒸气压 $p = p^* x_{\\mathrm{A}}$。",
    "formulas": [
      {
        "label": "纯溶剂饱和蒸气压核心关系式",
        "latex": "$\\Delta p = p^* x_{\\mathrm{B}}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "水溶液与酸碱计算"
      }
    ],
    "unitConversion": "标准/常用单位：Pa 或 kPa。$1\\ \\mathrm{L} = 1000\\ \\mathrm{mL}$；稀水溶液近似 $\\rho \\approx 1.0\\ \\mathrm{g\\cdot mL^{-1}}$，故 $c \\approx b$；$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：Pa 或 kPa；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "注意结合所在章节（第 3 章 · 水溶液中的平衡）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "浓度与依数性变化幅度均为正值；注意 $\\Delta T_{\\mathrm{f}} = T_{\\mathrm{f}}^* - T_{\\mathrm{f}} > 0$（凝固点降低），$\\Delta T_{\\mathrm{b}} = T_{\\mathrm{b}} - T_{\\mathrm{b}}^* > 0$（沸点升高）。",
    "examExamples": [
      {
        "text": "拉乌尔定律中 $\\Delta p = p^* x_{\\mathrm{B}}$，溶剂越易挥发 $p^*$ 越大。",
        "source": "第 3 章 · 水溶液中的平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c0",
        "label": "3.1 稀溶液的依数性（四效应）"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c1",
        "label": "3.1 电解质溶液的粒子数校正与离子氛"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c2",
        "label": "3.1 反渗透与表面活性剂胶束"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "exerciseId": "3-1",
        "label": "习题 3-1"
      }
    ],
    "mnemonic": "纯溶剂饱和蒸气压记作 $p^*$，抓准单位与前提（水溶液中的平衡）。"
  },
  "c-std": {
    "englishName": "c standard",
    "definition": "热力学标准态规定的参考浓度 $c^{\\ominus} = 1.0\\;\\mathrm{mol\\cdot L^{-1}}$，使平衡常数与能斯特对数项无量纲化。",
    "formulas": [
      {
        "label": "标准浓度核心关系式",
        "latex": "$c_{\\mathrm{B}}/c^{\\ominus}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "水溶液与酸碱计算"
      }
    ],
    "unitConversion": "标准/常用单位：1.0 mol·L⁻¹。$1\\ \\mathrm{L} = 1000\\ \\mathrm{mL}$；稀水溶液近似 $\\rho \\approx 1.0\\ \\mathrm{g\\cdot mL^{-1}}$，故 $c \\approx b$；$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：1.0 mol·L⁻¹；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "注意结合所在章节（第 2 章 · 反应方向、速率与平衡）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "浓度与依数性变化幅度均为正值；注意 $\\Delta T_{\\mathrm{f}} = T_{\\mathrm{f}}^* - T_{\\mathrm{f}} > 0$（凝固点降低），$\\Delta T_{\\mathrm{b}} = T_{\\mathrm{b}} - T_{\\mathrm{b}}^* > 0$（沸点升高）。",
    "examExamples": [
      {
        "text": "标准平衡常数中溶液组分均写作 $c_{\\mathrm{B}}/c^{\\ominus}$。",
        "source": "第 2 章 · 反应方向、速率与平衡"
      }
    ],
    "chapters": [
      "ch2",
      "ch3",
      "ch4"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c1",
        "label": "3.1 电解质溶液的粒子数校正与离子氛"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.3",
        "conceptId": "3.3_c0",
        "label": "3.3 溶度积 $K_{s}^{\\ominus}$ "
      },
      {
        "chapterId": "ch4",
        "sectionId": "4.2",
        "conceptId": "4.2_c0",
        "label": "4.2 标准氢电极（SHE）与标准电极电势 $\\va"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "exerciseId": "3-14",
        "label": "习题 3-14"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "exerciseId": "3-17",
        "label": "习题 3-17"
      }
    ],
    "mnemonic": "标准浓度记作 $c^{\\ominus}$，抓准单位与前提（反应方向、速率与平衡）。"
  },
  "rho-conc": {
    "englishName": "Density",
    "definition": "单位体积溶液或物质的质量，常用于质量分数与物质的量浓度之间的换算。",
    "formulas": [
      {
        "label": "密度 / 质量浓度核心关系式",
        "latex": "$c = \\dfrac{1000\\rho w}{M}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "水溶液与酸碱计算"
      }
    ],
    "unitConversion": "标准/常用单位：g·cm⁻³ 或 g·L⁻¹。$1\\ \\mathrm{L} = 1000\\ \\mathrm{mL}$；稀水溶液近似 $\\rho \\approx 1.0\\ \\mathrm{g\\cdot mL^{-1}}$，故 $c \\approx b$；$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：g·cm⁻³ 或 g·L⁻¹；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "注意结合所在章节（第 3 章 · 水溶液中的平衡）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "浓度与依数性变化幅度均为正值；注意 $\\Delta T_{\\mathrm{f}} = T_{\\mathrm{f}}^* - T_{\\mathrm{f}} > 0$（凝固点降低），$\\Delta T_{\\mathrm{b}} = T_{\\mathrm{b}} - T_{\\mathrm{b}}^* > 0$（沸点升高）。",
    "examExamples": [
      {
        "text": "浓度换算：$c = \\dfrac{1000\\rho w}{M}$。",
        "source": "第 3 章 · 水溶液中的平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.4",
        "conceptId": "3.4_c0",
        "label": "3.4 化学沉淀法去除重金属离子"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.4",
        "conceptId": "3.4_c1",
        "label": "3.4 水体污染指标 BOD 与化学计量核算"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.4",
        "conceptId": "3.4_c2",
        "label": "3.4 饮用水加氟净化与膜分离脱盐"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "exerciseId": "3-1",
        "label": "习题 3-1"
      }
    ],
    "mnemonic": "密度 / 质量浓度记作 $\\rho$，抓准单位与前提（水溶液中的平衡）。"
  },
  "sym-rev": {
    "englishName": "Reversible reaction arrow（双箭头）",
    "definition": "表示同条件下正、逆反应同时进行并能建立化学平衡的反应过程。",
    "formulas": [
      {
        "label": "可逆反应符号核心关系式",
        "latex": "$\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$",
        "calcTemplateId": "ch1_hess",
        "calcChapterId": "ch1",
        "calcLabel": "热化学方程式计算"
      }
    ],
    "unitConversion": "反应与聚集态符号无量纲，但直接决定热力学查表数据与平衡常数表达式是否写入该物质。",
    "typicalValues": [
      "出现于 第 2 章 · 反应方向、速率与平衡 核心公式与化学方程式表达中。"
    ],
    "confusable": [
      {
        "vsSymbol": "→",
        "vsId": "sym-arrow",
        "diff": "$\\rightleftharpoons$ 表示动态可逆平衡（正逆速率相等），$\\rightarrow$ 表示几乎进行完全的单向反应。"
      }
    ],
    "signConvention": "热化学方程式必须标明相态 $(s)/(l)/(g)/(aq)$；平衡常数与能斯特方程中纯固体 $(s)$、纯液体 $(l)$ 活度计为 $1$ 不写入。",
    "examExamples": [
      {
        "text": "合成氨平衡：$\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$。",
        "source": "第 2 章 · 反应方向、速率与平衡"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c0",
        "label": "2.1 熵（S）与标准摩尔熵 $S_{\\mathrm"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-1",
        "label": "习题 2-1"
      }
    ],
    "mnemonic": "可逆反应符号记作 $\\rightleftharpoons$，抓准单位与前提（反应方向、速率与平衡）。"
  },
  "sym-arrow": {
    "englishName": "Yields",
    "definition": "表示反应物转化为生成物的方向，不可逆或写明单向转化时使用。",
    "formulas": [
      {
        "label": "反应进行箭头（生成）核心关系式",
        "latex": "$\\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)}$",
        "calcTemplateId": "ch1_hess",
        "calcChapterId": "ch1",
        "calcLabel": "热化学方程式计算"
      }
    ],
    "unitConversion": "反应与聚集态符号无量纲，但直接决定热力学查表数据与平衡常数表达式是否写入该物质。",
    "typicalValues": [
      "出现于 第 1 章 · 热化学与能源 核心公式与化学方程式表达中。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 1 章 · 热化学与能源）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "热化学方程式必须标明相态 $(s)/(l)/(g)/(aq)$；平衡常数与能斯特方程中纯固体 $(s)$、纯液体 $(l)$ 活度计为 $1$ 不写入。",
    "examExamples": [
      {
        "text": "燃烧热化学方程式：$\\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)}$。",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1",
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.6",
        "conceptId": "5.6_c0",
        "label": "5.6 范德华力（取向力、诱导力、色散力）"
      },
      {
        "chapterId": "ch5",
        "sectionId": "5.6",
        "conceptId": "5.6_c1",
        "label": "5.6 氢键的形成条件与宏观效应"
      },
      {
        "chapterId": "ch5",
        "sectionId": "5.6",
        "conceptId": "5.6_c2",
        "label": "5.6 离子间作用与晶格能（玻恩—朗德估算规律）"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-1",
        "label": "习题 1-1"
      }
    ],
    "mnemonic": "反应进行箭头（生成）记作 $\\rightarrow$，抓准单位与前提（热化学与能源）。"
  },
  "sym-gas-up": {
    "englishName": "Gas evolved（上箭头）",
    "definition": "标于溶液或固相反应生成物之后，表示有气体逸出（反应物中已有气体时通常不标）。",
    "formulas": [
      {
        "label": "气体逸出符号核心关系式",
        "latex": "$\\ce{CaCO3(s) + 2H+(aq) -> Ca^{2+}(aq) + H2O(l) + CO2(g) ^}$",
        "calcTemplateId": "ch1_hess",
        "calcChapterId": "ch1",
        "calcLabel": "热化学方程式计算"
      }
    ],
    "unitConversion": "反应与聚集态符号无量纲，但直接决定热力学查表数据与平衡常数表达式是否写入该物质。",
    "typicalValues": [
      "出现于 第 1 章 · 热化学与能源 核心公式与化学方程式表达中。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 1 章 · 热化学与能源）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "热化学方程式必须标明相态 $(s)/(l)/(g)/(aq)$；平衡常数与能斯特方程中纯固体 $(s)$、纯液体 $(l)$ 活度计为 $1$ 不写入。",
    "examExamples": [
      {
        "text": "碳酸盐与强酸反应：$\\ce{CaCO3(s) + 2H+(aq) -> Ca^{2+}(aq) + H2O(l) + CO2(g) ^}$。",
        "source": "第 1 章 · 热化学与能源"
      },
      {
        "text": "17. 试判断下列各组物质熔点的高低顺序，并作简单说明。<br>(1) $\\ce{SiF4}$、$\\ce{SiCl4}$、$\\ce{SiBr4}$、$\\ce{SiI4}$　　(2) $\\ce{PF3}$、$\\ce{PCl3}$、$\\ce{PBr3}$、$\\ce{PI3}$",
        "source": "教材课后习题 5-17"
      }
    ],
    "chapters": [
      "ch1",
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c0",
        "label": "1.1 系统、环境与三类边界"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.5",
        "exerciseId": "5-17",
        "label": "习题 5-17"
      }
    ],
    "mnemonic": "气体逸出符号记作 $\\uparrow$，抓准单位与前提（热化学与能源）。"
  },
  "sym-ppt-down": {
    "englishName": "Precipitate formed（下箭头）",
    "definition": "标于溶液反应难溶生成物之后，表示有难溶固体沉淀析出。",
    "formulas": [
      {
        "label": "沉淀析出符号核心关系式",
        "latex": "$\\ce{Ag+(aq) + Cl-(aq) -> AgCl(s) v}$",
        "calcTemplateId": "ch1_hess",
        "calcChapterId": "ch1",
        "calcLabel": "热化学方程式计算"
      }
    ],
    "unitConversion": "反应与聚集态符号无量纲，但直接决定热力学查表数据与平衡常数表达式是否写入该物质。",
    "typicalValues": [
      "出现于 第 3 章 · 水溶液中的平衡 核心公式与化学方程式表达中。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 3 章 · 水溶液中的平衡）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "热化学方程式必须标明相态 $(s)/(l)/(g)/(aq)$；平衡常数与能斯特方程中纯固体 $(s)$、纯液体 $(l)$ 活度计为 $1$ 不写入。",
    "examExamples": [
      {
        "text": "卤化银沉淀：$\\ce{Ag+(aq) + Cl-(aq) -> AgCl(s) v}$。",
        "source": "第 3 章 · 水溶液中的平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c0",
        "label": "3.1 稀溶液的依数性（四效应）"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "exerciseId": "3-1",
        "label": "习题 3-1"
      }
    ],
    "mnemonic": "沉淀析出符号记作 $\\downarrow$，抓准单位与前提（水溶液中的平衡）。"
  },
  "sym-heat": {
    "englishName": "Heat",
    "definition": "标在化学反应箭头上方，表示该反应需要加热才能进行（区别于物理量变化算符 $\\Delta$）。",
    "formulas": [
      {
        "label": "加热反应条件核心关系式",
        "latex": "$\\ce{CaCO3(s) ->[\\triangle] CaO(s) + CO2(g) ^}$",
        "calcTemplateId": "ch1_hess",
        "calcChapterId": "ch1",
        "calcLabel": "热化学方程式计算"
      }
    ],
    "unitConversion": "反应与聚集态符号无量纲，但直接决定热力学查表数据与平衡常数表达式是否写入该物质。",
    "typicalValues": [
      "出现于 第 1 章 · 热化学与能源 核心公式与化学方程式表达中。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 1 章 · 热化学与能源）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "热化学方程式必须标明相态 $(s)/(l)/(g)/(aq)$；平衡常数与能斯特方程中纯固体 $(s)$、纯液体 $(l)$ 活度计为 $1$ 不写入。",
    "examExamples": [
      {
        "text": "热分解反应：$\\ce{CaCO3(s) ->[\\triangle] CaO(s) + CO2(g) ^}$。",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c0",
        "label": "1.1 系统、环境与三类边界"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-1",
        "label": "习题 1-1"
      }
    ],
    "mnemonic": "加热反应条件记作 $\\triangle$，抓准单位与前提（热化学与能源）。"
  },
  "state-aq": {
    "englishName": "aqueous（水溶液）",
    "definition": "表示物质溶解在水中形成的水溶液相态，热化学方程式与离子方程式中必须标明。",
    "formulas": [
      {
        "label": "水溶液态核心关系式",
        "latex": "$\\ce{H+(aq) + OH-(aq) -> H2O(l)}$",
        "calcTemplateId": "ch1_hess",
        "calcChapterId": "ch1",
        "calcLabel": "热化学方程式计算"
      }
    ],
    "unitConversion": "反应与聚集态符号无量纲，但直接决定热力学查表数据与平衡常数表达式是否写入该物质。",
    "typicalValues": [
      "出现于 第 1 章 · 热化学与能源 核心公式与化学方程式表达中。"
    ],
    "confusable": [
      {
        "vsSymbol": "(l)",
        "vsId": "state-l",
        "diff": "$(l)$ 表示纯液体（如 $\\ce{H2O(l)}$），活度为 $1$ 不入平衡常数；$(aq)$ 表示水溶液中的溶质离子/分子，必须写入浓度！"
      }
    ],
    "signConvention": "热化学方程式必须标明相态 $(s)/(l)/(g)/(aq)$；平衡常数与能斯特方程中纯固体 $(s)$、纯液体 $(l)$ 活度计为 $1$ 不写入。",
    "examExamples": [
      {
        "text": "中和反应：$\\ce{H+(aq) + OH-(aq) -> H2O(l)}$。",
        "source": "第 1 章 · 热化学与能源"
      },
      {
        "text": "在下列各系统中，各加入约 $1.00\\ \\mathrm{g}$ $\\ce{NH4Cl}$ 固体并使其溶解，对所指定的性质（定性地）影响如何？并简单指出原因。",
        "source": "教材课后习题 3-3"
      }
    ],
    "chapters": [
      "ch1",
      "ch2",
      "ch3",
      "ch4"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "conceptId": "1.2_c3",
        "label": "1.2 盖斯定律、标准摩尔生成焓与燃烧焓"
      },
      {
        "chapterId": "ch4",
        "sectionId": "4.4",
        "conceptId": "4.4_c0",
        "label": "4.4 一次电池（原电池干电池）"
      },
      {
        "chapterId": "ch4",
        "sectionId": "4.4",
        "conceptId": "4.4_c1",
        "label": "4.4 二次电池（蓄电池）"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-8",
        "label": "习题 1-8"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "exerciseId": "1-10",
        "label": "习题 1-10"
      }
    ],
    "mnemonic": "水溶液态记作 $\\mathrm{(aq)}$，抓准单位与前提（热化学与能源）。"
  },
  "state-s": {
    "englishName": "solid（固体）",
    "definition": "表示纯固态物质；纯固体活度为 1，不写入标准平衡常数 $K^{\\ominus}$ 与反应商 $Q$ 表达式。",
    "formulas": [
      {
        "label": "固态核心关系式",
        "latex": "$\\ce{CaCO3(s) <=> CaO(s) + CO2(g)}$",
        "calcTemplateId": "ch1_hess",
        "calcChapterId": "ch1",
        "calcLabel": "热化学方程式计算"
      }
    ],
    "unitConversion": "反应与聚集态符号无量纲，但直接决定热力学查表数据与平衡常数表达式是否写入该物质。",
    "typicalValues": [
      "出现于 第 1 章 · 热化学与能源 核心公式与化学方程式表达中。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 1 章 · 热化学与能源）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "热化学方程式必须标明相态 $(s)/(l)/(g)/(aq)$；平衡常数与能斯特方程中纯固体 $(s)$、纯液体 $(l)$ 活度计为 $1$ 不写入。",
    "examExamples": [
      {
        "text": "石灰石分解 $\\ce{CaCO3(s) <=> CaO(s) + CO2(g)}$ 中 $K^{\\ominus} = p(\\ce{CO2})/p^{\\ominus}$。",
        "source": "第 1 章 · 热化学与能源"
      },
      {
        "text": "是非题（对的在括号内填“+”号，错的填“−”号）",
        "source": "教材课后习题 2-1"
      }
    ],
    "chapters": [
      "ch1",
      "ch2",
      "ch3",
      "ch4"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c0",
        "label": "2.1 熵（S）与标准摩尔熵 $S_{\\mathrm"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.3",
        "conceptId": "3.3_c0",
        "label": "3.3 溶度积 $K_{s}^{\\ominus}$ "
      },
      {
        "chapterId": "ch4",
        "sectionId": "4.4",
        "conceptId": "4.4_c0",
        "label": "4.4 一次电池（原电池干电池）"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "exerciseId": "1-6",
        "label": "习题 1-6"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-8",
        "label": "习题 1-8"
      }
    ],
    "mnemonic": "固态记作 $\\mathrm{(s)}$，抓准单位与前提（热化学与能源）。"
  },
  "state-l": {
    "englishName": "liquid（液体）",
    "definition": "表示纯液态物质（如 $\\ce{H2O(l)}$）；纯液体活度为 1，热化学中 $\\ce{H2O(l)}$ 与 $\\ce{H2O(g)}$ 焓值不同。",
    "formulas": [
      {
        "label": "液态核心关系式",
        "latex": "$\\ce{H2O(l)}$",
        "calcTemplateId": "ch1_hess",
        "calcChapterId": "ch1",
        "calcLabel": "热化学方程式计算"
      }
    ],
    "unitConversion": "反应与聚集态符号无量纲，但直接决定热力学查表数据与平衡常数表达式是否写入该物质。",
    "typicalValues": [
      "出现于 第 1 章 · 热化学与能源 核心公式与化学方程式表达中。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 1 章 · 热化学与能源）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "热化学方程式必须标明相态 $(s)/(l)/(g)/(aq)$；平衡常数与能斯特方程中纯固体 $(s)$、纯液体 $(l)$ 活度计为 $1$ 不写入。",
    "examExamples": [
      {
        "text": "燃烧焓指定产物水为液态 $\\ce{H2O(l)}$，不可与气态混淆。",
        "source": "第 1 章 · 热化学与能源"
      },
      {
        "text": "判断下列叙述是否正确，正确的填“+”，错误的填“−”。",
        "source": "教材课后习题 1-1"
      }
    ],
    "chapters": [
      "ch1",
      "ch2",
      "ch4",
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c0",
        "label": "2.1 熵（S）与标准摩尔熵 $S_{\\mathrm"
      },
      {
        "chapterId": "ch4",
        "sectionId": "4.4",
        "conceptId": "4.4_c0",
        "label": "4.4 一次电池（原电池干电池）"
      },
      {
        "chapterId": "ch4",
        "sectionId": "4.4",
        "conceptId": "4.4_c1",
        "label": "4.4 二次电池（蓄电池）"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-1",
        "label": "习题 1-1"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-2",
        "label": "习题 1-2"
      }
    ],
    "mnemonic": "液态记作 $\\mathrm{(l)}$，抓准单位与前提（热化学与能源）。"
  },
  "state-g": {
    "englishName": "gas（气体）",
    "definition": "表示气态物质，平衡常数中以相对分压 $p_{\\mathrm{B}}/p^{\\ominus}$ 计入，且决定 $\\Delta n_{\\mathrm{g}}$。",
    "formulas": [
      {
        "label": "气态核心关系式",
        "latex": "$\\ce{2SO2(g) + O2(g) <=> 2SO3(g)}$",
        "calcTemplateId": "ch1_hess",
        "calcChapterId": "ch1",
        "calcLabel": "热化学方程式计算"
      }
    ],
    "unitConversion": "反应与聚集态符号无量纲，但直接决定热力学查表数据与平衡常数表达式是否写入该物质。",
    "typicalValues": [
      "出现于 第 1 章 · 热化学与能源 核心公式与化学方程式表达中。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 1 章 · 热化学与能源）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "热化学方程式必须标明相态 $(s)/(l)/(g)/(aq)$；平衡常数与能斯特方程中纯固体 $(s)$、纯液体 $(l)$ 活度计为 $1$ 不写入。",
    "examExamples": [
      {
        "text": "$\\ce{2SO2(g) + O2(g) <=> 2SO3(g)}$ 中 $\\Delta n_{\\mathrm{g}} = 2 - 3 = -1$。",
        "source": "第 1 章 · 热化学与能源"
      },
      {
        "text": "选择题（选出每小题的正确答案）。",
        "source": "教材课后习题 1-2"
      }
    ],
    "chapters": [
      "ch1",
      "ch2",
      "ch3",
      "ch4",
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "conceptId": "1.2_c0",
        "label": "1.2 热力学第一定律与体积功"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "conceptId": "1.2_c2",
        "label": "1.2 $Q_{p}$ 与 $Q_{V}$ 的差值判"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c0",
        "label": "2.1 熵（S）与标准摩尔熵 $S_{\\mathrm"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-2",
        "label": "习题 1-2"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-5",
        "label": "习题 1-5"
      }
    ],
    "mnemonic": "气态记作 $\\mathrm{(g)}$，抓准单位与前提（热化学与能源）。"
  },
  "std-state": {
    "englishName": "Plimsoll",
    "definition": "标明热力学或电化学处于标准态：气体 $p^{\\ominus}=100\\;\\mathrm{kPa}$、溶液 $c^{\\ominus}=1\\;\\mathrm{mol\\cdot L^{-1}}$、纯固/纯液。",
    "formulas": [
      {
        "label": "标准态上标核心关系式",
        "latex": "$^{\\ominus}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "常用化学公式计算"
      }
    ],
    "unitConversion": "优先使用国际单位制（SI）：$\\mathrm{K} = ^\\circ\\mathrm{C} + 273.15$，$1\\ \\mathrm{bar} = 100\\ \\mathrm{kPa}$，$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "出现于 第 1 章 · 热化学与能源 核心公式与化学方程式表达中。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 1 章 · 热化学与能源）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "所有变化量 $\\Delta X$ 统一规定为“终态减始态”或“产物减反应物”；绝对温度 $T$ 恒为正值。",
    "examExamples": [
      {
        "text": "注意标准态未强制限定温度，未注明时默认 298.15 K（25 °C）。",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c0",
        "label": "1.1 系统、环境与三类边界"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-1",
        "label": "习题 1-1"
      }
    ],
    "mnemonic": "标准态上标记作 $^{\\ominus}$，抓准单位与前提（热化学与能源）。"
  },
  "r-gas": {
    "englishName": "Molar Gas Constant",
    "definition": "理想气体状态方程 $pV = nRT$ 中的普适比例常数，等于阿伏伽德罗常数与玻尔兹曼常数之积（$R = N_{\\mathrm{A}}k_{\\mathrm{B}}$）。",
    "formulas": [
      {
        "label": "恒压恒容热换算",
        "latex": "$\\Delta H = \\Delta U + \\Delta n(\\mathrm{g})RT$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "Qp/QV 换算"
      },
      {
        "label": "标准自由能与平衡常数",
        "latex": "$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -RT\\ln K^{\\ominus}$",
        "calcTemplateId": "ch2_dg_k",
        "calcChapterId": "ch2",
        "calcLabel": "ΔG⊖ 与 K⊖ 互算"
      }
    ],
    "unitConversion": "$8.314\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}} = 8.314\\ \\mathrm{kPa\\cdot L\\cdot mol^{-1}\\cdot K^{-1}} = 8.314\\times 10^{-3}\\ \\mathrm{kJ\\cdot mol^{-1}\\cdot K^{-1}} = 0.08206\\ \\mathrm{atm\\cdot L\\cdot mol^{-1}\\cdot K^{-1}}$。",
    "typicalValues": [
      "298.15 K 时：$RT = 2478.9\\ \\mathrm{J\\cdot mol^{-1}} \\approx 2.479\\ \\mathrm{kJ\\cdot mol^{-1}}$",
      "298.15 K 时：$2.303 RT = 5.708\\ \\mathrm{kJ\\cdot mol^{-1}}$"
    ],
    "confusable": [
      {
        "vsSymbol": "RH",
        "vsId": "rydberg-rh",
        "diff": "$R$ 是摩尔气体常数，$R_{\\mathrm{H}}$ 是氢原子光谱里德伯常数，切勿混用！"
      },
      {
        "vsSymbol": "kB",
        "vsId": "boltzmann-kb",
        "diff": "$R$ 对应 $1\\ \\mathrm{mol}$ 粒子，$k_{\\mathrm{B}} = R/N_{\\mathrm{A}}$ 对应单个粒子。"
      }
    ],
    "signConvention": "正普适常数；注意 $p$ 用 $\\mathrm{kPa}$、$V$ 用 $\\mathrm{L}$ 时刚好匹配 $R=8.314$！",
    "examExamples": [
      {
        "text": "$pV = nRT$；$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -RT\\ln K^{\\ominus}$。",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c0",
        "label": "1.1 系统、环境与三类边界"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-1",
        "label": "习题 1-1"
      }
    ],
    "mnemonic": "八点三一四，焦摩开或千帕升；算千焦别忘乘十的负三次。"
  },
  "t-temp": {
    "englishName": "Kelvin",
    "definition": "绝对温标温度，$T/\\mathrm{K} = t/^\\circ\\mathrm{C} + 273.15$，凡化学公式中的 $T$ 必须代入开尔文温度。",
    "formulas": [
      {
        "label": "热力学温度核心关系式",
        "latex": "$25\\,{}^\\circ\\mathrm{C}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "常用化学公式计算"
      }
    ],
    "unitConversion": "标准/常用单位：K（开尔文）。优先使用国际单位制（SI）：$\\mathrm{K} = ^\\circ\\mathrm{C} + 273.15$，$1\\ \\mathrm{bar} = 100\\ \\mathrm{kPa}$，$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：K（开尔文）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 1 章 · 热化学与能源）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "所有变化量 $\\Delta X$ 统一规定为“终态减始态”或“产物减反应物”；绝对温度 $T$ 恒为正值。",
    "examExamples": [
      {
        "text": "常温 $25\\,{}^\\circ\\mathrm{C}$ 对应 $T = 298.15\\;\\mathrm{K}$。",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c0",
        "label": "1.1 系统、环境与三类边界"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-1",
        "label": "习题 1-1"
      }
    ],
    "mnemonic": "热力学温度记作 $T$，抓准单位与前提（热化学与能源）。"
  },
  "p-press": {
    "englishName": "Partial pressure",
    "definition": "气体施加于器壁单位面积的力，混合气体中某组分的分压满足道尔顿分压定律 $p_{\\mathrm{B}} = p_{\\text{总}} x_{\\mathrm{B}}$。",
    "formulas": [
      {
        "label": "压力 / 分压核心关系式",
        "latex": "$p_{\\mathrm{B}}/p^{\\ominus}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "常用化学公式计算"
      }
    ],
    "unitConversion": "标准/常用单位：Pa 或 kPa（标态 p⊖ = 100 kPa）。优先使用国际单位制（SI）：$\\mathrm{K} = ^\\circ\\mathrm{C} + 273.15$，$1\\ \\mathrm{bar} = 100\\ \\mathrm{kPa}$，$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：Pa 或 kPa（标态 p⊖ = 100 kPa）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 1 章 · 热化学与能源）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "所有变化量 $\\Delta X$ 统一规定为“终态减始态”或“产物减反应物”；绝对温度 $T$ 恒为正值。",
    "examExamples": [
      {
        "text": "气相反应平衡常数以相对分压 $p_{\\mathrm{B}}/p^{\\ominus}$ 代入。",
        "source": "第 1 章 · 热化学与能源"
      },
      {
        "text": "17. 从标准电极电势值分析下列反应向哪一方向进行？\n$\\ce{MnO2(s) + 2Cl^-(aq) + 4H^+(aq) <=> Mn^2+(aq) + Cl2(g) + 2H2O(l)}$\n实验室中是根据什么原理，采取什么措施，利用上述反应制备氯气的？",
        "source": "教材课后习题 4-17"
      }
    ],
    "chapters": [
      "ch1",
      "ch2",
      "ch4"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "conceptId": "1.2_c3",
        "label": "1.2 盖斯定律、标准摩尔生成焓与燃烧焓"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.2",
        "conceptId": "2.2_c0",
        "label": "2.2 标准平衡常数 $K^{\\ominus}$"
      },
      {
        "chapterId": "ch2",
        "sectionId": "2.2",
        "conceptId": "2.2_c1",
        "label": "2.2 多重平衡规则"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.2",
        "exerciseId": "2-12",
        "label": "习题 2-12"
      },
      {
        "chapterId": "ch4",
        "sectionId": "4.2",
        "exerciseId": "4-16",
        "label": "习题 4-16"
      }
    ],
    "mnemonic": "压力 / 分压记作 $p$，抓准单位与前提（热化学与能源）。"
  },
  "v-vol": {
    "englishName": "Volume",
    "definition": "气体或溶液所占据的空间体积，等压膨胀体积功 $W_{\\text{体}} = -p_{\\text{外}}\\Delta V$。",
    "formulas": [
      {
        "label": "体积核心关系式",
        "latex": "$pV = nRT$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "常用化学公式计算"
      }
    ],
    "unitConversion": "标准/常用单位：L（dm³）或 m³。优先使用国际单位制（SI）：$\\mathrm{K} = ^\\circ\\mathrm{C} + 273.15$，$1\\ \\mathrm{bar} = 100\\ \\mathrm{kPa}$，$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：L（dm³）或 m³；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 1 章 · 热化学与能源）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "所有变化量 $\\Delta X$ 统一规定为“终态减始态”或“产物减反应物”；绝对温度 $T$ 恒为正值。",
    "examExamples": [
      {
        "text": "理想气体状态方程 $pV = nRT$；稀释定律 $c_1 V_1 = c_2 V_2$。",
        "source": "第 1 章 · 热化学与能源"
      },
      {
        "text": "判断下列叙述是否正确，正确的填“+”，错误的填“−”。",
        "source": "教材课后习题 1-1"
      }
    ],
    "chapters": [
      "ch1",
      "ch2",
      "ch3",
      "ch4",
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c3",
        "label": "1.1 热效应符号约定与弹式热量计"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "conceptId": "1.2_c0",
        "label": "1.2 热力学第一定律与体积功"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.2",
        "conceptId": "1.2_c1",
        "label": "1.2 焓（H）的定义与 $Q_{p} = \\Del"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-1",
        "label": "习题 1-1"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-2",
        "label": "习题 1-2"
      }
    ],
    "mnemonic": "体积记作 $V$，抓准单位与前提（热化学与能源）。"
  },
  "m-mass": {
    "englishName": "Mass",
    "definition": "物质所含质量的多少，与物质的量关系为 $n = m / M$（注意与第 5 章磁量子数 $m$ 区分）。",
    "formulas": [
      {
        "label": "质量核心关系式",
        "latex": "$m = \\dfrac{MIt}{nF}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "常用化学公式计算"
      }
    ],
    "unitConversion": "标准/常用单位：g 或 kg。优先使用国际单位制（SI）：$\\mathrm{K} = ^\\circ\\mathrm{C} + 273.15$，$1\\ \\mathrm{bar} = 100\\ \\mathrm{kPa}$，$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：g 或 kg；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "M",
        "vsId": "m-molar",
        "diff": "小写 $m$ 是质量（$\\mathrm{g}$），大写 $M$ 是摩尔质量（$\\mathrm{g\\cdot mol^{-1}}$），关系 $n = m/M$。"
      }
    ],
    "signConvention": "所有变化量 $\\Delta X$ 统一规定为“终态减始态”或“产物减反应物”；绝对温度 $T$ 恒为正值。",
    "examExamples": [
      {
        "text": "电解析出质量 $m = \\dfrac{MIt}{nF}$；量热计吸热 $Q = cm\\Delta T$。",
        "source": "第 1 章 · 热化学与能源"
      },
      {
        "text": "17. 试判断下列各组物质熔点的高低顺序，并作简单说明。<br>(1) $\\ce{SiF4}$、$\\ce{SiCl4}$、$\\ce{SiBr4}$、$\\ce{SiI4}$　　(2) $\\ce{PF3}$、$\\ce{PCl3}$、$\\ce{PBr3}$、$\\ce{PI3}$",
        "source": "教材课后习题 5-17"
      }
    ],
    "chapters": [
      "ch1",
      "ch2",
      "ch3",
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c0",
        "label": "1.1 系统、环境与三类边界"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c1",
        "label": "1.1 状态函数 vs 途径函数"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c2",
        "label": "1.1 反应进度 ξ 与化学计量数 $\\nu_{\\m"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-4",
        "label": "习题 1-4"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "exerciseId": "3-4",
        "label": "习题 3-4"
      }
    ],
    "mnemonic": "质量记作 $m$，抓准单位与前提（热化学与能源）。"
  },
  "m-molar": {
    "englishName": "Molar mass",
    "definition": "1 mol 物质的质量，数值上等于其相对原子质量或相对分子质量。",
    "formulas": [
      {
        "label": "摩尔质量核心关系式",
        "latex": "$M = \\dfrac{mRT}{\\Pi V}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "常用化学公式计算"
      }
    ],
    "unitConversion": "标准/常用单位：g·mol⁻¹。优先使用国际单位制（SI）：$\\mathrm{K} = ^\\circ\\mathrm{C} + 273.15$，$1\\ \\mathrm{bar} = 100\\ \\mathrm{kPa}$，$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：g·mol⁻¹；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "m（质量）",
        "vsId": "m-mass",
        "diff": "$M$ 数值等于相对分子质量但带单位 $\\mathrm{g\\cdot mol^{-1}}$；别把摩尔质量写成无单位纯数。"
      }
    ],
    "signConvention": "所有变化量 $\\Delta X$ 统一规定为“终态减始态”或“产物减反应物”；绝对温度 $T$ 恒为正值。",
    "examExamples": [
      {
        "text": "渗透压测高分子摩尔质量：$M = \\dfrac{mRT}{\\Pi V}$。",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c0",
        "label": "1.1 系统、环境与三类边界"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-1",
        "label": "习题 1-1"
      }
    ],
    "mnemonic": "摩尔质量记作 $M$，抓准单位与前提（热化学与能源）。"
  },
  "na-const": {
    "englishName": "Avogadro constant",
    "definition": "1 mol 任何微观粒子所含的粒子数，$N_{\\mathrm{A}} = 6.022\\times 10^{23}\\;\\mathrm{mol^{-1}}$。",
    "formulas": [
      {
        "label": "阿伏伽德罗常数核心关系式",
        "latex": "$F = N_{\\mathrm{A}}\\cdot e = 96485\\;\\mathrm{C\\cdot mol^{-1}}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "常用化学公式计算"
      }
    ],
    "unitConversion": "标准/常用单位：mol⁻¹。优先使用国际单位制（SI）：$\\mathrm{K} = ^\\circ\\mathrm{C} + 273.15$，$1\\ \\mathrm{bar} = 100\\ \\mathrm{kPa}$，$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：mol⁻¹；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 1 章 · 热化学与能源）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "所有变化量 $\\Delta X$ 统一规定为“终态减始态”或“产物减反应物”；绝对温度 $T$ 恒为正值。",
    "examExamples": [
      {
        "text": "法拉第常数 $F = N_{\\mathrm{A}}\\cdot e = 96485\\;\\mathrm{C\\cdot mol^{-1}}$。",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c0",
        "label": "1.1 系统、环境与三类边界"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-1",
        "label": "习题 1-1"
      }
    ],
    "mnemonic": "阿伏伽德罗常数记作 $N_{\\mathrm{A}}$，抓准单位与前提（热化学与能源）。"
  },
  "c-light": {
    "englishName": "Speed of light",
    "definition": "电磁波在真空中的传播速度，精确值 $2.9979\\times 10^8\\;\\mathrm{m\\cdot s^{-1}}$（常取 $3.00\\times 10^8$）。",
    "formulas": [
      {
        "label": "真空光速核心关系式",
        "latex": "$E = \\dfrac{hc}{\\lambda}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "常用化学公式计算"
      }
    ],
    "unitConversion": "标准/常用单位：2.998×10⁸ m·s⁻¹。优先使用国际单位制（SI）：$\\mathrm{K} = ^\\circ\\mathrm{C} + 273.15$，$1\\ \\mathrm{bar} = 100\\ \\mathrm{kPa}$，$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：2.998×10⁸ m·s⁻¹；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 5 章 · 原子结构与分子结构）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "所有变化量 $\\Delta X$ 统一规定为“终态减始态”或“产物减反应物”；绝对温度 $T$ 恒为正值。",
    "examExamples": [
      {
        "text": "光子能量与波长换算：$E = \\dfrac{hc}{\\lambda}$。",
        "source": "第 5 章 · 原子结构与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "conceptId": "5.1_c0",
        "label": "5.1 波函数 ψ 与原子轨道"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "exerciseId": "5-1",
        "label": "习题 5-1"
      }
    ],
    "mnemonic": "真空光速记作 $c_0$，抓准单位与前提（原子结构与分子结构）。"
  },
  "delta-op": {
    "englishName": "Change / Difference",
    "definition": "表示某物理量的有限变化量，统一规定为「终态值 − 始态值」（反应中为生成物之和减反应物之和）。",
    "formulas": [
      {
        "label": "变化量算符核心关系式",
        "latex": "$\\Delta T = T_2 - T_1$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "常用化学公式计算"
      }
    ],
    "unitConversion": "标准/常用单位：与后续物理量相同。优先使用国际单位制（SI）：$\\mathrm{K} = ^\\circ\\mathrm{C} + 273.15$，$1\\ \\mathrm{bar} = 100\\ \\mathrm{kPa}$，$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：与后续物理量相同；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 1 章 · 热化学与能源）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "所有变化量 $\\Delta X$ 统一规定为“终态减始态”或“产物减反应物”；绝对温度 $T$ 恒为正值。",
    "examExamples": [
      {
        "text": "温差 $\\Delta T = T_2 - T_1$；状态函数变化 $\\Delta H = H_{\\text{终}} - H_{\\text{始}}$。",
        "source": "第 1 章 · 热化学与能源"
      },
      {
        "text": "对极稀的同浓度溶液来说，$\\ce{MgSO4}$ 的摩尔电导率差不多是 $\\ce{NaCl}$ 摩尔电导率的两倍。而凝固点降低却大致相同，试解释之。",
        "source": "教材课后习题 3-5"
      }
    ],
    "chapters": [
      "ch1",
      "ch3"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c0",
        "label": "1.1 系统、环境与三类边界"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c1",
        "label": "1.1 状态函数 vs 途径函数"
      },
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c2",
        "label": "1.1 反应进度 ξ 与化学计量数 $\\nu_{\\m"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-4",
        "label": "习题 1-4"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "exerciseId": "3-4",
        "label": "习题 3-4"
      }
    ],
    "mnemonic": "变化量算符记作 $\\Delta$，抓准单位与前提（热化学与能源）。"
  },
  "vant-hoff-i": {
    "englishName": "van't Hoff factor i",
    "definition": "电解质溶液中实际溶质微粒总浓度与名义浓度之比，用于校正稀溶液依数性公式。",
    "formulas": [
      {
        "label": "电解质稀溶液依数性",
        "latex": "$\\Pi = icRT,\\quad \\Delta T_{\\mathrm{f}} = iK_{\\mathrm{f}}b$",
        "calcTemplateId": "ch3_osmotic",
        "calcChapterId": "ch3",
        "calcLabel": "渗透压计算"
      }
    ],
    "unitConversion": "标准/常用单位：无量纲（1）。$1\\ \\mathrm{L} = 1000\\ \\mathrm{mL}$；稀水溶液近似 $\\rho \\approx 1.0\\ \\mathrm{g\\cdot mL^{-1}}$，故 $c \\approx b$；$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：无量纲（1）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "注意结合所在章节（第 3 章 · 水溶液化学）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "浓度与依数性变化幅度均为正值；注意 $\\Delta T_{\\mathrm{f}} = T_{\\mathrm{f}}^* - T_{\\mathrm{f}} > 0$（凝固点降低），$\\Delta T_{\\mathrm{b}} = T_{\\mathrm{b}} - T_{\\mathrm{b}}^* > 0$（沸点升高）。",
    "examExamples": [
      {
        "text": "强电解质稀溶液渗透压 $\\Pi = i c R T$，如 $0.1\\ \\mathrm{mol\\cdot L^{-1}}$ $\\ce{AlCl3}$ 近似 $i \\approx 4$。",
        "source": "第 3 章 · 水溶液化学"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c0",
        "label": "3.1 稀溶液的依数性（四效应）"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "exerciseId": "3-1",
        "label": "习题 3-1"
      }
    ],
    "mnemonic": "范特霍夫因子记作 $i$，抓准单位与前提（水溶液化学）。"
  },
  "solubility-s": {
    "englishName": "Molar solubility s",
    "definition": "一定温度下饱和溶液中难溶电解质的物质的量浓度，由溶度积 $K_{\\mathrm{sp}}^{\\ominus}$ 换算求得。",
    "formulas": [
      {
        "label": "溶度积与溶解度换算",
        "latex": "$K_{\\mathrm{sp}}^{\\ominus} = m^m n^n s^{m+n}$",
        "calcTemplateId": "ch3_ksp",
        "calcChapterId": "ch3",
        "calcLabel": "溶度积与溶解度互算"
      }
    ],
    "unitConversion": "标准/常用单位：mol·L⁻¹（常用质量溶解度 g/100g 水）。标准平衡常数（$K^{\\ominus}, K_{\\mathrm{a}}^{\\ominus}, K_{\\mathrm{b}}^{\\ominus}, K_{\\mathrm{w}}^{\\ominus}, K_{\\mathrm{sp}}^{\\ominus}$）均为无量纲纯数；对数形式 $\\mathrm{p}K = -\\lg K$。",
    "typicalValues": [
      "常用单位：mol·L⁻¹（常用质量溶解度 g/100g 水）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "K⊖",
        "vsId": "k-std",
        "diff": "注意结合所在章节（第 3 章 · 水溶液化学）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "平衡常数恒为正值，仅随温度与反应计量式改变，不受浓度、压力与催化剂影响。",
    "examExamples": [
      {
        "text": "对 $\\mathrm{AB}$ 型难溶盐（如 $\\ce{AgCl}$），$s = \\sqrt{K_{\\mathrm{sp}}^{\\ominus}}$；对 $\\mathrm{A_2B}$ 型（如 $\\ce{Ag2CrO4}$），$s = \\sqrt[3]{K_{\\mathrm{sp}}^{\\ominus}/4}$。",
        "source": "第 3 章 · 水溶液化学"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c0",
        "label": "3.1 稀溶液的依数性（四效应）"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "exerciseId": "3-1",
        "label": "习题 3-1"
      }
    ],
    "mnemonic": "摩尔溶解度记作 $s$，抓准单位与前提（水溶液化学）。"
  },
  "activity-a": {
    "englishName": "Activity a",
    "definition": "考虑粒子间静电相互作用校正后的有效浓度，$a_{\\mathrm{B}} = \\gamma_{\\mathrm{B}}(c_{\\mathrm{B}}/c^{\\ominus})$，极稀溶液中 $a_{\\mathrm{B}} \\approx c_{\\mathrm{B}}/c^{\\ominus}$。",
    "formulas": [
      {
        "label": "活度核心关系式",
        "latex": "$\\gamma < 1$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "水溶液与酸碱计算"
      }
    ],
    "unitConversion": "标准/常用单位：无量纲（1）。$1\\ \\mathrm{L} = 1000\\ \\mathrm{mL}$；稀水溶液近似 $\\rho \\approx 1.0\\ \\mathrm{g\\cdot mL^{-1}}$，故 $c \\approx b$；$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：无量纲（1）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "注意结合所在章节（第 3 章 · 水溶液化学）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "浓度与依数性变化幅度均为正值；注意 $\\Delta T_{\\mathrm{f}} = T_{\\mathrm{f}}^* - T_{\\mathrm{f}} > 0$（凝固点降低），$\\Delta T_{\\mathrm{b}} = T_{\\mathrm{b}} - T_{\\mathrm{b}}^* > 0$（沸点升高）。",
    "examExamples": [
      {
        "text": "高浓度电解质溶液中因离子氛牵制，$\\gamma < 1$，活度小于表观浓度。",
        "source": "第 3 章 · 水溶液化学"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c1",
        "label": "3.1 电解质溶液的粒子数校正与离子氛"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "exerciseId": "3-1",
        "label": "习题 3-1"
      }
    ],
    "mnemonic": "活度记作 $a$，抓准单位与前提（水溶液化学）。"
  },
  "activity-gamma": {
    "englishName": "Activity coefficient",
    "definition": "衡量真实溶液偏离理想稀溶液程度的校正因子，无限稀释时 $\\gamma \\to 1$。",
    "formulas": [
      {
        "label": "活度系数核心关系式",
        "latex": "$a_{\\mathrm{B}} = \\gamma_{\\mathrm{B}} \\cdot (c_{\\mathrm{B}}/c^{\\ominus})$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "水溶液与酸碱计算"
      }
    ],
    "unitConversion": "标准/常用单位：无量纲（1）。$1\\ \\mathrm{L} = 1000\\ \\mathrm{mL}$；稀水溶液近似 $\\rho \\approx 1.0\\ \\mathrm{g\\cdot mL^{-1}}$，故 $c \\approx b$；$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：无量纲（1）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "注意结合所在章节（第 3 章 · 水溶液化学）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "浓度与依数性变化幅度均为正值；注意 $\\Delta T_{\\mathrm{f}} = T_{\\mathrm{f}}^* - T_{\\mathrm{f}} > 0$（凝固点降低），$\\Delta T_{\\mathrm{b}} = T_{\\mathrm{b}} - T_{\\mathrm{b}}^* > 0$（沸点升高）。",
    "examExamples": [
      {
        "text": "$a_{\\mathrm{B}} = \\gamma_{\\mathrm{B}} \\cdot (c_{\\mathrm{B}}/c^{\\ominus})$，离子强度增大时 $\\gamma_{\\mathrm{B}}$ 偏离 $1$ 越显著。",
        "source": "第 3 章 · 水溶液化学"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c0",
        "label": "3.1 稀溶液的依数性（四效应）"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "exerciseId": "3-1",
        "label": "习题 3-1"
      }
    ],
    "mnemonic": "活度系数记作 $\\gamma$，抓准单位与前提（水溶液化学）。"
  },
  "buffer-beta": {
    "englishName": "Buffer capacity",
    "definition": "使 $1\\ \\mathrm{L}$ 缓冲溶液 $\\mathrm{pH}$ 改变 $1$ 个单位所需加入的一元强酸或强碱的物质的量。",
    "formulas": [
      {
        "label": "缓冲容量核心关系式",
        "latex": "$\\mathrm{pH}=\\mathrm{p}K_{\\mathrm{a}}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "水溶液与酸碱计算"
      }
    ],
    "unitConversion": "标准/常用单位：mol·L⁻¹。$1\\ \\mathrm{L} = 1000\\ \\mathrm{mL}$；稀水溶液近似 $\\rho \\approx 1.0\\ \\mathrm{g\\cdot mL^{-1}}$，故 $c \\approx b$；$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：mol·L⁻¹；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "注意结合所在章节（第 3 章 · 水溶液化学）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "浓度与依数性变化幅度均为正值；注意 $\\Delta T_{\\mathrm{f}} = T_{\\mathrm{f}}^* - T_{\\mathrm{f}} > 0$（凝固点降低），$\\Delta T_{\\mathrm{b}} = T_{\\mathrm{b}} - T_{\\mathrm{b}}^* > 0$（沸点升高）。",
    "examExamples": [
      {
        "text": "总浓度越大、共轭酸碱比越接近 $1:1$（$\\mathrm{pH}=\\mathrm{p}K_{\\mathrm{a}}$），缓冲容量 $\\beta$ 越大。",
        "source": "第 3 章 · 水溶液化学"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c0",
        "label": "3.1 稀溶液的依数性（四效应）"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.2",
        "exerciseId": "3-1",
        "label": "习题 3-1"
      }
    ],
    "mnemonic": "缓冲容量记作 $\\beta$，抓准单位与前提（水溶液化学）。"
  },
  "mass-frac-w": {
    "englishName": "Mass fraction w B",
    "definition": "溶质 B 的质量与溶液总质量之比，$w_{\\mathrm{B}} = m_{\\mathrm{B}} / m_{\\text{总}}$。",
    "formulas": [
      {
        "label": "质量分数核心关系式",
        "latex": "$w(\\ce{HCl}) = 37\\%$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "水溶液与酸碱计算"
      }
    ],
    "unitConversion": "标准/常用单位：无量纲（1 或 %）。$1\\ \\mathrm{L} = 1000\\ \\mathrm{mL}$；稀水溶液近似 $\\rho \\approx 1.0\\ \\mathrm{g\\cdot mL^{-1}}$，故 $c \\approx b$；$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：无量纲（1 或 %）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "注意结合所在章节（第 3 章 · 水溶液化学）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "浓度与依数性变化幅度均为正值；注意 $\\Delta T_{\\mathrm{f}} = T_{\\mathrm{f}}^* - T_{\\mathrm{f}} > 0$（凝固点降低），$\\Delta T_{\\mathrm{b}} = T_{\\mathrm{b}} - T_{\\mathrm{b}}^* > 0$（沸点升高）。",
    "examExamples": [
      {
        "text": "浓盐酸质量分数 $w(\\ce{HCl}) = 37\\%$，换算物质的量浓度 $c = 1000\\rho w / M$。",
        "source": "第 3 章 · 水溶液化学"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "conceptId": "3.1_c0",
        "label": "3.1 稀溶液的依数性（四效应）"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.1",
        "exerciseId": "3-6",
        "label": "习题 3-6"
      },
      {
        "chapterId": "ch3",
        "sectionId": "3.3",
        "exerciseId": "3-22",
        "label": "习题 3-22"
      }
    ],
    "mnemonic": "质量分数记作 $w_{\\mathrm{B}}$，抓准单位与前提（水溶液化学）。"
  },
  "bond-order": {
    "englishName": "Bond order",
    "definition": "分子轨道理论中衡量两原子间净成键强弱的指标，$\\mathrm{BO} = (n_{\\text{成键}} - n_{\\text{反键}})/2$。",
    "formulas": [
      {
        "label": "分子轨道键级公式",
        "latex": "$\\mathrm{BO} = \\dfrac{n_{\\text{成键}} - n_{\\text{反键}}}{2}$",
        "calcExpr": "(8 - 2) / 2",
        "calcLabel": "计算 N2 键级 BO"
      }
    ],
    "unitConversion": "标准/常用单位：无量纲（1）。长度常用 $1\\ \\mathrm{nm} = 10^3\\ \\mathrm{pm} = 10^{-9}\\ \\mathrm{m}$；能量 $1\\ \\mathrm{eV} = 1.602\\times 10^{-19}\\ \\mathrm{J} = 96.485\\ \\mathrm{kJ\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：无量纲（1）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 5 章 · 物质结构基础）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "量子数 $n\\ge1$、$0\\le l\\le n-1$、$|m|\\le l$、$m_s=\\pm1/2$；束缚态电子能级取负值，电离能取正值。",
    "examExamples": [
      {
        "text": "$\\ce{N2}$ 键级 $\\mathrm{BO}=3$（叁键极稳定），$\\ce{O2}$ 键级 $\\mathrm{BO}=2$，$\\ce{He2}$ 键级为 $0$ 不能稳定存在。",
        "source": "第 5 章 · 物质结构基础"
      },
      {
        "text": "2. 下列各种含氢的化合物中含有氢键的是（　）",
        "source": "教材课后习题 5-2"
      }
    ],
    "chapters": [
      "ch3",
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.4",
        "conceptId": "3.4_c1",
        "label": "3.4 水体污染指标 BOD 与化学计量核算"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch3",
        "sectionId": "3.4",
        "exerciseId": "3-24",
        "label": "习题 3-24"
      },
      {
        "chapterId": "ch5",
        "sectionId": "5.6",
        "exerciseId": "5-2",
        "label": "习题 5-2"
      }
    ],
    "mnemonic": "键级记作 $\\mathrm{BO}$，抓准单位与前提（物质结构基础）。"
  },
  "bond-energy": {
    "englishName": "Bond energy",
    "definition": "标准态下气态分子拆开 $1\\ \\mathrm{mol}$ 某共价键成气态原子所需吸收的平均能量。",
    "formulas": [
      {
        "label": "键能核心关系式",
        "latex": "$E_{\\text{键}}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "原子与分子结构计算"
      }
    ],
    "unitConversion": "标准/常用单位：kJ·mol⁻¹。长度常用 $1\\ \\mathrm{nm} = 10^3\\ \\mathrm{pm} = 10^{-9}\\ \\mathrm{m}$；能量 $1\\ \\mathrm{eV} = 1.602\\times 10^{-19}\\ \\mathrm{J} = 96.485\\ \\mathrm{kJ\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：kJ·mol⁻¹；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 5 章 · 物质结构基础）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "量子数 $n\\ge1$、$0\\le l\\le n-1$、$|m|\\le l$、$m_s=\\pm1/2$；束缚态电子能级取负值，电离能取正值。",
    "examExamples": [
      {
        "text": "键级越大、键长越短，键能 $E_{\\text{键}}$ 越大；用键能估算反应焓变 $\\Delta_{\\mathrm{r}}H \\approx \\sum E(\\text{断}) - \\sum E(\\text{成})$。",
        "source": "第 5 章 · 物质结构基础"
      },
      {
        "text": "是非题（对的在括号内填“+”号，错的填“−”号）",
        "source": "教材课后习题 2-1"
      }
    ],
    "chapters": [
      "ch2",
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.3",
        "conceptId": "5.3_c0",
        "label": "5.3 键参数（键长、键角、键能）"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-1",
        "label": "习题 2-1"
      }
    ],
    "mnemonic": "键能记作 $E_{\\text{键}}$，抓准单位与前提（物质结构基础）。"
  },
  "bond-length": {
    "englishName": "Bond length r naught",
    "definition": "分子中成键两原子核间的平衡距离，键级越高通常键长越短。",
    "formulas": [
      {
        "label": "键长核心关系式",
        "latex": "$r_0(\\ce{C-C}) > r_0(\\ce{C=C}) > r_0(\\ce{C#C})$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "原子与分子结构计算"
      }
    ],
    "unitConversion": "标准/常用单位：pm（皮米）或 nm。长度常用 $1\\ \\mathrm{nm} = 10^3\\ \\mathrm{pm} = 10^{-9}\\ \\mathrm{m}$；能量 $1\\ \\mathrm{eV} = 1.602\\times 10^{-19}\\ \\mathrm{J} = 96.485\\ \\mathrm{kJ\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：pm（皮米）或 nm；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 5 章 · 物质结构基础）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "量子数 $n\\ge1$、$0\\le l\\le n-1$、$|m|\\le l$、$m_s=\\pm1/2$；束缚态电子能级取负值，电离能取正值。",
    "examExamples": [
      {
        "text": "碳碳键长顺序：$r_0(\\ce{C-C}) > r_0(\\ce{C=C}) > r_0(\\ce{C#C})$（$154 > 134 > 120\\ \\mathrm{pm}$）。",
        "source": "第 5 章 · 物质结构基础"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.3",
        "conceptId": "5.3_c0",
        "label": "5.3 键参数（键长、键角、键能）"
      },
      {
        "chapterId": "ch5",
        "sectionId": "5.5",
        "conceptId": "5.5_c1",
        "label": "5.5 晶体结构测定（X 射线衍射）"
      },
      {
        "chapterId": "ch5",
        "sectionId": "5.6",
        "conceptId": "5.6_c0",
        "label": "5.6 范德华力（取向力、诱导力、色散力）"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "exerciseId": "5-1",
        "label": "习题 5-1"
      }
    ],
    "mnemonic": "键长记作 $r_0$，抓准单位与前提（物质结构基础）。"
  },
  "lattice-u": {
    "englishName": "Lattice energy U",
    "definition": "$1\\ \\mathrm{mol}$ 离子晶体拆成气态自由正、负离子所吸收的能量（或逆过程放出的能量）。",
    "formulas": [
      {
        "label": "晶格能核心关系式",
        "latex": "$\\ce{MgO} > \\ce{NaCl}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "原子与分子结构计算"
      }
    ],
    "unitConversion": "标准/常用单位：kJ·mol⁻¹。长度常用 $1\\ \\mathrm{nm} = 10^3\\ \\mathrm{pm} = 10^{-9}\\ \\mathrm{m}$；能量 $1\\ \\mathrm{eV} = 1.602\\times 10^{-19}\\ \\mathrm{J} = 96.485\\ \\mathrm{kJ\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：kJ·mol⁻¹；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 5 章 · 物质结构基础）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "量子数 $n\\ge1$、$0\\le l\\le n-1$、$|m|\\le l$、$m_s=\\pm1/2$；束缚态电子能级取负值，电离能取正值。",
    "examExamples": [
      {
        "text": "离子电荷越高、半径越小，晶格能越大，离子晶体熔点越高、硬度越大（如 $\\ce{MgO} > \\ce{NaCl}$）。",
        "source": "第 5 章 · 物质结构基础"
      },
      {
        "text": "16. 判断下列各组中两种物质的熔点高低。<br>(1) NaF、$\\ce{MgO}$　(2) BaO、$\\ce{CaO}$　(3) SiC、$\\ce{SiCl4}$　(4) $\\ce{NH3}$、$\\ce{PH3}$",
        "source": "教材课后习题 5-16"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.6",
        "conceptId": "5.6_c2",
        "label": "5.6 离子间作用与晶格能（玻恩—朗德估算规律）"
      },
      {
        "chapterId": "ch5",
        "sectionId": "5.6",
        "conceptId": "5.6_c3",
        "label": "5.6 离子液体与超分子化学"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.5",
        "exerciseId": "5-16",
        "label": "习题 5-16"
      }
    ],
    "mnemonic": "晶格能记作 $U_{\\text{晶}}$，抓准单位与前提（物质结构基础）。"
  },
  "slater-sigma": {
    "englishName": "Shielding constant sigma",
    "definition": "表征其余核外电子对指定电子排斥抵消核电荷的程度，$Z^* = Z - \\sigma$。",
    "formulas": [
      {
        "label": "屏蔽常数（斯莱特常数）核心关系式",
        "latex": "$\\sigma$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "原子与分子结构计算"
      }
    ],
    "unitConversion": "标准/常用单位：无量纲（1）。长度常用 $1\\ \\mathrm{nm} = 10^3\\ \\mathrm{pm} = 10^{-9}\\ \\mathrm{m}$；能量 $1\\ \\mathrm{eV} = 1.602\\times 10^{-19}\\ \\mathrm{J} = 96.485\\ \\mathrm{kJ\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：无量纲（1）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "σ",
        "vsId": "sigma-bond",
        "diff": "原子结构 $Z^*=Z-\\sigma$ 中的 $\\sigma$ 是屏蔽常数，分子结构中的 $\\sigma$ 是头碰头共价单键。"
      }
    ],
    "signConvention": "量子数 $n\\ge1$、$0\\le l\\le n-1$、$|m|\\le l$、$m_s=\\pm1/2$；束缚态电子能级取负值，电离能取正值。",
    "examExamples": [
      {
        "text": "同层电子屏蔽较弱，内层电子屏蔽较强，故钻穿效应越强则 $\\sigma$ 越小、轨道能越低。",
        "source": "第 5 章 · 物质结构基础"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "conceptId": "5.1_c0",
        "label": "5.1 波函数 ψ 与原子轨道"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "exerciseId": "5-1",
        "label": "习题 5-1"
      }
    ],
    "mnemonic": "屏蔽常数（斯莱特常数）记作 $\\sigma_{\\text{屏}}$，抓准单位与前提（物质结构基础）。"
  },
  "electron-aff": {
    "englishName": "Electron affinity E A",
    "definition": "气态电中性基态原子获得 $1$ 个电子变为气态 $-1$ 价负离子时的能量变化（$ce{Cl}$ 绝对值大于 $ce{F}$）。",
    "formulas": [
      {
        "label": "第一电子亲和能核心关系式",
        "latex": "$\\ce{F}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "原子与分子结构计算"
      }
    ],
    "unitConversion": "标准/常用单位：kJ·mol⁻¹ 或 eV。长度常用 $1\\ \\mathrm{nm} = 10^3\\ \\mathrm{pm} = 10^{-9}\\ \\mathrm{m}$；能量 $1\\ \\mathrm{eV} = 1.602\\times 10^{-19}\\ \\mathrm{J} = 96.485\\ \\mathrm{kJ\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：kJ·mol⁻¹ 或 eV；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "Ea",
        "vsId": "ea",
        "diff": "大写下标 $E_{\\mathrm{A}}$ 为电子亲和能，小写下标 $E_{\\mathrm{a}}$ 为化学动力学活化能。"
      }
    ],
    "signConvention": "量子数 $n\\ge1$、$0\\le l\\le n-1$、$|m|\\le l$、$m_s=\\pm1/2$；束缚态电子能级取负值，电离能取正值。",
    "examExamples": [
      {
        "text": "卤素电子亲和能释放热量最大，但因 $\\ce{F}$ 原子半径过小电子间斥力强，$|E_{\\mathrm{A}}(\\ce{Cl})| > |E_{\\mathrm{A}}(\\ce{F})|$。",
        "source": "第 5 章 · 物质结构基础"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "conceptId": "5.1_c0",
        "label": "5.1 波函数 ψ 与原子轨道"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "exerciseId": "5-1",
        "label": "习题 5-1"
      }
    ],
    "mnemonic": "第一电子亲和能记作 $E_{\\mathrm{A}}$，抓准单位与前提（物质结构基础）。"
  },
  "rydberg-rh": {
    "englishName": "Rydberg constant R H",
    "definition": "氢原子光谱波数公式与玻尔能级公式中的基本物理常数。",
    "formulas": [
      {
        "label": "氢原子玻尔能级与跃迁",
        "latex": "$\\dfrac{1}{\\lambda} = R_{\\mathrm{H}}\\left(\\dfrac{1}{n_1^2} - \\dfrac{1}{n_2^2}\\right)$",
        "calcTemplateId": "ch5_bohr",
        "calcChapterId": "ch5",
        "calcLabel": "氢原子能级跃迁"
      }
    ],
    "unitConversion": "标准/常用单位：m⁻¹（或能量形式 J / eV）。长度常用 $1\\ \\mathrm{nm} = 10^3\\ \\mathrm{pm} = 10^{-9}\\ \\mathrm{m}$；能量 $1\\ \\mathrm{eV} = 1.602\\times 10^{-19}\\ \\mathrm{J} = 96.485\\ \\mathrm{kJ\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：m⁻¹（或能量形式 J / eV）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 5 章 · 物质结构基础）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "量子数 $n\\ge1$、$0\\le l\\le n-1$、$|m|\\le l$、$m_s=\\pm1/2$；束缚态电子能级取负值，电离能取正值。",
    "examExamples": [
      {
        "text": "氢原子能级 $E_n = -\\dfrac{2.18\\times 10^{-18}}{n^2}\\ \\mathrm{J} = -\\dfrac{13.6}{n^2}\\ \\mathrm{eV}$，$R_{\\mathrm{H}} = 1.097\\times 10^7\\ \\mathrm{m^{-1}}$。",
        "source": "第 5 章 · 物质结构基础"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "conceptId": "5.1_c0",
        "label": "5.1 波函数 ψ 与原子轨道"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "exerciseId": "5-1",
        "label": "习题 5-1"
      }
    ],
    "mnemonic": "里德伯常数记作 $R_{\\mathrm{H}}$，抓准单位与前提（物质结构基础）。"
  },
  "bohr-a0": {
    "englishName": "Bohr radius a naught",
    "definition": "基态氢原子 $1\\mathrm{s}$ 电子径向概率分布极大值处距核的距离，$a_0 = 52.9\\ \\mathrm{pm}$。",
    "formulas": [
      {
        "label": "玻尔半径核心关系式",
        "latex": "$1\\mathrm{s}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "原子与分子结构计算"
      }
    ],
    "unitConversion": "标准/常用单位：pm 或 m。长度常用 $1\\ \\mathrm{nm} = 10^3\\ \\mathrm{pm} = 10^{-9}\\ \\mathrm{m}$；能量 $1\\ \\mathrm{eV} = 1.602\\times 10^{-19}\\ \\mathrm{J} = 96.485\\ \\mathrm{kJ\\cdot mol^{-1}}$。",
    "typicalValues": [
      "常用单位：pm 或 m；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 5 章 · 物质结构基础）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "量子数 $n\\ge1$、$0\\le l\\le n-1$、$|m|\\le l$、$m_s=\\pm1/2$；束缚态电子能级取负值，电离能取正值。",
    "examExamples": [
      {
        "text": "氢原子 $1\\mathrm{s}$ 轨道径向分布函数 $D(r)$ 在 $r = a_0 = 52.9\\ \\mathrm{pm}$ 处出现唯一峰值。",
        "source": "第 5 章 · 物质结构基础"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "conceptId": "5.1_c0",
        "label": "5.1 波函数 ψ 与原子轨道"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch5",
        "sectionId": "5.1",
        "exerciseId": "5-1",
        "label": "习题 5-1"
      }
    ],
    "mnemonic": "玻尔半径记作 $a_0$，抓准单位与前提（物质结构基础）。"
  },
  "boltzmann-kb": {
    "englishName": "Boltzmann constant k B",
    "definition": "宏观气体常数 $R$ 与阿伏伽德罗常数 $N_{\\mathrm{A}}$ 之比，$k_{\\mathrm{B}} = R/N_{\\mathrm{A}} = 1.381\\times 10^{-23}\\ \\mathrm{J\\cdot K^{-1}}$。",
    "formulas": [
      {
        "label": "玻尔兹曼常数核心关系式",
        "latex": "$S = k_{\\mathrm{B}}\\ln \\Omega$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "常用化学公式计算"
      }
    ],
    "unitConversion": "标准/常用单位：J·K⁻¹。优先使用国际单位制（SI）：$\\mathrm{K} = ^\\circ\\mathrm{C} + 273.15$，$1\\ \\mathrm{bar} = 100\\ \\mathrm{kPa}$，$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：J·K⁻¹；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 2 章 · 反应方向、速率与平衡）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "所有变化量 $\\Delta X$ 统一规定为“终态减始态”或“产物减反应物”；绝对温度 $T$ 恒为正值。",
    "examExamples": [
      {
        "text": "玻尔兹曼熵公式 $S = k_{\\mathrm{B}}\\ln \\Omega$，揭示熵与微观状态数 $\\Omega$ 的统计本质。",
        "source": "第 2 章 · 反应方向、速率与平衡"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "conceptId": "2.1_c0",
        "label": "2.1 熵（S）与标准摩尔熵 $S_{\\mathrm"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-1",
        "label": "习题 2-1"
      }
    ],
    "mnemonic": "玻尔兹曼常数记作 $k_{\\mathrm{B}}$，抓准单位与前提（反应方向、速率与平衡）。"
  },
  "elem-charge-e": {
    "englishName": "Elementary charge e",
    "definition": "单个质子或电子所带电荷量的绝对值，$e = 1.602\\times 10^{-19}\\ \\mathrm{C}$。",
    "formulas": [
      {
        "label": "元电荷（基本电荷）核心关系式",
        "latex": "$F = N_{\\mathrm{A}} \\cdot e \\approx 96485\\ \\mathrm{C\\cdot mol^{-1}}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "常用化学公式计算"
      }
    ],
    "unitConversion": "标准/常用单位：C（库仑）。优先使用国际单位制（SI）：$\\mathrm{K} = ^\\circ\\mathrm{C} + 273.15$，$1\\ \\mathrm{bar} = 100\\ \\mathrm{kPa}$，$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：C（库仑）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 4 章 · 电化学与金属腐蚀）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "所有变化量 $\\Delta X$ 统一规定为“终态减始态”或“产物减反应物”；绝对温度 $T$ 恒为正值。",
    "examExamples": [
      {
        "text": "法拉第常数 $F = N_{\\mathrm{A}} \\cdot e \\approx 96485\\ \\mathrm{C\\cdot mol^{-1}}$。",
        "source": "第 4 章 · 电化学与金属腐蚀"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch4",
        "sectionId": "4.1",
        "conceptId": "4.1_c0",
        "label": "4.1 原电池电极与电子流向"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch4",
        "sectionId": "4.1",
        "exerciseId": "4-1",
        "label": "习题 4-1"
      }
    ],
    "mnemonic": "元电荷（基本电荷）记作 $e$，抓准单位与前提（电化学与金属腐蚀）。"
  },
  "critical-tc": {
    "englishName": "Critical temperature T c",
    "definition": "气体能够仅靠加压实现液化的最高温度，温度高于 $T_{\\mathrm{c}}$ 时无论施加多大压力均不能液化。",
    "formulas": [
      {
        "label": "临界温度核心关系式",
        "latex": "$\\ce{CO2}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "常用化学公式计算"
      }
    ],
    "unitConversion": "标准/常用单位：K 或 °C。优先使用国际单位制（SI）：$\\mathrm{K} = ^\\circ\\mathrm{C} + 273.15$，$1\\ \\mathrm{bar} = 100\\ \\mathrm{kPa}$，$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa}$。",
    "typicalValues": [
      "常用单位：K 或 °C；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "注意结合所在章节（第 1 章 · 热化学与能源）与上下标、单位区分该物理量的定义前提与适用条件。"
      }
    ],
    "signConvention": "所有变化量 $\\Delta X$ 统一规定为“终态减始态”或“产物减反应物”；绝对温度 $T$ 恒为正值。",
    "examExamples": [
      {
        "text": "$\\ce{CO2}$ 临界温度 $T_{\\mathrm{c}} = 31.1\\ ^\\circ\\mathrm{C}$，室温下加压即可液化；$\\ce{N2}$ 的 $T_{\\mathrm{c}} = -147\\ ^\\circ\\mathrm{C}$。",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "conceptId": "1.1_c0",
        "label": "1.1 系统、环境与三类边界"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch1",
        "sectionId": "1.1",
        "exerciseId": "1-1",
        "label": "习题 1-1"
      }
    ],
    "mnemonic": "临界温度记作 $T_{\\mathrm{c}}$，抓准单位与前提（热化学与能源）。"
  },
  "reaction-j": {
    "englishName": "Reaction quotient J",
    "definition": "部分教材和高校无机题库中用以表示反应商的符号（与 $Q$ 完全等价），比较 $J$ 与 $K^{\\ominus}$ 判断反应方向。",
    "formulas": [
      {
        "label": "反应商（记法 J）核心关系式",
        "latex": "$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}} = \\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} + RT\\ln J$",
        "calcTemplateId": "ch2_dg_k",
        "calcChapterId": "ch2",
        "calcLabel": "平衡常数与 ΔG⊖ 联算"
      }
    ],
    "unitConversion": "标准/常用单位：无量纲（1）。标准平衡常数（$K^{\\ominus}, K_{\\mathrm{a}}^{\\ominus}, K_{\\mathrm{b}}^{\\ominus}, K_{\\mathrm{w}}^{\\ominus}, K_{\\mathrm{sp}}^{\\ominus}$）均为无量纲纯数；对数形式 $\\mathrm{p}K = -\\lg K$。",
    "typicalValues": [
      "常用单位：无量纲（1）；计算前请先确认标准态（$298.15\\ \\mathrm{K}$、$100\\ \\mathrm{kPa}$、$1\\ \\mathrm{mol\\cdot L^{-1}}$）条件。"
    ],
    "confusable": [
      {
        "vsSymbol": "Q",
        "vsId": "q-quotient",
        "diff": "$J$ 与 $Q$ 均表示反应商，不同教材符号习惯不同，公式与判据完全一致。"
      }
    ],
    "signConvention": "平衡常数恒为正值，仅随温度与反应计量式改变，不受浓度、压力与催化剂影响。",
    "examExamples": [
      {
        "text": "等温式 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}} = \\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} + RT\\ln J$，$J < K^{\\ominus}$ 正向自发，$J = K^{\\ominus}$ 平衡。",
        "source": "第 2 章 · 反应方向、速率与平衡"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.2",
        "conceptId": "2.2_c0",
        "label": "2.2 标准平衡常数 $K^{\\ominus}$"
      }
    ],
    "exerciseLinks": [
      {
        "chapterId": "ch2",
        "sectionId": "2.1",
        "exerciseId": "2-1",
        "label": "习题 2-1"
      }
    ],
    "mnemonic": "反应商（记法 J）记作 $J$，抓准单位与前提（反应方向、速率与平衡）。"
  }
};

export const SYMBOL_ARCHIVES = {
  ...CORE_SYMBOL_ARCHIVES,
  ...EXTRA_SYMBOL_ARCHIVES,
};

export function getSymbolArchive(id) {
  return SYMBOL_ARCHIVES[id] || getDynamicArchiveById(id) || null;
}
