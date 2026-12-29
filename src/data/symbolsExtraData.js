/**
 * 普通化学（前五章）全站深度扫描扩容符号库（物理量上下标组合 + 全套原子轨道 + 原电池/关系符 + 常用单位 + 高频离子/分子/电对）
 * 与 symbolsData.js 合并为全站唯一符号数据源（Single Source of Truth），按需懒加载。
 */

export const EXTRA_SYMBOLS_DATA = [
  {
    "id": "ka1",
    "symbol": "Kₐ₁",
    "latex": "K_{\\mathrm{a1}}^{\\ominus}",
    "name": "多元弱酸一级解离常数",
    "reading": "K a 1 standard",
    "pinyin": "duoyuanruosuan yijijielichangshu ka1",
    "aliases": [
      "Ka1",
      "Ka1⊖",
      "Kₐ₁",
      "一级电离常数",
      "第一级解离常数"
    ],
    "category": "equilibrium",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "无量纲（标准态）",
    "meaning": "多元弱酸（如 H₂CO₃、H₃PO₄、H₂S）第一步电离出 H⁺ 的平衡常数，通常远大于 Ka2，决定溶液主要 pH。",
    "example": "$\\ce{H2CO3}: K_{\\mathrm{a1}}^{\\ominus}=4.5\\times 10^{-7}$",
    "matchLatex": [
      "K_{\\mathrm{a1}}^{\\ominus}",
      "K_{\\mathrm{a1}}^{\\circ}",
      "K_{a1}^{\\ominus}",
      "K_{a1}^{\\circ}",
      "K_{a1}^\\circ",
      "K_{\\mathrm{a1}}",
      "K_{a1}",
      "K_{\\mathrm{a},1}^{\\ominus}",
      "K_{\\mathrm{a},1}"
    ],
    "matchText": [
      "Ka1",
      "Kₐ₁",
      "Ka1⊖",
      "Ka1°"
    ]
  },
  {
    "id": "ka2",
    "symbol": "Kₐ₂",
    "latex": "K_{\\mathrm{a2}}^{\\ominus}",
    "name": "多元弱酸二级解离常数",
    "reading": "K a 2 standard",
    "pinyin": "duoyuanruosuan erjijielichangshu ka2",
    "aliases": [
      "Ka2",
      "Ka2⊖",
      "Kₐ₂",
      "二级电离常数",
      "第二级解离常数"
    ],
    "category": "equilibrium",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "无量纲（标准态）",
    "meaning": "多元弱酸酸式酸根（如 HCO₃⁻、HS⁻、H₂PO₄⁻）进一步电离出 H⁺ 的平衡常数，且近似等于二元弱酸溶液中酸根离子 [A²⁻] 浓度。",
    "example": "$\\ce{H2CO3}: K_{\\mathrm{a2}}^{\\ominus}=4.7\\times 10^{-11}$",
    "matchLatex": [
      "K_{\\mathrm{a2}}^{\\ominus}",
      "K_{\\mathrm{a2}}^{\\circ}",
      "K_{a2}^{\\ominus}",
      "K_{a2}^{\\circ}",
      "K_{a2}^\\circ",
      "K_{\\mathrm{a2}}",
      "K_{a2}",
      "K_{\\mathrm{a},2}^{\\ominus}",
      "K_{\\mathrm{a},2}"
    ],
    "matchText": [
      "Ka2",
      "Kₐ₂",
      "Ka2⊖",
      "Ka2°"
    ]
  },
  {
    "id": "ka3",
    "symbol": "Kₐ₃",
    "latex": "K_{\\mathrm{a3}}^{\\ominus}",
    "name": "三元弱酸三级解离常数",
    "reading": "K a 3 standard",
    "pinyin": "sanyuanruosuan sanjijielichangshu ka3",
    "aliases": [
      "Ka3",
      "Ka3⊖",
      "Kₐ₃",
      "三级电离常数"
    ],
    "category": "equilibrium",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "无量纲（标准态）",
    "meaning": "三元弱酸（如 H₃PO₄）第三步电离（HPO₄²⁻ ⇌ H⁺ + PO₄³⁻）的标准平衡常数。",
    "example": "$\\ce{H3PO4}: K_{\\mathrm{a3}}^{\\ominus} = 4.8\\times 10^{-13}\\ (\\mathrm{p}K_{\\mathrm{a3}} \\approx 12.32)$",
    "matchLatex": [
      "K_{\\mathrm{a3}}^{\\ominus}",
      "K_{\\mathrm{a3}}^{\\circ}",
      "K_{a3}^{\\ominus}",
      "K_{a3}^{\\circ}",
      "K_{\\mathrm{a3}}",
      "K_{a3}"
    ],
    "matchText": [
      "Ka3",
      "Kₐ₃",
      "Ka3⊖"
    ]
  },
  {
    "id": "kh-hydro",
    "symbol": "Kₕ⊖",
    "latex": "K_{\\mathrm{h}}^{\\ominus}",
    "name": "盐类水解常数",
    "reading": "K h standard",
    "pinyin": "yanleishuijiechangshu kh",
    "aliases": [
      "Kh",
      "Kh⊖",
      "Kₕ",
      "水解常数"
    ],
    "category": "equilibrium",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "无量纲（标准态）",
    "meaning": "强碱弱酸盐或强酸弱碱盐中弱离子与水发生质子转移（水解）的平衡常数，本质上即共轭碱的 Kb⊖ 或共轭酸的 Ka⊖。",
    "example": "$\\ce{Ac-}$ 水解：$K_{\\mathrm{h}}^{\\ominus}=5.7\\times 10^{-10}$",
    "matchLatex": [
      "K_{\\mathrm{h}}^{\\ominus}",
      "K_{\\mathrm{h}}^{\\circ}",
      "K_h^{\\ominus}",
      "K_h^{\\circ}",
      "K_{\\mathrm{h}}",
      "K_h"
    ],
    "matchText": [
      "Kh",
      "Kh⊖",
      "Kₕ",
      "Kₕ⊖"
    ]
  },
  {
    "id": "pkw",
    "symbol": "pKw",
    "latex": "\\mathrm{p}K_{\\mathrm{w}}^{\\ominus}",
    "name": "水的离子积负对数",
    "reading": "p K w",
    "pinyin": "shuidelizijifuduishu pkw",
    "aliases": [
      "pKw",
      "pKw⊖",
      "pK_w"
    ],
    "category": "solution",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "无量纲",
    "meaning": "水的离子积常数负常用对数 $\\mathrm{p}K_{\\mathrm{w}} = -\\lg K_{\\mathrm{w}}^{\\ominus}$，25 °C 时等于 14.00，满足 $\\mathrm{pH}+\\mathrm{pOH}=\\mathrm{p}K_{\\mathrm{w}}$。",
    "example": "25 °C：$\\mathrm{p}K_{\\mathrm{w}}^{\\ominus} = 14.00$",
    "matchLatex": [
      "\\mathrm{p}K_{\\mathrm{w}}^{\\ominus}",
      "\\mathrm{p}K_{\\mathrm{w}}",
      "\\mathrm{p}K_w",
      "pK_{\\mathrm{w}}^{\\ominus}",
      "pK_{\\mathrm{w}}",
      "pK_w"
    ],
    "matchText": [
      "pKw",
      "pKw⊖"
    ]
  },
  {
    "id": "emf",
    "symbol": "EMF",
    "latex": "E_{\\mathrm{MF}}",
    "name": "原电池电动势",
    "reading": "E M F（电动势）",
    "pinyin": "yuandianchi diandongshi emf",
    "aliases": [
      "EMF",
      "E_MF",
      "E池",
      "电动势"
    ],
    "category": "electrochem",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "V（伏特）",
    "meaning": "电流趋于零（可逆平衡）时原电池正极与负极电势之差，$E_{\\mathrm{MF}} = \\varphi_+ - \\varphi_-$。",
    "example": "标准铜锌丹尼尔电池：$E_{\\mathrm{MF}}^{\\ominus} = 0.3419 - (-0.7618) = 1.1037\\ \\mathrm{V}$",
    "matchLatex": [
      "E_{\\mathrm{MF}}^{\\ominus}",
      "E_{\\mathrm{MF}}^{\\circ}",
      "E_{\\mathrm{MF}}",
      "E_{MF}",
      "E_{\\text{池}}^{\\ominus}",
      "E_{\\text{池}}"
    ],
    "matchText": [
      "EMF",
      "E池"
    ]
  },
  {
    "id": "phi-pos",
    "symbol": "φ₊",
    "latex": "\\varphi_+",
    "name": "正极（还原极）电极电势",
    "reading": "phi plus",
    "pinyin": "zhengji dianjidianshi phipos",
    "aliases": [
      "φ+",
      "φ₊",
      "φ+⊖",
      "φ正",
      "正极电势"
    ],
    "category": "electrochem",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "V（伏特）",
    "meaning": "原电池中电势较高的电极（正极，发生还原反应）的电极电势，写在电池图式的右侧。",
    "example": "铜锌电池正极：$\\varphi^{\\ominus}(\\ce{Cu^{2+}/Cu}) = +0.3419\\ \\mathrm{V}$",
    "matchLatex": [
      "\\varphi_+^{\\ominus}",
      "\\varphi_+^{\\circ}",
      "\\varphi_+^\\circ",
      "\\varphi_+",
      "\\varphi_{\\text{正}}^{\\ominus}",
      "\\varphi_{\\text{正}}"
    ],
    "matchText": [
      "φ₊",
      "φ+",
      "φ正"
    ]
  },
  {
    "id": "phi-neg",
    "symbol": "φ₋",
    "latex": "\\varphi_-",
    "name": "负极（氧化极）电极电势",
    "reading": "phi minus",
    "pinyin": "fuji dianjidianshi phineg",
    "aliases": [
      "φ-",
      "φ₋",
      "φ-⊖",
      "φ负",
      "负极电势"
    ],
    "category": "electrochem",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "V（伏特）",
    "meaning": "原电池中电势较低的电极（负极，发生氧化反应）的电极电势，写在电池图式的左侧。",
    "example": "铜锌电池负极：$\\varphi^{\\ominus}(\\ce{Zn^{2+}/Zn}) = -0.7618\\ \\mathrm{V}$",
    "matchLatex": [
      "\\varphi_-^{\\ominus}",
      "\\varphi_-^{\\circ}",
      "\\varphi_-^\\circ",
      "\\varphi_-",
      "\\varphi_{\\text{负}}^{\\ominus}",
      "\\varphi_{\\text{负}}"
    ],
    "matchText": [
      "φ₋",
      "φ-",
      "φ负"
    ]
  },
  {
    "id": "cpm",
    "symbol": "Cₚ,ₘ",
    "latex": "C_{p,\\mathrm{m}}",
    "name": "摩尔定压热容",
    "reading": "C p m",
    "pinyin": "moerdingyarerong cpm",
    "aliases": [
      "Cp,m",
      "Cₚ,ₘ",
      "摩尔定压热容"
    ],
    "category": "thermo",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "J·mol⁻¹·K⁻¹",
    "meaning": "恒压下 1 mol 物质温度升高 1 K 所需吸收的热量；对理想气体满足 $C_{p,\\mathrm{m}} - C_{V,\\mathrm{m}} = R$。",
    "example": "液态水：$C_{p,\\mathrm{m}}(\\ce{H2O,l}) = 75.3\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$",
    "matchLatex": [
      "C_{p,\\mathrm{m}}",
      "C_{\\mathrm{p,m}}",
      "C_{p,m}"
    ],
    "matchText": [
      "Cp,m",
      "Cₚ,ₘ"
    ]
  },
  {
    "id": "cvm",
    "symbol": "C_V,ₘ",
    "latex": "C_{V,\\mathrm{m}}",
    "name": "摩尔定容热容",
    "reading": "C V m",
    "pinyin": "moerdingrongrerong cvm",
    "aliases": [
      "CV,m",
      "Cv,m",
      "C_V,ₘ",
      "摩尔定容热容"
    ],
    "category": "thermo",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "J·mol⁻¹·K⁻¹",
    "meaning": "恒容下 1 mol 物质温度升高 1 K 所需吸收的热量，用于计算理想气体内能变化 $\\Delta U = nC_{V,\\mathrm{m}}\\Delta T$。",
    "example": "单原子理想气体：$C_{V,\\mathrm{m}} = \\frac{3}{2}R$",
    "matchLatex": [
      "C_{V,\\mathrm{m}}",
      "C_{\\mathrm{V,m}}",
      "C_{V,m}",
      "C_{v,\\mathrm{m}}"
    ],
    "matchText": [
      "CV,m",
      "Cv,m",
      "C_V,ₘ"
    ]
  },
  {
    "id": "p-std",
    "symbol": "p⊖",
    "latex": "p^{\\ominus}",
    "name": "标准压力",
    "reading": "p standard",
    "pinyin": "biaozhunyali pstd",
    "aliases": [
      "p⊖",
      "p°",
      "pθ",
      "标准压力",
      "100kPa"
    ],
    "category": "general",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "kPa（100 kPa）",
    "meaning": "热力学标准态规定的参考压力，IUPAC 现行标准为 $p^{\\ominus} = 100\\ \\mathrm{kPa} = 1\\ \\mathrm{bar}$。",
    "example": "标准态气体分压：$p^{\\ominus} = 100\\ \\mathrm{kPa}$",
    "matchLatex": [
      "p^{\\ominus}",
      "p^\\ominus",
      "p^{\\circ}",
      "p^\\circ",
      "p^{\\theta}",
      "p^\\theta"
    ],
    "matchText": [
      "p⊖",
      "p°",
      "pθ"
    ]
  },
  {
    "id": "b-std",
    "symbol": "b⊖",
    "latex": "b^{\\ominus}",
    "name": "标准质量摩尔浓度",
    "reading": "b standard",
    "pinyin": "biaozhunzhiliangmoernongdu bstd",
    "aliases": [
      "b⊖",
      "b°",
      "标准质量摩尔浓度"
    ],
    "category": "solution",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "mol·kg⁻¹（1 mol·kg⁻¹）",
    "meaning": "溶液热力学标准态的质量摩尔浓度基准，$b^{\\ominus} = 1\\ \\mathrm{mol\\cdot kg^{-1}}$。",
    "example": "标准态参考值：$1\\ \\mathrm{mol\\cdot kg^{-1}}$",
    "matchLatex": [
      "b^{\\ominus}",
      "b^\\ominus",
      "b^{\\circ}",
      "b^\\circ"
    ],
    "matchText": [
      "b⊖",
      "b°"
    ]
  },
  {
    "id": "ar-atomic",
    "symbol": "Aᵣ",
    "latex": "A_{\\mathrm{r}}",
    "name": "相对原子质量",
    "reading": "A r",
    "pinyin": "xiangduiyuanzizhiliang ar",
    "aliases": [
      "Ar",
      "Aᵣ",
      "原子量",
      "相对原子质量"
    ],
    "category": "general",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "无量纲（1）",
    "meaning": "元素的平均原子质量与 ¹²C 原子质量的 1/12 之比，无量纲，数值上等于摩尔质量（单位 g·mol⁻¹）。",
    "example": "$A_{\\mathrm{r}}(\\mathrm{H})=1.008$、$A_{\\mathrm{r}}(\\mathrm{C})=12.01$、$A_{\\mathrm{r}}(\\mathrm{O})=16.00$",
    "matchLatex": [
      "A_{\\mathrm{r}}",
      "A_r"
    ],
    "matchText": [
      "Aᵣ"
    ]
  },
  {
    "id": "mr-molar",
    "symbol": "Mᵣ",
    "latex": "M_{\\mathrm{r}}",
    "name": "相对分子质量",
    "reading": "M r",
    "pinyin": "xiangduifenzizhiliang mr",
    "aliases": [
      "Mr",
      "Mᵣ",
      "分子量",
      "相对分子质量"
    ],
    "category": "general",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "无量纲（1）",
    "meaning": "分子中各原子相对原子质量之和，无量纲，常用于依数性测未知物相对分子质量。",
    "example": "$M_{\\mathrm{r}}(\\ce{H2O})=18.02$、$M_{\\mathrm{r}}(\\ce{CaCO3})=100.09$",
    "matchLatex": [
      "M_{\\mathrm{r}}",
      "M_r"
    ],
    "matchText": [
      "Mᵣ"
    ]
  },
  {
    "id": "z-atomic",
    "symbol": "Z",
    "latex": "Z",
    "name": "核电荷数（原子序数）",
    "reading": "Z（原子序数）",
    "pinyin": "hedianheshu yuanzixushu z",
    "aliases": [
      "Z",
      "原子序数",
      "核电荷数",
      "质子数"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "无量纲（整数）",
    "meaning": "原子核中的质子数，决定元素种类，也是计算有效核电荷 $Z^* = Z - \\sigma$ 的起点。",
    "example": "$\\mathrm{Cr}: Z=24$、$\\mathrm{Cu}: Z=29$、$\\mathrm{Mo}: Z=42$（半充满/全充满特例高频考点）",
    "matchLatex": [
      "Z"
    ],
    "matchText": []
  },
  {
    "id": "u-internal",
    "symbol": "U",
    "latex": "U",
    "name": "热力学能（内能）",
    "reading": "U（内能）",
    "pinyin": "relixueneng neineng u",
    "aliases": [
      "U",
      "内能",
      "热力学能"
    ],
    "category": "thermo",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "J 或 kJ",
    "meaning": "体系内部所有微观粒子动能与势能的总和，为广度状态函数，绝对值无法测定，只能测变化量 ΔU。",
    "example": "理想气体内能仅是温度的单值函数：$U = U(T)$",
    "matchLatex": [
      "U"
    ],
    "matchText": []
  },
  {
    "id": "h-enthalpy",
    "symbol": "H",
    "latex": "H",
    "name": "焓",
    "reading": "H（焓）",
    "pinyin": "han enthalpy h",
    "aliases": [
      "H",
      "焓"
    ],
    "category": "thermo",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "J 或 kJ",
    "meaning": "组合状态函数 $H \\equiv U + pV$，其变化量在恒压且无非体积功时等于恒压热 $Q_p$。",
    "example": "恒压反应热 $Q_p = \\Delta H$",
    "matchLatex": [
      "H"
    ],
    "matchText": []
  },
  {
    "id": "s-entropy",
    "symbol": "S",
    "latex": "S",
    "name": "熵",
    "reading": "S（熵）",
    "pinyin": "shang entropy s",
    "aliases": [
      "S",
      "熵",
      "混乱度"
    ],
    "category": "thermo",
    "firstChapter": "ch2",
    "firstChapterLabel": "第 2 章 · 反应方向、速率与平衡",
    "unit": "J·K⁻¹",
    "meaning": "度量体系微观混乱度（无序度）的广度状态函数；由热力学第三定律可知纯物质的绝对熵恒大于 0。",
    "example": "同一物质不同聚集态：$S(\\mathrm{g}) \\gg S(\\mathrm{l}) > S(\\mathrm{s})$",
    "matchLatex": [
      "S"
    ],
    "matchText": []
  },
  {
    "id": "g-gibbs",
    "symbol": "G",
    "latex": "G",
    "name": "吉布斯自由能",
    "reading": "G（吉布斯自由能）",
    "pinyin": "jibusiziyouneng g",
    "aliases": [
      "G",
      "吉布斯自由能",
      "自由能"
    ],
    "category": "thermo",
    "firstChapter": "ch2",
    "firstChapterLabel": "第 2 章 · 反应方向、速率与平衡",
    "unit": "J 或 kJ",
    "meaning": "组合状态函数 $G \\equiv H - TS$，等温等压且无非体积功时，自发过程总是朝 $G$ 减小的方向进行。",
    "example": "等温等压平衡态 $G$ 取极小值，$\\Delta G = 0$",
    "matchLatex": [
      "G"
    ],
    "matchText": []
  },
  {
    "id": "delta-v",
    "symbol": "ΔV",
    "latex": "\\Delta V",
    "name": "体积变化量",
    "reading": "Delta V",
    "pinyin": "tijibianhualiang dv",
    "aliases": [
      "ΔV",
      "dV",
      "体积变化"
    ],
    "category": "thermo",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "m³ 或 L",
    "meaning": "体系终态体积与始态体积之差 $\\Delta V = V_2 - V_1$，决定恒外压体积功 $W = -p_{\\text{外}}\\Delta V$。",
    "example": "气体膨胀 $\\Delta V > 0$，体系对外做功 $W < 0$",
    "matchLatex": [
      "\\Delta V",
      "\\DeltaV"
    ],
    "matchText": [
      "ΔV"
    ]
  },
  {
    "id": "delta-t",
    "symbol": "ΔT",
    "latex": "\\Delta T",
    "name": "温度变化量",
    "reading": "Delta T",
    "pinyin": "wendubianhualiang dt",
    "aliases": [
      "ΔT",
      "dT",
      "温差",
      "温度变化"
    ],
    "category": "thermo",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "K 或 °C",
    "meaning": "体系终温与始温之差 $\\Delta T = T_2 - T_1$，热力学温差与摄氏温差数值完全相等。",
    "example": "弹式量热计常见温升 $\\Delta T \\approx 1\\sim 5\\ \\mathrm{K}$",
    "matchLatex": [
      "\\Delta T",
      "\\DeltaT"
    ],
    "matchText": [
      "ΔT"
    ]
  },
  {
    "id": "sigma-star",
    "symbol": "σ*",
    "latex": "\\sigma^*",
    "name": "σ 反键分子轨道",
    "reading": "sigma star",
    "pinyin": "sigma fanjian fenziguidao sigmastar",
    "aliases": [
      "σ*",
      "sigma*",
      "反键σ轨道"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "原子轨道沿键轴反相（异号）头碰头重叠形成的反键分子轨道，两核间出现节面、能量高于原原子轨道，削弱化学键。",
    "example": "$\\ce{He2}$ 有 2 个 $\\sigma_{1s}$ 和 2 个 $\\sigma_{1s}^*$ 电子，键级为 0 故不存在",
    "matchLatex": [
      "\\sigma^*",
      "\\sigma^{*}",
      "\\sigma_{1\\mathrm{s}}^*",
      "\\sigma_{2\\mathrm{s}}^*",
      "\\sigma_{2\\mathrm{p}}^*",
      "\\sigma_{2p}^*"
    ],
    "matchText": [
      "σ*"
    ]
  },
  {
    "id": "pi-star",
    "symbol": "π*",
    "latex": "\\pi^*",
    "name": "π 反键分子轨道",
    "reading": "pi star",
    "pinyin": "pi fanjian fenziguidao pistar",
    "aliases": [
      "π*",
      "pi*",
      "反键π轨道"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "p 轨道肩并肩反相重叠形成的反键分子轨道，决定 O₂ 分子具有 2 个未成对电子而呈顺磁性。",
    "example": "$\\ce{O2}$ 两个 $\\pi_{2p}^*$ 简并轨道各占 1 个自旋平行电子，完美解释氧气顺磁性",
    "matchLatex": [
      "\\pi^*",
      "\\pi^{*}",
      "\\pi_{2\\mathrm{p}}^*",
      "\\pi_{2p}^*"
    ],
    "matchText": [
      "π*"
    ]
  },
  {
    "id": "v-fwd",
    "symbol": "v正",
    "latex": "v_{\\text{正}}",
    "name": "正反应速率",
    "reading": "v zheng",
    "pinyin": "zhengfanyingsulv vzheng vf",
    "aliases": [
      "v正",
      "v_正",
      "vf",
      "正反应速率"
    ],
    "category": "kinetics",
    "firstChapter": "ch2",
    "firstChapterLabel": "第 2 章 · 反应方向、速率与平衡",
    "unit": "mol·L⁻¹·s⁻¹",
    "meaning": "可逆反应由反应物向产物方向进行的瞬时速率；化学平衡的动力学本质是 $v_{\\text{正}} = v_{\\text{逆}} \\neq 0$。",
    "example": "刚投料时 $v_{\\text{正}}$ 最大、$v_{\\text{逆}}=0$；平衡时二者相等",
    "matchLatex": [
      "v_{\\text{正}}",
      "v_{\\mathrm{正}}",
      "v_{\\mathrm{f}}",
      "v_f"
    ],
    "matchText": [
      "v正",
      "v_正"
    ]
  },
  {
    "id": "v-rev",
    "symbol": "v逆",
    "latex": "v_{\\text{逆}}",
    "name": "逆反应速率",
    "reading": "v ni",
    "pinyin": "nifanyingsulv vni vr",
    "aliases": [
      "v逆",
      "v_逆",
      "vr",
      "逆反应速率"
    ],
    "category": "kinetics",
    "firstChapter": "ch2",
    "firstChapterLabel": "第 2 章 · 反应方向、速率与平衡",
    "unit": "mol·L⁻¹·s⁻¹",
    "meaning": "可逆反应由产物向反应物方向进行的瞬时速率。",
    "example": "催化剂同等倍数加快 $v_{\\text{正}}$ 与 $v_{\\text{逆}}$，不改变平衡位置",
    "matchLatex": [
      "v_{\\text{逆}}",
      "v_{\\mathrm{逆}}",
      "v_{\\mathrm{r}}",
      "v_r"
    ],
    "matchText": [
      "v逆",
      "v_逆"
    ]
  },
  {
    "id": "k-fwd",
    "symbol": "k正",
    "latex": "k_{\\text{正}}",
    "name": "正反应速率常数",
    "reading": "k forward",
    "pinyin": "zhengfanyingsulvchangshu kzheng kf",
    "aliases": [
      "k正",
      "kf",
      "k₊",
      "正反应速率常数"
    ],
    "category": "kinetics",
    "firstChapter": "ch2",
    "firstChapterLabel": "第 2 章 · 反应方向、速率与平衡",
    "unit": "随反应级数而定",
    "meaning": "可逆基元反应中正方向的速率常数，与逆反应速率常数之比等于平衡常数。",
    "example": "仅与温度和催化剂有关，与浓度无关",
    "matchLatex": [
      "k_{\\text{正}}",
      "k_{\\mathrm{f}}",
      "k_f",
      "k_+"
    ],
    "matchText": [
      "k正"
    ]
  },
  {
    "id": "qn-ml",
    "symbol": "mₗ",
    "latex": "m_l",
    "name": "磁量子数（完整写法）",
    "reading": "m sub l",
    "pinyin": "ciliangzishu ml",
    "aliases": [
      "ml",
      "mₗ",
      "m_l",
      "磁量子数"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "无量纲（整数）",
    "meaning": "决定原子轨道在空间中的取向（伸展方向），对给定角量子数 l，可取 $0, \\pm 1, \\dots, \\pm l$ 共 $2l+1$ 个值。",
    "example": "$s(l=0)$: 1 个取向；$p(l=1)$: 3 个取向；$d(l=2)$: 5 个取向；$f(l=3)$: 7 个取向",
    "matchLatex": [
      "m_l",
      "m_{\\mathrm{l}}",
      "m_{l}"
    ],
    "matchText": [
      "mₗ",
      "ml"
    ]
  },
  {
    "id": "orb-s",
    "symbol": "s 轨道",
    "latex": "\\mathrm{s}",
    "name": "s 原子轨道（球形）",
    "reading": "s orbital",
    "pinyin": "sguidao qiuxing s",
    "aliases": [
      "s轨道",
      "s亚层",
      "球形轨道"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "角量子数 $l=0$ 的球形对称原子轨道，无角度节面、有 $n-1$ 个径向节面，每个 s 亚层仅 1 条轨道、最多容纳 2 个电子。",
    "example": "角度节面 $=0$，径向节面 $=n-1$，总节面 $=n-1$",
    "matchLatex": [
      "\\mathrm{s}^1",
      "\\mathrm{s}^2",
      "s^1",
      "s^2"
    ],
    "matchText": [
      "s轨道",
      "s亚层"
    ]
  },
  {
    "id": "orb-p",
    "symbol": "p 轨道",
    "latex": "\\mathrm{p}",
    "name": "p 原子轨道（哑铃形）",
    "reading": "p orbital",
    "pinyin": "pguidao yalingxing p",
    "aliases": [
      "p轨道",
      "p亚层",
      "哑铃形轨道"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "角量子数 $l=1$ 的哑铃形（纺锤形）轨道，从 $n=2$ 开始出现，有 $p_x, p_y, p_z$ 三条简并轨道，最多容纳 6 个电子。",
    "example": "角度节面 $=1$（过核平面），两瓣波函数相位一正一负",
    "matchLatex": [
      "\\mathrm{p}^1",
      "\\mathrm{p}^2",
      "\\mathrm{p}^3",
      "\\mathrm{p}^4",
      "\\mathrm{p}^5",
      "\\mathrm{p}^6",
      "p^6",
      "p^3"
    ],
    "matchText": [
      "p轨道",
      "p亚层"
    ]
  },
  {
    "id": "orb-d",
    "symbol": "d 轨道",
    "latex": "\\mathrm{d}",
    "name": "d 原子轨道（花瓣形）",
    "reading": "d orbital",
    "pinyin": "dguidao huabanxing d",
    "aliases": [
      "d轨道",
      "d亚层",
      "花瓣形轨道"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "角量子数 $l=2$ 的轨道，从 $n=3$ 开始出现，共 5 条简并轨道（$d_{xy}, d_{xz}, d_{yz}, d_{x^2-y^2}, d_{z^2}$），最多容纳 10 个电子。",
    "example": "$d^5$ 半充满（Cr, Mo）与 $d^{10}$ 全充满（Cu, Ag）能量特别稳定",
    "matchLatex": [
      "\\mathrm{d}^5",
      "\\mathrm{d}^{10}",
      "\\mathrm{d}^6",
      "d^5",
      "d^{10}",
      "d^6",
      "d^4",
      "d^9"
    ],
    "matchText": [
      "d轨道",
      "d亚层"
    ]
  },
  {
    "id": "orb-f",
    "symbol": "f 轨道",
    "latex": "\\mathrm{f}",
    "name": "f 原子轨道",
    "reading": "f orbital",
    "pinyin": "fguidao f",
    "aliases": [
      "f轨道",
      "f亚层"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "角量子数 $l=3$ 的轨道，从 $n=4$ 开始出现，共 7 条简并轨道，最多容纳 14 个电子（对应镧系、锕系元素）。",
    "example": "4f 亚层有 7 个方向，最多 14 个电子，填在 6s 之后、5d 之前",
    "matchLatex": [
      "\\mathrm{f}^{14}",
      "\\mathrm{f}^7",
      "f^{14}",
      "f^7"
    ],
    "matchText": [
      "f轨道",
      "f亚层"
    ]
  },
  {
    "id": "orb-1s",
    "symbol": "1s",
    "latex": "1\\mathrm{s}",
    "name": "1s 原子轨道/能级",
    "reading": "1s",
    "pinyin": "1s guidao nengji",
    "aliases": [
      "1s",
      "1s轨道",
      "1s亚层",
      "1s能级",
      "E1s"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "最内层球形轨道，无节面（n-1=0），能量最低。",
    "example": "总节面数 $= n - 1 = 0$，其中角度节面 $= 0$、径向节面 $= 0$",
    "matchLatex": [
      "1\\mathrm{s}",
      "1s",
      "E_{1\\mathrm{s}}",
      "E_{1s}"
    ],
    "matchText": [
      "1s"
    ]
  },
  {
    "id": "orb-2s",
    "symbol": "2s",
    "latex": "2\\mathrm{s}",
    "name": "2s 原子轨道/能级",
    "reading": "2s",
    "pinyin": "2s guidao nengji",
    "aliases": [
      "2s",
      "2s轨道",
      "2s亚层",
      "2s能级",
      "E2s"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "第二层球形轨道，含 1 个球形径向节面，能量略低于 2p（钻穿效应）。",
    "example": "总节面数 $= n - 1 = 1$，其中角度节面 $= 0$、径向节面 $= 1$",
    "matchLatex": [
      "2\\mathrm{s}",
      "2s",
      "E_{2\\mathrm{s}}",
      "E_{2s}"
    ],
    "matchText": [
      "2s"
    ]
  },
  {
    "id": "orb-2p",
    "symbol": "2p",
    "latex": "2\\mathrm{p}",
    "name": "2p 原子轨道/能级",
    "reading": "2p",
    "pinyin": "2p guidao nengji",
    "aliases": [
      "2p",
      "2p轨道",
      "2p亚层",
      "2p能级",
      "E2p"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "第二层哑铃形亚层（px/py/pz），最多 6 个电子，是第二周期主族成键主力。",
    "example": "总节面数 $= n - 1 = 1$，其中角度节面 $= 1$、径向节面 $= 0$",
    "matchLatex": [
      "2\\mathrm{p}",
      "2p",
      "E_{2\\mathrm{p}}",
      "E_{2p}"
    ],
    "matchText": [
      "2p"
    ]
  },
  {
    "id": "orb-3s",
    "symbol": "3s",
    "latex": "3\\mathrm{s}",
    "name": "3s 原子轨道/能级",
    "reading": "3s",
    "pinyin": "3s guidao nengji",
    "aliases": [
      "3s",
      "3s轨道",
      "3s亚层",
      "3s能级",
      "E3s"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "第三层球形轨道，含 2 个径向节面，最多 2 个电子。",
    "example": "总节面数 $= n - 1 = 2$，其中角度节面 $= 0$、径向节面 $= 2$",
    "matchLatex": [
      "3\\mathrm{s}",
      "3s",
      "E_{3\\mathrm{s}}",
      "E_{3s}"
    ],
    "matchText": [
      "3s"
    ]
  },
  {
    "id": "orb-3p",
    "symbol": "3p",
    "latex": "3\\mathrm{p}",
    "name": "3p 原子轨道/能级",
    "reading": "3p",
    "pinyin": "3p guidao nengji",
    "aliases": [
      "3p",
      "3p轨道",
      "3p亚层",
      "3p能级",
      "E3p"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "第三层哑铃形亚层，最多 6 个电子，填充顺序在 3s 后、4s 前。",
    "example": "总节面数 $= n - 1 = 2$，其中角度节面 $= 1$、径向节面 $= 1$",
    "matchLatex": [
      "3\\mathrm{p}",
      "3p",
      "E_{3\\mathrm{p}}",
      "E_{3p}"
    ],
    "matchText": [
      "3p"
    ]
  },
  {
    "id": "orb-3d",
    "symbol": "3d",
    "latex": "3\\mathrm{d}",
    "name": "3d 原子轨道/能级",
    "reading": "3d",
    "pinyin": "3d guidao nengji",
    "aliases": [
      "3d",
      "3d轨道",
      "3d亚层",
      "3d能级",
      "E3d"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "第三层 d 亚层（5 条轨道、10 电子），因能级交错 $E_{4s} < E_{3d}$ 排在 4s 后填充，但失电子先失 4s。",
    "example": "总节面数 $= n - 1 = 2$，其中角度节面 $= 2$、径向节面 $= 0$",
    "matchLatex": [
      "3\\mathrm{d}",
      "3d",
      "E_{3\\mathrm{d}}",
      "E_{3d}"
    ],
    "matchText": [
      "3d"
    ]
  },
  {
    "id": "orb-4s",
    "symbol": "4s",
    "latex": "4\\mathrm{s}",
    "name": "4s 原子轨道/能级",
    "reading": "4s",
    "pinyin": "4s guidao nengji",
    "aliases": [
      "4s",
      "4s轨道",
      "4s亚层",
      "4s能级",
      "E4s"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "第四层 s 轨道，因钻穿效应能量低于 3d（$n+0.7l$: 4.0 < 4.4），先于 3d 填充。",
    "example": "总节面数 $= n - 1 = 3$，其中角度节面 $= 0$、径向节面 $= 3$",
    "matchLatex": [
      "4\\mathrm{s}",
      "4s",
      "E_{4\\mathrm{s}}",
      "E_{4s}"
    ],
    "matchText": [
      "4s"
    ]
  },
  {
    "id": "orb-4p",
    "symbol": "4p",
    "latex": "4\\mathrm{p}",
    "name": "4p 原子轨道/能级",
    "reading": "4p",
    "pinyin": "4p guidao nengji",
    "aliases": [
      "4p",
      "4p轨道",
      "4p亚层",
      "4p能级",
      "E4p"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "第四层 p 亚层，最多 6 个电子，排在 3d 之后填充。",
    "example": "总节面数 $= n - 1 = 3$，其中角度节面 $= 1$、径向节面 $= 2$",
    "matchLatex": [
      "4\\mathrm{p}",
      "4p",
      "E_{4\\mathrm{p}}",
      "E_{4p}"
    ],
    "matchText": [
      "4p"
    ]
  },
  {
    "id": "orb-4d",
    "symbol": "4d",
    "latex": "4\\mathrm{d}",
    "name": "4d 原子轨道/能级",
    "reading": "4d",
    "pinyin": "4d guidao nengji",
    "aliases": [
      "4d",
      "4d轨道",
      "4d亚层",
      "4d能级",
      "E4d"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "第四层 d 亚层，排在 5s 之后，如 Mo(Z=42) 为 $4d^5 5s^1$ 半充满特例。",
    "example": "总节面数 $= n - 1 = 3$，其中角度节面 $= 2$、径向节面 $= 1$",
    "matchLatex": [
      "4\\mathrm{d}",
      "4d",
      "E_{4\\mathrm{d}}",
      "E_{4d}"
    ],
    "matchText": [
      "4d"
    ]
  },
  {
    "id": "orb-4f",
    "symbol": "4f",
    "latex": "4\\mathrm{f}",
    "name": "4f 原子轨道/能级",
    "reading": "4f",
    "pinyin": "4f guidao nengji",
    "aliases": [
      "4f",
      "4f轨道",
      "4f亚层",
      "4f能级",
      "E4f"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "第四层 f 亚层（7 条轨道、14 电子），能级 $4+0.7\\times 3=6.1$，排在 6s 之后。",
    "example": "总节面数 $= n - 1 = 3$，其中角度节面 $= 3$、径向节面 $= 0$",
    "matchLatex": [
      "4\\mathrm{f}",
      "4f",
      "E_{4\\mathrm{f}}",
      "E_{4f}"
    ],
    "matchText": [
      "4f"
    ]
  },
  {
    "id": "orb-px",
    "symbol": "pₓ",
    "latex": "p_x",
    "name": "pₓ 原子轨道",
    "reading": "pₓ",
    "pinyin": "px guidao",
    "aliases": [
      "pₓ",
      "px",
      "pₓ轨道"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "沿 x 轴伸展的 p 轨道，yz 平面为其角度节面。",
    "example": "同亚层不同空间取向的轨道能量简并（相等），最多容 2 电子",
    "matchLatex": [
      "p_x",
      "p_{\\mathrm{x}}",
      "2p_x"
    ],
    "matchText": [
      "pₓ",
      "px"
    ]
  },
  {
    "id": "orb-py",
    "symbol": "pᵧ",
    "latex": "p_y",
    "name": "pᵧ 原子轨道",
    "reading": "pᵧ",
    "pinyin": "py guidao",
    "aliases": [
      "pᵧ",
      "py",
      "pᵧ轨道"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "沿 y 轴伸展的 p 轨道，xz 平面为其角度节面。",
    "example": "同亚层不同空间取向的轨道能量简并（相等），最多容 2 电子",
    "matchLatex": [
      "p_y",
      "p_{\\mathrm{y}}",
      "2p_y"
    ],
    "matchText": [
      "pᵧ",
      "py"
    ]
  },
  {
    "id": "orb-pz",
    "symbol": "p_z",
    "latex": "p_z",
    "name": "p_z 原子轨道",
    "reading": "p_z",
    "pinyin": "pz guidao",
    "aliases": [
      "p_z",
      "pz",
      "p_z轨道"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "沿 z 轴伸展的 p 轨道，xy 平面为其角度节面（常选作键轴形成 σ 键）。",
    "example": "同亚层不同空间取向的轨道能量简并（相等），最多容 2 电子",
    "matchLatex": [
      "p_z",
      "p_{\\mathrm{z}}",
      "2p_z"
    ],
    "matchText": [
      "p_z",
      "pz"
    ]
  },
  {
    "id": "orb-dxy",
    "symbol": "d_xy",
    "latex": "d_{xy}",
    "name": "d_xy 原子轨道",
    "reading": "d_xy",
    "pinyin": "dxy guidao",
    "aliases": [
      "d_xy",
      "dxy",
      "d_xy轨道"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "四瓣位于 xy 平面内、坐标轴角平分线上的 d 轨道。",
    "example": "同亚层不同空间取向的轨道能量简并（相等），最多容 2 电子",
    "matchLatex": [
      "d_{xy}",
      "d_{\\mathrm{xy}}"
    ],
    "matchText": [
      "d_xy",
      "dxy"
    ]
  },
  {
    "id": "orb-dxz",
    "symbol": "d_xz",
    "latex": "d_{xz}",
    "name": "d_xz 原子轨道",
    "reading": "d_xz",
    "pinyin": "dxz guidao",
    "aliases": [
      "d_xz",
      "dxz",
      "d_xz轨道"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "四瓣位于 xz 平面内、坐标轴角平分线上的 d 轨道。",
    "example": "同亚层不同空间取向的轨道能量简并（相等），最多容 2 电子",
    "matchLatex": [
      "d_{xz}",
      "d_{\\mathrm{xz}}"
    ],
    "matchText": [
      "d_xz",
      "dxz"
    ]
  },
  {
    "id": "orb-dyz",
    "symbol": "d_yz",
    "latex": "d_{yz}",
    "name": "d_yz 原子轨道",
    "reading": "d_yz",
    "pinyin": "dyz guidao",
    "aliases": [
      "d_yz",
      "dyz",
      "d_yz轨道"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "四瓣位于 yz 平面内、坐标轴角平分线上的 d 轨道。",
    "example": "同亚层不同空间取向的轨道能量简并（相等），最多容 2 电子",
    "matchLatex": [
      "d_{yz}",
      "d_{\\mathrm{yz}}"
    ],
    "matchText": [
      "d_yz",
      "dyz"
    ]
  },
  {
    "id": "orb-dx2y2",
    "symbol": "d_{x²-y²}",
    "latex": "d_{x^2-y^2}",
    "name": "d_{x²-y²} 原子轨道",
    "reading": "d_{x²-y²}",
    "pinyin": "dx2y2 guidao",
    "aliases": [
      "d_{x²-y²}",
      "dx2y2",
      "d_{x²-y²}轨道"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "四瓣沿 x 轴与 y 轴正负方向伸展的 d 轨道。",
    "example": "同亚层不同空间取向的轨道能量简并（相等），最多容 2 电子",
    "matchLatex": [
      "d_{x^2-y^2}",
      "d_{\\mathrm{x^2-y^2}}"
    ],
    "matchText": [
      "d_{x²-y²}",
      "dx2y2"
    ]
  },
  {
    "id": "orb-dz2",
    "symbol": "d_{z²}",
    "latex": "d_{z^2}",
    "name": "d_{z²} 原子轨道",
    "reading": "d_{z²}",
    "pinyin": "dz2 guidao",
    "aliases": [
      "d_{z²}",
      "dz2",
      "d_{z²}轨道"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "沿 z 轴双瓣外加 xy 平面赤道环的独特 d 轨道（$m=0$）。",
    "example": "同亚层不同空间取向的轨道能量简并（相等），最多容 2 电子",
    "matchLatex": [
      "d_{z^2}",
      "d_{\\mathrm{z^2}}"
    ],
    "matchText": [
      "d_{z²}",
      "dz2"
    ]
  },
  {
    "id": "sym-salt-bridge",
    "symbol": "||",
    "latex": "\\parallel",
    "name": "盐桥符号（双竖线）",
    "reading": "双竖线 / 盐桥",
    "pinyin": "yanqiao shuangshuxian ||",
    "aliases": [
      "||",
      "‖",
      "盐桥",
      "双竖线"
    ],
    "category": "reaction",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "—",
    "meaning": "原电池图式中代表饱和 KCl 等盐桥，作用是沟通内电路、维持两半电池电中性并消除液接电势。",
    "example": "盐桥内常用饱和 $\\ce{KCl}$ 或 $\\ce{KNO3}$ 琼脂凝胶（阴阳离子迁移速率相近）",
    "matchLatex": [
      "\\parallel",
      "\\|"
    ],
    "matchText": [
      "||",
      "‖"
    ]
  },
  {
    "id": "sym-phase-sep",
    "symbol": "|",
    "latex": "\\mid",
    "name": "相界面符号（单竖线）",
    "reading": "单竖线 / 相界面",
    "pinyin": "xiangjiemian danshuxian |",
    "aliases": [
      "|",
      "相界面",
      "单竖线"
    ],
    "category": "reaction",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "—",
    "meaning": "原电池图式中用于分隔不同聚集态的相（如固液相界面 $\\ce{Zn(s) | Zn^{2+}(aq)}$），同相物质间用逗号隔开。",
    "example": "无金属导体参与的电对（如 $\\ce{Fe^{3+}/Fe^{2+}}$、$\\ce{H^+/H2}$）必须加惰性电极 $\\ce{Pt}$ 或石墨并用 `|` 隔开",
    "matchLatex": [
      "\\mid"
    ],
    "matchText": []
  },
  {
    "id": "sym-electron",
    "symbol": "e⁻",
    "latex": "\\ce{e-}",
    "name": "电子",
    "reading": "e minus（电子）",
    "pinyin": "dianzi electron e-",
    "aliases": [
      "e⁻",
      "e-",
      "电子",
      "负电子"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "电荷 −1.602×10⁻¹⁹ C",
    "meaning": "带一个单位负电荷的基本粒子；氧化反应失电子、还原反应得电子，决定电极半反应与原子核外排布。",
    "example": "质量 $9.109\\times 10^{-31}\\ \\mathrm{kg}$，静止电荷 $-1.602\\times 10^{-19}\\ \\mathrm{C}$",
    "matchLatex": [
      "\\ce{e-}",
      "\\ce{e^-}"
    ],
    "matchText": [
      "e⁻",
      "e-"
    ]
  },
  {
    "id": "sym-implies",
    "symbol": "⇒",
    "latex": "\\Rightarrow",
    "name": "推出符号",
    "reading": "推出",
    "pinyin": "tuichu implies =>",
    "aliases": [
      "⇒",
      "=>",
      "推出"
    ],
    "category": "reaction",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "—",
    "meaning": "逻辑与解题步骤推导符号，表示由前者条件可必然推出后者结论。",
    "example": "常用于计算题分步推导与综合判断链",
    "matchLatex": [
      "\\Rightarrow",
      "\\implies"
    ],
    "matchText": [
      "⇒"
    ]
  },
  {
    "id": "sym-sum",
    "symbol": "Σ",
    "latex": "\\sum",
    "name": "求和符号",
    "reading": "Sigma（求和）",
    "pinyin": "qiuhe sigma sum",
    "aliases": [
      "Σ",
      "∑",
      "求和",
      "总和"
    ],
    "category": "general",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "—",
    "meaning": "数学累加求和符号，化学热力学中用于把所有产物与反应物按化学计量数 $\\nu_{\\mathrm{B}}$ 代数相加。",
    "example": "用于 $\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}$、$\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus}$、$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}$ 全部求和计算",
    "matchLatex": [
      "\\sum"
    ],
    "matchText": [
      "Σ",
      "∑"
    ]
  },
  {
    "id": "sym-delta-small",
    "symbol": "δ",
    "latex": "\\delta",
    "name": "部分电荷 / 微小变化量",
    "reading": "delta（小写德尔塔）",
    "pinyin": "bufendianhe delta",
    "aliases": [
      "δ",
      "δ+",
      "δ-",
      "部分电荷"
    ],
    "category": "structure",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "极性共价键中表示非整数的部分正电荷（$\\delta^+$）或部分负电荷（$\\delta^-$），用于判断键的极性与分子偶极矩方向。",
    "example": "$\\ce{H-F}$、$\\ce{H-O}$ 键极性强，易形成氢键",
    "matchLatex": [
      "\\delta^+",
      "\\delta^-",
      "\\delta"
    ],
    "matchText": [
      "δ",
      "δ⁺",
      "δ⁻"
    ]
  },
  {
    "id": "sym-approx",
    "symbol": "≈",
    "latex": "\\approx",
    "name": "约等于",
    "reading": "Approximately Equal（约等于）",
    "pinyin": "约等于 approximately equal",
    "aliases": [
      "≈",
      "约等于",
      "Approximately Equal"
    ],
    "category": "general",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "—",
    "meaning": "近似计算符号，如一元弱酸满足 c/Ka ≥ 400 时可近似忽略已解离浓度。",
    "example": "全站公式推导与近似条件高频符号",
    "matchLatex": [
      "\\approx"
    ],
    "matchText": [
      "≈"
    ]
  },
  {
    "id": "sym-propto",
    "symbol": "∝",
    "latex": "\\propto",
    "name": "正比于",
    "reading": "Proportional To（正比于）",
    "pinyin": "正比于 proportional to",
    "aliases": [
      "∝",
      "正比于",
      "Proportional To"
    ],
    "category": "general",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "—",
    "meaning": "表示两物理量成正比例关系，如理想气体压力与绝对温度成正比。",
    "example": "全站公式推导与近似条件高频符号",
    "matchLatex": [
      "\\propto"
    ],
    "matchText": [
      "∝"
    ]
  },
  {
    "id": "sym-ll",
    "symbol": "≪",
    "latex": "\\ll",
    "name": "远小于",
    "reading": "Much Less Than（远小于）",
    "pinyin": "远小于 much less than",
    "aliases": [
      "≪",
      "远小于",
      "Much Less Than"
    ],
    "category": "general",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "—",
    "meaning": "表示前者数量级远小于后者，常用于酸碱平衡近似判据（如 Ka2 ≪ Ka1）。",
    "example": "全站公式推导与近似条件高频符号",
    "matchLatex": [
      "\\ll"
    ],
    "matchText": [
      "≪"
    ]
  },
  {
    "id": "sym-gg",
    "symbol": "≫",
    "latex": "\\gg",
    "name": "远大于",
    "reading": "Much Greater Than（远大于）",
    "pinyin": "远大于 much greater than",
    "aliases": [
      "≫",
      "远大于",
      "Much Greater Than"
    ],
    "category": "general",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "—",
    "meaning": "表示前者数量级远大于后者，如 $K^{\\ominus} \\gg 1$ 说明反应进行得很完全。",
    "example": "全站公式推导与近似条件高频符号",
    "matchLatex": [
      "\\gg"
    ],
    "matchText": [
      "≫"
    ]
  },
  {
    "id": "sym-le",
    "symbol": "≤",
    "latex": "\\le",
    "name": "小于等于",
    "reading": "Less Than or Equal（小于等于）",
    "pinyin": "小于等于 less than or equal",
    "aliases": [
      "≤",
      "小于等于",
      "Less Than or Equal"
    ],
    "category": "general",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "—",
    "meaning": "不等式约束符号，如角量子数满足 $0 \\le l \\le n-1$。",
    "example": "全站公式推导与近似条件高频符号",
    "matchLatex": [
      "\\le",
      "\\leq"
    ],
    "matchText": [
      "≤"
    ]
  },
  {
    "id": "sym-ge",
    "symbol": "≥",
    "latex": "\\ge",
    "name": "大于等于",
    "reading": "Greater Than or Equal（大于等于）",
    "pinyin": "大于等于 greater than or equal",
    "aliases": [
      "≥",
      "大于等于",
      "Greater Than or Equal"
    ],
    "category": "general",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "—",
    "meaning": "不等式约束符号，如弱酸最简式近似判据 $c/K_{\\mathrm{a}}^{\\ominus} \\ge 400$。",
    "example": "全站公式推导与近似条件高频符号",
    "matchLatex": [
      "\\ge",
      "\\geq"
    ],
    "matchText": [
      "≥"
    ]
  },
  {
    "id": "sym-pm",
    "symbol": "±",
    "latex": "\\pm",
    "name": "正负号",
    "reading": "Plus-Minus（正负号）",
    "pinyin": "正负号 plus-minus",
    "aliases": [
      "±",
      "正负号",
      "Plus-Minus"
    ],
    "category": "general",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "—",
    "meaning": "表示对称正负取值，如磁量子数 $m = 0, \\pm 1, \\dots, \\pm l$ 与自旋量子数 $m_s = \\pm\\frac{1}{2}$。",
    "example": "全站公式推导与近似条件高频符号",
    "matchLatex": [
      "\\pm"
    ],
    "matchText": [
      "±"
    ]
  },
  {
    "id": "sym-neq",
    "symbol": "≠",
    "latex": "\\neq",
    "name": "不等于",
    "reading": "Not Equal（不等于）",
    "pinyin": "不等于 not equal",
    "aliases": [
      "≠",
      "不等于",
      "Not Equal"
    ],
    "category": "general",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "—",
    "meaning": "表示两量不等，如化学平衡时 $v_{\\text{正}} = v_{\\text{逆}} \\neq 0$，极性分子偶极矩 $\\mu \\neq 0$。",
    "example": "全站公式推导与近似条件高频符号",
    "matchLatex": [
      "\\neq",
      "\\ne"
    ],
    "matchText": [
      "≠"
    ]
  },
  {
    "id": "sym-bidi",
    "symbol": "↔",
    "latex": "\\leftrightarrow",
    "name": "双向关联 / 共振箭头",
    "reading": "Double-Headed Arrow（双向关联 / 共振箭头）",
    "pinyin": "双向关联 / 共振箭头 double-headed arrow",
    "aliases": [
      "↔",
      "双向关联 / 共振箭头",
      "Double-Headed Arrow"
    ],
    "category": "general",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "—",
    "meaning": "表示分子共振结构或概念双向等价关联（注意不要与化学可逆平衡 ⇌ 混淆）。",
    "example": "全站公式推导与近似条件高频符号",
    "matchLatex": [
      "\\leftrightarrow"
    ],
    "matchText": [
      "↔"
    ]
  },
  {
    "id": "unit-kj-mol",
    "symbol": "kJ·mol⁻¹",
    "latex": "\\mathrm{kJ\\cdot mol^{-1}}",
    "name": "千焦每摩尔",
    "reading": "Kilojoule per Mole（千焦每摩尔）",
    "pinyin": "千焦每摩尔 kilojoule per mole kj·mol⁻¹",
    "aliases": [
      "kJ·mol⁻¹",
      "千焦每摩尔",
      "Kilojoule per Mole",
      "kJ·mol⁻¹",
      "kJ/mol"
    ],
    "category": "units",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "kJ·mol⁻¹",
    "meaning": "标准摩尔焓变 ΔrHm⊖、吉布斯自由能变 ΔrGm⊖、活化能 Ea 的核心单位。",
    "example": "单位标准印刷正体：$\\mathrm{kJ\\cdot mol^{-1}}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{kJ\\cdot mol^{-1}}",
      "\\mathrm{kJ\\cdot mol}^{-1}",
      "\\mathrm{kJ/mol}"
    ],
    "matchText": [
      "kJ·mol⁻¹",
      "kJ/mol"
    ]
  },
  {
    "id": "unit-j-mol-k",
    "symbol": "J·mol⁻¹·K⁻¹",
    "latex": "\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}",
    "name": "焦每摩尔每开",
    "reading": "Joule per Mole per Kelvin（焦每摩尔每开）",
    "pinyin": "焦每摩尔每开 joule per mole per kelvin j·mol⁻¹·k⁻¹",
    "aliases": [
      "J·mol⁻¹·K⁻¹",
      "焦每摩尔每开",
      "Joule per Mole per Kelvin",
      "J·mol⁻¹·K⁻¹",
      "J/(mol·K)"
    ],
    "category": "units",
    "firstChapter": "ch2",
    "firstChapterLabel": "第 2 章 · 反应方向、速率与平衡",
    "unit": "J·mol⁻¹·K⁻¹",
    "meaning": "标准摩尔熵 Sm⊖、反应熵变 ΔrSm⊖、摩尔气体常数 R（8.314）与摩尔热容的单位。",
    "example": "单位标准印刷正体：$\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}",
      "\\mathrm{J\\cdot mol^{-1}\\cdot K}^{-1}",
      "\\mathrm{J/(mol\\cdot K)}"
    ],
    "matchText": [
      "J·mol⁻¹·K⁻¹",
      "J/(mol·K)"
    ]
  },
  {
    "id": "unit-j-mol",
    "symbol": "J·mol⁻¹",
    "latex": "\\mathrm{J\\cdot mol^{-1}}",
    "name": "焦每摩尔",
    "reading": "Joule per Mole（焦每摩尔）",
    "pinyin": "焦每摩尔 joule per mole j·mol⁻¹",
    "aliases": [
      "J·mol⁻¹",
      "焦每摩尔",
      "Joule per Mole",
      "J·mol⁻¹",
      "J/mol"
    ],
    "category": "units",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "J·mol⁻¹",
    "meaning": "国际单位制摩尔能量单位，直接匹配 R=8.314 J·mol⁻¹·K⁻¹ 与 F=96485 C·mol⁻¹。",
    "example": "单位标准印刷正体：$\\mathrm{J\\cdot mol^{-1}}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{J\\cdot mol^{-1}}",
      "\\mathrm{J/mol}"
    ],
    "matchText": [
      "J·mol⁻¹",
      "J/mol"
    ]
  },
  {
    "id": "unit-j-k",
    "symbol": "J·K⁻¹",
    "latex": "\\mathrm{J\\cdot K^{-1}}",
    "name": "焦每开",
    "reading": "Joule per Kelvin（焦每开）",
    "pinyin": "焦每开 joule per kelvin j·k⁻¹",
    "aliases": [
      "J·K⁻¹",
      "焦每开",
      "Joule per Kelvin",
      "J·K⁻¹"
    ],
    "category": "units",
    "firstChapter": "ch2",
    "firstChapterLabel": "第 2 章 · 反应方向、速率与平衡",
    "unit": "J·K⁻¹",
    "meaning": "体系绝对熵 S、熵变 ΔS 与体系热容 C 的单位。",
    "example": "单位标准印刷正体：$\\mathrm{J\\cdot K^{-1}}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{J\\cdot K^{-1}}"
    ],
    "matchText": [
      "J·K⁻¹"
    ]
  },
  {
    "id": "unit-mol-l",
    "symbol": "mol·L⁻¹",
    "latex": "\\mathrm{mol\\cdot L^{-1}}",
    "name": "摩尔每升",
    "reading": "Mole per Liter (Molarity)（摩尔每升）",
    "pinyin": "摩尔每升 mole per liter (molarity) mol·l⁻¹",
    "aliases": [
      "mol·L⁻¹",
      "摩尔每升",
      "Mole per Liter (Molarity)",
      "mol·L⁻¹",
      "mol/L"
    ],
    "category": "units",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "mol·L⁻¹",
    "meaning": "溶液物质的量浓度 c 的最常用单位，数值上与 mol·dm⁻³ 完全相等。",
    "example": "单位标准印刷正体：$\\mathrm{mol\\cdot L^{-1}}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{mol\\cdot L^{-1}}",
      "\\mathrm{mol\\cdot L}^{-1}",
      "\\mathrm{mol/L}"
    ],
    "matchText": [
      "mol·L⁻¹",
      "mol/L"
    ]
  },
  {
    "id": "unit-mol-dm3",
    "symbol": "mol·dm⁻³",
    "latex": "\\mathrm{mol\\cdot dm^{-3}}",
    "name": "摩尔每立方分米",
    "reading": "Mole per Cubic Decimeter（摩尔每立方分米）",
    "pinyin": "摩尔每立方分米 mole per cubic decimeter mol·dm⁻³",
    "aliases": [
      "mol·dm⁻³",
      "摩尔每立方分米",
      "Mole per Cubic Decimeter",
      "mol·dm⁻³"
    ],
    "category": "units",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "mol·dm⁻³",
    "meaning": "物质的量浓度 c 的国际标准写法，1 dm³ = 1 L，故与 mol·L⁻¹ 等价。",
    "example": "单位标准印刷正体：$\\mathrm{mol\\cdot dm^{-3}}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{mol\\cdot dm^{-3}}",
      "\\mathrm{mol\\cdot dm}^{-3}"
    ],
    "matchText": [
      "mol·dm⁻³"
    ]
  },
  {
    "id": "unit-mol-kg",
    "symbol": "mol·kg⁻¹",
    "latex": "\\mathrm{mol\\cdot kg^{-1}}",
    "name": "摩尔每千克",
    "reading": "Mole per Kilogram (Molality)（摩尔每千克）",
    "pinyin": "摩尔每千克 mole per kilogram (molality) mol·kg⁻¹",
    "aliases": [
      "mol·kg⁻¹",
      "摩尔每千克",
      "Mole per Kilogram (Molality)",
      "mol·kg⁻¹"
    ],
    "category": "units",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "mol·kg⁻¹",
    "meaning": "质量摩尔浓度 b 的单位，用于稀溶液凝固点降低 ΔTf、沸点升高 ΔTb 计算，不受温度影响。",
    "example": "单位标准印刷正体：$\\mathrm{mol\\cdot kg^{-1}}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{mol\\cdot kg^{-1}}",
      "\\mathrm{mol/kg}"
    ],
    "matchText": [
      "mol·kg⁻¹"
    ]
  },
  {
    "id": "unit-g-mol",
    "symbol": "g·mol⁻¹",
    "latex": "\\mathrm{g\\cdot mol^{-1}}",
    "name": "克每摩尔",
    "reading": "Gram per Mole（克每摩尔）",
    "pinyin": "克每摩尔 gram per mole g·mol⁻¹",
    "aliases": [
      "g·mol⁻¹",
      "克每摩尔",
      "Gram per Mole",
      "g·mol⁻¹",
      "g/mol"
    ],
    "category": "units",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "g·mol⁻¹",
    "meaning": "摩尔质量 M 的常用单位，数值上等于相对原子质量 Ar 或相对分子质量 Mr。",
    "example": "单位标准印刷正体：$\\mathrm{g\\cdot mol^{-1}}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{g\\cdot mol^{-1}}",
      "\\mathrm{g/mol}"
    ],
    "matchText": [
      "g·mol⁻¹",
      "g/mol"
    ]
  },
  {
    "id": "unit-g-l",
    "symbol": "g·L⁻¹",
    "latex": "\\mathrm{g\\cdot L^{-1}}",
    "name": "克每升",
    "reading": "Gram per Liter（克每升）",
    "pinyin": "克每升 gram per liter g·l⁻¹",
    "aliases": [
      "g·L⁻¹",
      "克每升",
      "Gram per Liter",
      "g·L⁻¹",
      "g·dm⁻³"
    ],
    "category": "units",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "g·L⁻¹",
    "meaning": "溶液质量浓度 ρ 的单位，除以摩尔质量 M 即得物质的量浓度 c（mol·L⁻¹）。",
    "example": "单位标准印刷正体：$\\mathrm{g\\cdot L^{-1}}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{g\\cdot L^{-1}}",
      "\\mathrm{g\\cdot dm^{-3}}",
      "\\mathrm{g/L}"
    ],
    "matchText": [
      "g·L⁻¹",
      "g·dm⁻³"
    ]
  },
  {
    "id": "unit-mg-dm3",
    "symbol": "mg·dm⁻³",
    "latex": "\\mathrm{mg\\cdot dm^{-3}}",
    "name": "毫克每立方分米",
    "reading": "Milligram per Cubic Decimeter（毫克每立方分米）",
    "pinyin": "毫克每立方分米 milligram per cubic decimeter mg·dm⁻³",
    "aliases": [
      "mg·dm⁻³",
      "毫克每立方分米",
      "Milligram per Cubic Decimeter",
      "mg·dm⁻³",
      "mg·L⁻¹"
    ],
    "category": "units",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "mg·dm⁻³",
    "meaning": "微量溶质质量浓度单位，对稀水溶液约等于 ppm（mg·L⁻¹）。",
    "example": "单位标准印刷正体：$\\mathrm{mg\\cdot dm^{-3}}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{mg\\cdot dm^{-3}}",
      "\\mathrm{mg\\cdot L^{-1}}"
    ],
    "matchText": [
      "mg·dm⁻³",
      "mg·L⁻¹"
    ]
  },
  {
    "id": "unit-c-mol",
    "symbol": "C·mol⁻¹",
    "latex": "\\mathrm{C\\cdot mol^{-1}}",
    "name": "库仑每摩尔",
    "reading": "Coulomb per Mole（库仑每摩尔）",
    "pinyin": "库仑每摩尔 coulomb per mole c·mol⁻¹",
    "aliases": [
      "C·mol⁻¹",
      "库仑每摩尔",
      "Coulomb per Mole",
      "C·mol⁻¹"
    ],
    "category": "units",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "C·mol⁻¹",
    "meaning": "法拉第常数 F = 96485 C·mol⁻¹ 的单位，表示 1 mol 电子所带电荷量。",
    "example": "单位标准印刷正体：$\\mathrm{C\\cdot mol^{-1}}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{C\\cdot mol^{-1}}"
    ],
    "matchText": [
      "C·mol⁻¹"
    ]
  },
  {
    "id": "unit-kj-g",
    "symbol": "kJ·g⁻¹",
    "latex": "\\mathrm{kJ\\cdot g^{-1}}",
    "name": "千焦每克",
    "reading": "Kilojoule per Gram（千焦每克）",
    "pinyin": "千焦每克 kilojoule per gram kj·g⁻¹",
    "aliases": [
      "kJ·g⁻¹",
      "千焦每克",
      "Kilojoule per Gram",
      "kJ·g⁻¹"
    ],
    "category": "units",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "kJ·g⁻¹",
    "meaning": "燃料质量热值（比燃烧热）常用单位，乘以摩尔质量 M 即得摩尔燃烧焓（kJ·mol⁻¹）。",
    "example": "单位标准印刷正体：$\\mathrm{kJ\\cdot g^{-1}}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{kJ\\cdot g^{-1}}",
      "\\mathrm{kJ/g}"
    ],
    "matchText": [
      "kJ·g⁻¹"
    ]
  },
  {
    "id": "unit-kj",
    "symbol": "kJ",
    "latex": "\\mathrm{kJ}",
    "name": "千焦",
    "reading": "Kilojoule（千焦）",
    "pinyin": "千焦 kilojoule kj",
    "aliases": [
      "kJ",
      "千焦",
      "Kilojoule",
      "kJ"
    ],
    "category": "units",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "kJ",
    "meaning": "热化学中反应热 Q、焓变 ΔH、吉布斯自由能变 ΔG 的常用能量单位。",
    "example": "单位标准印刷正体：$\\mathrm{kJ}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{kJ}"
    ],
    "matchText": [
      "kJ"
    ]
  },
  {
    "id": "unit-j",
    "symbol": "J",
    "latex": "\\mathrm{J}",
    "name": "焦耳",
    "reading": "Joule（焦耳）",
    "pinyin": "焦耳 joule j",
    "aliases": [
      "J",
      "焦耳",
      "Joule"
    ],
    "category": "units",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "J",
    "meaning": "能量、热量与功的 SI 基本导出单位（1 J = 1 N·m = 1 Pa·m³ = 1 C·V）。",
    "example": "单位标准印刷正体：$\\mathrm{J}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{J}"
    ],
    "matchText": []
  },
  {
    "id": "unit-mol",
    "symbol": "mol",
    "latex": "\\mathrm{mol}",
    "name": "摩尔",
    "reading": "Mole（摩尔）",
    "pinyin": "摩尔 mole mol",
    "aliases": [
      "mol",
      "摩尔",
      "Mole",
      "mol"
    ],
    "category": "units",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "mol",
    "meaning": "物质的量的 SI 基本单位，1 mol 任何微粒均含阿伏伽德罗常数 NA = 6.022×10²³ 个微粒。",
    "example": "单位标准印刷正体：$\\mathrm{mol}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{mol}"
    ],
    "matchText": [
      "mol"
    ]
  },
  {
    "id": "unit-l",
    "symbol": "L",
    "latex": "\\mathrm{L}",
    "name": "升",
    "reading": "Liter（升）",
    "pinyin": "升 liter l",
    "aliases": [
      "L",
      "升",
      "Liter"
    ],
    "category": "units",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "L",
    "meaning": "溶液与气体体积常用单位，1 L = 1 dm³ = 1000 mL = 10⁻³ m³。",
    "example": "单位标准印刷正体：$\\mathrm{L}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{L}"
    ],
    "matchText": []
  },
  {
    "id": "unit-ml",
    "symbol": "mL",
    "latex": "\\mathrm{mL}",
    "name": "毫升",
    "reading": "Milliliter（毫升）",
    "pinyin": "毫升 milliliter ml",
    "aliases": [
      "mL",
      "毫升",
      "Milliliter",
      "mL"
    ],
    "category": "units",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "mL",
    "meaning": "滴定与缓冲溶液配制中的体积单位，1 mL = 1 cm³ = 10⁻³ L。",
    "example": "单位标准印刷正体：$\\mathrm{mL}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{mL}"
    ],
    "matchText": [
      "mL"
    ]
  },
  {
    "id": "unit-dm3",
    "symbol": "dm³",
    "latex": "\\mathrm{dm^3}",
    "name": "立方分米",
    "reading": "Cubic Decimeter（立方分米）",
    "pinyin": "立方分米 cubic decimeter dm³",
    "aliases": [
      "dm³",
      "立方分米",
      "Cubic Decimeter",
      "dm³"
    ],
    "category": "units",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "dm³",
    "meaning": "体积的国际规范写法，1 dm³ 严格等于 1 L。",
    "example": "单位标准印刷正体：$\\mathrm{dm^3}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{dm^3}",
      "\\mathrm{dm^{3}}"
    ],
    "matchText": [
      "dm³"
    ]
  },
  {
    "id": "unit-cm3",
    "symbol": "cm³",
    "latex": "\\mathrm{cm^3}",
    "name": "立方厘米",
    "reading": "Cubic Centimeter（立方厘米）",
    "pinyin": "立方厘米 cubic centimeter cm³",
    "aliases": [
      "cm³",
      "立方厘米",
      "Cubic Centimeter",
      "cm³"
    ],
    "category": "units",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "cm³",
    "meaning": "小体积单位，1 cm³ = 1 mL = 10⁻⁶ m³。",
    "example": "单位标准印刷正体：$\\mathrm{cm^3}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{cm^3}",
      "\\mathrm{cm^{3}}"
    ],
    "matchText": [
      "cm³"
    ]
  },
  {
    "id": "unit-k",
    "symbol": "K",
    "latex": "\\mathrm{K}",
    "name": "开尔文",
    "reading": "Kelvin（开尔文）",
    "pinyin": "开尔文 kelvin k",
    "aliases": [
      "K",
      "开尔文",
      "Kelvin"
    ],
    "category": "units",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "K",
    "meaning": "热力学绝对温度单位，T(K) = t(°C) + 273.15；所有热力学/平衡/能斯特公式必须用 K！",
    "example": "单位标准印刷正体：$\\mathrm{K}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{K}"
    ],
    "matchText": []
  },
  {
    "id": "unit-celsius",
    "symbol": "°C",
    "latex": "^\\circ\\mathrm{C}",
    "name": "摄氏度",
    "reading": "Degree Celsius（摄氏度）",
    "pinyin": "摄氏度 degree celsius °c",
    "aliases": [
      "°C",
      "摄氏度",
      "Degree Celsius",
      "°C",
      "℃"
    ],
    "category": "units",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "°C",
    "meaning": "日常与实验温度单位，代入化学热力学与电化学公式前必须加 273.15 换算为 K。",
    "example": "单位标准印刷正体：$^\\circ\\mathrm{C}$，数值与单位间留空格",
    "matchLatex": [
      "^\\circ\\mathrm{C}",
      "^{\\circ}\\mathrm{C}",
      "\\mathrm{^\\circ C}"
    ],
    "matchText": [
      "°C",
      "℃"
    ]
  },
  {
    "id": "unit-kpa",
    "symbol": "kPa",
    "latex": "\\mathrm{kPa}",
    "name": "千帕",
    "reading": "Kilopascal（千帕）",
    "pinyin": "千帕 kilopascal kpa",
    "aliases": [
      "kPa",
      "千帕",
      "Kilopascal",
      "kPa"
    ],
    "category": "units",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "kPa",
    "meaning": "气体压力常用单位，热力学标准压力 p⊖ = 100 kPa。",
    "example": "单位标准印刷正体：$\\mathrm{kPa}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{kPa}"
    ],
    "matchText": [
      "kPa"
    ]
  },
  {
    "id": "unit-pa",
    "symbol": "Pa",
    "latex": "\\mathrm{Pa}",
    "name": "帕斯卡",
    "reading": "Pascal（帕斯卡）",
    "pinyin": "帕斯卡 pascal pa",
    "aliases": [
      "Pa",
      "帕斯卡",
      "Pascal",
      "Pa"
    ],
    "category": "units",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "Pa",
    "meaning": "压力的 SI 导出单位（1 Pa = 1 N·m⁻²），10⁵ Pa = 100 kPa = p⊖。",
    "example": "单位标准印刷正体：$\\mathrm{Pa}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{Pa}"
    ],
    "matchText": [
      "Pa"
    ]
  },
  {
    "id": "unit-atm",
    "symbol": "atm",
    "latex": "\\mathrm{atm}",
    "name": "标准大气压",
    "reading": "Standard Atmosphere（标准大气压）",
    "pinyin": "标准大气压 standard atmosphere atm",
    "aliases": [
      "atm",
      "标准大气压",
      "Standard Atmosphere",
      "atm"
    ],
    "category": "units",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "atm",
    "meaning": "传统压力单位，1 atm = 101.325 kPa（注意现行标准压力 p⊖ = 100 kPa ≠ 1 atm）。",
    "example": "单位标准印刷正体：$\\mathrm{atm}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{atm}"
    ],
    "matchText": [
      "atm"
    ]
  },
  {
    "id": "unit-v",
    "symbol": "V",
    "latex": "\\mathrm{V}",
    "name": "伏特",
    "reading": "Volt（伏特）",
    "pinyin": "伏特 volt v",
    "aliases": [
      "V",
      "伏特",
      "Volt"
    ],
    "category": "units",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "V",
    "meaning": "电极电势 φ 与原电池电动势 E 的单位，1 V = 1 J·C⁻¹。",
    "example": "单位标准印刷正体：$\\mathrm{V}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{V}"
    ],
    "matchText": []
  },
  {
    "id": "unit-s-inv",
    "symbol": "s⁻¹",
    "latex": "\\mathrm{s^{-1}}",
    "name": "每秒（一级速率常数单位）",
    "reading": "Reciprocal Second（每秒（一级速率常数单位））",
    "pinyin": "每秒（一级速率常数单位） reciprocal second s⁻¹",
    "aliases": [
      "s⁻¹",
      "每秒（一级速率常数单位）",
      "Reciprocal Second",
      "s⁻¹"
    ],
    "category": "units",
    "firstChapter": "ch2",
    "firstChapterLabel": "第 2 章 · 反应方向、速率与平衡",
    "unit": "s⁻¹",
    "meaning": "一级反应速率常数 k 与频率 ν（Hz）的单位。",
    "example": "单位标准印刷正体：$\\mathrm{s^{-1}}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{s^{-1}}",
      "\\mathrm{s}^{-1}",
      "\\mathrm{min^{-1}}",
      "\\mathrm{h^{-1}}"
    ],
    "matchText": [
      "s⁻¹"
    ]
  },
  {
    "id": "unit-kg",
    "symbol": "kg",
    "latex": "\\mathrm{kg}",
    "name": "千克",
    "reading": "Kilogram（千克）",
    "pinyin": "千克 kilogram kg",
    "aliases": [
      "kg",
      "千克",
      "Kilogram",
      "kg"
    ],
    "category": "units",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "kg",
    "meaning": "质量的 SI 基本单位，质量摩尔浓度分母溶剂质量必须用 kg。",
    "example": "单位标准印刷正体：$\\mathrm{kg}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{kg}"
    ],
    "matchText": [
      "kg"
    ]
  },
  {
    "id": "unit-g",
    "symbol": "g",
    "latex": "\\mathrm{g}",
    "name": "克",
    "reading": "Gram（克）",
    "pinyin": "克 gram g",
    "aliases": [
      "g",
      "克",
      "Gram"
    ],
    "category": "units",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "g",
    "meaning": "实验室称量质量的常用单位，除以摩尔质量（g·mol⁻¹）得物质的量（mol）。",
    "example": "单位标准印刷正体：$\\mathrm{g}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{g}"
    ],
    "matchText": []
  },
  {
    "id": "unit-pm",
    "symbol": "pm",
    "latex": "\\mathrm{pm}",
    "name": "皮米",
    "reading": "Picometer（皮米）",
    "pinyin": "皮米 picometer pm",
    "aliases": [
      "pm",
      "皮米",
      "Picometer",
      "pm"
    ],
    "category": "units",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "pm",
    "meaning": "原子半径、离子半径、键长与晶面间距最常用长度单位，1 pm = 10⁻¹² m。",
    "example": "单位标准印刷正体：$\\mathrm{pm}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{pm}"
    ],
    "matchText": [
      "pm"
    ]
  },
  {
    "id": "unit-nm",
    "symbol": "nm",
    "latex": "\\mathrm{nm}",
    "name": "纳米",
    "reading": "Nanometer（纳米）",
    "pinyin": "纳米 nanometer nm",
    "aliases": [
      "nm",
      "纳米",
      "Nanometer",
      "nm"
    ],
    "category": "units",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "nm",
    "meaning": "光波长（可见光 400–760 nm）常用单位，1 nm = 10⁻⁹ m。",
    "example": "单位标准印刷正体：$\\mathrm{nm}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{nm}"
    ],
    "matchText": [
      "nm"
    ]
  },
  {
    "id": "unit-debye",
    "symbol": "D",
    "latex": "\\mathrm{D}",
    "name": "德拜（偶极矩单位）",
    "reading": "Debye（德拜（偶极矩单位））",
    "pinyin": "德拜（偶极矩单位） debye d",
    "aliases": [
      "D",
      "德拜（偶极矩单位）",
      "Debye"
    ],
    "category": "units",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "D",
    "meaning": "分子偶极矩 μ 的常用单位，μ = 0 为非极性分子，μ > 0 为极性分子。",
    "example": "单位标准印刷正体：$\\mathrm{D}$，数值与单位间留空格",
    "matchLatex": [
      "\\mathrm{D}"
    ],
    "matchText": []
  },
  {
    "id": "ion-h-plus",
    "symbol": "H⁺",
    "latex": "\\ce{H+}",
    "name": "氢离子（质子）",
    "reading": "Hydrogen Ion (Proton)（氢离子（质子））",
    "pinyin": "氢离子（质子） hydrogen ion (proton) h+",
    "aliases": [
      "H⁺",
      "H+",
      "氢离子（质子）",
      "Hydrogen Ion (Proton)",
      "质子",
      "氢离子"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "水溶液酸性的核心微粒（实际以水合氢离子 H₃O⁺ 存在），pH = −lg c(H⁺)。",
    "example": "25 °C 纯水中 $c(\\ce{H+}) = 1.0\\times 10^{-7}\\ \\mathrm{mol\\cdot L^{-1}}$",
    "ceKeys": [
      "H+",
      "H^+"
    ],
    "matchLatex": [
      "\\ce{H+}",
      "\\ce{H^+}"
    ],
    "matchText": [
      "H⁺",
      "H+"
    ]
  },
  {
    "id": "ion-oh-minus",
    "symbol": "OH⁻",
    "latex": "\\ce{OH-}",
    "name": "氢氧根离子",
    "reading": "Hydroxide Ion（氢氧根离子）",
    "pinyin": "氢氧根离子 hydroxide ion oh-",
    "aliases": [
      "OH⁻",
      "OH-",
      "氢氧根离子",
      "Hydroxide Ion",
      "氢氧根"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "水溶液碱性的核心微粒，与 H⁺ 浓度乘积恒等于 Kw⊖ = 1.0×10⁻¹⁴（25 °C）。",
    "example": "25 °C 碱溶液中 $\\mathrm{pOH}=-\\lg c(\\ce{OH-})$",
    "ceKeys": [
      "OH-",
      "OH^-"
    ],
    "matchLatex": [
      "\\ce{OH-}",
      "\\ce{OH^-}"
    ],
    "matchText": [
      "OH⁻",
      "OH-"
    ]
  },
  {
    "id": "ion-h3o-plus",
    "symbol": "H₃O⁺",
    "latex": "\\ce{H3O+}",
    "name": "水合氢离子",
    "reading": "Hydronium Ion（水合氢离子）",
    "pinyin": "水合氢离子 hydronium ion h3o+",
    "aliases": [
      "H₃O⁺",
      "H3O+",
      "水合氢离子",
      "Hydronium Ion"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "质子在水溶液中与水分子配位形成的离子，sp³ 不等性杂化、三角锥形。",
    "example": "布朗斯特酸碱理论中水的共轭酸",
    "ceKeys": [
      "H3O+",
      "H3O^+"
    ],
    "matchLatex": [
      "\\ce{H3O+}",
      "\\ce{H3O^+}"
    ],
    "matchText": [
      "H₃O⁺",
      "H3O+"
    ]
  },
  {
    "id": "ion-cl-minus",
    "symbol": "Cl⁻",
    "latex": "\\ce{Cl-}",
    "name": "氯离子",
    "reading": "Chloride Ion（氯离子）",
    "pinyin": "氯离子 chloride ion cl-",
    "aliases": [
      "Cl⁻",
      "Cl-",
      "氯离子",
      "Chloride Ion"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "强酸 HCl 的共轭碱（几乎不水解），与 Ag⁺ 形成难溶白色沉淀 AgCl。",
    "example": "$K_{\\mathrm{sp}}^{\\ominus}(\\ce{AgCl}) = 1.77\\times 10^{-10}$",
    "ceKeys": [
      "Cl-",
      "Cl^-"
    ],
    "matchLatex": [
      "\\ce{Cl-}",
      "\\ce{Cl^-}"
    ],
    "matchText": [
      "Cl⁻",
      "Cl-"
    ]
  },
  {
    "id": "ion-f-minus",
    "symbol": "F⁻",
    "latex": "\\ce{F-}",
    "name": "氟离子",
    "reading": "Fluoride Ion（氟离子）",
    "pinyin": "氟离子 fluoride ion f-",
    "aliases": [
      "F⁻",
      "F-",
      "氟离子",
      "Fluoride Ion"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "弱酸 HF 的共轭碱，水溶液呈弱碱性（发生水解）。",
    "example": "半径小、电负性最大，$\\ce{HF}$ 存在强分子间氢键",
    "ceKeys": [
      "F-",
      "F^-"
    ],
    "matchLatex": [
      "\\ce{F-}",
      "\\ce{F^-}"
    ],
    "matchText": [
      "F⁻",
      "F-"
    ]
  },
  {
    "id": "ion-br-minus",
    "symbol": "Br⁻",
    "latex": "\\ce{Br-}",
    "name": "溴离子",
    "reading": "Bromide Ion（溴离子）",
    "pinyin": "溴离子 bromide ion br-",
    "aliases": [
      "Br⁻",
      "Br-",
      "溴离子",
      "Bromide Ion"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "强酸 HBr 的共轭碱，与 Ag⁺ 生成淡黄色沉淀 AgBr。",
    "example": "$K_{\\mathrm{sp}}^{\\ominus}(\\ce{AgBr}) = 5.35\\times 10^{-13}$",
    "ceKeys": [
      "Br-",
      "Br^-"
    ],
    "matchLatex": [
      "\\ce{Br-}",
      "\\ce{Br^-}"
    ],
    "matchText": [
      "Br⁻",
      "Br-"
    ]
  },
  {
    "id": "ion-i-minus",
    "symbol": "I⁻",
    "latex": "\\ce{I-}",
    "name": "碘离子",
    "reading": "Iodide Ion（碘离子）",
    "pinyin": "碘离子 iodide ion i-",
    "aliases": [
      "I⁻",
      "I-",
      "碘离子",
      "Iodide Ion"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "—",
    "meaning": "具较强还原性（易被 Fe³⁺、MnO₄⁻、Cl₂ 氧化为 I₂），与 Ag⁺ 生成黄色沉淀 AgI。",
    "example": "$\\varphi^{\\ominus}(\\ce{I2/I-}) = +0.5355\\ \\mathrm{V}$",
    "ceKeys": [
      "I-",
      "I^-"
    ],
    "matchLatex": [
      "\\ce{I-}",
      "\\ce{I^-}"
    ],
    "matchText": [
      "I⁻",
      "I-"
    ]
  },
  {
    "id": "ion-ac-minus",
    "symbol": "Ac⁻",
    "latex": "\\ce{Ac-}",
    "name": "醋酸根离子（CH₃COO⁻）",
    "reading": "Acetate Ion（醋酸根离子（CH₃COO⁻））",
    "pinyin": "醋酸根离子（CH₃COO⁻） acetate ion ac-",
    "aliases": [
      "Ac⁻",
      "Ac-",
      "醋酸根离子（CH₃COO⁻）",
      "Acetate Ion",
      "CH3COO-",
      "CH₃COO⁻",
      "醋酸根",
      "乙酸根"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "弱酸 HAc 的共轭碱，与 HAc 组成最经典的酸性缓冲溶液对（pH ≈ 4.75）。",
    "example": "水解呈弱碱性：$K_{\\mathrm{b}}^{\\ominus}(\\ce{Ac-}) = 5.7\\times 10^{-10}$",
    "ceKeys": [
      "Ac-",
      "Ac^-"
    ],
    "matchLatex": [
      "\\ce{Ac-}",
      "\\ce{Ac^-}"
    ],
    "matchText": [
      "Ac⁻",
      "Ac-",
      "CH3COO-",
      "CH₃COO⁻"
    ]
  },
  {
    "id": "ion-co3-2m",
    "symbol": "CO₃²⁻",
    "latex": "\\ce{CO3^2-}",
    "name": "碳酸根离子",
    "reading": "Carbonate Ion（碳酸根离子）",
    "pinyin": "碳酸根离子 carbonate ion co3^2-",
    "aliases": [
      "CO₃²⁻",
      "CO3^2-",
      "碳酸根离子",
      "Carbonate Ion",
      "CO32-",
      "碳酸根"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "二元弱酸 H₂CO₃ 的二级共轭碱，水解显较强碱性；中心 C 为 sp² 杂化、平面三角形。",
    "example": "一级水解常数 $K_{\\mathrm{h1}}^{\\ominus} = K_{\\mathrm{w}}^{\\ominus}/K_{\\mathrm{a2}}^{\\ominus} = 2.1\\times 10^{-4}$",
    "ceKeys": [
      "CO3^2-",
      "CO3^2^-",
      "CO3^{2-}"
    ],
    "matchLatex": [
      "\\ce{CO3^2-}",
      "\\ce{CO3^2^-}",
      "\\ce{CO3^{2-}}"
    ],
    "matchText": [
      "CO₃²⁻",
      "CO3^2-",
      "CO32-"
    ]
  },
  {
    "id": "ion-hco3-m",
    "symbol": "HCO₃⁻",
    "latex": "\\ce{HCO3-}",
    "name": "碳酸氢根离子",
    "reading": "Bicarbonate Ion（碳酸氢根离子）",
    "pinyin": "碳酸氢根离子 bicarbonate ion hco3-",
    "aliases": [
      "HCO₃⁻",
      "HCO3-",
      "碳酸氢根离子",
      "Bicarbonate Ion",
      "碳酸氢根"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "典型两性离子（既可给质子又可受质子），与 H₂CO₃ 构成人体血液主要缓冲对。",
    "example": "水溶液呈弱碱性（$K_{\\mathrm{b}} > K_{\\mathrm{a2}}$），$\\mathrm{pH}\\approx 8.3$",
    "ceKeys": [
      "HCO3-",
      "HCO3^-"
    ],
    "matchLatex": [
      "\\ce{HCO3-}",
      "\\ce{HCO3^-}"
    ],
    "matchText": [
      "HCO₃⁻",
      "HCO3-"
    ]
  },
  {
    "id": "ion-so4-2m",
    "symbol": "SO₄²⁻",
    "latex": "\\ce{SO4^2-}",
    "name": "硫酸根离子",
    "reading": "Sulfate Ion（硫酸根离子）",
    "pinyin": "硫酸根离子 sulfate ion so4^2-",
    "aliases": [
      "SO₄²⁻",
      "SO4^2-",
      "硫酸根离子",
      "Sulfate Ion",
      "SO42-",
      "硫酸根"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "中心 S 为 sp³ 杂化、正四面体构型；与 Ba²⁺、Pb²⁺ 形成难溶沉淀 BaSO₄、PbSO₄。",
    "example": "$K_{\\mathrm{sp}}^{\\ominus}(\\ce{BaSO4}) = 1.07\\times 10^{-10}$",
    "ceKeys": [
      "SO4^2-",
      "SO4^2^-",
      "SO4^{2-}"
    ],
    "matchLatex": [
      "\\ce{SO4^2-}",
      "\\ce{SO4^2^-}",
      "\\ce{SO4^{2-}}"
    ],
    "matchText": [
      "SO₄²⁻",
      "SO4^2-",
      "SO42-"
    ]
  },
  {
    "id": "ion-hso4-m",
    "symbol": "HSO₄⁻",
    "latex": "\\ce{HSO4-}",
    "name": "硫酸氢根离子",
    "reading": "Hydrogen Sulfate Ion（硫酸氢根离子）",
    "pinyin": "硫酸氢根离子 hydrogen sulfate ion hso4-",
    "aliases": [
      "HSO₄⁻",
      "HSO4-",
      "硫酸氢根离子",
      "Hydrogen Sulfate Ion",
      "硫酸氢根"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "中强酸（$K_{\\mathrm{a2}}^{\\ominus}=1.0\\times 10^{-2}$），水溶液呈明显酸性。",
    "example": "水溶液中以电离为主",
    "ceKeys": [
      "HSO4-",
      "HSO4^-"
    ],
    "matchLatex": [
      "\\ce{HSO4-}",
      "\\ce{HSO4^-}"
    ],
    "matchText": [
      "HSO₄⁻",
      "HSO4-"
    ]
  },
  {
    "id": "ion-s-2m",
    "symbol": "S²⁻",
    "latex": "\\ce{S^2-}",
    "name": "硫离子",
    "reading": "Sulfide Ion（硫离子）",
    "pinyin": "硫离子 sulfide ion s^2-",
    "aliases": [
      "S²⁻",
      "S^2-",
      "硫离子",
      "Sulfide Ion",
      "S2-"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "弱酸 H₂S 的二级共轭碱，强烈水解显强碱性，与多种重金属形成难溶硫化物。",
    "example": "调控溶液 $\\mathrm{pH}$ 可大幅调节 $c(\\ce{S^{2-}})$ 实现分步沉淀",
    "ceKeys": [
      "S^2-",
      "S^2^-",
      "S^{2-}"
    ],
    "matchLatex": [
      "\\ce{S^2-}",
      "\\ce{S^2^-}",
      "\\ce{S^{2-}}"
    ],
    "matchText": [
      "S²⁻",
      "S^2-",
      "S2-"
    ]
  },
  {
    "id": "ion-no3-m",
    "symbol": "NO₃⁻",
    "latex": "\\ce{NO3-}",
    "name": "硝酸根离子",
    "reading": "Nitrate Ion（硝酸根离子）",
    "pinyin": "硝酸根离子 nitrate ion no3-",
    "aliases": [
      "NO₃⁻",
      "NO3-",
      "硝酸根离子",
      "Nitrate Ion",
      "硝酸根"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "中心 N 为 sp² 杂化、平面三角形，含离域大 π 键 $\\Pi_4^6$；酸性条件下具强氧化性。",
    "example": "所有常见硝酸盐均易溶于水",
    "ceKeys": [
      "NO3-",
      "NO3^-"
    ],
    "matchLatex": [
      "\\ce{NO3-}",
      "\\ce{NO3^-}"
    ],
    "matchText": [
      "NO₃⁻",
      "NO3-"
    ]
  },
  {
    "id": "ion-nh4-plus",
    "symbol": "NH₄⁺",
    "latex": "\\ce{NH4+}",
    "name": "铵根离子",
    "reading": "Ammonium Ion（铵根离子）",
    "pinyin": "铵根离子 ammonium ion nh4+",
    "aliases": [
      "NH₄⁺",
      "NH4+",
      "铵根离子",
      "Ammonium Ion",
      "铵根",
      "铵离子"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "弱碱 NH₃ 的共轭酸，中心 N 为 sp³ 等性杂化、正四面体（键角 109°28′）；与 NH₃ 构成经典碱性缓冲对。",
    "example": "$K_{\\mathrm{a}}^{\\ominus}(\\ce{NH4+}) = 5.6\\times 10^{-10}$，$\\mathrm{p}K_{\\mathrm{a}}=9.25$",
    "ceKeys": [
      "NH4+",
      "NH4^+"
    ],
    "matchLatex": [
      "\\ce{NH4+}",
      "\\ce{NH4^+}"
    ],
    "matchText": [
      "NH₄⁺",
      "NH4+"
    ]
  },
  {
    "id": "ion-po4-3m",
    "symbol": "PO₄³⁻",
    "latex": "\\ce{PO4^3-}",
    "name": "磷酸根离子",
    "reading": "Phosphate Ion（磷酸根离子）",
    "pinyin": "磷酸根离子 phosphate ion po4^3-",
    "aliases": [
      "PO₄³⁻",
      "PO4^3-",
      "磷酸根离子",
      "Phosphate Ion",
      "磷酸根"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "三元弱酸 H₃PO₄ 的三级共轭碱，sp³ 杂化正四面体，水溶液水解呈强碱性。",
    "example": "$K_{\\mathrm{h1}}^{\\ominus} = K_{\\mathrm{w}}^{\\ominus}/K_{\\mathrm{a3}}^{\\ominus} = 2.1\\times 10^{-2}$",
    "ceKeys": [
      "PO4^3-",
      "PO4^3^-",
      "PO4^{3-}"
    ],
    "matchLatex": [
      "\\ce{PO4^3-}",
      "\\ce{PO4^3^-}",
      "\\ce{PO4^{3-}}"
    ],
    "matchText": [
      "PO₄³⁻",
      "PO4^3-"
    ]
  },
  {
    "id": "ion-hpo4-2m",
    "symbol": "HPO₄²⁻",
    "latex": "\\ce{HPO4^2-}",
    "name": "磷酸氢根离子",
    "reading": "Hydrogen Phosphate Ion（磷酸氢根离子）",
    "pinyin": "磷酸氢根离子 hydrogen phosphate ion hpo4^2-",
    "aliases": [
      "HPO₄²⁻",
      "HPO4^2-",
      "磷酸氢根离子",
      "Hydrogen Phosphate Ion",
      "磷酸氢根"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "两性离子，与 H₂PO₄⁻ 构成中性范围（pH 6.2–8.2）重要缓冲对。",
    "example": "$\\mathrm{p}K_{\\mathrm{a2}} = 7.21$",
    "ceKeys": [
      "HPO4^2-",
      "HPO4^2^-",
      "HPO4^{2-}"
    ],
    "matchLatex": [
      "\\ce{HPO4^2-}",
      "\\ce{HPO4^2^-}",
      "\\ce{HPO4^{2-}}"
    ],
    "matchText": [
      "HPO₄²⁻",
      "HPO4^2-"
    ]
  },
  {
    "id": "ion-h2po4-m",
    "symbol": "H₂PO₄⁻",
    "latex": "\\ce{H2PO4-}",
    "name": "磷酸二氢根离子",
    "reading": "Dihydrogen Phosphate Ion（磷酸二氢根离子）",
    "pinyin": "磷酸二氢根离子 dihydrogen phosphate ion h2po4-",
    "aliases": [
      "H₂PO₄⁻",
      "H2PO4-",
      "磷酸二氢根离子",
      "Dihydrogen Phosphate Ion",
      "磷酸二氢根"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "两性离子（酸性为主），与 HPO₄²⁻ 构成细胞内主要缓冲体系。",
    "example": "水溶液呈弱酸性（$\\mathrm{pH}\\approx 4.7$）",
    "ceKeys": [
      "H2PO4-",
      "H2PO4^-"
    ],
    "matchLatex": [
      "\\ce{H2PO4-}",
      "\\ce{H2PO4^-}"
    ],
    "matchText": [
      "H₂PO₄⁻",
      "H2PO4-"
    ]
  },
  {
    "id": "ion-mno4-m",
    "symbol": "MnO₄⁻",
    "latex": "\\ce{MnO4-}",
    "name": "高锰酸根离子",
    "reading": "Permanganate Ion（高锰酸根离子）",
    "pinyin": "高锰酸根离子 permanganate ion mno4-",
    "aliases": [
      "MnO₄⁻",
      "MnO4-",
      "高锰酸根离子",
      "Permanganate Ion",
      "高锰酸根"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "—",
    "meaning": "强氧化剂，紫红色；在酸性介质中被还原为无色 Mn²⁺（得 5e⁻），其电极电势强烈受 H⁺ 浓度（pH）影响！",
    "example": "$\\varphi^{\\ominus}(\\ce{MnO4-/Mn^{2+}}) = +1.507\\ \\mathrm{V}$（酸性越强氧化性越强！）",
    "ceKeys": [
      "MnO4-",
      "MnO4^-"
    ],
    "matchLatex": [
      "\\ce{MnO4-}",
      "\\ce{MnO4^-}"
    ],
    "matchText": [
      "MnO₄⁻",
      "MnO4-"
    ]
  },
  {
    "id": "ion-mn-2p",
    "symbol": "Mn²⁺",
    "latex": "\\ce{Mn^2+}",
    "name": "锰(II)离子",
    "reading": "Manganese(II) Ion（锰(II)离子）",
    "pinyin": "锰(II)离子 manganese(ii) ion mn^2+",
    "aliases": [
      "Mn²⁺",
      "Mn^2+",
      "锰(II)离子",
      "Manganese(II) Ion",
      "Mn2+",
      "锰离子"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "—",
    "meaning": "MnO₄⁻ 在酸性溶液中被还原的产物，价电子构型 3d⁵（半充满稳定）。",
    "example": "高锰酸钾滴定终点由无色变浅粉红",
    "ceKeys": [
      "Mn^2+",
      "Mn^2^+",
      "Mn^{2+}"
    ],
    "matchLatex": [
      "\\ce{Mn^2+}",
      "\\ce{Mn^2^+}",
      "\\ce{Mn^{2+}}"
    ],
    "matchText": [
      "Mn²⁺",
      "Mn2+",
      "Mn^2+"
    ]
  },
  {
    "id": "ion-cr2o7-2m",
    "symbol": "Cr₂O₇²⁻",
    "latex": "\\ce{Cr2O7^2-}",
    "name": "重铬酸根离子",
    "reading": "Dichromate Ion（重铬酸根离子）",
    "pinyin": "重铬酸根离子 dichromate ion cr2o7^2-",
    "aliases": [
      "Cr₂O₇²⁻",
      "Cr2O7^2-",
      "重铬酸根离子",
      "Dichromate Ion",
      "重铬酸根"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "—",
    "meaning": "橙红色强氧化剂，酸性条件下被还原为绿色 Cr³⁺（得 6e⁻），电势随 pH 降低而升高。",
    "example": "$\\varphi^{\\ominus}(\\ce{Cr2O7^{2-}/Cr^{3+}}) = +1.36\\ \\mathrm{V}$",
    "ceKeys": [
      "Cr2O7^2-",
      "Cr2O7^2^-",
      "Cr2O7^{2-}"
    ],
    "matchLatex": [
      "\\ce{Cr2O7^2-}",
      "\\ce{Cr2O7^2^-}",
      "\\ce{Cr2O7^{2-}}"
    ],
    "matchText": [
      "Cr₂O₇²⁻",
      "Cr2O7^2-"
    ]
  },
  {
    "id": "ion-cr-3p",
    "symbol": "Cr³⁺",
    "latex": "\\ce{Cr^3+}",
    "name": "铬(III)离子",
    "reading": "Chromium(III) Ion（铬(III)离子）",
    "pinyin": "铬(III)离子 chromium(iii) ion cr^3+",
    "aliases": [
      "Cr³⁺",
      "Cr^3+",
      "铬(III)离子",
      "Chromium(III) Ion",
      "Cr3+",
      "铬离子"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "—",
    "meaning": "重铬酸根在酸性介质中还原的产物，水溶液呈蓝绿色，价电子 3d³。",
    "example": "Cr 原子序数 24，基态排布 $[\\mathrm{Ar}]3d^5 4s^1$",
    "ceKeys": [
      "Cr^3+",
      "Cr^3^+",
      "Cr^{3+}"
    ],
    "matchLatex": [
      "\\ce{Cr^3+}",
      "\\ce{Cr^3^+}",
      "\\ce{Cr^{3+}}"
    ],
    "matchText": [
      "Cr³⁺",
      "Cr3+",
      "Cr^3+"
    ]
  },
  {
    "id": "ion-fe-2p",
    "symbol": "Fe²⁺",
    "latex": "\\ce{Fe^2+}",
    "name": "亚铁离子",
    "reading": "Iron(II) / Ferrous Ion（亚铁离子）",
    "pinyin": "亚铁离子 iron(ii) / ferrous ion fe^2+",
    "aliases": [
      "Fe²⁺",
      "Fe^2+",
      "亚铁离子",
      "Iron(II) / Ferrous Ion",
      "Fe2+"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "—",
    "meaning": "浅绿色，易被氧化为 Fe³⁺，价电子构型 3d⁶（失 4s² 得到）。",
    "example": "$\\varphi^{\\ominus}(\\ce{Fe^{3+}/Fe^{2+}}) = +0.771\\ \\mathrm{V}$",
    "ceKeys": [
      "Fe^2+",
      "Fe^2^+",
      "Fe^{2+}"
    ],
    "matchLatex": [
      "\\ce{Fe^2+}",
      "\\ce{Fe^2^+}",
      "\\ce{Fe^{2+}}"
    ],
    "matchText": [
      "Fe²⁺",
      "Fe2+",
      "Fe^2+"
    ]
  },
  {
    "id": "ion-fe-3p",
    "symbol": "Fe³⁺",
    "latex": "\\ce{Fe^3+}",
    "name": "铁(III)离子",
    "reading": "Iron(III) / Ferric Ion（铁(III)离子）",
    "pinyin": "铁(III)离子 iron(iii) / ferric ion fe^3+",
    "aliases": [
      "Fe³⁺",
      "Fe^3+",
      "铁(III)离子",
      "Iron(III) / Ferric Ion",
      "Fe3+",
      "铁离子",
      "三价铁"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "—",
    "meaning": "黄色，具较强氧化性（可氧化 I⁻、Cu），价电子构型 3d⁵（半充满），水解显酸性。",
    "example": "$\\varphi^{\\ominus}(\\ce{Fe^{3+}/Fe^{2+}}) = +0.771\\ \\mathrm{V}$",
    "ceKeys": [
      "Fe^3+",
      "Fe^3^+",
      "Fe^{3+}"
    ],
    "matchLatex": [
      "\\ce{Fe^3+}",
      "\\ce{Fe^3^+}",
      "\\ce{Fe^{3+}}"
    ],
    "matchText": [
      "Fe³⁺",
      "Fe3+",
      "Fe^3+"
    ]
  },
  {
    "id": "ion-cu-2p",
    "symbol": "Cu²⁺",
    "latex": "\\ce{Cu^2+}",
    "name": "铜(II)离子",
    "reading": "Copper(II) / Cupric Ion（铜(II)离子）",
    "pinyin": "铜(II)离子 copper(ii) / cupric ion cu^2+",
    "aliases": [
      "Cu²⁺",
      "Cu^2+",
      "铜(II)离子",
      "Copper(II) / Cupric Ion",
      "Cu2+",
      "铜离子"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "—",
    "meaning": "蓝色水合离子，原电池高频正极物种，价电子 3d⁹。",
    "example": "$\\varphi^{\\ominus}(\\ce{Cu^{2+}/Cu}) = +0.3419\\ \\mathrm{V}$",
    "ceKeys": [
      "Cu^2+",
      "Cu^2^+",
      "Cu^{2+}"
    ],
    "matchLatex": [
      "\\ce{Cu^2+}",
      "\\ce{Cu^2^+}",
      "\\ce{Cu^{2+}}"
    ],
    "matchText": [
      "Cu²⁺",
      "Cu2+",
      "Cu^2+"
    ]
  },
  {
    "id": "ion-zn-2p",
    "symbol": "Zn²⁺",
    "latex": "\\ce{Zn^2+}",
    "name": "锌离子",
    "reading": "Zinc Ion（锌离子）",
    "pinyin": "锌离子 zinc ion zn^2+",
    "aliases": [
      "Zn²⁺",
      "Zn^2+",
      "锌离子",
      "Zinc Ion",
      "Zn2+"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "—",
    "meaning": "无色，价电子 3d¹⁰（全充满），丹尼尔原电池高频负极产物。",
    "example": "$\\varphi^{\\ominus}(\\ce{Zn^{2+}/Zn}) = -0.7618\\ \\mathrm{V}$",
    "ceKeys": [
      "Zn^2+",
      "Zn^2^+",
      "Zn^{2+}"
    ],
    "matchLatex": [
      "\\ce{Zn^2+}",
      "\\ce{Zn^2^+}",
      "\\ce{Zn^{2+}}"
    ],
    "matchText": [
      "Zn²⁺",
      "Zn2+",
      "Zn^2+"
    ]
  },
  {
    "id": "ion-ag-p",
    "symbol": "Ag⁺",
    "latex": "\\ce{Ag+}",
    "name": "银离子",
    "reading": "Silver Ion（银离子）",
    "pinyin": "银离子 silver ion ag+",
    "aliases": [
      "Ag⁺",
      "Ag+",
      "银离子",
      "Silver Ion"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "—",
    "meaning": "氧化性较强，常考 Ag⁺/Ag 电极及 AgCl/AgBr/AgI 溶度积沉淀平衡与电势联动。",
    "example": "$\\varphi^{\\ominus}(\\ce{Ag^+/Ag}) = +0.7996\\ \\mathrm{V}$",
    "ceKeys": [
      "Ag+",
      "Ag^+"
    ],
    "matchLatex": [
      "\\ce{Ag+}",
      "\\ce{Ag^+}"
    ],
    "matchText": [
      "Ag⁺",
      "Ag+"
    ]
  },
  {
    "id": "ion-pb-2p",
    "symbol": "Pb²⁺",
    "latex": "\\ce{Pb^2+}",
    "name": "铅(II)离子",
    "reading": "Lead(II) Ion（铅(II)离子）",
    "pinyin": "铅(II)离子 lead(ii) ion pb^2+",
    "aliases": [
      "Pb²⁺",
      "Pb^2+",
      "铅(II)离子",
      "Lead(II) Ion",
      "Pb2+",
      "铅离子"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "—",
    "meaning": "与 Cl⁻、I⁻、SO₄²⁻ 形成难溶盐（PbCl₂、PbI₂、PbSO₄），铅蓄电池核心物种。",
    "example": "$\\varphi^{\\ominus}(\\ce{Pb^{2+}/Pb}) = -0.1262\\ \\mathrm{V}$",
    "ceKeys": [
      "Pb^2+",
      "Pb^2^+",
      "Pb^{2+}"
    ],
    "matchLatex": [
      "\\ce{Pb^2+}",
      "\\ce{Pb^2^+}",
      "\\ce{Pb^{2+}}"
    ],
    "matchText": [
      "Pb²⁺",
      "Pb2+",
      "Pb^2+"
    ]
  },
  {
    "id": "ion-sn-2p",
    "symbol": "Sn²⁺",
    "latex": "\\ce{Sn^2+}",
    "name": "亚锡离子",
    "reading": "Tin(II) Ion（亚锡离子）",
    "pinyin": "亚锡离子 tin(ii) ion sn^2+",
    "aliases": [
      "Sn²⁺",
      "Sn^2+",
      "亚锡离子",
      "Tin(II) Ion",
      "Sn2+"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "—",
    "meaning": "强还原剂（易被氧化为 Sn⁴⁺），常用于还原 Fe³⁺、Hg²⁺。",
    "example": "$\\varphi^{\\ominus}(\\ce{Sn^{4+}/Sn^{2+}}) = +0.151\\ \\mathrm{V}$",
    "ceKeys": [
      "Sn^2+",
      "Sn^2^+",
      "Sn^{2+}"
    ],
    "matchLatex": [
      "\\ce{Sn^2+}",
      "\\ce{Sn^2^+}",
      "\\ce{Sn^{2+}}"
    ],
    "matchText": [
      "Sn²⁺",
      "Sn2+",
      "Sn^2+"
    ]
  },
  {
    "id": "ion-sn-4p",
    "symbol": "Sn⁴⁺",
    "latex": "\\ce{Sn^4+}",
    "name": "锡(IV)离子",
    "reading": "Tin(IV) Ion（锡(IV)离子）",
    "pinyin": "锡(IV)离子 tin(iv) ion sn^4+",
    "aliases": [
      "Sn⁴⁺",
      "Sn^4+",
      "锡(IV)离子",
      "Tin(IV) Ion",
      "Sn4+",
      "锡离子"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "—",
    "meaning": "Sn²⁺ 氧化产物，参与 Sn⁴⁺/Sn²⁺ 氧化还原电对。",
    "example": "$\\varphi^{\\ominus}(\\ce{Sn^{4+}/Sn^{2+}}) = +0.151\\ \\mathrm{V}$",
    "ceKeys": [
      "Sn^4+",
      "Sn^4^+",
      "Sn^{4+}"
    ],
    "matchLatex": [
      "\\ce{Sn^4+}",
      "\\ce{Sn^4^+}",
      "\\ce{Sn^{4+}}"
    ],
    "matchText": [
      "Sn⁴⁺",
      "Sn4+",
      "Sn^4+"
    ]
  },
  {
    "id": "ion-ni-2p",
    "symbol": "Ni²⁺",
    "latex": "\\ce{Ni^2+}",
    "name": "镍(II)离子",
    "reading": "Nickel(II) Ion（镍(II)离子）",
    "pinyin": "镍(II)离子 nickel(ii) ion ni^2+",
    "aliases": [
      "Ni²⁺",
      "Ni^2+",
      "镍(II)离子",
      "Nickel(II) Ion",
      "Ni2+",
      "镍离子"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "—",
    "meaning": "绿色离子，电化学常考 Ni²⁺/Ni 电对与原电池计算。",
    "example": "$\\varphi^{\\ominus}(\\ce{Ni^{2+}/Ni}) = -0.257\\ \\mathrm{V}$",
    "ceKeys": [
      "Ni^2+",
      "Ni^2^+",
      "Ni^{2+}"
    ],
    "matchLatex": [
      "\\ce{Ni^2+}",
      "\\ce{Ni^2^+}",
      "\\ce{Ni^{2+}}"
    ],
    "matchText": [
      "Ni²⁺",
      "Ni2+",
      "Ni^2+"
    ]
  },
  {
    "id": "ion-ca-2p",
    "symbol": "Ca²⁺",
    "latex": "\\ce{Ca^2+}",
    "name": "钙离子",
    "reading": "Calcium Ion（钙离子）",
    "pinyin": "钙离子 calcium ion ca^2+",
    "aliases": [
      "Ca²⁺",
      "Ca^2+",
      "钙离子",
      "Calcium Ion",
      "Ca2+"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "常见硬水阳离子，与 CO₃²⁻、C₂O₄²⁻ 生成难溶沉淀 CaCO₃、CaC₂O₄。",
    "example": "$K_{\\mathrm{sp}}^{\\ominus}(\\ce{CaCO3}) = 3.36\\times 10^{-9}$",
    "ceKeys": [
      "Ca^2+",
      "Ca^2^+",
      "Ca^{2+}"
    ],
    "matchLatex": [
      "\\ce{Ca^2+}",
      "\\ce{Ca^2^+}",
      "\\ce{Ca^{2+}}"
    ],
    "matchText": [
      "Ca²⁺",
      "Ca2+",
      "Ca^2+"
    ]
  },
  {
    "id": "ion-mg-2p",
    "symbol": "Mg²⁺",
    "latex": "\\ce{Mg^2+}",
    "name": "镁离子",
    "reading": "Magnesium Ion（镁离子）",
    "pinyin": "镁离子 magnesium ion mg^2+",
    "aliases": [
      "Mg²⁺",
      "Mg^2+",
      "镁离子",
      "Magnesium Ion",
      "Mg2+"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "常见碱土金属离子，与 OH⁻ 生成难溶 Mg(OH)₂（可用 NH₄Cl 溶解）。",
    "example": "$K_{\\mathrm{sp}}^{\\ominus}(\\ce{Mg(OH)2}) = 5.61\\times 10^{-12}$",
    "ceKeys": [
      "Mg^2+",
      "Mg^2^+",
      "Mg^{2+}"
    ],
    "matchLatex": [
      "\\ce{Mg^2+}",
      "\\ce{Mg^2^+}",
      "\\ce{Mg^{2+}}"
    ],
    "matchText": [
      "Mg²⁺",
      "Mg2+",
      "Mg^2+"
    ]
  },
  {
    "id": "ion-ba-2p",
    "symbol": "Ba²⁺",
    "latex": "\\ce{Ba^2+}",
    "name": "钡离子",
    "reading": "Barium Ion（钡离子）",
    "pinyin": "钡离子 barium ion ba^2+",
    "aliases": [
      "Ba²⁺",
      "Ba^2+",
      "钡离子",
      "Barium Ion",
      "Ba2+"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "与 SO₄²⁻、CO₃²⁻ 生成难溶沉淀 BaSO₄、BaCO₃。",
    "example": "$K_{\\mathrm{sp}}^{\\ominus}(\\ce{BaSO4}) = 1.07\\times 10^{-10}$",
    "ceKeys": [
      "Ba^2+",
      "Ba^2^+",
      "Ba^{2+}"
    ],
    "matchLatex": [
      "\\ce{Ba^2+}",
      "\\ce{Ba^2^+}",
      "\\ce{Ba^{2+}}"
    ],
    "matchText": [
      "Ba²⁺",
      "Ba2+",
      "Ba^2+"
    ]
  },
  {
    "id": "ion-na-p",
    "symbol": "Na⁺",
    "latex": "\\ce{Na+}",
    "name": "钠离子",
    "reading": "Sodium Ion（钠离子）",
    "pinyin": "钠离子 sodium ion na+",
    "aliases": [
      "Na⁺",
      "Na+",
      "钠离子",
      "Sodium Ion"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "强碱 NaOH 的阳离子，不水解，常作溶液中的旁观离子。",
    "example": "焰色反应呈黄色",
    "ceKeys": [
      "Na+",
      "Na^+"
    ],
    "matchLatex": [
      "\\ce{Na+}",
      "\\ce{Na^+}"
    ],
    "matchText": [
      "Na⁺",
      "Na+"
    ]
  },
  {
    "id": "ion-k-p",
    "symbol": "K⁺",
    "latex": "\\ce{K+}",
    "name": "钾离子",
    "reading": "Potassium Ion（钾离子）",
    "pinyin": "钾离子 potassium ion k+",
    "aliases": [
      "K⁺",
      "K+",
      "钾离子",
      "Potassium Ion"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "强碱 KOH 的阳离子，不水解；饱和 KCl 是最常用盐桥电解质。",
    "example": "与 Cl⁻ 迁移速率接近，适合做盐桥",
    "ceKeys": [
      "K+",
      "K^+"
    ],
    "matchLatex": [
      "\\ce{K+}",
      "\\ce{K^+}"
    ],
    "matchText": [
      "K⁺",
      "K+"
    ]
  },
  {
    "id": "ion-al-3p",
    "symbol": "Al³⁺",
    "latex": "\\ce{Al^3+}",
    "name": "铝离子",
    "reading": "Aluminum Ion（铝离子）",
    "pinyin": "铝离子 aluminum ion al^3+",
    "aliases": [
      "Al³⁺",
      "Al^3+",
      "铝离子",
      "Aluminum Ion",
      "Al3+"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "高电荷小半径阳离子，水溶液中强烈水解呈酸性，Al(OH)₃ 呈两性。",
    "example": "$\\varphi^{\\ominus}(\\ce{Al^{3+}/Al}) = -1.662\\ \\mathrm{V}$",
    "ceKeys": [
      "Al^3+",
      "Al^3^+",
      "Al^{3+}"
    ],
    "matchLatex": [
      "\\ce{Al^3+}",
      "\\ce{Al^3^+}",
      "\\ce{Al^{3+}}"
    ],
    "matchText": [
      "Al³⁺",
      "Al3+",
      "Al^3+"
    ]
  },
  {
    "id": "ion-c2o4-2m",
    "symbol": "C₂O₄²⁻",
    "latex": "\\ce{C2O4^2-}",
    "name": "草酸根离子",
    "reading": "Oxalate Ion（草酸根离子）",
    "pinyin": "草酸根离子 oxalate ion c2o4^2-",
    "aliases": [
      "C₂O₄²⁻",
      "C2O4^2-",
      "草酸根离子",
      "Oxalate Ion",
      "草酸根"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "—",
    "meaning": "具还原性，在酸性加热条件下被 MnO₄⁻ 氧化为 CO₂。",
    "example": "用于标定 KMnO₄ 标准溶液",
    "ceKeys": [
      "C2O4^2-",
      "C2O4^2^-",
      "C2O4^{2-}"
    ],
    "matchLatex": [
      "\\ce{C2O4^2-}",
      "\\ce{C2O4^2^-}",
      "\\ce{C2O4^{2-}}"
    ],
    "matchText": [
      "C₂O₄²⁻",
      "C2O4^2-"
    ]
  },
  {
    "id": "ion-clo-m",
    "symbol": "ClO⁻",
    "latex": "\\ce{ClO-}",
    "name": "次氯酸根离子",
    "reading": "Hypochlorite Ion（次氯酸根离子）",
    "pinyin": "次氯酸根离子 hypochlorite ion clo-",
    "aliases": [
      "ClO⁻",
      "ClO-",
      "次氯酸根离子",
      "Hypochlorite Ion",
      "次氯酸根"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "弱酸 HClO 的共轭碱，水溶液呈碱性并具强氧化性（84 消毒液有效成分）。",
    "example": "碱性介质中氧化性强",
    "ceKeys": [
      "ClO-",
      "ClO^-"
    ],
    "matchLatex": [
      "\\ce{ClO-}",
      "\\ce{ClO^-}"
    ],
    "matchText": [
      "ClO⁻",
      "ClO-"
    ]
  },
  {
    "id": "sp-h2o",
    "symbol": "H₂O",
    "latex": "\\ce{H2O}",
    "name": "水分子",
    "reading": "Water（水分子）",
    "pinyin": "水分子 water h2o",
    "aliases": [
      "H₂O",
      "H2O",
      "水分子",
      "Water",
      "水"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "中心 O 为 sp³ 不等性杂化（2 对孤对电子），V 形，键角 104.5°，极性分子，分子间存在强氢键。",
    "example": "沸点反常高（100 °C），液态生成焓 $-285.83\\ \\mathrm{kJ\\cdot mol^{-1}}$",
    "ceKeys": [
      "H2O"
    ],
    "matchLatex": [
      "\\ce{H2O}"
    ],
    "matchText": [
      "H₂O",
      "H2O"
    ]
  },
  {
    "id": "sp-h2",
    "symbol": "H₂",
    "latex": "\\ce{H2}",
    "name": "氢气",
    "reading": "Hydrogen Gas（氢气）",
    "pinyin": "氢气 hydrogen gas h2",
    "aliases": [
      "H₂",
      "H2",
      "氢气",
      "Hydrogen Gas"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "—",
    "meaning": "最轻单质，稳定单质标准生成焓为 0；标准氢电极（SHE）规定 φ⊖(H⁺/H₂) = 0.000 V。",
    "example": "非极性双原子分子，共价单键",
    "ceKeys": [
      "H2"
    ],
    "matchLatex": [
      "\\ce{H2}"
    ],
    "matchText": [
      "H₂",
      "H2"
    ]
  },
  {
    "id": "sp-o2",
    "symbol": "O₂",
    "latex": "\\ce{O2}",
    "name": "氧气",
    "reading": "Oxygen Gas（氧气）",
    "pinyin": "氧气 oxygen gas o2",
    "aliases": [
      "O₂",
      "O2",
      "氧气",
      "Oxygen Gas"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "稳定单质 ΔfHm⊖ = 0；分子轨道理论揭示其 π₂p* 上有 2 个未成对电子而具顺磁性，键级 = 2。",
    "example": "顺磁性是分子轨道理论击败价键理论的经典证据",
    "ceKeys": [
      "O2"
    ],
    "matchLatex": [
      "\\ce{O2}"
    ],
    "matchText": [
      "O₂",
      "O2"
    ]
  },
  {
    "id": "sp-n2",
    "symbol": "N₂",
    "latex": "\\ce{N2}",
    "name": "氮气",
    "reading": "Nitrogen Gas（氮气）",
    "pinyin": "氮气 nitrogen gas n2",
    "aliases": [
      "N₂",
      "N2",
      "氮气",
      "Nitrogen Gas"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "分子内含氮氮三键（1 个 σ 键 + 2 个 π 键，键级 = 3），键能高达 946 kJ·mol⁻¹，化学性质极稳定。",
    "example": "反磁性非极性分子",
    "ceKeys": [
      "N2"
    ],
    "matchLatex": [
      "\\ce{N2}"
    ],
    "matchText": [
      "N₂",
      "N2"
    ]
  },
  {
    "id": "sp-cl2",
    "symbol": "Cl₂",
    "latex": "\\ce{Cl2}",
    "name": "氯气",
    "reading": "Chlorine Gas（氯气）",
    "pinyin": "氯气 chlorine gas cl2",
    "aliases": [
      "Cl₂",
      "Cl2",
      "氯气",
      "Chlorine Gas"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "—",
    "meaning": "黄绿色强氧化性气体，标准电极电势 φ⊖(Cl₂/Cl⁻) = +1.358 V。",
    "example": "非极性分子，仅含色散力",
    "ceKeys": [
      "Cl2"
    ],
    "matchLatex": [
      "\\ce{Cl2}"
    ],
    "matchText": [
      "Cl₂",
      "Cl2"
    ]
  },
  {
    "id": "sp-br2",
    "symbol": "Br₂",
    "latex": "\\ce{Br2}",
    "name": "溴单质",
    "reading": "Bromine（溴单质）",
    "pinyin": "溴单质 bromine br2",
    "aliases": [
      "Br₂",
      "Br2",
      "溴单质",
      "Bromine",
      "溴"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "—",
    "meaning": "常温下唯一液态非金属单质，标准电极电势 φ⊖(Br₂/Br⁻) = +1.066 V。",
    "example": "稳定单质状态为液态 $\\ce{Br2(l)}$",
    "ceKeys": [
      "Br2"
    ],
    "matchLatex": [
      "\\ce{Br2}"
    ],
    "matchText": [
      "Br₂",
      "Br2"
    ]
  },
  {
    "id": "sp-i2",
    "symbol": "I₂",
    "latex": "\\ce{I2}",
    "name": "碘单质",
    "reading": "Iodine（碘单质）",
    "pinyin": "碘单质 iodine i2",
    "aliases": [
      "I₂",
      "I2",
      "碘单质",
      "Iodine",
      "碘"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "—",
    "meaning": "紫黑色固体单质，标准电极电势 φ⊖(I₂/I⁻) = +0.5355 V，易溶于 KI 溶液形成 I₃⁻。",
    "example": "分子晶体，仅存在色散力",
    "ceKeys": [
      "I2"
    ],
    "matchLatex": [
      "\\ce{I2}"
    ],
    "matchText": [
      "I₂",
      "I2"
    ]
  },
  {
    "id": "sp-co2",
    "symbol": "CO₂",
    "latex": "\\ce{CO2}",
    "name": "二氧化碳",
    "reading": "Carbon Dioxide（二氧化碳）",
    "pinyin": "二氧化碳 carbon dioxide co2",
    "aliases": [
      "CO₂",
      "CO2",
      "二氧化碳",
      "Carbon Dioxide"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "中心 C 为 sp 杂化，直线形，键角 180°，虽然 C=O 键有极性但对称抵消为非极性分子（μ = 0）。",
    "example": "碳酸钙分解高频计算示范产物，$\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}=-393.51\\ \\mathrm{kJ\\cdot mol^{-1}}$",
    "ceKeys": [
      "CO2"
    ],
    "matchLatex": [
      "\\ce{CO2}"
    ],
    "matchText": [
      "CO₂",
      "CO2"
    ]
  },
  {
    "id": "sp-co",
    "symbol": "CO",
    "latex": "\\ce{CO}",
    "name": "一氧化碳",
    "reading": "Carbon Monoxide（一氧化碳）",
    "pinyin": "一氧化碳 carbon monoxide co",
    "aliases": [
      "CO",
      "一氧化碳",
      "Carbon Monoxide"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "与 N₂ 互为等电子体，键级 = 3（含配位 π 键），弱极性气体，强还原剂与配体。",
    "example": "$\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}(\\ce{CO,g}) = -110.53\\ \\mathrm{kJ\\cdot mol^{-1}}$",
    "ceKeys": [
      "CO"
    ],
    "matchLatex": [
      "\\ce{CO}"
    ],
    "matchText": []
  },
  {
    "id": "sp-nh3",
    "symbol": "NH₃",
    "latex": "\\ce{NH3}",
    "name": "氨分子",
    "reading": "Ammonia（氨分子）",
    "pinyin": "氨分子 ammonia nh3",
    "aliases": [
      "NH₃",
      "NH3",
      "氨分子",
      "Ammonia",
      "氨气",
      "氨水"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "中心 N 为 sp³ 不等性杂化（1 对孤对电子），三角锥形，键角 107.3°，极性分子，分子间有氢键；常见一元弱碱（Kb⊖=1.77×10⁻⁵）。",
    "example": "与 $\\ce{NH4Cl}$ 构成最经典碱性缓冲溶液",
    "ceKeys": [
      "NH3"
    ],
    "matchLatex": [
      "\\ce{NH3}"
    ],
    "matchText": [
      "NH₃",
      "NH3"
    ]
  },
  {
    "id": "sp-ch4",
    "symbol": "CH₄",
    "latex": "\\ce{CH4}",
    "name": "甲烷",
    "reading": "Methane（甲烷）",
    "pinyin": "甲烷 methane ch4",
    "aliases": [
      "CH₄",
      "CH4",
      "甲烷",
      "Methane"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "中心 C 为 sp³ 等性杂化（无孤对电子），正四面体构型，键角 109°28′（109.5°），非极性分子。",
    "example": "4 个 C-H 键完全等同，偶极矩 $\\mu = 0$",
    "ceKeys": [
      "CH4"
    ],
    "matchLatex": [
      "\\ce{CH4}"
    ],
    "matchText": [
      "CH₄",
      "CH4"
    ]
  },
  {
    "id": "sp-hac",
    "symbol": "HAc",
    "latex": "\\ce{HAc}",
    "name": "醋酸（乙酸，CH₃COOH）",
    "reading": "Acetic Acid（醋酸（乙酸，CH₃COOH））",
    "pinyin": "醋酸（乙酸，CH₃COOH） acetic acid hac",
    "aliases": [
      "HAc",
      "醋酸（乙酸，CH₃COOH）",
      "Acetic Acid",
      "CH3COOH",
      "CH₃COOH",
      "醋酸",
      "乙酸"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "最典型一元弱酸，25 °C 下 Ka⊖ = 1.76×10⁻⁵（pKa = 4.75），与 NaAc 构成必考缓冲溶液！",
    "example": "例题 3.3 高频考题主角：$0.1\\ \\mathrm{mol\\cdot L^{-1}}\\ \\ce{HAc}$ 的 $\\mathrm{pH}=2.88$",
    "ceKeys": [
      "HAc"
    ],
    "matchLatex": [
      "\\ce{HAc}"
    ],
    "matchText": [
      "HAc",
      "CH3COOH",
      "CH₃COOH"
    ]
  },
  {
    "id": "sp-hcl",
    "symbol": "HCl",
    "latex": "\\ce{HCl}",
    "name": "氯化氢 / 盐酸",
    "reading": "Hydrochloric Acid（氯化氢 / 盐酸）",
    "pinyin": "氯化氢 / 盐酸 hydrochloric acid hcl",
    "aliases": [
      "HCl",
      "氯化氢 / 盐酸",
      "Hydrochloric Acid",
      "盐酸",
      "氯化氢"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "典型一元强酸，水溶液中完全电离；极性共价分子（取向力+诱导力+色散力）。",
    "example": "$0.01\\ \\mathrm{mol\\cdot L^{-1}}\\ \\ce{HCl}$ 的 $\\mathrm{pH} = 2.00$",
    "ceKeys": [
      "HCl"
    ],
    "matchLatex": [
      "\\ce{HCl}"
    ],
    "matchText": [
      "HCl"
    ]
  },
  {
    "id": "sp-hf",
    "symbol": "HF",
    "latex": "\\ce{HF}",
    "name": "氟化氢 / 氢氟酸",
    "reading": "Hydrogen Fluoride（氟化氢 / 氢氟酸）",
    "pinyin": "氟化氢 / 氢氟酸 hydrogen fluoride hf",
    "aliases": [
      "HF",
      "氟化氢 / 氢氟酸",
      "Hydrogen Fluoride",
      "氟化氢",
      "氢氟酸"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "因存在极强分子间氢键，沸点（19.5 °C）远高于 HCl/HBr/HI；水溶液中为弱酸。",
    "example": "卤化氢沸点反常经典考题",
    "ceKeys": [
      "HF"
    ],
    "matchLatex": [
      "\\ce{HF}"
    ],
    "matchText": []
  },
  {
    "id": "sp-naoh",
    "symbol": "NaOH",
    "latex": "\\ce{NaOH}",
    "name": "氢氧化钠",
    "reading": "Sodium Hydroxide（氢氧化钠）",
    "pinyin": "氢氧化钠 sodium hydroxide naoh",
    "aliases": [
      "NaOH",
      "氢氧化钠",
      "Sodium Hydroxide",
      "烧碱"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "典型一元强碱，水溶液中完全电离，常用于滴定弱酸与配制缓冲液。",
    "example": "$0.01\\ \\mathrm{mol\\cdot L^{-1}}\\ \\ce{NaOH}$ 的 $\\mathrm{pH} = 12.00$",
    "ceKeys": [
      "NaOH"
    ],
    "matchLatex": [
      "\\ce{NaOH}"
    ],
    "matchText": [
      "NaOH"
    ]
  },
  {
    "id": "sp-nacl",
    "symbol": "NaCl",
    "latex": "\\ce{NaCl}",
    "name": "氯化钠",
    "reading": "Sodium Chloride（氯化钠）",
    "pinyin": "氯化钠 sodium chloride nacl",
    "aliases": [
      "NaCl",
      "氯化钠",
      "Sodium Chloride",
      "食盐"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "强酸强碱盐，水溶液呈中性（pH=7）；典型离子晶体（晶格能高、熔点高）。",
    "example": "范特霍夫因子稀溶液近似 $i \\approx 2$",
    "ceKeys": [
      "NaCl"
    ],
    "matchLatex": [
      "\\ce{NaCl}"
    ],
    "matchText": [
      "NaCl"
    ]
  },
  {
    "id": "sp-naac",
    "symbol": "NaAc",
    "latex": "\\ce{NaAc}",
    "name": "醋酸钠（CH₃COONa）",
    "reading": "Sodium Acetate（醋酸钠（CH₃COONa））",
    "pinyin": "醋酸钠（CH₃COONa） sodium acetate naac",
    "aliases": [
      "NaAc",
      "醋酸钠（CH₃COONa）",
      "Sodium Acetate",
      "CH3COONa",
      "醋酸钠",
      "乙酸钠"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "强碱弱酸盐，水溶液因 Ac⁻ 水解显弱碱性；加入 HAc 中产生同离子效应并组成缓冲溶液。",
    "example": "加入 HAc 溶液中使解离度 $\\alpha$ 急剧降低",
    "ceKeys": [
      "NaAc"
    ],
    "matchLatex": [
      "\\ce{NaAc}"
    ],
    "matchText": [
      "NaAc",
      "CH3COONa"
    ]
  },
  {
    "id": "sp-nh4cl",
    "symbol": "NH₄Cl",
    "latex": "\\ce{NH4Cl}",
    "name": "氯化铵",
    "reading": "Ammonium Chloride（氯化铵）",
    "pinyin": "氯化铵 ammonium chloride nh4cl",
    "aliases": [
      "NH₄Cl",
      "NH4Cl",
      "氯化铵",
      "Ammonium Chloride"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "强酸弱碱盐，水溶液因 NH₄⁺ 水解呈弱酸性；与氨水组成 NH₃–NH₄Cl 缓冲对。",
    "example": "可溶解 $\\ce{Mg(OH)2}$ 沉淀",
    "ceKeys": [
      "NH4Cl"
    ],
    "matchLatex": [
      "\\ce{NH4Cl}"
    ],
    "matchText": [
      "NH₄Cl",
      "NH4Cl"
    ]
  },
  {
    "id": "sp-agcl",
    "symbol": "AgCl",
    "latex": "\\ce{AgCl}",
    "name": "氯化银",
    "reading": "Silver Chloride（氯化银）",
    "pinyin": "氯化银 silver chloride agcl",
    "aliases": [
      "AgCl",
      "氯化银",
      "Silver Chloride"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "难溶白色强电解质，AB 型溶度积典型代表：$K_{\\mathrm{sp}}^{\\ominus} = 1.77\\times 10^{-10}$。",
    "example": "纯水中溶解度 $s = \\sqrt{K_{\\mathrm{sp}}^{\\ominus}} = 1.33\\times 10^{-5}\\ \\mathrm{mol\\cdot L^{-1}}$",
    "ceKeys": [
      "AgCl"
    ],
    "matchLatex": [
      "\\ce{AgCl}"
    ],
    "matchText": [
      "AgCl"
    ]
  },
  {
    "id": "sp-agbr",
    "symbol": "AgBr",
    "latex": "\\ce{AgBr}",
    "name": "溴化银",
    "reading": "Silver Bromide（溴化银）",
    "pinyin": "溴化银 silver bromide agbr",
    "aliases": [
      "AgBr",
      "溴化银",
      "Silver Bromide"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "难溶淡黄色沉淀，$K_{\\mathrm{sp}}^{\\ominus} = 5.35\\times 10^{-13}$，比 AgCl 更难溶。",
    "example": "分步沉淀中先于 AgCl 析出",
    "ceKeys": [
      "AgBr"
    ],
    "matchLatex": [
      "\\ce{AgBr}"
    ],
    "matchText": [
      "AgBr"
    ]
  },
  {
    "id": "sp-caco3",
    "symbol": "CaCO₃",
    "latex": "\\ce{CaCO3}",
    "name": "碳酸钙",
    "reading": "Calcium Carbonate（碳酸钙）",
    "pinyin": "碳酸钙 calcium carbonate caco3",
    "aliases": [
      "CaCO₃",
      "CaCO3",
      "碳酸钙",
      "Calcium Carbonate"
    ],
    "category": "species",
    "firstChapter": "ch2",
    "firstChapterLabel": "第 2 章 · 反应方向、速率与平衡",
    "unit": "—",
    "meaning": "老师重点强调的一二章热力学综合大题模板主角：$\\ce{CaCO3(s) -> CaO(s) + CO2(g)}$（吸热熵增，高温自发）。",
    "example": "高温转变温度 $T_{\\text{转}} = \\Delta H / \\Delta S \\approx 1110\\ \\mathrm{K}$",
    "ceKeys": [
      "CaCO3"
    ],
    "matchLatex": [
      "\\ce{CaCO3}"
    ],
    "matchText": [
      "CaCO₃",
      "CaCO3"
    ]
  },
  {
    "id": "sp-cao",
    "symbol": "CaO",
    "latex": "\\ce{CaO}",
    "name": "氧化钙",
    "reading": "Calcium Oxide（氧化钙）",
    "pinyin": "氧化钙 calcium oxide cao",
    "aliases": [
      "CaO",
      "氧化钙",
      "Calcium Oxide",
      "生石灰"
    ],
    "category": "species",
    "firstChapter": "ch2",
    "firstChapterLabel": "第 2 章 · 反应方向、速率与平衡",
    "unit": "—",
    "meaning": "CaCO₃ 热分解固体产物，纯固体不写入平衡常数与反应商表达式！",
    "example": "计算 $K^{\\ominus}$ 时纯固体活度为 1",
    "ceKeys": [
      "CaO"
    ],
    "matchLatex": [
      "\\ce{CaO}"
    ],
    "matchText": [
      "CaO"
    ]
  },
  {
    "id": "sp-so2",
    "symbol": "SO₂",
    "latex": "\\ce{SO2}",
    "name": "二氧化硫",
    "reading": "Sulfur Dioxide（二氧化硫）",
    "pinyin": "二氧化硫 sulfur dioxide so2",
    "aliases": [
      "SO₂",
      "SO2",
      "二氧化硫",
      "Sulfur Dioxide"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "中心 S 为 sp² 不等性杂化（1 对孤对电子），V 形，键角约 119.5°，极性分子。",
    "example": "对比 $\\ce{CO2}$（sp 直线非极性）与 $\\ce{SO3}$（sp² 平面三角非极性）",
    "ceKeys": [
      "SO2"
    ],
    "matchLatex": [
      "\\ce{SO2}"
    ],
    "matchText": [
      "SO₂",
      "SO2"
    ]
  },
  {
    "id": "sp-so3",
    "symbol": "SO₃",
    "latex": "\\ce{SO3}",
    "name": "三氧化硫",
    "reading": "Sulfur Trioxide（三氧化硫）",
    "pinyin": "三氧化硫 sulfur trioxide so3",
    "aliases": [
      "SO₃",
      "SO3",
      "三氧化硫",
      "Sulfur Trioxide"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "中心 S 为 sp² 杂化（无孤对电子），平面正三角形，键角 120°，非极性分子。",
    "example": "含离域大 π 键 $\\Pi_4^6$",
    "ceKeys": [
      "SO3"
    ],
    "matchLatex": [
      "\\ce{SO3}"
    ],
    "matchText": [
      "SO₃",
      "SO3"
    ]
  },
  {
    "id": "sp-h2s",
    "symbol": "H₂S",
    "latex": "\\ce{H2S}",
    "name": "硫化氢",
    "reading": "Hydrogen Sulfide（硫化氢）",
    "pinyin": "硫化氢 hydrogen sulfide h2s",
    "aliases": [
      "H₂S",
      "H2S",
      "硫化氢",
      "Hydrogen Sulfide"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "二元弱酸，V 形极性分子（键角 92.1°，分子间无氢键故沸点远低于水；考试按课堂模型常答不等性 sp³）。",
    "example": "$K_{\\mathrm{a1}}^{\\ominus}=1.1\\times 10^{-7},\\ K_{\\mathrm{a2}}^{\\ominus}=1.3\\times 10^{-13}$",
    "ceKeys": [
      "H2S"
    ],
    "matchLatex": [
      "\\ce{H2S}"
    ],
    "matchText": [
      "H₂S",
      "H2S"
    ]
  },
  {
    "id": "sp-ph3",
    "symbol": "PH₃",
    "latex": "\\ce{PH3}",
    "name": "磷化氢",
    "reading": "Phosphine（磷化氢）",
    "pinyin": "磷化氢 phosphine ph3",
    "aliases": [
      "PH₃",
      "PH3",
      "磷化氢",
      "Phosphine"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "三角锥形极性分子（键角 93.3°，无氢键；考试按课堂模型常归为不等性 sp³）。",
    "example": "沸点低于 $\\ce{NH3}$（因无氢键）",
    "ceKeys": [
      "PH3"
    ],
    "matchLatex": [
      "\\ce{PH3}"
    ],
    "matchText": [
      "PH₃",
      "PH3"
    ]
  },
  {
    "id": "sp-bf3",
    "symbol": "BF₃",
    "latex": "\\ce{BF3}",
    "name": "三氟化硼",
    "reading": "Boron Trifluoride（三氟化硼）",
    "pinyin": "三氟化硼 boron trifluoride bf3",
    "aliases": [
      "BF₃",
      "BF3",
      "三氟化硼",
      "Boron Trifluoride"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "中心 B 为 sp² 等性杂化（无孤对电子），平面正三角形，键角 120°，非极性分子。",
    "example": "典型路易斯酸（缺电子）",
    "ceKeys": [
      "BF3"
    ],
    "matchLatex": [
      "\\ce{BF3}"
    ],
    "matchText": [
      "BF₃",
      "BF3"
    ]
  },
  {
    "id": "sp-becl2",
    "symbol": "BeCl₂",
    "latex": "\\ce{BeCl2}",
    "name": "二氯化铍",
    "reading": "Beryllium Chloride（二氯化铍）",
    "pinyin": "二氯化铍 beryllium chloride becl2",
    "aliases": [
      "BeCl₂",
      "BeCl2",
      "二氯化铍",
      "Beryllium Chloride"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "气态单分子中中心 Be 为 sp 杂化，直线形，键角 180°，非极性分子。",
    "example": "sp 杂化教材代表例",
    "ceKeys": [
      "BeCl2"
    ],
    "matchLatex": [
      "\\ce{BeCl2}"
    ],
    "matchText": [
      "BeCl₂",
      "BeCl2"
    ]
  },
  {
    "id": "sp-bbr3",
    "symbol": "BBr₃",
    "latex": "\\ce{BBr3}",
    "name": "三溴化硼",
    "reading": "Boron Tribromide（三溴化硼）",
    "pinyin": "三溴化硼 boron tribromide bbr3",
    "aliases": [
      "BBr₃",
      "BBr3",
      "三溴化硼",
      "Boron Tribromide"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "老师点名高频简答对比分子：中心 B 为 sp² 杂化、无孤对、平面三角形、非极性分子（对比 NCl₃ 三角锥极性）。",
    "example": "与 $\\ce{NCl3}$ 构成杂化与极性经典对比题",
    "ceKeys": [
      "BBr3"
    ],
    "matchLatex": [
      "\\ce{BBr3}"
    ],
    "matchText": [
      "BBr₃",
      "BBr3"
    ]
  },
  {
    "id": "sp-ncl3",
    "symbol": "NCl₃",
    "latex": "\\ce{NCl3}",
    "name": "三氯化氮",
    "reading": "Nitrogen Trichloride（三氯化氮）",
    "pinyin": "三氯化氮 nitrogen trichloride ncl3",
    "aliases": [
      "NCl₃",
      "NCl3",
      "三氯化氮",
      "Nitrogen Trichloride"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "老师点名高频简答对比分子：中心 N 为 sp³ 不等性杂化（1 对孤对）、三角锥形、极性分子（对比 BBr₃）。",
    "example": "与 $\\ce{BBr3}$ 构成杂化与极性经典对比题",
    "ceKeys": [
      "NCl3"
    ],
    "matchLatex": [
      "\\ce{NCl3}"
    ],
    "matchText": [
      "NCl₃",
      "NCl3"
    ]
  },
  {
    "id": "sp-ccl4",
    "symbol": "CCl₄",
    "latex": "\\ce{CCl4}",
    "name": "四氯化碳",
    "reading": "Carbon Tetrachloride（四氯化碳）",
    "pinyin": "四氯化碳 carbon tetrachloride ccl4",
    "aliases": [
      "CCl₄",
      "CCl4",
      "四氯化碳",
      "Carbon Tetrachloride"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "中心 C 为 sp³ 等性杂化，正四面体构型，键角 109°28′，非极性分子（仅含色散力）。",
    "example": "常用非极性溶剂",
    "ceKeys": [
      "CCl4"
    ],
    "matchLatex": [
      "\\ce{CCl4}"
    ],
    "matchText": [
      "CCl₄",
      "CCl4"
    ]
  },
  {
    "id": "sp-sicl4",
    "symbol": "SiCl₄",
    "latex": "\\ce{SiCl4}",
    "name": "四氯化硅",
    "reading": "Silicon Tetrachloride（四氯化硅）",
    "pinyin": "四氯化硅 silicon tetrachloride sicl4",
    "aliases": [
      "SiCl₄",
      "SiCl4",
      "四氯化硅",
      "Silicon Tetrachloride"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "中心 Si 为 sp³ 等性杂化，正四面体构型，非极性分子（与 CCl₄ 结构相同）。",
    "example": "因 Si 有空 3d 轨道，极易水解（不同于 CCl₄）",
    "ceKeys": [
      "SiCl4"
    ],
    "matchLatex": [
      "\\ce{SiCl4}"
    ],
    "matchText": [
      "SiCl₄",
      "SiCl4"
    ]
  },
  {
    "id": "sp-pcl5",
    "symbol": "PCl₅",
    "latex": "\\ce{PCl5}",
    "name": "五氯化磷",
    "reading": "Phosphorus Pentachloride（五氯化磷）",
    "pinyin": "五氯化磷 phosphorus pentachloride pcl5",
    "aliases": [
      "PCl₅",
      "PCl5",
      "五氯化磷",
      "Phosphorus Pentachloride"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "气态分子中心 P 为 sp³d 杂化，三角双锥构型，键角 90°/120°，非极性分子。",
    "example": "sp³d 杂化标准代表分子",
    "ceKeys": [
      "PCl5"
    ],
    "matchLatex": [
      "\\ce{PCl5}"
    ],
    "matchText": [
      "PCl₅",
      "PCl5"
    ]
  },
  {
    "id": "sp-sf6",
    "symbol": "SF₆",
    "latex": "\\ce{SF6}",
    "name": "六氟化硫",
    "reading": "Sulfur Hexafluoride（六氟化硫）",
    "pinyin": "六氟化硫 sulfur hexafluoride sf6",
    "aliases": [
      "SF₆",
      "SF6",
      "六氟化硫",
      "Sulfur Hexafluoride"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "中心 S 为 sp³d² 杂化，正八面体构型，键角 90°，非极性分子，极稳定。",
    "example": "sp³d² 杂化标准代表分子",
    "ceKeys": [
      "SF6"
    ],
    "matchLatex": [
      "\\ce{SF6}"
    ],
    "matchText": [
      "SF₆",
      "SF6"
    ]
  },
  {
    "id": "sp-nf3",
    "symbol": "NF₃",
    "latex": "\\ce{NF3}",
    "name": "三氟化氮",
    "reading": "Nitrogen Trifluoride（三氟化氮）",
    "pinyin": "三氟化氮 nitrogen trifluoride nf3",
    "aliases": [
      "NF₃",
      "NF3",
      "三氟化氮",
      "Nitrogen Trifluoride"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "中心 N 为 sp³ 不等性杂化（1 对孤对），三角锥形，键角 102.5°（小于 NH₃ 因 F 电负性大），弱极性分子。",
    "example": "偶极矩远小于 $\\ce{NH3}$（孤对偶极与键偶极方向相反）",
    "ceKeys": [
      "NF3"
    ],
    "matchLatex": [
      "\\ce{NF3}"
    ],
    "matchText": [
      "NF₃",
      "NF3"
    ]
  },
  {
    "id": "sp-h2o2",
    "symbol": "H₂O₂",
    "latex": "\\ce{H2O2}",
    "name": "过氧化氢（双氧水）",
    "reading": "Hydrogen Peroxide（过氧化氢（双氧水））",
    "pinyin": "过氧化氢（双氧水） hydrogen peroxide h2o2",
    "aliases": [
      "H₂O₂",
      "H2O2",
      "过氧化氢（双氧水）",
      "Hydrogen Peroxide",
      "过氧化氢",
      "双氧水"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "—",
    "meaning": "O 为 −1 价，既具氧化性又具还原性，易歧化分解为 H₂O 和 O₂。",
    "example": "极性分子，空间呈书页形（半展开）",
    "ceKeys": [
      "H2O2"
    ],
    "matchLatex": [
      "\\ce{H2O2}"
    ],
    "matchText": [
      "H₂O₂",
      "H2O2"
    ]
  },
  {
    "id": "sp-h3po4",
    "symbol": "H₃PO₄",
    "latex": "\\ce{H3PO4}",
    "name": "磷酸",
    "reading": "Phosphoric Acid（磷酸）",
    "pinyin": "磷酸 phosphoric acid h3po4",
    "aliases": [
      "H₃PO₄",
      "H3PO4",
      "磷酸",
      "Phosphoric Acid"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "典型三元中强酸，分三步电离（Ka1 ≫ Ka2 ≫ Ka3），可配制宽范围缓冲溶液。",
    "example": "$K_{\\mathrm{a1}}^{\\ominus}=6.9\\times 10^{-3},\\ K_{\\mathrm{a2}}^{\\ominus}=6.2\\times 10^{-8},\\ K_{\\mathrm{a3}}^{\\ominus}=4.8\\times 10^{-13}$",
    "ceKeys": [
      "H3PO4"
    ],
    "matchLatex": [
      "\\ce{H3PO4}"
    ],
    "matchText": [
      "H₃PO₄",
      "H3PO4"
    ]
  },
  {
    "id": "sp-h2co3",
    "symbol": "H₂CO₃",
    "latex": "\\ce{H2CO3}",
    "name": "碳酸",
    "reading": "Carbonic Acid（碳酸）",
    "pinyin": "碳酸 carbonic acid h2co3",
    "aliases": [
      "H₂CO₃",
      "H2CO3",
      "碳酸",
      "Carbonic Acid"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "二元弱酸，与 HCO₃⁻ 构成人体血浆最核心缓冲对（维持血液 pH ≈ 7.4）。",
    "example": "$K_{\\mathrm{a1}}^{\\ominus}=4.5\\times 10^{-7},\\ K_{\\mathrm{a2}}^{\\ominus}=4.7\\times 10^{-11}$",
    "ceKeys": [
      "H2CO3"
    ],
    "matchLatex": [
      "\\ce{H2CO3}"
    ],
    "matchText": [
      "H₂CO₃",
      "H2CO3"
    ]
  },
  {
    "id": "sp-h2so4",
    "symbol": "H₂SO₄",
    "latex": "\\ce{H2SO4}",
    "name": "硫酸",
    "reading": "Sulfuric Acid（硫酸）",
    "pinyin": "硫酸 sulfuric acid h2so4",
    "aliases": [
      "H₂SO₄",
      "H2SO4",
      "硫酸",
      "Sulfuric Acid"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "二元强酸（第一步完全电离，第二步 Ka2 = 1.0×10⁻²）。",
    "example": "浓硫酸具强氧化性与脱水性",
    "ceKeys": [
      "H2SO4"
    ],
    "matchLatex": [
      "\\ce{H2SO4}"
    ],
    "matchText": [
      "H₂SO₄",
      "H2SO4"
    ]
  },
  {
    "id": "sp-no",
    "symbol": "NO",
    "latex": "\\ce{NO}",
    "name": "一氧化氮",
    "reading": "Nitric Oxide（一氧化氮）",
    "pinyin": "一氧化氮 nitric oxide no",
    "aliases": [
      "NO",
      "一氧化氮",
      "Nitric Oxide"
    ],
    "category": "species",
    "firstChapter": "ch2",
    "firstChapterLabel": "第 2 章 · 反应方向、速率与平衡",
    "unit": "—",
    "meaning": "奇数电子（11 个价电子）顺磁性分子，常考动力学反应机理与化学平衡。",
    "example": "键级 $= 2.5$，遇 $\\ce{O2}$ 迅速氧化为红棕色 $\\ce{NO2}$",
    "ceKeys": [
      "NO"
    ],
    "matchLatex": [
      "\\ce{NO}"
    ],
    "matchText": []
  },
  {
    "id": "sp-no2",
    "symbol": "NO₂",
    "latex": "\\ce{NO2}",
    "name": "二氧化氮",
    "reading": "Nitrogen Dioxide（二氧化氮）",
    "pinyin": "二氧化氮 nitrogen dioxide no2",
    "aliases": [
      "NO₂",
      "NO2",
      "二氧化氮",
      "Nitrogen Dioxide"
    ],
    "category": "species",
    "firstChapter": "ch2",
    "firstChapterLabel": "第 2 章 · 反应方向、速率与平衡",
    "unit": "—",
    "meaning": "红棕色奇数电子分子，与无色 N₂O₄ 存在经典气相可逆平衡 $\\ce{2NO2(g) <=> N2O4(g)}$。",
    "example": "加压平衡右移、升温平衡左移（放热聚合）",
    "ceKeys": [
      "NO2"
    ],
    "matchLatex": [
      "\\ce{NO2}"
    ],
    "matchText": [
      "NO₂",
      "NO2"
    ]
  },
  {
    "id": "sp-ch2o",
    "symbol": "CH₂O",
    "latex": "\\ce{CH2O}",
    "name": "甲醛",
    "reading": "Formaldehyde（甲醛）",
    "pinyin": "甲醛 formaldehyde ch2o",
    "aliases": [
      "CH₂O",
      "CH2O",
      "甲醛",
      "Formaldehyde",
      "HCHO"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "中心 C 为 sp² 杂化，平面三角形，含 C=O 双键（1σ+1π），极性分子。",
    "example": "3D 分子实验室 sp² 极性代表",
    "ceKeys": [
      "CH2O"
    ],
    "matchLatex": [
      "\\ce{CH2O}"
    ],
    "matchText": [
      "CH₂O",
      "CH2O"
    ]
  },
  {
    "id": "sp-c2h4",
    "symbol": "C₂H₄",
    "latex": "\\ce{C2H4}",
    "name": "乙烯",
    "reading": "Ethylene（乙烯）",
    "pinyin": "乙烯 ethylene c2h4",
    "aliases": [
      "C₂H₄",
      "C2H4",
      "乙烯",
      "Ethylene"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "两 C 均为 sp² 杂化，六原子共平面，C=C 双键含 1 个 σ 键和 1 个 π 键，非极性分子。",
    "example": "π 键不可自由旋转",
    "ceKeys": [
      "C2H4"
    ],
    "matchLatex": [
      "\\ce{C2H4}"
    ],
    "matchText": [
      "C₂H₄",
      "C2H4"
    ]
  },
  {
    "id": "sp-c2h2",
    "symbol": "C₂H₂",
    "latex": "\\ce{C2H2}",
    "name": "乙炔",
    "reading": "Acetylene（乙炔）",
    "pinyin": "乙炔 acetylene c2h2",
    "aliases": [
      "C₂H₂",
      "C2H2",
      "乙炔",
      "Acetylene"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "两 C 均为 sp 杂化，四原子共直线（180°），C≡C 三键含 1 个 σ 键和 2 个 π 键，非极性分子。",
    "example": "sp 杂化三键代表",
    "ceKeys": [
      "C2H2"
    ],
    "matchLatex": [
      "\\ce{C2H2}"
    ],
    "matchText": [
      "C₂H₂",
      "C2H2"
    ]
  },
  {
    "id": "sp-c6h6",
    "symbol": "C₆H₆",
    "latex": "\\ce{C6H6}",
    "name": "苯",
    "reading": "Benzene（苯）",
    "pinyin": "苯 benzene c6h6",
    "aliases": [
      "C₆H₆",
      "C6H6",
      "苯",
      "Benzene",
      "苯环"
    ],
    "category": "species",
    "firstChapter": "ch5",
    "firstChapterLabel": "第 5 章 · 原子与分子结构",
    "unit": "—",
    "meaning": "六个 C 均为 sp² 杂化，正六边形平面分子，含 6 中心 6 电子离域大 π 键 $\\Pi_6^6$，非极性分子。",
    "example": "6 条 C-C 键完全等长（139 pm），介于单双键之间",
    "ceKeys": [
      "C6H6"
    ],
    "matchLatex": [
      "\\ce{C6H6}"
    ],
    "matchText": [
      "C₆H₆",
      "C6H6"
    ]
  },
  {
    "id": "sp-cu",
    "symbol": "Cu",
    "latex": "\\ce{Cu}",
    "name": "铜单质",
    "reading": "Copper（铜单质）",
    "pinyin": "铜单质 copper cu",
    "aliases": [
      "Cu",
      "铜单质",
      "Copper",
      "铜"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "—",
    "meaning": "原子序数 29，核外电子排布特例 $[\\mathrm{Ar}]3d^{10}4s^1$（全充满稳定）；常见原电池正极金属。",
    "example": "$\\varphi^{\\ominus}(\\ce{Cu^{2+}/Cu}) = +0.3419\\ \\mathrm{V}$",
    "ceKeys": [
      "Cu"
    ],
    "matchLatex": [
      "\\ce{Cu}"
    ],
    "matchText": []
  },
  {
    "id": "sp-zn",
    "symbol": "Zn",
    "latex": "\\ce{Zn}",
    "name": "锌单质",
    "reading": "Zinc（锌单质）",
    "pinyin": "锌单质 zinc zn",
    "aliases": [
      "Zn",
      "锌单质",
      "Zinc",
      "锌"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "—",
    "meaning": "原子序数 30，$[\\mathrm{Ar}]3d^{10}4s^2$；常见原电池负极金属（活泼还原剂）。",
    "example": "$\\varphi^{\\ominus}(\\ce{Zn^{2+}/Zn}) = -0.7618\\ \\mathrm{V}$",
    "ceKeys": [
      "Zn"
    ],
    "matchLatex": [
      "\\ce{Zn}"
    ],
    "matchText": []
  },
  {
    "id": "sp-fe",
    "symbol": "Fe",
    "latex": "\\ce{Fe}",
    "name": "铁单质",
    "reading": "Iron（铁单质）",
    "pinyin": "铁单质 iron fe",
    "aliases": [
      "Fe",
      "铁单质",
      "Iron",
      "铁"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "—",
    "meaning": "原子序数 26，$[\\mathrm{Ar}]3d^6 4s^2$；电化学腐蚀与析氢/吸氧腐蚀的核心研究金属。",
    "example": "$\\varphi^{\\ominus}(\\ce{Fe^{2+}/Fe}) = -0.447\\ \\mathrm{V}$",
    "ceKeys": [
      "Fe"
    ],
    "matchLatex": [
      "\\ce{Fe}"
    ],
    "matchText": []
  },
  {
    "id": "sp-ag",
    "symbol": "Ag",
    "latex": "\\ce{Ag}",
    "name": "银单质",
    "reading": "Silver（银单质）",
    "pinyin": "银单质 silver ag",
    "aliases": [
      "Ag",
      "银单质",
      "Silver",
      "银"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "—",
    "meaning": "贵金属，电势高不易被氧化；Ag/AgCl 电极是常用参比电极。",
    "example": "$\\varphi^{\\ominus}(\\ce{Ag^+/Ag}) = +0.7996\\ \\mathrm{V}$",
    "ceKeys": [
      "Ag"
    ],
    "matchLatex": [
      "\\ce{Ag}"
    ],
    "matchText": []
  },
  {
    "id": "sp-c",
    "symbol": "C",
    "latex": "\\ce{C}",
    "name": "碳单质（石墨）",
    "reading": "Carbon (Graphite)（碳单质（石墨））",
    "pinyin": "碳单质（石墨） carbon (graphite) c",
    "aliases": [
      "C",
      "碳单质（石墨）",
      "Carbon (Graphite)",
      "石墨",
      "碳单质"
    ],
    "category": "species",
    "firstChapter": "ch1",
    "firstChapterLabel": "第 1 章 · 热化学与能源",
    "unit": "—",
    "meaning": "标准态稳定单质规定为石墨 $\\ce{C(s, 石墨)}$（$\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}=0$），金刚石生成焓不为 0！",
    "example": "热化学高频判断考点：石墨为 0、金刚石不为 0",
    "ceKeys": [
      "C"
    ],
    "matchLatex": [
      "\\ce{C}"
    ],
    "matchText": []
  },
  {
    "id": "sp-hclo",
    "symbol": "HClO",
    "latex": "\\ce{HClO}",
    "name": "次氯酸",
    "reading": "Hypochlorous Acid（次氯酸）",
    "pinyin": "次氯酸 hypochlorous acid hclo",
    "aliases": [
      "HClO",
      "次氯酸",
      "Hypochlorous Acid"
    ],
    "category": "species",
    "firstChapter": "ch3",
    "firstChapterLabel": "第 3 章 · 水溶液与酸碱平衡",
    "unit": "—",
    "meaning": "极弱一元酸（$K_{\\mathrm{a}}^{\\ominus}=2.95\\times 10^{-8}$），强氧化性，不稳定见光分解。",
    "example": "酸强度弱于碳酸一级电离",
    "ceKeys": [
      "HClO"
    ],
    "matchLatex": [
      "\\ce{HClO}"
    ],
    "matchText": [
      "HClO"
    ]
  },
  {
    "id": "pair-h2",
    "symbol": "H⁺/H₂",
    "latex": "\\ce{H+/H2}",
    "name": "标准氢电极电对",
    "reading": "Standard Hydrogen Electrode Couple（标准氢电极电对）",
    "pinyin": "标准氢电极电对 standard hydrogen electrode couple h+/h2",
    "aliases": [
      "H⁺/H₂",
      "H+/H2",
      "标准氢电极电对",
      "Standard Hydrogen Electrode Couple",
      "标准氢电极",
      "SHE"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "标准电极电势 (V)",
    "meaning": "规定所有温度下标准电极电势 $\\varphi^{\\ominus}(\\ce{H^+/H2}) \\equiv 0.000\\ \\mathrm{V}$，作为全电化学电势零点基准。",
    "example": "298 K 时 $\\varphi(\\ce{H^+/H2}) = -0.05917\\,\\mathrm{pH}$（$p_{\\ce{H2}}=p^{\\ominus}$）",
    "ceKeys": [
      "H+/H2",
      "H^+/H2"
    ],
    "matchLatex": [
      "\\ce{H+/H2}",
      "\\ce{H^+/H2}"
    ],
    "matchText": [
      "H⁺/H₂",
      "H+/H2"
    ]
  },
  {
    "id": "pair-cu",
    "symbol": "Cu²⁺/Cu",
    "latex": "\\ce{Cu^2+/Cu}",
    "name": "铜离子/铜电对",
    "reading": "Copper(II)/Copper Couple（铜离子/铜电对）",
    "pinyin": "铜离子/铜电对 copper(ii)/copper couple cu^2+/cu",
    "aliases": [
      "Cu²⁺/Cu",
      "Cu^2+/Cu",
      "铜离子/铜电对",
      "Copper(II)/Copper Couple",
      "Cu2+/Cu"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "标准电极电势 (V)",
    "meaning": "高频电化学正极电对，$\\varphi^{\\ominus} = +0.3419\\ \\mathrm{V}$（2 电子转移）。",
    "example": "$\\varphi = 0.3419 + \\dfrac{0.05917}{2}\\lg c(\\ce{Cu^{2+}})$",
    "ceKeys": [
      "Cu^2+/Cu",
      "Cu^{2+}/Cu",
      "Cu^2^+/Cu"
    ],
    "matchLatex": [
      "\\ce{Cu^2+/Cu}",
      "\\ce{Cu^{2+}/Cu}",
      "\\ce{Cu^2^+/Cu}"
    ],
    "matchText": [
      "Cu²⁺/Cu",
      "Cu2+/Cu"
    ]
  },
  {
    "id": "pair-zn",
    "symbol": "Zn²⁺/Zn",
    "latex": "\\ce{Zn^2+/Zn}",
    "name": "锌离子/锌电对",
    "reading": "Zinc(II)/Zinc Couple（锌离子/锌电对）",
    "pinyin": "锌离子/锌电对 zinc(ii)/zinc couple zn^2+/zn",
    "aliases": [
      "Zn²⁺/Zn",
      "Zn^2+/Zn",
      "锌离子/锌电对",
      "Zinc(II)/Zinc Couple",
      "Zn2+/Zn"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "标准电极电势 (V)",
    "meaning": "高频电化学负极电对，$\\varphi^{\\ominus} = -0.7618\\ \\mathrm{V}$（2 电子转移）。",
    "example": "$\\varphi = -0.7618 + \\dfrac{0.05917}{2}\\lg c(\\ce{Zn^{2+}})$",
    "ceKeys": [
      "Zn^2+/Zn",
      "Zn^{2+}/Zn",
      "Zn^2^+/Zn"
    ],
    "matchLatex": [
      "\\ce{Zn^2+/Zn}",
      "\\ce{Zn^{2+}/Zn}",
      "\\ce{Zn^2^+/Zn}"
    ],
    "matchText": [
      "Zn²⁺/Zn",
      "Zn2+/Zn"
    ]
  },
  {
    "id": "pair-fe32",
    "symbol": "Fe³⁺/Fe²⁺",
    "latex": "\\ce{Fe^3+/Fe^2+}",
    "name": "铁(III)/亚铁电对",
    "reading": "Iron(III)/Iron(II) Couple（铁(III)/亚铁电对）",
    "pinyin": "铁(III)/亚铁电对 iron(iii)/iron(ii) couple fe^3+/fe^2+",
    "aliases": [
      "Fe³⁺/Fe²⁺",
      "Fe^3+/Fe^2+",
      "铁(III)/亚铁电对",
      "Iron(III)/Iron(II) Couple",
      "Fe3+/Fe2+"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "标准电极电势 (V)",
    "meaning": "典型均相氧化还原电对，需配惰性 Pt 电极，$\\varphi^{\\ominus} = +0.771\\ \\mathrm{V}$（1 电子转移）。",
    "example": "$\\varphi = 0.771 + 0.05917\\lg\\dfrac{c(\\ce{Fe^{3+}})}{c(\\ce{Fe^{2+}})}$",
    "ceKeys": [
      "Fe^3+/Fe^2+",
      "Fe^3+/Fe^2^+",
      "Fe^{3+}/Fe^{2+}",
      "Fe^3^+/Fe^2+"
    ],
    "matchLatex": [
      "\\ce{Fe^3+/Fe^2+}",
      "\\ce{Fe^3+/Fe^2^+}",
      "\\ce{Fe^{3+}/Fe^{2+}}",
      "\\ce{Fe^3^+/Fe^2+}"
    ],
    "matchText": [
      "Fe³⁺/Fe²⁺",
      "Fe3+/Fe2+"
    ]
  },
  {
    "id": "pair-ag",
    "symbol": "Ag⁺/Ag",
    "latex": "\\ce{Ag+/Ag}",
    "name": "银离子/银电对",
    "reading": "Silver(I)/Silver Couple（银离子/银电对）",
    "pinyin": "银离子/银电对 silver(i)/silver couple ag+/ag",
    "aliases": [
      "Ag⁺/Ag",
      "Ag+/Ag",
      "银离子/银电对",
      "Silver(I)/Silver Couple"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "标准电极电势 (V)",
    "meaning": "1 电子转移电极，$\\varphi^{\\ominus} = +0.7996\\ \\mathrm{V}$，常与 AgCl 溶度积联动求 $\\varphi^{\\ominus}(\\ce{AgCl/Ag})$。",
    "example": "加 Cl⁻ 形成沉淀会大幅降低 $\\varphi(\\ce{Ag^+/Ag})$",
    "ceKeys": [
      "Ag+/Ag",
      "Ag^+/Ag"
    ],
    "matchLatex": [
      "\\ce{Ag+/Ag}",
      "\\ce{Ag^+/Ag}"
    ],
    "matchText": [
      "Ag⁺/Ag",
      "Ag+/Ag"
    ]
  },
  {
    "id": "pair-cl2",
    "symbol": "Cl₂/Cl⁻",
    "latex": "\\ce{Cl2/Cl-}",
    "name": "氯气/氯离子电对",
    "reading": "Chlorine/Chloride Couple（氯气/氯离子电对）",
    "pinyin": "氯气/氯离子电对 chlorine/chloride couple cl2/cl-",
    "aliases": [
      "Cl₂/Cl⁻",
      "Cl2/Cl-",
      "氯气/氯离子电对",
      "Chlorine/Chloride Couple"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "标准电极电势 (V)",
    "meaning": "气体电极（需 Pt 电极），$\\varphi^{\\ominus} = +1.358\\ \\mathrm{V}$（2 电子转移），具强氧化性。",
    "example": "能氧化 $\\ce{Br-}$、$\\ce{I-}$、$\\ce{Fe^{2+}}$",
    "ceKeys": [
      "Cl2/Cl-",
      "Cl2/Cl^-"
    ],
    "matchLatex": [
      "\\ce{Cl2/Cl-}",
      "\\ce{Cl2/Cl^-}"
    ],
    "matchText": [
      "Cl₂/Cl⁻",
      "Cl2/Cl-"
    ]
  },
  {
    "id": "pair-mno4",
    "symbol": "MnO₄⁻/Mn²⁺",
    "latex": "\\ce{MnO4-/Mn^2+}",
    "name": "高锰酸根/锰(II)电对",
    "reading": "Permanganate/Manganese(II) Couple（高锰酸根/锰(II)电对）",
    "pinyin": "高锰酸根/锰(II)电对 permanganate/manganese(ii) couple mno4-/mn^2+",
    "aliases": [
      "MnO₄⁻/Mn²⁺",
      "MnO4-/Mn^2+",
      "高锰酸根/锰(II)电对",
      "Permanganate/Manganese(II) Couple",
      "MnO4-/Mn2+"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "标准电极电势 (V)",
    "meaning": "老师重点强调的含 H⁺ 能斯特电对（$n=5$，含 $8\\ce{H+}$），$\\varphi^{\\ominus} = +1.507\\ \\mathrm{V}$。",
    "example": "增大 $c(\\ce{H+})$ 会使电势显著升高（8 次方效应！）",
    "ceKeys": [
      "MnO4-/Mn^2+",
      "MnO4-/Mn^2^+",
      "MnO4-/Mn^{2+}",
      "MnO4^-/Mn^2+"
    ],
    "matchLatex": [
      "\\ce{MnO4-/Mn^2+}",
      "\\ce{MnO4-/Mn^2^+}",
      "\\ce{MnO4-/Mn^{2+}}",
      "\\ce{MnO4^-/Mn^2+}"
    ],
    "matchText": [
      "MnO₄⁻/Mn²⁺",
      "MnO4-/Mn2+"
    ]
  },
  {
    "id": "pair-ni",
    "symbol": "Ni²⁺/Ni",
    "latex": "\\ce{Ni^2+/Ni}",
    "name": "镍(II)/镍电对",
    "reading": "Nickel(II)/Nickel Couple（镍(II)/镍电对）",
    "pinyin": "镍(II)/镍电对 nickel(ii)/nickel couple ni^2+/ni",
    "aliases": [
      "Ni²⁺/Ni",
      "Ni^2+/Ni",
      "镍(II)/镍电对",
      "Nickel(II)/Nickel Couple",
      "Ni2+/Ni"
    ],
    "category": "species",
    "firstChapter": "ch4",
    "firstChapterLabel": "第 4 章 · 电化学基础",
    "unit": "标准电极电势 (V)",
    "meaning": "2 电子转移金属电极，$\\varphi^{\\ominus} = -0.257\\ \\mathrm{V}$，模拟卷与例题常考电对。",
    "example": "比 Cu²⁺/Cu 电势低，作负极",
    "ceKeys": [
      "Ni^2+/Ni",
      "Ni^{2+}/Ni",
      "Ni^2^+/Ni"
    ],
    "matchLatex": [
      "\\ce{Ni^2+/Ni}",
      "\\ce{Ni^{2+}/Ni}",
      "\\ce{Ni^2^+/Ni}"
    ],
    "matchText": [
      "Ni²⁺/Ni",
      "Ni2+/Ni"
    ]
  }
];
