/**
 * 全站扩容符号 14 项完整深度档案（按需懒加载，随 symbol-archives chunk 分包，首屏 0 KB）
 */

export const EXTRA_SYMBOL_ARCHIVES = {
  "ka1": {
    "englishName": "First Acid Dissociation Constant",
    "definition": "多元弱酸（如 H₂CO₃、H₃PO₄、H₂S）第一步电离出 H⁺ 的平衡常数，通常远大于 Ka2，决定溶液主要 pH。",
    "formulas": [
      {
        "label": "多元弱酸一步近似求 pH",
        "latex": "$c(\\ce{H+}) \\approx \\sqrt{c \\cdot K_{\\mathrm{a1}}^{\\ominus}}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "弱酸 pH 计算"
      },
      {
        "label": "与共轭碱水解关系",
        "latex": "$K_{\\mathrm{b2}}^{\\ominus} = \\dfrac{K_{\\mathrm{w}}^{\\ominus}}{K_{\\mathrm{a1}}^{\\ominus}}$",
        "calcTemplateId": "ch3_ph_base",
        "calcChapterId": "ch3",
        "calcLabel": "共轭碱计算"
      }
    ],
    "unitConversion": "标准平衡常数为无量纲量（浓度均已除以 $c^{\\ominus}=1\\ \\mathrm{mol\\cdot L^{-1}}$）；$\\mathrm{p}K_{\\mathrm{a1}} = -\\lg K_{\\mathrm{a1}}^{\\ominus}$。",
    "typicalValues": [
      "$\\ce{H2CO3}: K_{\\mathrm{a1}}^{\\ominus}=4.5\\times 10^{-7}$",
      "$\\ce{H3PO4}: K_{\\mathrm{a1}}^{\\ominus}=6.9\\times 10^{-3}$",
      "$\\ce{H2S}: K_{\\mathrm{a1}}^{\\ominus}=1.1\\times 10^{-7}$"
    ],
    "confusable": [
      {
        "vsSymbol": "Ka2",
        "vsId": "ka2",
        "diff": "通常 $K_{\\mathrm{a1}}^{\\ominus} \\gg K_{\\mathrm{a2}}^{\\ominus}$（常相差 $10^4\\sim 10^5$ 倍），算多元弱酸 $\\mathrm{pH}$ 时一般只用 $K_{\\mathrm{a1}}^{\\ominus}$。"
      }
    ],
    "signConvention": "恒为正值且仅随温度变化；数值越大，第一步失质子能力越强。",
    "examExamples": [
      {
        "text": "$\\ce{H2CO3}: K_{\\mathrm{a1}}^{\\ominus}=4.5\\times 10^{-7}$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "多元弱酸算 pH，只看一级 Ka1；二三级差万倍，近似全省略。"
  },
  "ka2": {
    "englishName": "Second Acid Dissociation Constant",
    "definition": "多元弱酸酸式酸根（如 HCO₃⁻、HS⁻、H₂PO₄⁻）进一步电离出 H⁺ 的平衡常数，且近似等于二元弱酸溶液中酸根离子 [A²⁻] 浓度。",
    "formulas": [
      {
        "label": "二元弱酸酸根浓度近似",
        "latex": "$c(\\ce{A^{2-}}) \\approx K_{\\mathrm{a2}}^{\\ominus}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "弱酸计算"
      },
      {
        "label": "两性物质 pH 公式",
        "latex": "$\\mathrm{pH} \\approx \\dfrac{\\mathrm{p}K_{\\mathrm{a1}} + \\mathrm{p}K_{\\mathrm{a2}}}{2}$",
        "calcTemplateId": "ch3_buffer",
        "calcChapterId": "ch3",
        "calcLabel": "缓冲/两性 pH"
      }
    ],
    "unitConversion": "无量纲；二元弱酸总电离常数 $K_{\\mathrm{a}}^{\\ominus} = K_{\\mathrm{a1}}^{\\ominus}\\cdot K_{\\mathrm{a2}}^{\\ominus}$。",
    "typicalValues": [
      "$\\ce{H2CO3}: K_{\\mathrm{a2}}^{\\ominus}=4.7\\times 10^{-11}$",
      "$\\ce{H2S}: K_{\\mathrm{a2}}^{\\ominus}=1.3\\times 10^{-13}$",
      "$\\ce{H3PO4}: K_{\\mathrm{a2}}^{\\ominus}=6.2\\times 10^{-8}$"
    ],
    "confusable": [
      {
        "vsSymbol": "Ka1",
        "vsId": "ka1",
        "diff": "算 $\\ce{NaHCO3}$ 缓冲或 $\\ce{CO3^2-}$ 一级水解时，共轭酸是 $\\ce{HCO3-}$，必须配对 $K_{\\mathrm{a2}}^{\\ominus}$ 而非 $K_{\\mathrm{a1}}^{\\ominus}$。"
      }
    ],
    "signConvention": "恒为正值，且因负离子吸引质子更紧，恒满足 $K_{\\mathrm{a2}}^{\\ominus} < K_{\\mathrm{a1}}^{\\ominus}$。",
    "examExamples": [
      {
        "text": "$\\ce{H2CO3}: K_{\\mathrm{a2}}^{\\ominus}=4.7\\times 10^{-11}$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "二元酸根浓度就约等 Ka2；配共轭碱水解要找对“上一级”还是“本级”Ka。"
  },
  "ka3": {
    "englishName": "Third Acid Dissociation Constant",
    "definition": "三元弱酸（如 H₃PO₄）第三步电离（HPO₄²⁻ ⇌ H⁺ + PO₄³⁻）的标准平衡常数。",
    "formulas": [
      {
        "label": "磷酸根一级水解常数",
        "latex": "$K_{\\mathrm{b1}}^{\\ominus}(\\ce{PO4^{3-}}) = \\dfrac{K_{\\mathrm{w}}^{\\ominus}}{K_{\\mathrm{a3}}^{\\ominus}}$",
        "calcTemplateId": "ch3_ph_base",
        "calcChapterId": "ch3",
        "calcLabel": "弱碱水解计算"
      }
    ],
    "unitConversion": "无量纲；$\\mathrm{p}K_{\\mathrm{a3}} = -\\lg K_{\\mathrm{a3}}^{\\ominus}$。",
    "typicalValues": [
      "$\\ce{H3PO4}: K_{\\mathrm{a3}}^{\\ominus} = 4.8\\times 10^{-13}\\ (\\mathrm{p}K_{\\mathrm{a3}} \\approx 12.32)$"
    ],
    "confusable": [
      {
        "vsSymbol": "Ka2",
        "vsId": "ka2",
        "diff": "$\\ce{HPO4^{2-}}/\\ce{PO4^{3-}}$ 缓冲对用 $K_{\\mathrm{a3}}^{\\ominus}$，而 $\\ce{H2PO4^-}/\\ce{HPO4^{2-}}$ 生理缓冲对用 $K_{\\mathrm{a2}}^{\\ominus}$。"
      }
    ],
    "signConvention": "恒为正值，通常极小（$10^{-12}\\sim 10^{-13}$），故 $\\ce{PO4^{3-}}$ 水解碱性极强。",
    "examExamples": [
      {
        "text": "$\\ce{H3PO4}: K_{\\mathrm{a3}}^{\\ominus} = 4.8\\times 10^{-13}\\ (\\mathrm{p}K_{\\mathrm{a3}} \\approx 12.32)$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "磷酸三步离，Ka3 最微小；PO₄³⁻ 水解强，对应除 Ka3。"
  },
  "kh-hydro": {
    "englishName": "Hydrolysis Constant",
    "definition": "强碱弱酸盐或强酸弱碱盐中弱离子与水发生质子转移（水解）的平衡常数，本质上即共轭碱的 Kb⊖ 或共轭酸的 Ka⊖。",
    "formulas": [
      {
        "label": "强碱弱酸盐水解",
        "latex": "$K_{\\mathrm{h}}^{\\ominus} = K_{\\mathrm{b}}^{\\ominus}(\\ce{A-}) = \\dfrac{K_{\\mathrm{w}}^{\\ominus}}{K_{\\mathrm{a}}^{\\ominus}(\\ce{HA})}$",
        "calcTemplateId": "ch3_ph_base",
        "calcChapterId": "ch3",
        "calcLabel": "盐水解 pH 计算"
      },
      {
        "label": "强酸弱碱盐水解",
        "latex": "$K_{\\mathrm{h}}^{\\ominus} = K_{\\mathrm{a}}^{\\ominus}(\\ce{BH+}) = \\dfrac{K_{\\mathrm{w}}^{\\ominus}}{K_{\\mathrm{b}}^{\\ominus}(\\ce{B})}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "弱酸型水解 pH"
      }
    ],
    "unitConversion": "无量纲；温度升高时 $K_{\\mathrm{w}}^{\\ominus}$ 增大更快，故水解吸热、升温促进水解。",
    "typicalValues": [
      "$\\ce{Ac-}$ 水解：$K_{\\mathrm{h}}^{\\ominus}=5.7\\times 10^{-10}$",
      "$\\ce{NH4+}$ 水解：$K_{\\mathrm{h}}^{\\ominus}=5.6\\times 10^{-10}$"
    ],
    "confusable": [
      {
        "vsSymbol": "Kw",
        "vsId": "kw",
        "diff": "水解常数由 $K_{\\mathrm{w}}^{\\ominus}$ 除以对应弱酸或弱碱的电离常数得到：越弱越水解。"
      }
    ],
    "signConvention": "恒为正值；数值越大表示水解程度越高。",
    "examExamples": [
      {
        "text": "$\\ce{Ac-}$ 水解：$K_{\\mathrm{h}}^{\\ominus}=5.7\\times 10^{-10}$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "越弱越水解，常数 Kw 除 Ka（或 Kb）；升温水更解，稀释度也增。"
  },
  "pkw": {
    "englishName": "Negative Log of Water Ion Product",
    "definition": "水的离子积常数负常用对数 $\\mathrm{p}K_{\\mathrm{w}} = -\\lg K_{\\mathrm{w}}^{\\ominus}$，25 °C 时等于 14.00，满足 $\\mathrm{pH}+\\mathrm{pOH}=\\mathrm{p}K_{\\mathrm{w}}$。",
    "formulas": [
      {
        "label": "酸碱标度之和",
        "latex": "$\\mathrm{pH} + \\mathrm{pOH} = \\mathrm{p}K_{\\mathrm{w}}^{\\ominus} = 14.00\\ (25\\ ^\\circ\\mathrm{C})$",
        "calcTemplateId": "ch3_ph_base",
        "calcChapterId": "ch3",
        "calcLabel": "pH 与 pOH 换算"
      }
    ],
    "unitConversion": "无量纲；100 °C 时 $K_{\\mathrm{w}}^{\\ominus}\\approx 5.5\\times 10^{-13}$，故 $\\mathrm{p}K_{\\mathrm{w}}\\approx 12.26$（中性 $\\mathrm{pH}\\approx 6.13$）。",
    "typicalValues": [
      "25 °C：$\\mathrm{p}K_{\\mathrm{w}}^{\\ominus} = 14.00$",
      "共轭酸碱对：$\\mathrm{p}K_{\\mathrm{a}} + \\mathrm{p}K_{\\mathrm{b}} = 14.00$"
    ],
    "confusable": [
      {
        "vsSymbol": "Kw",
        "vsId": "kw",
        "diff": "$K_{\\mathrm{w}}^{\\ominus}=1.0\\times 10^{-14}$，$\\mathrm{p}K_{\\mathrm{w}}=-\\lg K_{\\mathrm{w}}^{\\ominus}=14.00$。"
      }
    ],
    "signConvention": "温度越高，$K_{\\mathrm{w}}^{\\ominus}$ 越大，$\\mathrm{p}K_{\\mathrm{w}}$ 反而越小。",
    "examExamples": [
      {
        "text": "25 °C：$\\mathrm{p}K_{\\mathrm{w}}^{\\ominus} = 14.00$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "常温十四整，pH 加 pOH；共轭酸碱对，pKa 加 pKb 也十四。"
  },
  "emf": {
    "englishName": "Electromotive Force",
    "definition": "电流趋于零（可逆平衡）时原电池正极与负极电势之差，$E_{\\mathrm{MF}} = \\varphi_+ - \\varphi_-$。",
    "formulas": [
      {
        "label": "原电池电动势定义",
        "latex": "$E_{\\mathrm{MF}} = \\varphi_+ - \\varphi_-$",
        "calcTemplateId": "ch4_emf",
        "calcChapterId": "ch4",
        "calcLabel": "原电池电动势"
      },
      {
        "label": "电动势与吉布斯自由能",
        "latex": "$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}} = -nFE_{\\mathrm{MF}}$",
        "calcTemplateId": "ch4_dg_emf",
        "calcChapterId": "ch4",
        "calcLabel": "ΔrGm 与电动势换算"
      }
    ],
    "unitConversion": "$1\\ \\mathrm{V} = 1\\ \\mathrm{J\\cdot C^{-1}}$；代入 $-nFE$ 得出 $\\mathrm{J\\cdot mol^{-1}}$，除以 $1000$ 得 $\\mathrm{kJ\\cdot mol^{-1}}$。",
    "typicalValues": [
      "标准铜锌丹尼尔电池：$E_{\\mathrm{MF}}^{\\ominus} = 0.3419 - (-0.7618) = 1.1037\\ \\mathrm{V}$"
    ],
    "confusable": [
      {
        "vsSymbol": "E°",
        "vsId": "e-std",
        "diff": "$E_{\\mathrm{MF}}$ 与 $E$ 常互换表示原电池电动势，带上标 $\\ominus/\\circ$ 表示标准态电动势。"
      }
    ],
    "signConvention": "$E_{\\mathrm{MF}} > 0$ 说明按所写方向原电池反应自发进行；$E_{\\mathrm{MF}} = 0$ 达到电化学平衡。",
    "examExamples": [
      {
        "text": "标准铜锌丹尼尔电池：$E_{\\mathrm{MF}}^{\\ominus} = 0.3419 - (-0.7618) = 1.1037\\ \\mathrm{V}$",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "电动势高减低，正极减负极；大于零就自发，乘以负 nF 变 ΔG。"
  },
  "phi-pos": {
    "englishName": "Cathode (Positive Electrode) Potential",
    "definition": "原电池中电势较高的电极（正极，发生还原反应）的电极电势，写在电池图式的右侧。",
    "formulas": [
      {
        "label": "电池电动势公式",
        "latex": "$E = \\varphi_+ - \\varphi_-$",
        "calcTemplateId": "ch4_emf",
        "calcChapterId": "ch4",
        "calcLabel": "计算电动势"
      }
    ],
    "unitConversion": "单位 V（伏特）；比较电极电势高低时切记带正负号比较代数大小。",
    "typicalValues": [
      "铜锌电池正极：$\\varphi^{\\ominus}(\\ce{Cu^{2+}/Cu}) = +0.3419\\ \\mathrm{V}$"
    ],
    "confusable": [
      {
        "vsSymbol": "φ₋",
        "vsId": "phi-neg",
        "diff": "原电池中 $\\varphi_+ > \\varphi_-$，正极得电子发生还原反应，负极失电子发生氧化反应。"
      }
    ],
    "signConvention": "电势越高氧化型氧化能力越强，在原电池中作正极。",
    "examExamples": [
      {
        "text": "铜锌电池正极：$\\varphi^{\\ominus}(\\ce{Cu^{2+}/Cu}) = +0.3419\\ \\mathrm{V}$",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "高正低负记牢靠，右正还原得电子。"
  },
  "phi-neg": {
    "englishName": "Anode (Negative Electrode) Potential",
    "definition": "原电池中电势较低的电极（负极，发生氧化反应）的电极电势，写在电池图式的左侧。",
    "formulas": [
      {
        "label": "电池电动势公式",
        "latex": "$E = \\varphi_+ - \\varphi_-$",
        "calcTemplateId": "ch4_emf",
        "calcChapterId": "ch4",
        "calcLabel": "计算电动势"
      }
    ],
    "unitConversion": "单位 V（伏特）。",
    "typicalValues": [
      "铜锌电池负极：$\\varphi^{\\ominus}(\\ce{Zn^{2+}/Zn}) = -0.7618\\ \\mathrm{V}$"
    ],
    "confusable": [
      {
        "vsSymbol": "φ₊",
        "vsId": "phi-pos",
        "diff": "负极电势低，还原型还原能力强，电池图式遵循“左负氧化、右正还原”。"
      }
    ],
    "signConvention": "代数上 $\\varphi_- < \\varphi_+$，切勿用绝对值比较。",
    "examExamples": [
      {
        "text": "铜锌电池负极：$\\varphi^{\\ominus}(\\ce{Zn^{2+}/Zn}) = -0.7618\\ \\mathrm{V}$",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "左负氧化失电子，电势更低作负极。"
  },
  "cpm": {
    "englishName": "Molar Heat Capacity at Constant Pressure",
    "definition": "恒压下 1 mol 物质温度升高 1 K 所需吸收的热量；对理想气体满足 $C_{p,\\mathrm{m}} - C_{V,\\mathrm{m}} = R$。",
    "formulas": [
      {
        "label": "理想气体迈耶公式",
        "latex": "$C_{p,\\mathrm{m}} - C_{V,\\mathrm{m}} = R = 8.314\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "热力学换算"
      }
    ],
    "unitConversion": "常用 $\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$，乘以物质的量 $n$ 得体系定压热容 $C_p$。",
    "typicalValues": [
      "液态水：$C_{p,\\mathrm{m}}(\\ce{H2O,l}) = 75.3\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$",
      "单原子理想气体：$C_{p,\\mathrm{m}} = \\frac{5}{2}R$"
    ],
    "confusable": [
      {
        "vsSymbol": "Cp",
        "vsId": "cp",
        "diff": "$C_p$ 是体系热容（广度性质），$C_{p,\\mathrm{m}}$ 是 1 mol 物质的热容（强度性质）。"
      }
    ],
    "signConvention": "恒为正值，且 $C_{p,\\mathrm{m}} > C_{V,\\mathrm{m}}$。",
    "examExamples": [
      {
        "text": "液态水：$C_{p,\\mathrm{m}}(\\ce{H2O,l}) = 75.3\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "定压升温带膨胀，比定容多一份 R。"
  },
  "cvm": {
    "englishName": "Molar Heat Capacity at Constant Volume",
    "definition": "恒容下 1 mol 物质温度升高 1 K 所需吸收的热量，用于计算理想气体内能变化 $\\Delta U = nC_{V,\\mathrm{m}}\\Delta T$。",
    "formulas": [
      {
        "label": "理想气体内能变",
        "latex": "$\\Delta U = n C_{V,\\mathrm{m}} \\Delta T$",
        "calcTemplateId": "ch1_first_law",
        "calcChapterId": "ch1",
        "calcLabel": "热力学第一定律"
      }
    ],
    "unitConversion": "单位 $\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$。",
    "typicalValues": [
      "单原子理想气体：$C_{V,\\mathrm{m}} = \\frac{3}{2}R$",
      "双原子理想气体：$C_{V,\\mathrm{m}} = \\frac{5}{2}R$"
    ],
    "confusable": [
      {
        "vsSymbol": "Cₚ,ₘ",
        "vsId": "cpm",
        "diff": "恒容不做体积功，吸热全增内能，故 $C_{V,\\mathrm{m}} < C_{p,\\mathrm{m}}$。"
      }
    ],
    "signConvention": "恒为正值。",
    "examExamples": [
      {
        "text": "单原子理想气体：$C_{V,\\mathrm{m}} = \\frac{3}{2}R$",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "定容不做体积功，内能变化看 CV,m。"
  },
  "p-std": {
    "englishName": "Standard Pressure",
    "definition": "热力学标准态规定的参考压力，IUPAC 现行标准为 $p^{\\ominus} = 100\\ \\mathrm{kPa} = 1\\ \\mathrm{bar}$。",
    "formulas": [
      {
        "label": "气体相对分压",
        "latex": "$K^{\\ominus} = \\prod \\left(\\dfrac{p_{\\mathrm{B}}}{p^{\\ominus}}\\right)^{\\nu_{\\mathrm{B}}}$",
        "calcTemplateId": "ch2_isotherm",
        "calcChapterId": "ch2",
        "calcLabel": "等温方程与平衡常数"
      }
    ],
    "unitConversion": "$p^{\\ominus} = 100\\ \\mathrm{kPa} = 1.0\\times 10^5\\ \\mathrm{Pa} = 1\\ \\mathrm{bar} \\approx 0.9869\\ \\mathrm{atm}$。",
    "typicalValues": [
      "标准态气体分压：$p^{\\ominus} = 100\\ \\mathrm{kPa}$"
    ],
    "confusable": [
      {
        "vsSymbol": "p",
        "vsId": "p-press",
        "diff": "$p$ 是任意气体压力或分压，$p^{\\ominus}$ 专指标准压力 $100\\ \\mathrm{kPa}$，用来把平衡常数无量纲化。"
      }
    ],
    "signConvention": "固定正常数 $100\\ \\mathrm{kPa}$。",
    "examExamples": [
      {
        "text": "标准态气体分压：$p^{\\ominus} = 100\\ \\mathrm{kPa}$",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "标准压力一百千帕，分压除它变无量纲。"
  },
  "b-std": {
    "englishName": "Standard Molality",
    "definition": "溶液热力学标准态的质量摩尔浓度基准，$b^{\\ominus} = 1\\ \\mathrm{mol\\cdot kg^{-1}}$。",
    "formulas": [
      {
        "label": "质量摩尔浓度定义",
        "latex": "$b_{\\mathrm{B}} = \\dfrac{n_{\\mathrm{B}}}{m_{\\mathrm{A}}}\\ (\\mathrm{mol\\cdot kg^{-1}})$",
        "calcTemplateId": "ch3_colligative",
        "calcChapterId": "ch3",
        "calcLabel": "依数性计算"
      }
    ],
    "unitConversion": "$b^{\\ominus} = 1\\ \\mathrm{mol\\cdot kg^{-1}}$。",
    "typicalValues": [
      "标准态参考值：$1\\ \\mathrm{mol\\cdot kg^{-1}}$"
    ],
    "confusable": [
      {
        "vsSymbol": "c⊖",
        "vsId": "c-std",
        "diff": "$c^{\\ominus}=1\\ \\mathrm{mol\\cdot L^{-1}}$ 是体积浓度基准，$b^{\\ominus}=1\\ \\mathrm{mol\\cdot kg^{-1}}$ 是质量摩尔浓度基准。"
      }
    ],
    "signConvention": "固定正常数 $1\\ \\mathrm{mol\\cdot kg^{-1}}$。",
    "examExamples": [
      {
        "text": "标准态参考值：$1\\ \\mathrm{mol\\cdot kg^{-1}}$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "c 标准每升一摩尔，b 标准每千克溶剂一摩尔。"
  },
  "ar-atomic": {
    "englishName": "Relative Atomic Mass",
    "definition": "元素的平均原子质量与 ¹²C 原子质量的 1/12 之比，无量纲，数值上等于摩尔质量（单位 g·mol⁻¹）。",
    "formulas": [
      {
        "label": "摩尔质量关系",
        "latex": "$M(\\mathrm{B}) = A_{\\mathrm{r}}(\\mathrm{B})\\ \\mathrm{g\\cdot mol^{-1}}$",
        "calcTemplateId": "ch1_extent",
        "calcChapterId": "ch1",
        "calcLabel": "物质的量换算"
      }
    ],
    "unitConversion": "无量纲；数值与 $\\mathrm{g\\cdot mol^{-1}}$ 表示的摩尔质量相等。",
    "typicalValues": [
      "$A_{\\mathrm{r}}(\\mathrm{H})=1.008$、$A_{\\mathrm{r}}(\\mathrm{C})=12.01$、$A_{\\mathrm{r}}(\\mathrm{O})=16.00$"
    ],
    "confusable": [
      {
        "vsSymbol": "M",
        "vsId": "m-molar",
        "diff": "$A_{\\mathrm{r}}$ 无单位，$M$ 有单位 $\\mathrm{g\\cdot mol^{-1}}$。"
      }
    ],
    "signConvention": "恒为正值。",
    "examExamples": [
      {
        "text": "$A_{\\mathrm{r}}(\\mathrm{H})=1.008$、$A_{\\mathrm{r}}(\\mathrm{C})=12.01$、$A_{\\mathrm{r}}(\\mathrm{O})=16.00$",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Ar 相对无单位，加上克每摩就是 M。"
  },
  "mr-molar": {
    "englishName": "Relative Molecular Mass",
    "definition": "分子中各原子相对原子质量之和，无量纲，常用于依数性测未知物相对分子质量。",
    "formulas": [
      {
        "label": "渗透压测分子量",
        "latex": "$M_{\\mathrm{r}} \\approx \\dfrac{mRT}{\\Pi V}$",
        "calcTemplateId": "ch3_osmotic",
        "calcChapterId": "ch3",
        "calcLabel": "渗透压测分子量"
      }
    ],
    "unitConversion": "无量纲；数值上等于以 $\\mathrm{g\\cdot mol^{-1}}$ 为单位的摩尔质量 $M$。",
    "typicalValues": [
      "$M_{\\mathrm{r}}(\\ce{H2O})=18.02$、$M_{\\mathrm{r}}(\\ce{CaCO3})=100.09$"
    ],
    "confusable": [
      {
        "vsSymbol": "M",
        "vsId": "m-molar",
        "diff": "$M_{\\mathrm{r}}$ 无单位，$M$ 的单位为 $\\mathrm{g\\cdot mol^{-1}}$。"
      }
    ],
    "signConvention": "恒为正值。",
    "examExamples": [
      {
        "text": "$M_{\\mathrm{r}}(\\ce{H2O})=18.02$、$M_{\\mathrm{r}}(\\ce{CaCO3})=100.09$",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Mr 分子量无单位，渗透压法测高聚物最准。"
  },
  "z-atomic": {
    "englishName": "Atomic Number",
    "definition": "原子核中的质子数，决定元素种类，也是计算有效核电荷 $Z^* = Z - \\sigma$ 的起点。",
    "formulas": [
      {
        "label": "有效核电荷公式",
        "latex": "$Z^* = Z - \\sigma$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "原子结构参数"
      }
    ],
    "unitConversion": "无量纲正整数（如 H: 1, C: 6, N: 7, O: 8, Fe: 26, Cu: 29, Mo: 42）。",
    "typicalValues": [
      "$\\mathrm{Cr}: Z=24$、$\\mathrm{Cu}: Z=29$、$\\mathrm{Mo}: Z=42$（半充满/全充满特例高频考点）"
    ],
    "confusable": [
      {
        "vsSymbol": "Z*",
        "vsId": "z-star",
        "diff": "$Z$ 是真实核电荷数，$Z^*=Z-\\sigma$ 是扣除其他电子屏蔽后的有效核电荷数。"
      }
    ],
    "signConvention": "正整数。",
    "examExamples": [
      {
        "text": "$\\mathrm{Cr}: Z=24$、$\\mathrm{Cu}: Z=29$、$\\mathrm{Mo}: Z=42$（半充满/全充满特例高频考点）",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Z 是质子原子序，减去屏蔽变 Z*。"
  },
  "u-internal": {
    "englishName": "Internal Energy",
    "definition": "体系内部所有微观粒子动能与势能的总和，为广度状态函数，绝对值无法测定，只能测变化量 ΔU。",
    "formulas": [
      {
        "label": "热力学第一定律",
        "latex": "$\\Delta U = Q + W$",
        "calcTemplateId": "ch1_first_law",
        "calcChapterId": "ch1",
        "calcLabel": "热力学第一定律"
      }
    ],
    "unitConversion": "$1\\ \\mathrm{kJ} = 1000\\ \\mathrm{J}$。",
    "typicalValues": [
      "理想气体内能仅是温度的单值函数：$U = U(T)$"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔU",
        "vsId": "delta-u",
        "diff": "$U$ 是状态函数本身（绝对值未知），$\\Delta U = U_2 - U_1$ 是可测的内能变化量。"
      }
    ],
    "signConvention": "体系绝对内能未知，实际计算全用增量 $\\Delta U$。",
    "examExamples": [
      {
        "text": "理想气体内能仅是温度的单值函数：$U = U(T)$",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "内能 U 是状态量，绝对未知只算差 ΔU。"
  },
  "h-enthalpy": {
    "englishName": "Enthalpy",
    "definition": "组合状态函数 $H \\equiv U + pV$，其变化量在恒压且无非体积功时等于恒压热 $Q_p$。",
    "formulas": [
      {
        "label": "焓的定义式",
        "latex": "$H = U + pV$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "焓变与内能变"
      }
    ],
    "unitConversion": "$1\\ \\mathrm{kJ} = 1000\\ \\mathrm{J}$。",
    "typicalValues": [
      "恒压反应热 $Q_p = \\Delta H$"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔH",
        "vsId": "delta-h",
        "diff": "$H$ 是体系焓状态函数（绝对值未知），$\\Delta H$ 是焓变。"
      }
    ],
    "signConvention": "广度状态函数，具加和性。",
    "examExamples": [
      {
        "text": "恒压反应热 $Q_p = \\Delta H$",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "焓即 U 加 pV，专为恒压过程设。"
  },
  "s-entropy": {
    "englishName": "Entropy",
    "definition": "度量体系微观混乱度（无序度）的广度状态函数；由热力学第三定律可知纯物质的绝对熵恒大于 0。",
    "formulas": [
      {
        "label": "玻尔兹曼熵公式",
        "latex": "$S = k_{\\mathrm{B}}\\ln\\Omega$",
        "calcTemplateId": "ch2_gibbs",
        "calcChapterId": "ch2",
        "calcLabel": "吉布斯方程"
      }
    ],
    "unitConversion": "$1\\ \\mathrm{kJ\\cdot K^{-1}} = 1000\\ \\mathrm{J\\cdot K^{-1}}$。",
    "typicalValues": [
      "同一物质不同聚集态：$S(\\mathrm{g}) \\gg S(\\mathrm{l}) > S(\\mathrm{s})$"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔS",
        "vsId": "delta-s",
        "diff": "$S > 0$ 是绝对熵（单质也不为 0），$\\Delta S$ 可正可负。"
      }
    ],
    "signConvention": "所有 $T>0\\ \\mathrm{K}$ 的物质绝对熵 $S > 0$。",
    "examExamples": [
      {
        "text": "同一物质不同聚集态：$S(\\mathrm{g}) \\gg S(\\mathrm{l}) > S(\\mathrm{s})$",
        "source": "第 2 章 · 反应方向、速率与平衡"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "气大液中固最小，单质规定熵不为零。"
  },
  "g-gibbs": {
    "englishName": "Gibbs Free Energy",
    "definition": "组合状态函数 $G \\equiv H - TS$，等温等压且无非体积功时，自发过程总是朝 $G$ 减小的方向进行。",
    "formulas": [
      {
        "label": "吉布斯自由能定义",
        "latex": "$G = H - TS$",
        "calcTemplateId": "ch2_gibbs",
        "calcChapterId": "ch2",
        "calcLabel": "吉布斯方程"
      }
    ],
    "unitConversion": "$1\\ \\mathrm{kJ} = 1000\\ \\mathrm{J}$。",
    "typicalValues": [
      "等温等压平衡态 $G$ 取极小值，$\\Delta G = 0$"
    ],
    "confusable": [
      {
        "vsSymbol": "ΔG",
        "vsId": "delta-g",
        "diff": "$G$ 是状态函数本身，$\\Delta G < 0$ 才是等温等压反应自发判据。"
      }
    ],
    "signConvention": "广度状态函数。",
    "examExamples": [
      {
        "text": "等温等压平衡态 $G$ 取极小值，$\\Delta G = 0$",
        "source": "第 2 章 · 反应方向、速率与平衡"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "等温等压判自发，自由能 G 往低处流。"
  },
  "delta-v": {
    "englishName": "Volume Change",
    "definition": "体系终态体积与始态体积之差 $\\Delta V = V_2 - V_1$，决定恒外压体积功 $W = -p_{\\text{外}}\\Delta V$。",
    "formulas": [
      {
        "label": "恒外压体积功",
        "latex": "$W = -p_{\\text{外}}\\Delta V$",
        "calcTemplateId": "ch1_first_law",
        "calcChapterId": "ch1",
        "calcLabel": "体积功计算"
      }
    ],
    "unitConversion": "$1\\ \\mathrm{m^3} = 1000\\ \\mathrm{L} = 10^6\\ \\mathrm{mL}$；$1\\ \\mathrm{kPa\\cdot L} = 1\\ \\mathrm{J}$。",
    "typicalValues": [
      "气体膨胀 $\\Delta V > 0$，体系对外做功 $W < 0$"
    ],
    "confusable": [
      {
        "vsSymbol": "V",
        "vsId": "v-vol",
        "diff": "$V$ 是某一状态的体积，$\\Delta V$ 是始终态体积差。"
      }
    ],
    "signConvention": "膨胀 $\\Delta V > 0$（$W<0$），压缩 $\\Delta V < 0$（$W>0$）。",
    "examExamples": [
      {
        "text": "气体膨胀 $\\Delta V > 0$，体系对外做功 $W < 0$",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "膨胀 ΔV 正、功为负；压缩 ΔV 负、功为正。"
  },
  "delta-t": {
    "englishName": "Temperature Change",
    "definition": "体系终温与始温之差 $\\Delta T = T_2 - T_1$，热力学温差与摄氏温差数值完全相等。",
    "formulas": [
      {
        "label": "弹式量热计测热",
        "latex": "$Q_V = -C_{\\text{总}}\\Delta T$",
        "calcTemplateId": "ch1_calorimeter",
        "calcChapterId": "ch1",
        "calcLabel": "量热计计算"
      }
    ],
    "unitConversion": "$\\Delta T / \\mathrm{K} = \\Delta t / ^\\circ\\mathrm{C}$（温差无需加减 273.15！）。",
    "typicalValues": [
      "弹式量热计常见温升 $\\Delta T \\approx 1\\sim 5\\ \\mathrm{K}$"
    ],
    "confusable": [
      {
        "vsSymbol": "T",
        "vsId": "t-temp",
        "diff": "单个温度 $T$ 必须换算为开尔文 $T=t+273.15$，但温差 $\\Delta T$ 开尔文与摄氏度数值相同。"
      }
    ],
    "signConvention": "升温 $\\Delta T > 0$，降温 $\\Delta T < 0$。",
    "examExamples": [
      {
        "text": "弹式量热计常见温升 $\\Delta T \\approx 1\\sim 5\\ \\mathrm{K}$",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "绝对温度加 273.15，温度变化量直接减。"
  },
  "sigma-star": {
    "englishName": "Sigma Antibonding Molecular Orbital",
    "definition": "原子轨道沿键轴反相（异号）头碰头重叠形成的反键分子轨道，两核间出现节面、能量高于原原子轨道，削弱化学键。",
    "formulas": [
      {
        "label": "分子轨道键级",
        "latex": "$\\mathrm{BO} = \\dfrac{n_{\\text{成键}} - n_{\\text{反键}}}{2}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "分子结构计算"
      }
    ],
    "unitConversion": "无单位；反键电子越多，键级越低、键越不稳定。",
    "typicalValues": [
      "$\\ce{He2}$ 有 2 个 $\\sigma_{1s}$ 和 2 个 $\\sigma_{1s}^*$ 电子，键级为 0 故不存在"
    ],
    "confusable": [
      {
        "vsSymbol": "σ",
        "vsId": "sigma-bond",
        "diff": "$\\sigma$ 是成键轨道（能量低、核间电子云密），$\\sigma^*$ 是反键轨道（能量高、核间有节面）。"
      }
    ],
    "signConvention": "星号 `*` 统一标记反键分子轨道。",
    "examExamples": [
      {
        "text": "$\\ce{He2}$ 有 2 个 $\\sigma_{1s}$ 和 2 个 $\\sigma_{1s}^*$ 电子，键级为 0 故不存在",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "带星号就是反键，核间有节面、减键级。"
  },
  "pi-star": {
    "englishName": "Pi Antibonding Molecular Orbital",
    "definition": "p 轨道肩并肩反相重叠形成的反键分子轨道，决定 O₂ 分子具有 2 个未成对电子而呈顺磁性。",
    "formulas": [
      {
        "label": "O₂ 键级与顺磁性",
        "latex": "$\\ce{O2}: (\\pi_{2p}^*)^2 \\Rightarrow \\text{2 个单电子（顺磁性）},\\ \\mathrm{BO}=2$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "分子结构"
      }
    ],
    "unitConversion": "无单位。",
    "typicalValues": [
      "$\\ce{O2}$ 两个 $\\pi_{2p}^*$ 简并轨道各占 1 个自旋平行电子，完美解释氧气顺磁性"
    ],
    "confusable": [
      {
        "vsSymbol": "π",
        "vsId": "pi-bond",
        "diff": "$\\pi$ 是成键轨道，$\\pi^*$ 是反键轨道，均成对简并（$\\pi_y^*, \\pi_z^*$）。"
      }
    ],
    "signConvention": "星号 `*` 标记反键轨道。",
    "examExamples": [
      {
        "text": "$\\ce{O2}$ 两个 $\\pi_{2p}^*$ 简并轨道各占 1 个自旋平行电子，完美解释氧气顺磁性",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "氧气顺磁靠分子轨道，两个单电子落在 π* 上。"
  },
  "v-fwd": {
    "englishName": "Forward Reaction Rate",
    "definition": "可逆反应由反应物向产物方向进行的瞬时速率；化学平衡的动力学本质是 $v_{\\text{正}} = v_{\\text{逆}} \\neq 0$。",
    "formulas": [
      {
        "label": "动态平衡判据",
        "latex": "$v_{\\text{正}} = v_{\\text{逆}} > 0$",
        "calcTemplateId": "ch2_first_order",
        "calcChapterId": "ch2",
        "calcLabel": "动力学计算"
      }
    ],
    "unitConversion": "常用 $\\mathrm{mol\\cdot L^{-1}\\cdot s^{-1}}$ 或 $\\mathrm{mol\\cdot dm^{-3}\\cdot min^{-1}}$。",
    "typicalValues": [
      "刚投料时 $v_{\\text{正}}$ 最大、$v_{\\text{逆}}=0$；平衡时二者相等"
    ],
    "confusable": [
      {
        "vsSymbol": "v逆",
        "vsId": "v-rev",
        "diff": "正逆反应速率相等时系统宏观组成不再变化，达到动态平衡。"
      }
    ],
    "signConvention": "恒为非负值。",
    "examExamples": [
      {
        "text": "刚投料时 $v_{\\text{正}}$ 最大、$v_{\\text{逆}}=0$；平衡时二者相等",
        "source": "第 2 章 · 反应方向、速率与平衡"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "正逆速率相等不为零，正是动态平衡核心。"
  },
  "v-rev": {
    "englishName": "Reverse Reaction Rate",
    "definition": "可逆反应由产物向反应物方向进行的瞬时速率。",
    "formulas": [
      {
        "label": "平衡常数动力学联系",
        "latex": "$K = \\dfrac{k_{\\text{正}}}{k_{\\text{逆}}}$",
        "calcTemplateId": "ch2_arrhenius",
        "calcChapterId": "ch2",
        "calcLabel": "速率常数计算"
      }
    ],
    "unitConversion": "同 $v_{\\text{正}}$，单位 $\\mathrm{mol\\cdot L^{-1}\\cdot s^{-1}}$。",
    "typicalValues": [
      "催化剂同等倍数加快 $v_{\\text{正}}$ 与 $v_{\\text{逆}}$，不改变平衡位置"
    ],
    "confusable": [
      {
        "vsSymbol": "v正",
        "vsId": "v-fwd",
        "diff": "升温时吸热方向速率增幅大于放热方向，导致平衡向吸热方向移动。"
      }
    ],
    "signConvention": "恒为非负值。",
    "examExamples": [
      {
        "text": "催化剂同等倍数加快 $v_{\\text{正}}$ 与 $v_{\\text{逆}}$，不改变平衡位置",
        "source": "第 2 章 · 反应方向、速率与平衡"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "催化同增正与逆，只缩时间不改移。"
  },
  "k-fwd": {
    "englishName": "Forward Rate Constant",
    "definition": "可逆基元反应中正方向的速率常数，与逆反应速率常数之比等于平衡常数。",
    "formulas": [
      {
        "label": "速率常数与平衡常数",
        "latex": "$K = \\dfrac{k_{\\text{正}}}{k_{\\text{逆}}}$",
        "calcTemplateId": "ch2_arrhenius",
        "calcChapterId": "ch2",
        "calcLabel": "阿伦尼乌斯方程"
      }
    ],
    "unitConversion": "一级反应 $\\mathrm{s^{-1}}$，二级反应 $\\mathrm{L\\cdot mol^{-1}\\cdot s^{-1}}$。",
    "typicalValues": [
      "仅与温度和催化剂有关，与浓度无关"
    ],
    "confusable": [
      {
        "vsSymbol": "k",
        "vsId": "k-rate",
        "diff": "统称速率常数 $k$，讨论可逆反应时区分 $k_{\\text{正}}$ 与 $k_{\\text{逆}}$。"
      }
    ],
    "signConvention": "恒为正值。",
    "examExamples": [
      {
        "text": "仅与温度和催化剂有关，与浓度无关",
        "source": "第 2 章 · 反应方向、速率与平衡"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "正逆速率常数比，正好等于平衡常数 K。"
  },
  "qn-ml": {
    "englishName": "Magnetic Quantum Number",
    "definition": "决定原子轨道在空间中的取向（伸展方向），对给定角量子数 l，可取 $0, \\pm 1, \\dots, \\pm l$ 共 $2l+1$ 个值。",
    "formulas": [
      {
        "label": "亚层轨道总数",
        "latex": "$\\text{轨道数} = 2l + 1,\\quad m_l \\in \\{-l,\\dots,0,\\dots,+l\\}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数检查器"
      }
    ],
    "unitConversion": "无量纲整数。",
    "typicalValues": [
      "$s(l=0)$: 1 个取向；$p(l=1)$: 3 个取向；$d(l=2)$: 5 个取向；$f(l=3)$: 7 个取向"
    ],
    "confusable": [
      {
        "vsSymbol": "ms",
        "vsId": "qn-ms",
        "diff": "$m_l$（常简写为 $m$）定轨道空间取向，取整数；$m_s$ 定电子自旋，只取 $+\\frac{1}{2}$ 或 $-\\frac{1}{2}$。"
      }
    ],
    "signConvention": "可正、可负、可为零，满足 $|m_l| \\le l$。",
    "examExamples": [
      {
        "text": "$s(l=0)$: 1 个取向；$p(l=1)$: 3 个取向；$d(l=2)$: 5 个取向；$f(l=3)$: 7 个取向",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "n 定层、l 定型、m 定向（2l+1 个）、ms 定自旋。"
  },
  "orb-s": {
    "englishName": "s Atomic Orbital",
    "definition": "角量子数 $l=0$ 的球形对称原子轨道，无角度节面、有 $n-1$ 个径向节面，每个 s 亚层仅 1 条轨道、最多容纳 2 个电子。",
    "formulas": [
      {
        "label": "s 亚层量子数",
        "latex": "$l=0,\\ m=0,\\ \\text{最多容纳 } 2\\ \\text{个电子}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数与轨道容量"
      }
    ],
    "unitConversion": "无单位。",
    "typicalValues": [
      "角度节面 $=0$，径向节面 $=n-1$，总节面 $=n-1$"
    ],
    "confusable": [
      {
        "vsSymbol": "(s)",
        "vsId": "state-s",
        "diff": "带括号的 $(s)$ 是固态相态符号，无括号的 $s$ 轨道代表 $l=0$ 球形亚层。"
      }
    ],
    "signConvention": "无方向性（球对称）。",
    "examExamples": [
      {
        "text": "角度节面 $=0$，径向节面 $=n-1$，总节面 $=n-1$",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "s 轨道球对称，l 为 0 容 2 电子。"
  },
  "orb-p": {
    "englishName": "p Atomic Orbital",
    "definition": "角量子数 $l=1$ 的哑铃形（纺锤形）轨道，从 $n=2$ 开始出现，有 $p_x, p_y, p_z$ 三条简并轨道，最多容纳 6 个电子。",
    "formulas": [
      {
        "label": "p 亚层量子数",
        "latex": "$l=1,\\ m\\in\\{-1,0,+1\\},\\ \\text{最多容纳 } 6\\ \\text{个电子}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数与轨道容量"
      }
    ],
    "unitConversion": "无单位。",
    "typicalValues": [
      "角度节面 $=1$（过核平面），两瓣波函数相位一正一负"
    ],
    "confusable": [
      {
        "vsSymbol": "p",
        "vsId": "p-press",
        "diff": "热力学中 $p$ 表示压力；原子结构中 $p$ 表示 $l=1$ 哑铃形轨道。"
      }
    ],
    "signConvention": "两瓣波函数符号相反（+ / −），决定成键重叠相位匹配。",
    "examExamples": [
      {
        "text": "角度节面 $=1$（过核平面），两瓣波函数相位一正一负",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "p 轨哑铃三方向，l 等于 1 容六电；两瓣异号一节面。"
  },
  "orb-d": {
    "englishName": "d Atomic Orbital",
    "definition": "角量子数 $l=2$ 的轨道，从 $n=3$ 开始出现，共 5 条简并轨道（$d_{xy}, d_{xz}, d_{yz}, d_{x^2-y^2}, d_{z^2}$），最多容纳 10 个电子。",
    "formulas": [
      {
        "label": "d 亚层量子数",
        "latex": "$l=2,\\ m\\in\\{-2,-1,0,+1,+2\\},\\ \\text{最多容纳 } 10\\ \\text{个电子}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数与轨道容量"
      }
    ],
    "unitConversion": "无单位。",
    "typicalValues": [
      "$d^5$ 半充满（Cr, Mo）与 $d^{10}$ 全充满（Cu, Ag）能量特别稳定"
    ],
    "confusable": [
      {
        "vsSymbol": "d",
        "vsId": "d-spacing",
        "diff": "晶体衍射中 $d$ 是晶面间距，原子结构中 $d$ 是 $l=2$ 亚层轨道。"
      }
    ],
    "signConvention": "角度节面数 $=l=2$。",
    "examExamples": [
      {
        "text": "$d^5$ 半充满（Cr, Mo）与 $d^{10}$ 全充满（Cu, Ag）能量特别稳定",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "d 轨五条容十电，半满 d5 全满 d10 特别稳。"
  },
  "orb-f": {
    "englishName": "f Atomic Orbital",
    "definition": "角量子数 $l=3$ 的轨道，从 $n=4$ 开始出现，共 7 条简并轨道，最多容纳 14 个电子（对应镧系、锕系元素）。",
    "formulas": [
      {
        "label": "f 亚层量子数",
        "latex": "$l=3,\\ 2l+1=7\\ \\text{条轨道},\\ \\text{最多容纳 } 14\\ \\text{个电子}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数与轨道容量"
      }
    ],
    "unitConversion": "无单位。",
    "typicalValues": [
      "4f 亚层有 7 个方向，最多 14 个电子，填在 6s 之后、5d 之前"
    ],
    "confusable": [
      {
        "vsSymbol": "F",
        "vsId": "faraday",
        "diff": "大写 $F$ 是法拉第常数或氟元素，小写 $f$ 是 $l=3$ 亚层轨道。"
      }
    ],
    "signConvention": "角度节面数 $=3$。",
    "examExamples": [
      {
        "text": "4f 亚层有 7 个方向，最多 14 个电子，填在 6s 之后、5d 之前",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "f 轨七条容十四，从第四层 4f 起。"
  },
  "orb-1s": {
    "englishName": "1s Atomic Subshell",
    "definition": "最内层球形轨道，无节面（n-1=0），能量最低。",
    "formulas": [
      {
        "label": "鲍林近似能级规则",
        "latex": "$n + 0.7l = 1 + 0.7\\times 0 = 1.0,\\ \\text{最多容纳 } 2\\ \\text{电子}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数检查"
      }
    ],
    "unitConversion": "主量子数 $n=1$，角量子数 $l=0$，轨道数 $2l+1=1$。",
    "typicalValues": [
      "总节面数 $= n - 1 = 0$，其中角度节面 $= 0$、径向节面 $= 0$"
    ],
    "confusable": [
      {
        "vsSymbol": "n",
        "vsId": "qn-n",
        "diff": "记住能级交错规律：填电子按 $n+0.7l$ 顺序（4s 先于 3d），但电离失电子先失外层 4s！"
      }
    ],
    "signConvention": "能量由 $n+0.7l$ 近似排序。",
    "examExamples": [
      {
        "text": "总节面数 $= n - 1 = 0$，其中角度节面 $= 0$、径向节面 $= 0$",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "n=1, l=0，最多 2 电子；能级看 n+0.7l。"
  },
  "orb-2s": {
    "englishName": "2s Atomic Subshell",
    "definition": "第二层球形轨道，含 1 个球形径向节面，能量略低于 2p（钻穿效应）。",
    "formulas": [
      {
        "label": "鲍林近似能级规则",
        "latex": "$n + 0.7l = 2 + 0.7\\times 0 = 2.0,\\ \\text{最多容纳 } 2\\ \\text{电子}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数检查"
      }
    ],
    "unitConversion": "主量子数 $n=2$，角量子数 $l=0$，轨道数 $2l+1=1$。",
    "typicalValues": [
      "总节面数 $= n - 1 = 1$，其中角度节面 $= 0$、径向节面 $= 1$"
    ],
    "confusable": [
      {
        "vsSymbol": "n",
        "vsId": "qn-n",
        "diff": "记住能级交错规律：填电子按 $n+0.7l$ 顺序（4s 先于 3d），但电离失电子先失外层 4s！"
      }
    ],
    "signConvention": "能量由 $n+0.7l$ 近似排序。",
    "examExamples": [
      {
        "text": "总节面数 $= n - 1 = 1$，其中角度节面 $= 0$、径向节面 $= 1$",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "n=2, l=0，最多 2 电子；能级看 n+0.7l。"
  },
  "orb-2p": {
    "englishName": "2p Atomic Subshell",
    "definition": "第二层哑铃形亚层（px/py/pz），最多 6 个电子，是第二周期主族成键主力。",
    "formulas": [
      {
        "label": "鲍林近似能级规则",
        "latex": "$n + 0.7l = 2 + 0.7\\times 1 = 2.7,\\ \\text{最多容纳 } 6\\ \\text{电子}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数检查"
      }
    ],
    "unitConversion": "主量子数 $n=2$，角量子数 $l=1$，轨道数 $2l+1=3$。",
    "typicalValues": [
      "总节面数 $= n - 1 = 1$，其中角度节面 $= 1$、径向节面 $= 0$"
    ],
    "confusable": [
      {
        "vsSymbol": "n",
        "vsId": "qn-n",
        "diff": "记住能级交错规律：填电子按 $n+0.7l$ 顺序（4s 先于 3d），但电离失电子先失外层 4s！"
      }
    ],
    "signConvention": "能量由 $n+0.7l$ 近似排序。",
    "examExamples": [
      {
        "text": "总节面数 $= n - 1 = 1$，其中角度节面 $= 1$、径向节面 $= 0$",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "n=2, l=1，最多 6 电子；能级看 n+0.7l。"
  },
  "orb-3s": {
    "englishName": "3s Atomic Subshell",
    "definition": "第三层球形轨道，含 2 个径向节面，最多 2 个电子。",
    "formulas": [
      {
        "label": "鲍林近似能级规则",
        "latex": "$n + 0.7l = 3 + 0.7\\times 0 = 3.0,\\ \\text{最多容纳 } 2\\ \\text{电子}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数检查"
      }
    ],
    "unitConversion": "主量子数 $n=3$，角量子数 $l=0$，轨道数 $2l+1=1$。",
    "typicalValues": [
      "总节面数 $= n - 1 = 2$，其中角度节面 $= 0$、径向节面 $= 2$"
    ],
    "confusable": [
      {
        "vsSymbol": "n",
        "vsId": "qn-n",
        "diff": "记住能级交错规律：填电子按 $n+0.7l$ 顺序（4s 先于 3d），但电离失电子先失外层 4s！"
      }
    ],
    "signConvention": "能量由 $n+0.7l$ 近似排序。",
    "examExamples": [
      {
        "text": "总节面数 $= n - 1 = 2$，其中角度节面 $= 0$、径向节面 $= 2$",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "n=3, l=0，最多 2 电子；能级看 n+0.7l。"
  },
  "orb-3p": {
    "englishName": "3p Atomic Subshell",
    "definition": "第三层哑铃形亚层，最多 6 个电子，填充顺序在 3s 后、4s 前。",
    "formulas": [
      {
        "label": "鲍林近似能级规则",
        "latex": "$n + 0.7l = 3 + 0.7\\times 1 = 3.7,\\ \\text{最多容纳 } 6\\ \\text{电子}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数检查"
      }
    ],
    "unitConversion": "主量子数 $n=3$，角量子数 $l=1$，轨道数 $2l+1=3$。",
    "typicalValues": [
      "总节面数 $= n - 1 = 2$，其中角度节面 $= 1$、径向节面 $= 1$"
    ],
    "confusable": [
      {
        "vsSymbol": "n",
        "vsId": "qn-n",
        "diff": "记住能级交错规律：填电子按 $n+0.7l$ 顺序（4s 先于 3d），但电离失电子先失外层 4s！"
      }
    ],
    "signConvention": "能量由 $n+0.7l$ 近似排序。",
    "examExamples": [
      {
        "text": "总节面数 $= n - 1 = 2$，其中角度节面 $= 1$、径向节面 $= 1$",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "n=3, l=1，最多 6 电子；能级看 n+0.7l。"
  },
  "orb-3d": {
    "englishName": "3d Atomic Subshell",
    "definition": "第三层 d 亚层（5 条轨道、10 电子），因能级交错 $E_{4s} < E_{3d}$ 排在 4s 后填充，但失电子先失 4s。",
    "formulas": [
      {
        "label": "鲍林近似能级规则",
        "latex": "$n + 0.7l = 3 + 0.7\\times 2 = 4.4,\\ \\text{最多容纳 } 10\\ \\text{电子}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数检查"
      }
    ],
    "unitConversion": "主量子数 $n=3$，角量子数 $l=2$，轨道数 $2l+1=5$。",
    "typicalValues": [
      "总节面数 $= n - 1 = 2$，其中角度节面 $= 2$、径向节面 $= 0$"
    ],
    "confusable": [
      {
        "vsSymbol": "4s",
        "vsId": "orb-4s",
        "diff": "记住能级交错规律：填电子按 $n+0.7l$ 顺序（4s 先于 3d），但电离失电子先失外层 4s！"
      }
    ],
    "signConvention": "能量由 $n+0.7l$ 近似排序。",
    "examExamples": [
      {
        "text": "总节面数 $= n - 1 = 2$，其中角度节面 $= 2$、径向节面 $= 0$",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "n=3, l=2，最多 10 电子；能级看 n+0.7l。"
  },
  "orb-4s": {
    "englishName": "4s Atomic Subshell",
    "definition": "第四层 s 轨道，因钻穿效应能量低于 3d（$n+0.7l$: 4.0 < 4.4），先于 3d 填充。",
    "formulas": [
      {
        "label": "鲍林近似能级规则",
        "latex": "$n + 0.7l = 4 + 0.7\\times 0 = 4.0,\\ \\text{最多容纳 } 2\\ \\text{电子}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数检查"
      }
    ],
    "unitConversion": "主量子数 $n=4$，角量子数 $l=0$，轨道数 $2l+1=1$。",
    "typicalValues": [
      "总节面数 $= n - 1 = 3$，其中角度节面 $= 0$、径向节面 $= 3$"
    ],
    "confusable": [
      {
        "vsSymbol": "3d",
        "vsId": "orb-3d",
        "diff": "记住能级交错规律：填电子按 $n+0.7l$ 顺序（4s 先于 3d），但电离失电子先失外层 4s！"
      }
    ],
    "signConvention": "能量由 $n+0.7l$ 近似排序。",
    "examExamples": [
      {
        "text": "总节面数 $= n - 1 = 3$，其中角度节面 $= 0$、径向节面 $= 3$",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "n=4, l=0，最多 2 电子；能级看 n+0.7l。"
  },
  "orb-4p": {
    "englishName": "4p Atomic Subshell",
    "definition": "第四层 p 亚层，最多 6 个电子，排在 3d 之后填充。",
    "formulas": [
      {
        "label": "鲍林近似能级规则",
        "latex": "$n + 0.7l = 4 + 0.7\\times 1 = 4.7,\\ \\text{最多容纳 } 6\\ \\text{电子}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数检查"
      }
    ],
    "unitConversion": "主量子数 $n=4$，角量子数 $l=1$，轨道数 $2l+1=3$。",
    "typicalValues": [
      "总节面数 $= n - 1 = 3$，其中角度节面 $= 1$、径向节面 $= 2$"
    ],
    "confusable": [
      {
        "vsSymbol": "n",
        "vsId": "qn-n",
        "diff": "记住能级交错规律：填电子按 $n+0.7l$ 顺序（4s 先于 3d），但电离失电子先失外层 4s！"
      }
    ],
    "signConvention": "能量由 $n+0.7l$ 近似排序。",
    "examExamples": [
      {
        "text": "总节面数 $= n - 1 = 3$，其中角度节面 $= 1$、径向节面 $= 2$",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "n=4, l=1，最多 6 电子；能级看 n+0.7l。"
  },
  "orb-4d": {
    "englishName": "4d Atomic Subshell",
    "definition": "第四层 d 亚层，排在 5s 之后，如 Mo(Z=42) 为 $4d^5 5s^1$ 半充满特例。",
    "formulas": [
      {
        "label": "鲍林近似能级规则",
        "latex": "$n + 0.7l = 4 + 0.7\\times 2 = 5.4,\\ \\text{最多容纳 } 10\\ \\text{电子}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数检查"
      }
    ],
    "unitConversion": "主量子数 $n=4$，角量子数 $l=2$，轨道数 $2l+1=5$。",
    "typicalValues": [
      "总节面数 $= n - 1 = 3$，其中角度节面 $= 2$、径向节面 $= 1$"
    ],
    "confusable": [
      {
        "vsSymbol": "n",
        "vsId": "qn-n",
        "diff": "记住能级交错规律：填电子按 $n+0.7l$ 顺序（4s 先于 3d），但电离失电子先失外层 4s！"
      }
    ],
    "signConvention": "能量由 $n+0.7l$ 近似排序。",
    "examExamples": [
      {
        "text": "总节面数 $= n - 1 = 3$，其中角度节面 $= 2$、径向节面 $= 1$",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "n=4, l=2，最多 10 电子；能级看 n+0.7l。"
  },
  "orb-4f": {
    "englishName": "4f Atomic Subshell",
    "definition": "第四层 f 亚层（7 条轨道、14 电子），能级 $4+0.7\\times 3=6.1$，排在 6s 之后。",
    "formulas": [
      {
        "label": "鲍林近似能级规则",
        "latex": "$n + 0.7l = 4 + 0.7\\times 3 = 6.1,\\ \\text{最多容纳 } 14\\ \\text{电子}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数检查"
      }
    ],
    "unitConversion": "主量子数 $n=4$，角量子数 $l=3$，轨道数 $2l+1=7$。",
    "typicalValues": [
      "总节面数 $= n - 1 = 3$，其中角度节面 $= 3$、径向节面 $= 0$"
    ],
    "confusable": [
      {
        "vsSymbol": "n",
        "vsId": "qn-n",
        "diff": "记住能级交错规律：填电子按 $n+0.7l$ 顺序（4s 先于 3d），但电离失电子先失外层 4s！"
      }
    ],
    "signConvention": "能量由 $n+0.7l$ 近似排序。",
    "examExamples": [
      {
        "text": "总节面数 $= n - 1 = 3$，其中角度节面 $= 3$、径向节面 $= 0$",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "n=4, l=3，最多 14 电子；能级看 n+0.7l。"
  },
  "orb-px": {
    "englishName": "pₓ Atomic Orbital",
    "definition": "沿 x 轴伸展的 p 轨道，yz 平面为其角度节面。",
    "formulas": [
      {
        "label": "简并轨道容量",
        "latex": "$p_x\\ \\text{单条轨道最多容纳 } 2\\ \\text{个自旋相反电子}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数检查"
      }
    ],
    "unitConversion": "无单位。",
    "typicalValues": [
      "同亚层不同空间取向的轨道能量简并（相等），最多容 2 电子"
    ],
    "confusable": [
      {
        "vsSymbol": "p 轨道",
        "vsId": "orb-p",
        "diff": "这是亚层中具体某一条空间取向轨道，可在「电子云实验室」3D 观察其形状与节面。"
      }
    ],
    "signConvention": "不同叶瓣用 + / − 标示波函数相位。",
    "examExamples": [
      {
        "text": "同亚层不同空间取向的轨道能量简并（相等），最多容 2 电子",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "同亚层各取向能量相等，每条轨道最多 2 电子（洪特规则先单占）。"
  },
  "orb-py": {
    "englishName": "pᵧ Atomic Orbital",
    "definition": "沿 y 轴伸展的 p 轨道，xz 平面为其角度节面。",
    "formulas": [
      {
        "label": "简并轨道容量",
        "latex": "$p_y\\ \\text{单条轨道最多容纳 } 2\\ \\text{个自旋相反电子}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数检查"
      }
    ],
    "unitConversion": "无单位。",
    "typicalValues": [
      "同亚层不同空间取向的轨道能量简并（相等），最多容 2 电子"
    ],
    "confusable": [
      {
        "vsSymbol": "p 轨道",
        "vsId": "orb-p",
        "diff": "这是亚层中具体某一条空间取向轨道，可在「电子云实验室」3D 观察其形状与节面。"
      }
    ],
    "signConvention": "不同叶瓣用 + / − 标示波函数相位。",
    "examExamples": [
      {
        "text": "同亚层不同空间取向的轨道能量简并（相等），最多容 2 电子",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "同亚层各取向能量相等，每条轨道最多 2 电子（洪特规则先单占）。"
  },
  "orb-pz": {
    "englishName": "p_z Atomic Orbital",
    "definition": "沿 z 轴伸展的 p 轨道，xy 平面为其角度节面（常选作键轴形成 σ 键）。",
    "formulas": [
      {
        "label": "简并轨道容量",
        "latex": "$p_z\\ \\text{单条轨道最多容纳 } 2\\ \\text{个自旋相反电子}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数检查"
      }
    ],
    "unitConversion": "无单位。",
    "typicalValues": [
      "同亚层不同空间取向的轨道能量简并（相等），最多容 2 电子"
    ],
    "confusable": [
      {
        "vsSymbol": "p 轨道",
        "vsId": "orb-p",
        "diff": "这是亚层中具体某一条空间取向轨道，可在「电子云实验室」3D 观察其形状与节面。"
      }
    ],
    "signConvention": "不同叶瓣用 + / − 标示波函数相位。",
    "examExamples": [
      {
        "text": "同亚层不同空间取向的轨道能量简并（相等），最多容 2 电子",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "同亚层各取向能量相等，每条轨道最多 2 电子（洪特规则先单占）。"
  },
  "orb-dxy": {
    "englishName": "d_xy Atomic Orbital",
    "definition": "四瓣位于 xy 平面内、坐标轴角平分线上的 d 轨道。",
    "formulas": [
      {
        "label": "简并轨道容量",
        "latex": "$d_{xy}\\ \\text{单条轨道最多容纳 } 2\\ \\text{个自旋相反电子}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数检查"
      }
    ],
    "unitConversion": "无单位。",
    "typicalValues": [
      "同亚层不同空间取向的轨道能量简并（相等），最多容 2 电子"
    ],
    "confusable": [
      {
        "vsSymbol": "d 轨道",
        "vsId": "orb-d",
        "diff": "这是亚层中具体某一条空间取向轨道，可在「电子云实验室」3D 观察其形状与节面。"
      }
    ],
    "signConvention": "不同叶瓣用 + / − 标示波函数相位。",
    "examExamples": [
      {
        "text": "同亚层不同空间取向的轨道能量简并（相等），最多容 2 电子",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "同亚层各取向能量相等，每条轨道最多 2 电子（洪特规则先单占）。"
  },
  "orb-dxz": {
    "englishName": "d_xz Atomic Orbital",
    "definition": "四瓣位于 xz 平面内、坐标轴角平分线上的 d 轨道。",
    "formulas": [
      {
        "label": "简并轨道容量",
        "latex": "$d_{xz}\\ \\text{单条轨道最多容纳 } 2\\ \\text{个自旋相反电子}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数检查"
      }
    ],
    "unitConversion": "无单位。",
    "typicalValues": [
      "同亚层不同空间取向的轨道能量简并（相等），最多容 2 电子"
    ],
    "confusable": [
      {
        "vsSymbol": "d 轨道",
        "vsId": "orb-d",
        "diff": "这是亚层中具体某一条空间取向轨道，可在「电子云实验室」3D 观察其形状与节面。"
      }
    ],
    "signConvention": "不同叶瓣用 + / − 标示波函数相位。",
    "examExamples": [
      {
        "text": "同亚层不同空间取向的轨道能量简并（相等），最多容 2 电子",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "同亚层各取向能量相等，每条轨道最多 2 电子（洪特规则先单占）。"
  },
  "orb-dyz": {
    "englishName": "d_yz Atomic Orbital",
    "definition": "四瓣位于 yz 平面内、坐标轴角平分线上的 d 轨道。",
    "formulas": [
      {
        "label": "简并轨道容量",
        "latex": "$d_{yz}\\ \\text{单条轨道最多容纳 } 2\\ \\text{个自旋相反电子}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数检查"
      }
    ],
    "unitConversion": "无单位。",
    "typicalValues": [
      "同亚层不同空间取向的轨道能量简并（相等），最多容 2 电子"
    ],
    "confusable": [
      {
        "vsSymbol": "d 轨道",
        "vsId": "orb-d",
        "diff": "这是亚层中具体某一条空间取向轨道，可在「电子云实验室」3D 观察其形状与节面。"
      }
    ],
    "signConvention": "不同叶瓣用 + / − 标示波函数相位。",
    "examExamples": [
      {
        "text": "同亚层不同空间取向的轨道能量简并（相等），最多容 2 电子",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "同亚层各取向能量相等，每条轨道最多 2 电子（洪特规则先单占）。"
  },
  "orb-dx2y2": {
    "englishName": "d_{x²-y²} Atomic Orbital",
    "definition": "四瓣沿 x 轴与 y 轴正负方向伸展的 d 轨道。",
    "formulas": [
      {
        "label": "简并轨道容量",
        "latex": "$d_{x^2-y^2}\\ \\text{单条轨道最多容纳 } 2\\ \\text{个自旋相反电子}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数检查"
      }
    ],
    "unitConversion": "无单位。",
    "typicalValues": [
      "同亚层不同空间取向的轨道能量简并（相等），最多容 2 电子"
    ],
    "confusable": [
      {
        "vsSymbol": "d 轨道",
        "vsId": "orb-d",
        "diff": "这是亚层中具体某一条空间取向轨道，可在「电子云实验室」3D 观察其形状与节面。"
      }
    ],
    "signConvention": "不同叶瓣用 + / − 标示波函数相位。",
    "examExamples": [
      {
        "text": "同亚层不同空间取向的轨道能量简并（相等），最多容 2 电子",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "同亚层各取向能量相等，每条轨道最多 2 电子（洪特规则先单占）。"
  },
  "orb-dz2": {
    "englishName": "d_{z²} Atomic Orbital",
    "definition": "沿 z 轴双瓣外加 xy 平面赤道环的独特 d 轨道（$m=0$）。",
    "formulas": [
      {
        "label": "简并轨道容量",
        "latex": "$d_{z^2}\\ \\text{单条轨道最多容纳 } 2\\ \\text{个自旋相反电子}$",
        "calcTemplateId": "ch5_quantum",
        "calcChapterId": "ch5",
        "calcLabel": "量子数检查"
      }
    ],
    "unitConversion": "无单位。",
    "typicalValues": [
      "同亚层不同空间取向的轨道能量简并（相等），最多容 2 电子"
    ],
    "confusable": [
      {
        "vsSymbol": "d 轨道",
        "vsId": "orb-d",
        "diff": "这是亚层中具体某一条空间取向轨道，可在「电子云实验室」3D 观察其形状与节面。"
      }
    ],
    "signConvention": "不同叶瓣用 + / − 标示波函数相位。",
    "examExamples": [
      {
        "text": "同亚层不同空间取向的轨道能量简并（相等），最多容 2 电子",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "同亚层各取向能量相等，每条轨道最多 2 电子（洪特规则先单占）。"
  },
  "sym-salt-bridge": {
    "englishName": "Salt Bridge",
    "definition": "原电池图式中代表饱和 KCl 等盐桥，作用是沟通内电路、维持两半电池电中性并消除液接电势。",
    "formulas": [
      {
        "label": "标准铜锌原电池图式",
        "latex": "$(-)\\ \\ce{Zn(s)} \\mid \\ce{Zn^{2+}}(c_1) \\parallel \\ce{Cu^{2+}}(c_2) \\mid \\ce{Cu(s)}\\ (+)$",
        "calcTemplateId": "ch4_nernst_cell",
        "calcChapterId": "ch4",
        "calcLabel": "原电池计算"
      }
    ],
    "unitConversion": "无单位。",
    "typicalValues": [
      "盐桥内常用饱和 $\\ce{KCl}$ 或 $\\ce{KNO3}$ 琼脂凝胶（阴阳离子迁移速率相近）"
    ],
    "confusable": [
      {
        "vsSymbol": "|",
        "vsId": "sym-phase-sep",
        "diff": "双竖线 `||` 是盐桥（分隔两个半电池），单竖线 `|` 是相界面（如金属电极与溶液间）。"
      }
    ],
    "signConvention": "图式左侧写负极（氧化），右侧写正极（还原），盐桥居正中。",
    "examExamples": [
      {
        "text": "盐桥内常用饱和 $\\ce{KCl}$ 或 $\\ce{KNO3}$ 琼脂凝胶（阴阳离子迁移速率相近）",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "左负右正盐桥隔，双线盐桥单线相。"
  },
  "sym-phase-sep": {
    "englishName": "Phase Boundary",
    "definition": "原电池图式中用于分隔不同聚集态的相（如固液相界面 $\\ce{Zn(s) | Zn^{2+}(aq)}$），同相物质间用逗号隔开。",
    "formulas": [
      {
        "label": "气体/氧化还原电极写法",
        "latex": "$\\ce{Pt} \\mid \\ce{Fe^{3+}}(c_1),\\ \\ce{Fe^{2+}}(c_2)$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "电极电势计算"
      }
    ],
    "unitConversion": "无单位。",
    "typicalValues": [
      "无金属导体参与的电对（如 $\\ce{Fe^{3+}/Fe^{2+}}$、$\\ce{H^+/H2}$）必须加惰性电极 $\\ce{Pt}$ 或石墨并用 `|` 隔开"
    ],
    "confusable": [
      {
        "vsSymbol": "||",
        "vsId": "sym-salt-bridge",
        "diff": "同溶液不同离子用逗号 `,`，不同相用单竖线 `|`，两半电池盐桥用双竖线 `||`。"
      }
    ],
    "signConvention": "按电化学图式规范书写。",
    "examExamples": [
      {
        "text": "无金属导体参与的电对（如 $\\ce{Fe^{3+}/Fe^{2+}}$、$\\ce{H^+/H2}$）必须加惰性电极 $\\ce{Pt}$ 或石墨并用 `|` 隔开",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "同相逗号异相竖，盐桥双竖放中央。"
  },
  "sym-electron": {
    "englishName": "Electron",
    "definition": "带一个单位负电荷的基本粒子；氧化反应失电子、还原反应得电子，决定电极半反应与原子核外排布。",
    "formulas": [
      {
        "label": "电极半反应通式",
        "latex": "$\\text{氧化型} + n\\ce{e-} \\rightleftharpoons \\text{还原型}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "能斯特方程"
      }
    ],
    "unitConversion": "$1\\ \\mathrm{mol}$ 电子所带电量即为法拉第常数 $F = 96485\\ \\mathrm{C\\cdot mol^{-1}}$。",
    "typicalValues": [
      "质量 $9.109\\times 10^{-31}\\ \\mathrm{kg}$，静止电荷 $-1.602\\times 10^{-19}\\ \\mathrm{C}$"
    ],
    "confusable": [
      {
        "vsSymbol": "e",
        "vsId": "elem-charge-e",
        "diff": "$e$ 是元电荷常数数值，$\\ce{e-}$ 是化学半反应式中的电子微粒。"
      }
    ],
    "signConvention": "外电路电子流向：负极 → 正极；电流方向相反。",
    "examExamples": [
      {
        "text": "质量 $9.109\\times 10^{-31}\\ \\mathrm{kg}$，静止电荷 $-1.602\\times 10^{-19}\\ \\mathrm{C}$",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "失氧得还记心头，外路电子负流正。"
  },
  "sym-implies": {
    "englishName": "Implies",
    "definition": "逻辑与解题步骤推导符号，表示由前者条件可必然推出后者结论。",
    "formulas": [
      {
        "label": "自发性推导链",
        "latex": "$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}} < 0 \\Rightarrow E > 0 \\Rightarrow \\text{正向自发}$",
        "calcTemplateId": "ch4_dg_emf",
        "calcChapterId": "ch4",
        "calcLabel": "自发性判据"
      }
    ],
    "unitConversion": "无单位。",
    "typicalValues": [
      "常用于计算题分步推导与综合判断链"
    ],
    "confusable": [
      {
        "vsSymbol": "→",
        "vsId": "sym-arrow",
        "diff": "`→` 用于化学反应方程式，`⇒` 用于逻辑结论推导。"
      }
    ],
    "signConvention": "方向从已知指向结论。",
    "examExamples": [
      {
        "text": "常用于计算题分步推导与综合判断链",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "单箭写反应，双线箭推结论。"
  },
  "sym-sum": {
    "englishName": "Summation",
    "definition": "数学累加求和符号，化学热力学中用于把所有产物与反应物按化学计量数 $\\nu_{\\mathrm{B}}$ 代数相加。",
    "formulas": [
      {
        "label": "生成焓求和",
        "latex": "$\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus} = \\sum \\nu_{\\mathrm{B}}\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}(\\mathrm{B})$",
        "calcTemplateId": "ch1_hess",
        "calcChapterId": "ch1",
        "calcLabel": "生成焓计算"
      }
    ],
    "unitConversion": "无单位；按计量数 $\\nu_{\\mathrm{B}}$（产物正、反应物负）加权。",
    "typicalValues": [
      "用于 $\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}$、$\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus}$、$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}$ 全部求和计算"
    ],
    "confusable": [
      {
        "vsSymbol": "σ",
        "vsId": "sigma-bond",
        "diff": "大写 $\\Sigma$ 表示求和，小写 $\\sigma$ 表示 $\\sigma$ 键或屏蔽常数。"
      }
    ],
    "signConvention": "产物计量数取正、反应物取负。",
    "examExamples": [
      {
        "text": "用于 $\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\ominus}$、$\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\ominus}$、$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}$ 全部求和计算",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "大写西格玛求和，产物减反应物别忘乘系数。"
  },
  "sym-delta-small": {
    "englishName": "Partial Charge / Small Delta",
    "definition": "极性共价键中表示非整数的部分正电荷（$\\delta^+$）或部分负电荷（$\\delta^-$），用于判断键的极性与分子偶极矩方向。",
    "formulas": [
      {
        "label": "极性共价键示意",
        "latex": "$\\overset{\\delta+}{\\ce{H}}-\\overset{\\delta-}{\\ce{Cl}}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "分子极性判断"
      }
    ],
    "unitConversion": "无单位，电负性越大一端带 $\\delta^-$。",
    "typicalValues": [
      "$\\ce{H-F}$、$\\ce{H-O}$ 键极性强，易形成氢键"
    ],
    "confusable": [
      {
        "vsSymbol": "Δ",
        "vsId": "delta-op",
        "diff": "大写 $\\Delta$ 表示宏观状态函数改变量（终减始），小写 $\\delta$ 表示微小量或共价键部分电荷。"
      }
    ],
    "signConvention": "电负性小带 $\\delta^+$，电负性大带 $\\delta^-$。",
    "examExamples": [
      {
        "text": "$\\ce{H-F}$、$\\ce{H-O}$ 键极性强，易形成氢键",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "大写 Δ 算差值，小写 δ 标部分电荷。"
  },
  "sym-approx": {
    "englishName": "Approximately Equal",
    "definition": "近似计算符号，如一元弱酸满足 c/Ka ≥ 400 时可近似忽略已解离浓度。",
    "formulas": [
      {
        "label": "典型应用",
        "latex": "$\\approx$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "近似判据验证"
      }
    ],
    "unitConversion": "数学关系符号，无单位。",
    "typicalValues": [
      "全站公式推导与近似条件高频符号"
    ],
    "confusable": [
      {
        "vsSymbol": "⇌",
        "vsId": "sym-rev",
        "diff": "可逆反应请认准双半箭头 `⇌`，数学推导/近似用关系符号。"
      }
    ],
    "signConvention": "按标准数学逻辑使用。",
    "examExamples": [
      {
        "text": "全站公式推导与近似条件高频符号",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "≈ 即约等于，看清近似与判据边界。"
  },
  "sym-propto": {
    "englishName": "Proportional To",
    "definition": "表示两物理量成正比例关系，如理想气体压力与绝对温度成正比。",
    "formulas": [
      {
        "label": "典型应用",
        "latex": "$\\propto$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "近似判据验证"
      }
    ],
    "unitConversion": "数学关系符号，无单位。",
    "typicalValues": [
      "全站公式推导与近似条件高频符号"
    ],
    "confusable": [
      {
        "vsSymbol": "⇌",
        "vsId": "sym-rev",
        "diff": "可逆反应请认准双半箭头 `⇌`，数学推导/近似用关系符号。"
      }
    ],
    "signConvention": "按标准数学逻辑使用。",
    "examExamples": [
      {
        "text": "全站公式推导与近似条件高频符号",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "∝ 即正比于，看清近似与判据边界。"
  },
  "sym-ll": {
    "englishName": "Much Less Than",
    "definition": "表示前者数量级远小于后者，常用于酸碱平衡近似判据（如 Ka2 ≪ Ka1）。",
    "formulas": [
      {
        "label": "典型应用",
        "latex": "$\\ll$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "近似判据验证"
      }
    ],
    "unitConversion": "数学关系符号，无单位。",
    "typicalValues": [
      "全站公式推导与近似条件高频符号"
    ],
    "confusable": [
      {
        "vsSymbol": "⇌",
        "vsId": "sym-rev",
        "diff": "可逆反应请认准双半箭头 `⇌`，数学推导/近似用关系符号。"
      }
    ],
    "signConvention": "按标准数学逻辑使用。",
    "examExamples": [
      {
        "text": "全站公式推导与近似条件高频符号",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "≪ 即远小于，看清近似与判据边界。"
  },
  "sym-gg": {
    "englishName": "Much Greater Than",
    "definition": "表示前者数量级远大于后者，如 $K^{\\ominus} \\gg 1$ 说明反应进行得很完全。",
    "formulas": [
      {
        "label": "典型应用",
        "latex": "$\\gg$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "近似判据验证"
      }
    ],
    "unitConversion": "数学关系符号，无单位。",
    "typicalValues": [
      "全站公式推导与近似条件高频符号"
    ],
    "confusable": [
      {
        "vsSymbol": "⇌",
        "vsId": "sym-rev",
        "diff": "可逆反应请认准双半箭头 `⇌`，数学推导/近似用关系符号。"
      }
    ],
    "signConvention": "按标准数学逻辑使用。",
    "examExamples": [
      {
        "text": "全站公式推导与近似条件高频符号",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "≫ 即远大于，看清近似与判据边界。"
  },
  "sym-le": {
    "englishName": "Less Than or Equal",
    "definition": "不等式约束符号，如角量子数满足 $0 \\le l \\le n-1$。",
    "formulas": [
      {
        "label": "典型应用",
        "latex": "$\\le$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "近似判据验证"
      }
    ],
    "unitConversion": "数学关系符号，无单位。",
    "typicalValues": [
      "全站公式推导与近似条件高频符号"
    ],
    "confusable": [
      {
        "vsSymbol": "⇌",
        "vsId": "sym-rev",
        "diff": "可逆反应请认准双半箭头 `⇌`，数学推导/近似用关系符号。"
      }
    ],
    "signConvention": "按标准数学逻辑使用。",
    "examExamples": [
      {
        "text": "全站公式推导与近似条件高频符号",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "≤ 即小于等于，看清近似与判据边界。"
  },
  "sym-ge": {
    "englishName": "Greater Than or Equal",
    "definition": "不等式约束符号，如弱酸最简式近似判据 $c/K_{\\mathrm{a}}^{\\ominus} \\ge 400$。",
    "formulas": [
      {
        "label": "典型应用",
        "latex": "$\\ge$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "近似判据验证"
      }
    ],
    "unitConversion": "数学关系符号，无单位。",
    "typicalValues": [
      "全站公式推导与近似条件高频符号"
    ],
    "confusable": [
      {
        "vsSymbol": "⇌",
        "vsId": "sym-rev",
        "diff": "可逆反应请认准双半箭头 `⇌`，数学推导/近似用关系符号。"
      }
    ],
    "signConvention": "按标准数学逻辑使用。",
    "examExamples": [
      {
        "text": "全站公式推导与近似条件高频符号",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "≥ 即大于等于，看清近似与判据边界。"
  },
  "sym-pm": {
    "englishName": "Plus-Minus",
    "definition": "表示对称正负取值，如磁量子数 $m = 0, \\pm 1, \\dots, \\pm l$ 与自旋量子数 $m_s = \\pm\\frac{1}{2}$。",
    "formulas": [
      {
        "label": "典型应用",
        "latex": "$\\pm$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "近似判据验证"
      }
    ],
    "unitConversion": "数学关系符号，无单位。",
    "typicalValues": [
      "全站公式推导与近似条件高频符号"
    ],
    "confusable": [
      {
        "vsSymbol": "⇌",
        "vsId": "sym-rev",
        "diff": "可逆反应请认准双半箭头 `⇌`，数学推导/近似用关系符号。"
      }
    ],
    "signConvention": "按标准数学逻辑使用。",
    "examExamples": [
      {
        "text": "全站公式推导与近似条件高频符号",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "± 即正负号，看清近似与判据边界。"
  },
  "sym-neq": {
    "englishName": "Not Equal",
    "definition": "表示两量不等，如化学平衡时 $v_{\\text{正}} = v_{\\text{逆}} \\neq 0$，极性分子偶极矩 $\\mu \\neq 0$。",
    "formulas": [
      {
        "label": "典型应用",
        "latex": "$\\neq$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "近似判据验证"
      }
    ],
    "unitConversion": "数学关系符号，无单位。",
    "typicalValues": [
      "全站公式推导与近似条件高频符号"
    ],
    "confusable": [
      {
        "vsSymbol": "⇌",
        "vsId": "sym-rev",
        "diff": "可逆反应请认准双半箭头 `⇌`，数学推导/近似用关系符号。"
      }
    ],
    "signConvention": "按标准数学逻辑使用。",
    "examExamples": [
      {
        "text": "全站公式推导与近似条件高频符号",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "≠ 即不等于，看清近似与判据边界。"
  },
  "sym-bidi": {
    "englishName": "Double-Headed Arrow",
    "definition": "表示分子共振结构或概念双向等价关联（注意不要与化学可逆平衡 ⇌ 混淆）。",
    "formulas": [
      {
        "label": "典型应用",
        "latex": "$\\leftrightarrow$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "近似判据验证"
      }
    ],
    "unitConversion": "数学关系符号，无单位。",
    "typicalValues": [
      "全站公式推导与近似条件高频符号"
    ],
    "confusable": [
      {
        "vsSymbol": "⇌",
        "vsId": "sym-rev",
        "diff": "可逆反应请认准双半箭头 `⇌`，数学推导/近似用关系符号。"
      }
    ],
    "signConvention": "按标准数学逻辑使用。",
    "examExamples": [
      {
        "text": "全站公式推导与近似条件高频符号",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "↔ 即双向关联 / 共振箭头，看清近似与判据边界。"
  },
  "unit-kj-mol": {
    "englishName": "Kilojoule per Mole",
    "definition": "标准摩尔焓变 ΔrHm⊖、吉布斯自由能变 ΔrGm⊖、活化能 Ea 的核心单位。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{kJ\\cdot mol^{-1}}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "1 kJ·mol⁻¹ = 1000 J·mol⁻¹（代入 ΔG=ΔH-TΔS 或 -RTlnK 时务必换算成 J·mol⁻¹！）",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{kJ\\cdot mol^{-1}}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{kJ\\cdot mol^{-1}}$，数值与单位间留空格",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "kJ·mol⁻¹ 是千焦每摩尔，套公式前先统一量纲！"
  },
  "unit-j-mol-k": {
    "englishName": "Joule per Mole per Kelvin",
    "definition": "标准摩尔熵 Sm⊖、反应熵变 ΔrSm⊖、摩尔气体常数 R（8.314）与摩尔热容的单位。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$",
        "calcTemplateId": "ch2_gibbs",
        "calcChapterId": "ch2",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "1 kJ·mol⁻¹·K⁻¹ = 1000 J·mol⁻¹·K⁻¹；乘以温度 T(K) 得 J·mol⁻¹，再除以 1000 才与 kJ·mol⁻¹ 对齐！",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$，数值与单位间留空格",
        "source": "第 2 章 · 反应方向、速率与平衡"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "J·mol⁻¹·K⁻¹ 是焦每摩尔每开，套公式前先统一量纲！"
  },
  "unit-j-mol": {
    "englishName": "Joule per Mole",
    "definition": "国际单位制摩尔能量单位，直接匹配 R=8.314 J·mol⁻¹·K⁻¹ 与 F=96485 C·mol⁻¹。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{J\\cdot mol^{-1}}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "1000 J·mol⁻¹ = 1 kJ·mol⁻¹。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{J\\cdot mol^{-1}}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{J\\cdot mol^{-1}}$，数值与单位间留空格",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "J·mol⁻¹ 是焦每摩尔，套公式前先统一量纲！"
  },
  "unit-j-k": {
    "englishName": "Joule per Kelvin",
    "definition": "体系绝对熵 S、熵变 ΔS 与体系热容 C 的单位。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{J\\cdot K^{-1}}$",
        "calcTemplateId": "ch2_gibbs",
        "calcChapterId": "ch2",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "1 kJ·K⁻¹ = 1000 J·K⁻¹。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{J\\cdot K^{-1}}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{J\\cdot K^{-1}}$，数值与单位间留空格",
        "source": "第 2 章 · 反应方向、速率与平衡"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "J·K⁻¹ 是焦每开，套公式前先统一量纲！"
  },
  "unit-mol-l": {
    "englishName": "Mole per Liter (Molarity)",
    "definition": "溶液物质的量浓度 c 的最常用单位，数值上与 mol·dm⁻³ 完全相等。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{mol\\cdot L^{-1}}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "1 mol·L⁻¹ = 1 mol·dm⁻³ = 1000 mmol·L⁻¹；稀水溶液标准态 c⊖ = 1 mol·L⁻¹。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{mol\\cdot L^{-1}}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{mol\\cdot L^{-1}}$，数值与单位间留空格",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "mol·L⁻¹ 是摩尔每升，套公式前先统一量纲！"
  },
  "unit-mol-dm3": {
    "englishName": "Mole per Cubic Decimeter",
    "definition": "物质的量浓度 c 的国际标准写法，1 dm³ = 1 L，故与 mol·L⁻¹ 等价。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{mol\\cdot dm^{-3}}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "1 mol·dm⁻³ = 1 mol·L⁻¹。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{mol\\cdot dm^{-3}}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{mol\\cdot dm^{-3}}$，数值与单位间留空格",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "mol·dm⁻³ 是摩尔每立方分米，套公式前先统一量纲！"
  },
  "unit-mol-kg": {
    "englishName": "Mole per Kilogram (Molality)",
    "definition": "质量摩尔浓度 b 的单位，用于稀溶液凝固点降低 ΔTf、沸点升高 ΔTb 计算，不受温度影响。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{mol\\cdot kg^{-1}}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "b = n(溶质) / m(溶剂, kg)，注意分母是纯溶剂质量而非溶液质量！",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{mol\\cdot kg^{-1}}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{mol\\cdot kg^{-1}}$，数值与单位间留空格",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "mol·kg⁻¹ 是摩尔每千克，套公式前先统一量纲！"
  },
  "unit-g-mol": {
    "englishName": "Gram per Mole",
    "definition": "摩尔质量 M 的常用单位，数值上等于相对原子质量 Ar 或相对分子质量 Mr。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{g\\cdot mol^{-1}}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "1 kg·mol⁻¹ = 1000 g·mol⁻¹。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{g\\cdot mol^{-1}}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{g\\cdot mol^{-1}}$，数值与单位间留空格",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "g·mol⁻¹ 是克每摩尔，套公式前先统一量纲！"
  },
  "unit-g-l": {
    "englishName": "Gram per Liter",
    "definition": "溶液质量浓度 ρ 的单位，除以摩尔质量 M 即得物质的量浓度 c（mol·L⁻¹）。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{g\\cdot L^{-1}}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "c = ρ / M；1 g·L⁻¹ = 1000 mg·L⁻¹ = 1 g·dm⁻³。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{g\\cdot L^{-1}}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{g\\cdot L^{-1}}$，数值与单位间留空格",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "g·L⁻¹ 是克每升，套公式前先统一量纲！"
  },
  "unit-mg-dm3": {
    "englishName": "Milligram per Cubic Decimeter",
    "definition": "微量溶质质量浓度单位，对稀水溶液约等于 ppm（mg·L⁻¹）。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{mg\\cdot dm^{-3}}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "1 mg·dm⁻³ = 1 mg·L⁻¹ = 10⁻³ g·L⁻¹。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{mg\\cdot dm^{-3}}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{mg\\cdot dm^{-3}}$，数值与单位间留空格",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "mg·dm⁻³ 是毫克每立方分米，套公式前先统一量纲！"
  },
  "unit-c-mol": {
    "englishName": "Coulomb per Mole",
    "definition": "法拉第常数 F = 96485 C·mol⁻¹ 的单位，表示 1 mol 电子所带电荷量。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{C\\cdot mol^{-1}}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "1 C·V = 1 J，故 nFE 直接给出 J·mol⁻¹。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{C\\cdot mol^{-1}}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{C\\cdot mol^{-1}}$，数值与单位间留空格",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "C·mol⁻¹ 是库仑每摩尔，套公式前先统一量纲！"
  },
  "unit-kj-g": {
    "englishName": "Kilojoule per Gram",
    "definition": "燃料质量热值（比燃烧热）常用单位，乘以摩尔质量 M 即得摩尔燃烧焓（kJ·mol⁻¹）。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{kJ\\cdot g^{-1}}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "1 kJ·g⁻¹ = 1 MJ·kg⁻¹。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{kJ\\cdot g^{-1}}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{kJ\\cdot g^{-1}}$，数值与单位间留空格",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "kJ·g⁻¹ 是千焦每克，套公式前先统一量纲！"
  },
  "unit-kj": {
    "englishName": "Kilojoule",
    "definition": "热化学中反应热 Q、焓变 ΔH、吉布斯自由能变 ΔG 的常用能量单位。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{kJ}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "1 kJ = 1000 J；1 kcal = 4.184 kJ。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{kJ}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{kJ}$，数值与单位间留空格",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "kJ 是千焦，套公式前先统一量纲！"
  },
  "unit-j": {
    "englishName": "Joule",
    "definition": "能量、热量与功的 SI 基本导出单位（1 J = 1 N·m = 1 Pa·m³ = 1 C·V）。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{J}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "1000 J = 1 kJ。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{J}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{J}$，数值与单位间留空格",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "J 是焦耳，套公式前先统一量纲！"
  },
  "unit-mol": {
    "englishName": "Mole",
    "definition": "物质的量的 SI 基本单位，1 mol 任何微粒均含阿伏伽德罗常数 NA = 6.022×10²³ 个微粒。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{mol}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "1 mol = 1000 mmol。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{mol}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{mol}$，数值与单位间留空格",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "mol 是摩尔，套公式前先统一量纲！"
  },
  "unit-l": {
    "englishName": "Liter",
    "definition": "溶液与气体体积常用单位，1 L = 1 dm³ = 1000 mL = 10⁻³ m³。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{L}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "代入 pV=nRT 时若 p 用 kPa、V 用 L，则 pV 直接为 J（与 R=8.314 匹配！）。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{L}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{L}$，数值与单位间留空格",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "L 是升，套公式前先统一量纲！"
  },
  "unit-ml": {
    "englishName": "Milliliter",
    "definition": "滴定与缓冲溶液配制中的体积单位，1 mL = 1 cm³ = 10⁻³ L。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{mL}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "1000 mL = 1 L。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{mL}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{mL}$，数值与单位间留空格",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "mL 是毫升，套公式前先统一量纲！"
  },
  "unit-dm3": {
    "englishName": "Cubic Decimeter",
    "definition": "体积的国际规范写法，1 dm³ 严格等于 1 L。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{dm^3}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "1 dm³ = 1 L = 1000 cm³。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{dm^3}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{dm^3}$，数值与单位间留空格",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "dm³ 是立方分米，套公式前先统一量纲！"
  },
  "unit-cm3": {
    "englishName": "Cubic Centimeter",
    "definition": "小体积单位，1 cm³ = 1 mL = 10⁻⁶ m³。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{cm^3}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "1000 cm³ = 1 dm³ = 1 L。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{cm^3}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{cm^3}$，数值与单位间留空格",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "cm³ 是立方厘米，套公式前先统一量纲！"
  },
  "unit-k": {
    "englishName": "Kelvin",
    "definition": "热力学绝对温度单位，T(K) = t(°C) + 273.15；所有热力学/平衡/能斯特公式必须用 K！",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{K}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "25 °C = 298.15 K（常近似 298 K）；0 °C = 273.15 K。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{K}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{K}$，数值与单位间留空格",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "K 是开尔文，套公式前先统一量纲！"
  },
  "unit-celsius": {
    "englishName": "Degree Celsius",
    "definition": "日常与实验温度单位，代入化学热力学与电化学公式前必须加 273.15 换算为 K。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$^\\circ\\mathrm{C}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "T(K) = t(°C) + 273.15。",
    "typicalValues": [
      "单位标准印刷正体：$^\\circ\\mathrm{C}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$^\\circ\\mathrm{C}$，数值与单位间留空格",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "°C 是摄氏度，套公式前先统一量纲！"
  },
  "unit-kpa": {
    "englishName": "Kilopascal",
    "definition": "气体压力常用单位，热力学标准压力 p⊖ = 100 kPa。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{kPa}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "100 kPa = 1 bar ≈ 0.9869 atm；1 atm = 101.325 kPa。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{kPa}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{kPa}$，数值与单位间留空格",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "kPa 是千帕，套公式前先统一量纲！"
  },
  "unit-pa": {
    "englishName": "Pascal",
    "definition": "压力的 SI 导出单位（1 Pa = 1 N·m⁻²），10⁵ Pa = 100 kPa = p⊖。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{Pa}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "1 kPa = 1000 Pa；1 MPa = 10⁶ Pa。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{Pa}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{Pa}$，数值与单位间留空格",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Pa 是帕斯卡，套公式前先统一量纲！"
  },
  "unit-atm": {
    "englishName": "Standard Atmosphere",
    "definition": "传统压力单位，1 atm = 101.325 kPa（注意现行标准压力 p⊖ = 100 kPa ≠ 1 atm）。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{atm}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "1 atm = 101.325 kPa = 760 mmHg。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{atm}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{atm}$，数值与单位间留空格",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "atm 是标准大气压，套公式前先统一量纲！"
  },
  "unit-v": {
    "englishName": "Volt",
    "definition": "电极电势 φ 与原电池电动势 E 的单位，1 V = 1 J·C⁻¹。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{V}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "1 V = 1000 mV。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{V}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{V}$，数值与单位间留空格",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "V 是伏特，套公式前先统一量纲！"
  },
  "unit-s-inv": {
    "englishName": "Reciprocal Second",
    "definition": "一级反应速率常数 k 与频率 ν（Hz）的单位。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{s^{-1}}$",
        "calcTemplateId": "ch2_gibbs",
        "calcChapterId": "ch2",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "1 min⁻¹ = (1/60) s⁻¹；一级反应半衰期 t½ = ln2 / k（单位 s）。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{s^{-1}}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{s^{-1}}$，数值与单位间留空格",
        "source": "第 2 章 · 反应方向、速率与平衡"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "s⁻¹ 是每秒（一级速率常数单位），套公式前先统一量纲！"
  },
  "unit-kg": {
    "englishName": "Kilogram",
    "definition": "质量的 SI 基本单位，质量摩尔浓度分母溶剂质量必须用 kg。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{kg}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "1 kg = 1000 g。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{kg}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{kg}$，数值与单位间留空格",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "kg 是千克，套公式前先统一量纲！"
  },
  "unit-g": {
    "englishName": "Gram",
    "definition": "实验室称量质量的常用单位，除以摩尔质量（g·mol⁻¹）得物质的量（mol）。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{g}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch1",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "1000 g = 1 kg；1 g = 1000 mg。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{g}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{g}$，数值与单位间留空格",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "g 是克，套公式前先统一量纲！"
  },
  "unit-pm": {
    "englishName": "Picometer",
    "definition": "原子半径、离子半径、键长与晶面间距最常用长度单位，1 pm = 10⁻¹² m。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{pm}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "1 nm = 1000 pm；1 Å = 100 pm。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{pm}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{pm}$，数值与单位间留空格",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "pm 是皮米，套公式前先统一量纲！"
  },
  "unit-nm": {
    "englishName": "Nanometer",
    "definition": "光波长（可见光 400–760 nm）常用单位，1 nm = 10⁻⁹ m。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{nm}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "1 nm = 1000 pm = 10 Å。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{nm}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{nm}$，数值与单位间留空格",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "nm 是纳米，套公式前先统一量纲！"
  },
  "unit-debye": {
    "englishName": "Debye",
    "definition": "分子偶极矩 μ 的常用单位，μ = 0 为非极性分子，μ > 0 为极性分子。",
    "formulas": [
      {
        "label": "标准印刷写法",
        "latex": "$\\mathrm{D}$",
        "calcTemplateId": "ch1_qp_qv",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联计算模板"
      }
    ],
    "unitConversion": "1 D ≈ 3.336×10⁻³⁰ C·m。",
    "typicalValues": [
      "单位标准印刷正体：$\\mathrm{D}$，数值与单位间留空格"
    ],
    "confusable": [
      {
        "vsSymbol": "R",
        "vsId": "r-gas",
        "diff": "做题防错铁律：计算前先统一单位（如 ΔH 的 kJ 与 ΔS 的 J、温度 °C 与 K）。"
      }
    ],
    "signConvention": "物理单位用正体罗马字印刷，不倾斜。",
    "examExamples": [
      {
        "text": "单位标准印刷正体：$\\mathrm{D}$，数值与单位间留空格",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "D 是德拜（偶极矩单位），套公式前先统一量纲！"
  },
  "ion-h-plus": {
    "englishName": "Hydrogen Ion (Proton)",
    "definition": "水溶液酸性的核心微粒（实际以水合氢离子 H₃O⁺ 存在），pH = −lg c(H⁺)。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{H+}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "25 °C 纯水中 $c(\\ce{H+}) = 1.0\\times 10^{-7}\\ \\mathrm{mol\\cdot L^{-1}}$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "25 °C 纯水中 $c(\\ce{H+}) = 1.0\\times 10^{-7}\\ \\mathrm{mol\\cdot L^{-1}}$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "H⁺（氢离子（质子））课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-oh-minus": {
    "englishName": "Hydroxide Ion",
    "definition": "水溶液碱性的核心微粒，与 H⁺ 浓度乘积恒等于 Kw⊖ = 1.0×10⁻¹⁴（25 °C）。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{OH-}$",
        "calcTemplateId": "ch3_ph_base",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "25 °C 碱溶液中 $\\mathrm{pOH}=-\\lg c(\\ce{OH-})$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "25 °C 碱溶液中 $\\mathrm{pOH}=-\\lg c(\\ce{OH-})$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "OH⁻（氢氧根离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-h3o-plus": {
    "englishName": "Hydronium Ion",
    "definition": "质子在水溶液中与水分子配位形成的离子，sp³ 不等性杂化、三角锥形。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{H3O+}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "布朗斯特酸碱理论中水的共轭酸"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "布朗斯特酸碱理论中水的共轭酸",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "H₃O⁺（水合氢离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-cl-minus": {
    "englishName": "Chloride Ion",
    "definition": "强酸 HCl 的共轭碱（几乎不水解），与 Ag⁺ 形成难溶白色沉淀 AgCl。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{Cl-}$",
        "calcTemplateId": "ch3_ksp",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$K_{\\mathrm{sp}}^{\\ominus}(\\ce{AgCl}) = 1.77\\times 10^{-10}$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "$K_{\\mathrm{sp}}^{\\ominus}(\\ce{AgCl}) = 1.77\\times 10^{-10}$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Cl⁻（氯离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-f-minus": {
    "englishName": "Fluoride Ion",
    "definition": "弱酸 HF 的共轭碱，水溶液呈弱碱性（发生水解）。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{F-}$",
        "calcTemplateId": "ch3_ph_base",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "半径小、电负性最大，$\\ce{HF}$ 存在强分子间氢键"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "半径小、电负性最大，$\\ce{HF}$ 存在强分子间氢键",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "F⁻（氟离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-br-minus": {
    "englishName": "Bromide Ion",
    "definition": "强酸 HBr 的共轭碱，与 Ag⁺ 生成淡黄色沉淀 AgBr。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{Br-}$",
        "calcTemplateId": "ch3_ksp",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$K_{\\mathrm{sp}}^{\\ominus}(\\ce{AgBr}) = 5.35\\times 10^{-13}$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "$K_{\\mathrm{sp}}^{\\ominus}(\\ce{AgBr}) = 5.35\\times 10^{-13}$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Br⁻（溴离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-i-minus": {
    "englishName": "Iodide Ion",
    "definition": "具较强还原性（易被 Fe³⁺、MnO₄⁻、Cl₂ 氧化为 I₂），与 Ag⁺ 生成黄色沉淀 AgI。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{I-}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$\\varphi^{\\ominus}(\\ce{I2/I-}) = +0.5355\\ \\mathrm{V}$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "$\\varphi^{\\ominus}(\\ce{I2/I-}) = +0.5355\\ \\mathrm{V}$",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "I⁻（碘离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-ac-minus": {
    "englishName": "Acetate Ion",
    "definition": "弱酸 HAc 的共轭碱，与 HAc 组成最经典的酸性缓冲溶液对（pH ≈ 4.75）。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{Ac-}$",
        "calcTemplateId": "ch3_buffer",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "水解呈弱碱性：$K_{\\mathrm{b}}^{\\ominus}(\\ce{Ac-}) = 5.7\\times 10^{-10}$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "水解呈弱碱性：$K_{\\mathrm{b}}^{\\ominus}(\\ce{Ac-}) = 5.7\\times 10^{-10}$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Ac⁻（醋酸根离子（CH₃COO⁻））课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-co3-2m": {
    "englishName": "Carbonate Ion",
    "definition": "二元弱酸 H₂CO₃ 的二级共轭碱，水解显较强碱性；中心 C 为 sp² 杂化、平面三角形。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{CO3^2-}$",
        "calcTemplateId": "ch3_ph_base",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "一级水解常数 $K_{\\mathrm{h1}}^{\\ominus} = K_{\\mathrm{w}}^{\\ominus}/K_{\\mathrm{a2}}^{\\ominus} = 2.1\\times 10^{-4}$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "一级水解常数 $K_{\\mathrm{h1}}^{\\ominus} = K_{\\mathrm{w}}^{\\ominus}/K_{\\mathrm{a2}}^{\\ominus} = 2.1\\times 10^{-4}$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "CO₃²⁻（碳酸根离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-hco3-m": {
    "englishName": "Bicarbonate Ion",
    "definition": "典型两性离子（既可给质子又可受质子），与 H₂CO₃ 构成人体血液主要缓冲对。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{HCO3-}$",
        "calcTemplateId": "ch3_buffer",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "水溶液呈弱碱性（$K_{\\mathrm{b}} > K_{\\mathrm{a2}}$），$\\mathrm{pH}\\approx 8.3$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "水溶液呈弱碱性（$K_{\\mathrm{b}} > K_{\\mathrm{a2}}$），$\\mathrm{pH}\\approx 8.3$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "HCO₃⁻（碳酸氢根离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-so4-2m": {
    "englishName": "Sulfate Ion",
    "definition": "中心 S 为 sp³ 杂化、正四面体构型；与 Ba²⁺、Pb²⁺ 形成难溶沉淀 BaSO₄、PbSO₄。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{SO4^2-}$",
        "calcTemplateId": "ch3_ksp",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$K_{\\mathrm{sp}}^{\\ominus}(\\ce{BaSO4}) = 1.07\\times 10^{-10}$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "$K_{\\mathrm{sp}}^{\\ominus}(\\ce{BaSO4}) = 1.07\\times 10^{-10}$",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "SO₄²⁻（硫酸根离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-hso4-m": {
    "englishName": "Hydrogen Sulfate Ion",
    "definition": "中强酸（$K_{\\mathrm{a2}}^{\\ominus}=1.0\\times 10^{-2}$），水溶液呈明显酸性。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{HSO4-}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "水溶液中以电离为主"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "水溶液中以电离为主",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "HSO₄⁻（硫酸氢根离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-s-2m": {
    "englishName": "Sulfide Ion",
    "definition": "弱酸 H₂S 的二级共轭碱，强烈水解显强碱性，与多种重金属形成难溶硫化物。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{S^2-}$",
        "calcTemplateId": "ch3_ksp",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "调控溶液 $\\mathrm{pH}$ 可大幅调节 $c(\\ce{S^{2-}})$ 实现分步沉淀"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "调控溶液 $\\mathrm{pH}$ 可大幅调节 $c(\\ce{S^{2-}})$ 实现分步沉淀",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "S²⁻（硫离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-no3-m": {
    "englishName": "Nitrate Ion",
    "definition": "中心 N 为 sp² 杂化、平面三角形，含离域大 π 键 $\\Pi_4^6$；酸性条件下具强氧化性。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{NO3-}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "所有常见硝酸盐均易溶于水"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "所有常见硝酸盐均易溶于水",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "NO₃⁻（硝酸根离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-nh4-plus": {
    "englishName": "Ammonium Ion",
    "definition": "弱碱 NH₃ 的共轭酸，中心 N 为 sp³ 等性杂化、正四面体（键角 109°28′）；与 NH₃ 构成经典碱性缓冲对。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{NH4+}$",
        "calcTemplateId": "ch3_buffer",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$K_{\\mathrm{a}}^{\\ominus}(\\ce{NH4+}) = 5.6\\times 10^{-10}$，$\\mathrm{p}K_{\\mathrm{a}}=9.25$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "$K_{\\mathrm{a}}^{\\ominus}(\\ce{NH4+}) = 5.6\\times 10^{-10}$，$\\mathrm{p}K_{\\mathrm{a}}=9.25$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "NH₄⁺（铵根离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-po4-3m": {
    "englishName": "Phosphate Ion",
    "definition": "三元弱酸 H₃PO₄ 的三级共轭碱，sp³ 杂化正四面体，水溶液水解呈强碱性。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{PO4^3-}$",
        "calcTemplateId": "ch3_ph_base",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$K_{\\mathrm{h1}}^{\\ominus} = K_{\\mathrm{w}}^{\\ominus}/K_{\\mathrm{a3}}^{\\ominus} = 2.1\\times 10^{-2}$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "$K_{\\mathrm{h1}}^{\\ominus} = K_{\\mathrm{w}}^{\\ominus}/K_{\\mathrm{a3}}^{\\ominus} = 2.1\\times 10^{-2}$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "PO₄³⁻（磷酸根离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-hpo4-2m": {
    "englishName": "Hydrogen Phosphate Ion",
    "definition": "两性离子，与 H₂PO₄⁻ 构成中性范围（pH 6.2–8.2）重要缓冲对。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{HPO4^2-}$",
        "calcTemplateId": "ch3_buffer",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$\\mathrm{p}K_{\\mathrm{a2}} = 7.21$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "$\\mathrm{p}K_{\\mathrm{a2}} = 7.21$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "HPO₄²⁻（磷酸氢根离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-h2po4-m": {
    "englishName": "Dihydrogen Phosphate Ion",
    "definition": "两性离子（酸性为主），与 HPO₄²⁻ 构成细胞内主要缓冲体系。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{H2PO4-}$",
        "calcTemplateId": "ch3_buffer",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "水溶液呈弱酸性（$\\mathrm{pH}\\approx 4.7$）"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "水溶液呈弱酸性（$\\mathrm{pH}\\approx 4.7$）",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "H₂PO₄⁻（磷酸二氢根离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-mno4-m": {
    "englishName": "Permanganate Ion",
    "definition": "强氧化剂，紫红色；在酸性介质中被还原为无色 Mn²⁺（得 5e⁻），其电极电势强烈受 H⁺ 浓度（pH）影响！",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{MnO4-}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$\\varphi^{\\ominus}(\\ce{MnO4-/Mn^{2+}}) = +1.507\\ \\mathrm{V}$（酸性越强氧化性越强！）"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "$\\varphi^{\\ominus}(\\ce{MnO4-/Mn^{2+}}) = +1.507\\ \\mathrm{V}$（酸性越强氧化性越强！）",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "MnO₄⁻（高锰酸根离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-mn-2p": {
    "englishName": "Manganese(II) Ion",
    "definition": "MnO₄⁻ 在酸性溶液中被还原的产物，价电子构型 3d⁵（半充满稳定）。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{Mn^2+}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "高锰酸钾滴定终点由无色变浅粉红"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "高锰酸钾滴定终点由无色变浅粉红",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Mn²⁺（锰(II)离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-cr2o7-2m": {
    "englishName": "Dichromate Ion",
    "definition": "橙红色强氧化剂，酸性条件下被还原为绿色 Cr³⁺（得 6e⁻），电势随 pH 降低而升高。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{Cr2O7^2-}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$\\varphi^{\\ominus}(\\ce{Cr2O7^{2-}/Cr^{3+}}) = +1.36\\ \\mathrm{V}$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "$\\varphi^{\\ominus}(\\ce{Cr2O7^{2-}/Cr^{3+}}) = +1.36\\ \\mathrm{V}$",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Cr₂O₇²⁻（重铬酸根离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-cr-3p": {
    "englishName": "Chromium(III) Ion",
    "definition": "重铬酸根在酸性介质中还原的产物，水溶液呈蓝绿色，价电子 3d³。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{Cr^3+}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "Cr 原子序数 24，基态排布 $[\\mathrm{Ar}]3d^5 4s^1$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "Cr 原子序数 24，基态排布 $[\\mathrm{Ar}]3d^5 4s^1$",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Cr³⁺（铬(III)离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-fe-2p": {
    "englishName": "Iron(II) / Ferrous Ion",
    "definition": "浅绿色，易被氧化为 Fe³⁺，价电子构型 3d⁶（失 4s² 得到）。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{Fe^2+}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$\\varphi^{\\ominus}(\\ce{Fe^{3+}/Fe^{2+}}) = +0.771\\ \\mathrm{V}$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "$\\varphi^{\\ominus}(\\ce{Fe^{3+}/Fe^{2+}}) = +0.771\\ \\mathrm{V}$",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Fe²⁺（亚铁离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-fe-3p": {
    "englishName": "Iron(III) / Ferric Ion",
    "definition": "黄色，具较强氧化性（可氧化 I⁻、Cu），价电子构型 3d⁵（半充满），水解显酸性。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{Fe^3+}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$\\varphi^{\\ominus}(\\ce{Fe^{3+}/Fe^{2+}}) = +0.771\\ \\mathrm{V}$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "$\\varphi^{\\ominus}(\\ce{Fe^{3+}/Fe^{2+}}) = +0.771\\ \\mathrm{V}$",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Fe³⁺（铁(III)离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-cu-2p": {
    "englishName": "Copper(II) / Cupric Ion",
    "definition": "蓝色水合离子，原电池高频正极物种，价电子 3d⁹。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{Cu^2+}$",
        "calcTemplateId": "ch4_nernst_cell",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$\\varphi^{\\ominus}(\\ce{Cu^{2+}/Cu}) = +0.3419\\ \\mathrm{V}$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "$\\varphi^{\\ominus}(\\ce{Cu^{2+}/Cu}) = +0.3419\\ \\mathrm{V}$",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Cu²⁺（铜(II)离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-zn-2p": {
    "englishName": "Zinc Ion",
    "definition": "无色，价电子 3d¹⁰（全充满），丹尼尔原电池高频负极产物。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{Zn^2+}$",
        "calcTemplateId": "ch4_nernst_cell",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$\\varphi^{\\ominus}(\\ce{Zn^{2+}/Zn}) = -0.7618\\ \\mathrm{V}$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "$\\varphi^{\\ominus}(\\ce{Zn^{2+}/Zn}) = -0.7618\\ \\mathrm{V}$",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Zn²⁺（锌离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-ag-p": {
    "englishName": "Silver Ion",
    "definition": "氧化性较强，常考 Ag⁺/Ag 电极及 AgCl/AgBr/AgI 溶度积沉淀平衡与电势联动。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{Ag+}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$\\varphi^{\\ominus}(\\ce{Ag^+/Ag}) = +0.7996\\ \\mathrm{V}$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "$\\varphi^{\\ominus}(\\ce{Ag^+/Ag}) = +0.7996\\ \\mathrm{V}$",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Ag⁺（银离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-pb-2p": {
    "englishName": "Lead(II) Ion",
    "definition": "与 Cl⁻、I⁻、SO₄²⁻ 形成难溶盐（PbCl₂、PbI₂、PbSO₄），铅蓄电池核心物种。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{Pb^2+}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$\\varphi^{\\ominus}(\\ce{Pb^{2+}/Pb}) = -0.1262\\ \\mathrm{V}$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "$\\varphi^{\\ominus}(\\ce{Pb^{2+}/Pb}) = -0.1262\\ \\mathrm{V}$",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Pb²⁺（铅(II)离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-sn-2p": {
    "englishName": "Tin(II) Ion",
    "definition": "强还原剂（易被氧化为 Sn⁴⁺），常用于还原 Fe³⁺、Hg²⁺。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{Sn^2+}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$\\varphi^{\\ominus}(\\ce{Sn^{4+}/Sn^{2+}}) = +0.151\\ \\mathrm{V}$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "$\\varphi^{\\ominus}(\\ce{Sn^{4+}/Sn^{2+}}) = +0.151\\ \\mathrm{V}$",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Sn²⁺（亚锡离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-sn-4p": {
    "englishName": "Tin(IV) Ion",
    "definition": "Sn²⁺ 氧化产物，参与 Sn⁴⁺/Sn²⁺ 氧化还原电对。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{Sn^4+}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$\\varphi^{\\ominus}(\\ce{Sn^{4+}/Sn^{2+}}) = +0.151\\ \\mathrm{V}$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "$\\varphi^{\\ominus}(\\ce{Sn^{4+}/Sn^{2+}}) = +0.151\\ \\mathrm{V}$",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Sn⁴⁺（锡(IV)离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-ni-2p": {
    "englishName": "Nickel(II) Ion",
    "definition": "绿色离子，电化学常考 Ni²⁺/Ni 电对与原电池计算。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{Ni^2+}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$\\varphi^{\\ominus}(\\ce{Ni^{2+}/Ni}) = -0.257\\ \\mathrm{V}$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "$\\varphi^{\\ominus}(\\ce{Ni^{2+}/Ni}) = -0.257\\ \\mathrm{V}$",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Ni²⁺（镍(II)离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-ca-2p": {
    "englishName": "Calcium Ion",
    "definition": "常见硬水阳离子，与 CO₃²⁻、C₂O₄²⁻ 生成难溶沉淀 CaCO₃、CaC₂O₄。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{Ca^2+}$",
        "calcTemplateId": "ch3_ksp",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$K_{\\mathrm{sp}}^{\\ominus}(\\ce{CaCO3}) = 3.36\\times 10^{-9}$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "$K_{\\mathrm{sp}}^{\\ominus}(\\ce{CaCO3}) = 3.36\\times 10^{-9}$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Ca²⁺（钙离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-mg-2p": {
    "englishName": "Magnesium Ion",
    "definition": "常见碱土金属离子，与 OH⁻ 生成难溶 Mg(OH)₂（可用 NH₄Cl 溶解）。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{Mg^2+}$",
        "calcTemplateId": "ch3_ksp",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$K_{\\mathrm{sp}}^{\\ominus}(\\ce{Mg(OH)2}) = 5.61\\times 10^{-12}$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "$K_{\\mathrm{sp}}^{\\ominus}(\\ce{Mg(OH)2}) = 5.61\\times 10^{-12}$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Mg²⁺（镁离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-ba-2p": {
    "englishName": "Barium Ion",
    "definition": "与 SO₄²⁻、CO₃²⁻ 生成难溶沉淀 BaSO₄、BaCO₃。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{Ba^2+}$",
        "calcTemplateId": "ch3_ksp",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$K_{\\mathrm{sp}}^{\\ominus}(\\ce{BaSO4}) = 1.07\\times 10^{-10}$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "$K_{\\mathrm{sp}}^{\\ominus}(\\ce{BaSO4}) = 1.07\\times 10^{-10}$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Ba²⁺（钡离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-na-p": {
    "englishName": "Sodium Ion",
    "definition": "强碱 NaOH 的阳离子，不水解，常作溶液中的旁观离子。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{Na+}$",
        "calcTemplateId": "ch3_ph_base",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "焰色反应呈黄色"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "焰色反应呈黄色",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Na⁺（钠离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-k-p": {
    "englishName": "Potassium Ion",
    "definition": "强碱 KOH 的阳离子，不水解；饱和 KCl 是最常用盐桥电解质。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{K+}$",
        "calcTemplateId": "ch4_emf",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "与 Cl⁻ 迁移速率接近，适合做盐桥"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "与 Cl⁻ 迁移速率接近，适合做盐桥",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "K⁺（钾离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-al-3p": {
    "englishName": "Aluminum Ion",
    "definition": "高电荷小半径阳离子，水溶液中强烈水解呈酸性，Al(OH)₃ 呈两性。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{Al^3+}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$\\varphi^{\\ominus}(\\ce{Al^{3+}/Al}) = -1.662\\ \\mathrm{V}$"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "$\\varphi^{\\ominus}(\\ce{Al^{3+}/Al}) = -1.662\\ \\mathrm{V}$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Al³⁺（铝离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-c2o4-2m": {
    "englishName": "Oxalate Ion",
    "definition": "具还原性，在酸性加热条件下被 MnO₄⁻ 氧化为 CO₂。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{C2O4^2-}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "用于标定 KMnO₄ 标准溶液"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "用于标定 KMnO₄ 标准溶液",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "C₂O₄²⁻（草酸根离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "ion-clo-m": {
    "englishName": "Hypochlorite Ion",
    "definition": "弱酸 HClO 的共轭碱，水溶液呈碱性并具强氧化性（84 消毒液有效成分）。",
    "formulas": [
      {
        "label": "常见溶液/反应表示",
        "latex": "$\\ce{ClO-}$",
        "calcTemplateId": "ch3_ph_base",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "碱性介质中氧化性强"
    ],
    "confusable": [
      {
        "vsSymbol": "pH",
        "vsId": "ph",
        "diff": "离子书写务必标清电荷数与正负号（数字在前、正负号在后，如 $\\ce{Fe^{3+}}$、$\\ce{SO4^{2-}}$）。"
      }
    ],
    "signConvention": "阳离子带正电荷（失电子），阴离子带负电荷（得电子）；离子方程式两侧电荷必须守恒。",
    "examExamples": [
      {
        "text": "碱性介质中氧化性强",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "ClO⁻（次氯酸根离子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-h2o": {
    "englishName": "Water",
    "definition": "中心 O 为 sp³ 不等性杂化（2 对孤对电子），V 形，键角 104.5°，极性分子，分子间存在强氢键。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{H2O}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "沸点反常高（100 °C），液态生成焓 $-285.83\\ \\mathrm{kJ\\cdot mol^{-1}}$"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "沸点反常高（100 °C），液态生成焓 $-285.83\\ \\mathrm{kJ\\cdot mol^{-1}}$",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "H₂O（水分子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-h2": {
    "englishName": "Hydrogen Gas",
    "definition": "最轻单质，稳定单质标准生成焓为 0；标准氢电极（SHE）规定 φ⊖(H⁺/H₂) = 0.000 V。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{H2}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "非极性双原子分子，共价单键"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "非极性双原子分子，共价单键",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "H₂（氢气）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-o2": {
    "englishName": "Oxygen Gas",
    "definition": "稳定单质 ΔfHm⊖ = 0；分子轨道理论揭示其 π₂p* 上有 2 个未成对电子而具顺磁性，键级 = 2。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{O2}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "顺磁性是分子轨道理论击败价键理论的经典证据"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "顺磁性是分子轨道理论击败价键理论的经典证据",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "O₂（氧气）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-n2": {
    "englishName": "Nitrogen Gas",
    "definition": "分子内含氮氮三键（1 个 σ 键 + 2 个 π 键，键级 = 3），键能高达 946 kJ·mol⁻¹，化学性质极稳定。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{N2}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "反磁性非极性分子"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "反磁性非极性分子",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "N₂（氮气）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-cl2": {
    "englishName": "Chlorine Gas",
    "definition": "黄绿色强氧化性气体，标准电极电势 φ⊖(Cl₂/Cl⁻) = +1.358 V。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{Cl2}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "非极性分子，仅含色散力"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "非极性分子，仅含色散力",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Cl₂（氯气）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-br2": {
    "englishName": "Bromine",
    "definition": "常温下唯一液态非金属单质，标准电极电势 φ⊖(Br₂/Br⁻) = +1.066 V。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{Br2}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "稳定单质状态为液态 $\\ce{Br2(l)}$"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "稳定单质状态为液态 $\\ce{Br2(l)}$",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Br₂（溴单质）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-i2": {
    "englishName": "Iodine",
    "definition": "紫黑色固体单质，标准电极电势 φ⊖(I₂/I⁻) = +0.5355 V，易溶于 KI 溶液形成 I₃⁻。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{I2}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "分子晶体，仅存在色散力"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "分子晶体，仅存在色散力",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "I₂（碘单质）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-co2": {
    "englishName": "Carbon Dioxide",
    "definition": "中心 C 为 sp 杂化，直线形，键角 180°，虽然 C=O 键有极性但对称抵消为非极性分子（μ = 0）。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{CO2}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "碳酸钙分解高频计算示范产物，$\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}=-393.51\\ \\mathrm{kJ\\cdot mol^{-1}}$"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "碳酸钙分解高频计算示范产物，$\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}=-393.51\\ \\mathrm{kJ\\cdot mol^{-1}}$",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "CO₂（二氧化碳）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-co": {
    "englishName": "Carbon Monoxide",
    "definition": "与 N₂ 互为等电子体，键级 = 3（含配位 π 键），弱极性气体，强还原剂与配体。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{CO}$",
        "calcTemplateId": "ch1_hess",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}(\\ce{CO,g}) = -110.53\\ \\mathrm{kJ\\cdot mol^{-1}}$"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "$\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}(\\ce{CO,g}) = -110.53\\ \\mathrm{kJ\\cdot mol^{-1}}$",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "CO（一氧化碳）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-nh3": {
    "englishName": "Ammonia",
    "definition": "中心 N 为 sp³ 不等性杂化（1 对孤对电子），三角锥形，键角 107.3°，极性分子，分子间有氢键；常见一元弱碱（Kb⊖=1.77×10⁻⁵）。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{NH3}$",
        "calcTemplateId": "ch3_buffer",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "与 $\\ce{NH4Cl}$ 构成最经典碱性缓冲溶液"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "与 $\\ce{NH4Cl}$ 构成最经典碱性缓冲溶液",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "NH₃（氨分子）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-ch4": {
    "englishName": "Methane",
    "definition": "中心 C 为 sp³ 等性杂化（无孤对电子），正四面体构型，键角 109°28′（109.5°），非极性分子。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{CH4}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "4 个 C-H 键完全等同，偶极矩 $\\mu = 0$"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "4 个 C-H 键完全等同，偶极矩 $\\mu = 0$",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "CH₄（甲烷）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-hac": {
    "englishName": "Acetic Acid",
    "definition": "最典型一元弱酸，25 °C 下 Ka⊖ = 1.76×10⁻⁵（pKa = 4.75），与 NaAc 构成必考缓冲溶液！",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{HAc}$",
        "calcTemplateId": "ch3_buffer",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "例题 3.3 高频考题主角：$0.1\\ \\mathrm{mol\\cdot L^{-1}}\\ \\ce{HAc}$ 的 $\\mathrm{pH}=2.88$"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "例题 3.3 高频考题主角：$0.1\\ \\mathrm{mol\\cdot L^{-1}}\\ \\ce{HAc}$ 的 $\\mathrm{pH}=2.88$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "HAc（醋酸（乙酸，CH₃COOH））课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-hcl": {
    "englishName": "Hydrochloric Acid",
    "definition": "典型一元强酸，水溶液中完全电离；极性共价分子（取向力+诱导力+色散力）。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{HCl}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$0.01\\ \\mathrm{mol\\cdot L^{-1}}\\ \\ce{HCl}$ 的 $\\mathrm{pH} = 2.00$"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "$0.01\\ \\mathrm{mol\\cdot L^{-1}}\\ \\ce{HCl}$ 的 $\\mathrm{pH} = 2.00$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "HCl（氯化氢 / 盐酸）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-hf": {
    "englishName": "Hydrogen Fluoride",
    "definition": "因存在极强分子间氢键，沸点（19.5 °C）远高于 HCl/HBr/HI；水溶液中为弱酸。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{HF}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "卤化氢沸点反常经典考题"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "卤化氢沸点反常经典考题",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "HF（氟化氢 / 氢氟酸）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-naoh": {
    "englishName": "Sodium Hydroxide",
    "definition": "典型一元强碱，水溶液中完全电离，常用于滴定弱酸与配制缓冲液。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{NaOH}$",
        "calcTemplateId": "ch3_ph_base",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$0.01\\ \\mathrm{mol\\cdot L^{-1}}\\ \\ce{NaOH}$ 的 $\\mathrm{pH} = 12.00$"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "$0.01\\ \\mathrm{mol\\cdot L^{-1}}\\ \\ce{NaOH}$ 的 $\\mathrm{pH} = 12.00$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "NaOH（氢氧化钠）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-nacl": {
    "englishName": "Sodium Chloride",
    "definition": "强酸强碱盐，水溶液呈中性（pH=7）；典型离子晶体（晶格能高、熔点高）。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{NaCl}$",
        "calcTemplateId": "ch3_colligative",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "范特霍夫因子稀溶液近似 $i \\approx 2$"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "范特霍夫因子稀溶液近似 $i \\approx 2$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "NaCl（氯化钠）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-naac": {
    "englishName": "Sodium Acetate",
    "definition": "强碱弱酸盐，水溶液因 Ac⁻ 水解显弱碱性；加入 HAc 中产生同离子效应并组成缓冲溶液。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{NaAc}$",
        "calcTemplateId": "ch3_buffer",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "加入 HAc 溶液中使解离度 $\\alpha$ 急剧降低"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "加入 HAc 溶液中使解离度 $\\alpha$ 急剧降低",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "NaAc（醋酸钠（CH₃COONa））课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-nh4cl": {
    "englishName": "Ammonium Chloride",
    "definition": "强酸弱碱盐，水溶液因 NH₄⁺ 水解呈弱酸性；与氨水组成 NH₃–NH₄Cl 缓冲对。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{NH4Cl}$",
        "calcTemplateId": "ch3_buffer",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "可溶解 $\\ce{Mg(OH)2}$ 沉淀"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "可溶解 $\\ce{Mg(OH)2}$ 沉淀",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "NH₄Cl（氯化铵）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-agcl": {
    "englishName": "Silver Chloride",
    "definition": "难溶白色强电解质，AB 型溶度积典型代表：$K_{\\mathrm{sp}}^{\\ominus} = 1.77\\times 10^{-10}$。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{AgCl}$",
        "calcTemplateId": "ch3_ksp",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "纯水中溶解度 $s = \\sqrt{K_{\\mathrm{sp}}^{\\ominus}} = 1.33\\times 10^{-5}\\ \\mathrm{mol\\cdot L^{-1}}$"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "纯水中溶解度 $s = \\sqrt{K_{\\mathrm{sp}}^{\\ominus}} = 1.33\\times 10^{-5}\\ \\mathrm{mol\\cdot L^{-1}}$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "AgCl（氯化银）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-agbr": {
    "englishName": "Silver Bromide",
    "definition": "难溶淡黄色沉淀，$K_{\\mathrm{sp}}^{\\ominus} = 5.35\\times 10^{-13}$，比 AgCl 更难溶。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{AgBr}$",
        "calcTemplateId": "ch3_ksp",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "分步沉淀中先于 AgCl 析出"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "分步沉淀中先于 AgCl 析出",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "AgBr（溴化银）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-caco3": {
    "englishName": "Calcium Carbonate",
    "definition": "老师重点强调的一二章热力学综合大题模板主角：$\\ce{CaCO3(s) -> CaO(s) + CO2(g)}$（吸热熵增，高温自发）。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{CaCO3}$",
        "calcTemplateId": "ch2_gibbs",
        "calcChapterId": "ch2",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "高温转变温度 $T_{\\text{转}} = \\Delta H / \\Delta S \\approx 1110\\ \\mathrm{K}$"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "高温转变温度 $T_{\\text{转}} = \\Delta H / \\Delta S \\approx 1110\\ \\mathrm{K}$",
        "source": "第 2 章 · 反应方向、速率与平衡"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "CaCO₃（碳酸钙）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-cao": {
    "englishName": "Calcium Oxide",
    "definition": "CaCO₃ 热分解固体产物，纯固体不写入平衡常数与反应商表达式！",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{CaO}$",
        "calcTemplateId": "ch2_gibbs",
        "calcChapterId": "ch2",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "计算 $K^{\\ominus}$ 时纯固体活度为 1"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "计算 $K^{\\ominus}$ 时纯固体活度为 1",
        "source": "第 2 章 · 反应方向、速率与平衡"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "CaO（氧化钙）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-so2": {
    "englishName": "Sulfur Dioxide",
    "definition": "中心 S 为 sp² 不等性杂化（1 对孤对电子），V 形，键角约 119.5°，极性分子。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{SO2}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "对比 $\\ce{CO2}$（sp 直线非极性）与 $\\ce{SO3}$（sp² 平面三角非极性）"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "对比 $\\ce{CO2}$（sp 直线非极性）与 $\\ce{SO3}$（sp² 平面三角非极性）",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "SO₂（二氧化硫）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-so3": {
    "englishName": "Sulfur Trioxide",
    "definition": "中心 S 为 sp² 杂化（无孤对电子），平面正三角形，键角 120°，非极性分子。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{SO3}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "含离域大 π 键 $\\Pi_4^6$"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "含离域大 π 键 $\\Pi_4^6$",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "SO₃（三氧化硫）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-h2s": {
    "englishName": "Hydrogen Sulfide",
    "definition": "二元弱酸，V 形极性分子（键角 92.1°，分子间无氢键故沸点远低于水；考试按课堂模型常答不等性 sp³）。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{H2S}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$K_{\\mathrm{a1}}^{\\ominus}=1.1\\times 10^{-7},\\ K_{\\mathrm{a2}}^{\\ominus}=1.3\\times 10^{-13}$"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "$K_{\\mathrm{a1}}^{\\ominus}=1.1\\times 10^{-7},\\ K_{\\mathrm{a2}}^{\\ominus}=1.3\\times 10^{-13}$",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "H₂S（硫化氢）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-ph3": {
    "englishName": "Phosphine",
    "definition": "三角锥形极性分子（键角 93.3°，无氢键；考试按课堂模型常归为不等性 sp³）。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{PH3}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "沸点低于 $\\ce{NH3}$（因无氢键）"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "沸点低于 $\\ce{NH3}$（因无氢键）",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "PH₃（磷化氢）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-bf3": {
    "englishName": "Boron Trifluoride",
    "definition": "中心 B 为 sp² 等性杂化（无孤对电子），平面正三角形，键角 120°，非极性分子。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{BF3}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "典型路易斯酸（缺电子）"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "典型路易斯酸（缺电子）",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "BF₃（三氟化硼）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-becl2": {
    "englishName": "Beryllium Chloride",
    "definition": "气态单分子中中心 Be 为 sp 杂化，直线形，键角 180°，非极性分子。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{BeCl2}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "sp 杂化教材代表例"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "sp 杂化教材代表例",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "BeCl₂（二氯化铍）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-bbr3": {
    "englishName": "Boron Tribromide",
    "definition": "老师点名高频简答对比分子：中心 B 为 sp² 杂化、无孤对、平面三角形、非极性分子（对比 NCl₃ 三角锥极性）。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{BBr3}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "与 $\\ce{NCl3}$ 构成杂化与极性经典对比题"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "与 $\\ce{NCl3}$ 构成杂化与极性经典对比题",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "BBr₃（三溴化硼）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-ncl3": {
    "englishName": "Nitrogen Trichloride",
    "definition": "老师点名高频简答对比分子：中心 N 为 sp³ 不等性杂化（1 对孤对）、三角锥形、极性分子（对比 BBr₃）。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{NCl3}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "与 $\\ce{BBr3}$ 构成杂化与极性经典对比题"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "与 $\\ce{BBr3}$ 构成杂化与极性经典对比题",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "NCl₃（三氯化氮）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-ccl4": {
    "englishName": "Carbon Tetrachloride",
    "definition": "中心 C 为 sp³ 等性杂化，正四面体构型，键角 109°28′，非极性分子（仅含色散力）。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{CCl4}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "常用非极性溶剂"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "常用非极性溶剂",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "CCl₄（四氯化碳）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-sicl4": {
    "englishName": "Silicon Tetrachloride",
    "definition": "中心 Si 为 sp³ 等性杂化，正四面体构型，非极性分子（与 CCl₄ 结构相同）。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{SiCl4}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "因 Si 有空 3d 轨道，极易水解（不同于 CCl₄）"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "因 Si 有空 3d 轨道，极易水解（不同于 CCl₄）",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "SiCl₄（四氯化硅）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-pcl5": {
    "englishName": "Phosphorus Pentachloride",
    "definition": "气态分子中心 P 为 sp³d 杂化，三角双锥构型，键角 90°/120°，非极性分子。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{PCl5}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "sp³d 杂化标准代表分子"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "sp³d 杂化标准代表分子",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "PCl₅（五氯化磷）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-sf6": {
    "englishName": "Sulfur Hexafluoride",
    "definition": "中心 S 为 sp³d² 杂化，正八面体构型，键角 90°，非极性分子，极稳定。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{SF6}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "sp³d² 杂化标准代表分子"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "sp³d² 杂化标准代表分子",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "SF₆（六氟化硫）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-nf3": {
    "englishName": "Nitrogen Trifluoride",
    "definition": "中心 N 为 sp³ 不等性杂化（1 对孤对），三角锥形，键角 102.5°（小于 NH₃ 因 F 电负性大），弱极性分子。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{NF3}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "偶极矩远小于 $\\ce{NH3}$（孤对偶极与键偶极方向相反）"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "偶极矩远小于 $\\ce{NH3}$（孤对偶极与键偶极方向相反）",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "NF₃（三氟化氮）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-h2o2": {
    "englishName": "Hydrogen Peroxide",
    "definition": "O 为 −1 价，既具氧化性又具还原性，易歧化分解为 H₂O 和 O₂。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{H2O2}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "极性分子，空间呈书页形（半展开）"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "极性分子，空间呈书页形（半展开）",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "H₂O₂（过氧化氢（双氧水））课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-h3po4": {
    "englishName": "Phosphoric Acid",
    "definition": "典型三元中强酸，分三步电离（Ka1 ≫ Ka2 ≫ Ka3），可配制宽范围缓冲溶液。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{H3PO4}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$K_{\\mathrm{a1}}^{\\ominus}=6.9\\times 10^{-3},\\ K_{\\mathrm{a2}}^{\\ominus}=6.2\\times 10^{-8},\\ K_{\\mathrm{a3}}^{\\ominus}=4.8\\times 10^{-13}$"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "$K_{\\mathrm{a1}}^{\\ominus}=6.9\\times 10^{-3},\\ K_{\\mathrm{a2}}^{\\ominus}=6.2\\times 10^{-8},\\ K_{\\mathrm{a3}}^{\\ominus}=4.8\\times 10^{-13}$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "H₃PO₄（磷酸）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-h2co3": {
    "englishName": "Carbonic Acid",
    "definition": "二元弱酸，与 HCO₃⁻ 构成人体血浆最核心缓冲对（维持血液 pH ≈ 7.4）。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{H2CO3}$",
        "calcTemplateId": "ch3_buffer",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$K_{\\mathrm{a1}}^{\\ominus}=4.5\\times 10^{-7},\\ K_{\\mathrm{a2}}^{\\ominus}=4.7\\times 10^{-11}$"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "$K_{\\mathrm{a1}}^{\\ominus}=4.5\\times 10^{-7},\\ K_{\\mathrm{a2}}^{\\ominus}=4.7\\times 10^{-11}$",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "H₂CO₃（碳酸）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-h2so4": {
    "englishName": "Sulfuric Acid",
    "definition": "二元强酸（第一步完全电离，第二步 Ka2 = 1.0×10⁻²）。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{H2SO4}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "浓硫酸具强氧化性与脱水性"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "浓硫酸具强氧化性与脱水性",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "H₂SO₄（硫酸）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-no": {
    "englishName": "Nitric Oxide",
    "definition": "奇数电子（11 个价电子）顺磁性分子，常考动力学反应机理与化学平衡。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{NO}$",
        "calcTemplateId": "ch2_arrhenius",
        "calcChapterId": "ch2",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "键级 $= 2.5$，遇 $\\ce{O2}$ 迅速氧化为红棕色 $\\ce{NO2}$"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "键级 $= 2.5$，遇 $\\ce{O2}$ 迅速氧化为红棕色 $\\ce{NO2}$",
        "source": "第 2 章 · 反应方向、速率与平衡"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "NO（一氧化氮）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-no2": {
    "englishName": "Nitrogen Dioxide",
    "definition": "红棕色奇数电子分子，与无色 N₂O₄ 存在经典气相可逆平衡 $\\ce{2NO2(g) <=> N2O4(g)}$。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{NO2}$",
        "calcTemplateId": "ch2_isotherm",
        "calcChapterId": "ch2",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "加压平衡右移、升温平衡左移（放热聚合）"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "加压平衡右移、升温平衡左移（放热聚合）",
        "source": "第 2 章 · 反应方向、速率与平衡"
      }
    ],
    "chapters": [
      "ch2"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "NO₂（二氧化氮）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-ch2o": {
    "englishName": "Formaldehyde",
    "definition": "中心 C 为 sp² 杂化，平面三角形，含 C=O 双键（1σ+1π），极性分子。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{CH2O}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "3D 分子实验室 sp² 极性代表"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "3D 分子实验室 sp² 极性代表",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "CH₂O（甲醛）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-c2h4": {
    "englishName": "Ethylene",
    "definition": "两 C 均为 sp² 杂化，六原子共平面，C=C 双键含 1 个 σ 键和 1 个 π 键，非极性分子。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{C2H4}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "π 键不可自由旋转"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "π 键不可自由旋转",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "C₂H₄（乙烯）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-c2h2": {
    "englishName": "Acetylene",
    "definition": "两 C 均为 sp 杂化，四原子共直线（180°），C≡C 三键含 1 个 σ 键和 2 个 π 键，非极性分子。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{C2H2}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "sp 杂化三键代表"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "sp 杂化三键代表",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "C₂H₂（乙炔）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-c6h6": {
    "englishName": "Benzene",
    "definition": "六个 C 均为 sp² 杂化，正六边形平面分子，含 6 中心 6 电子离域大 π 键 $\\Pi_6^6$，非极性分子。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{C6H6}$",
        "calcTemplateId": "ch5_vsepr",
        "calcChapterId": "ch5",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "6 条 C-C 键完全等长（139 pm），介于单双键之间"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "6 条 C-C 键完全等长（139 pm），介于单双键之间",
        "source": "第 5 章 · 原子与分子结构"
      }
    ],
    "chapters": [
      "ch5"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "C₆H₆（苯）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-cu": {
    "englishName": "Copper",
    "definition": "原子序数 29，核外电子排布特例 $[\\mathrm{Ar}]3d^{10}4s^1$（全充满稳定）；常见原电池正极金属。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{Cu}$",
        "calcTemplateId": "ch4_nernst_cell",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$\\varphi^{\\ominus}(\\ce{Cu^{2+}/Cu}) = +0.3419\\ \\mathrm{V}$"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "$\\varphi^{\\ominus}(\\ce{Cu^{2+}/Cu}) = +0.3419\\ \\mathrm{V}$",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Cu（铜单质）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-zn": {
    "englishName": "Zinc",
    "definition": "原子序数 30，$[\\mathrm{Ar}]3d^{10}4s^2$；常见原电池负极金属（活泼还原剂）。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{Zn}$",
        "calcTemplateId": "ch4_nernst_cell",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$\\varphi^{\\ominus}(\\ce{Zn^{2+}/Zn}) = -0.7618\\ \\mathrm{V}$"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "$\\varphi^{\\ominus}(\\ce{Zn^{2+}/Zn}) = -0.7618\\ \\mathrm{V}$",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Zn（锌单质）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-fe": {
    "englishName": "Iron",
    "definition": "原子序数 26，$[\\mathrm{Ar}]3d^6 4s^2$；电化学腐蚀与析氢/吸氧腐蚀的核心研究金属。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{Fe}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$\\varphi^{\\ominus}(\\ce{Fe^{2+}/Fe}) = -0.447\\ \\mathrm{V}$"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "$\\varphi^{\\ominus}(\\ce{Fe^{2+}/Fe}) = -0.447\\ \\mathrm{V}$",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Fe（铁单质）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-ag": {
    "englishName": "Silver",
    "definition": "贵金属，电势高不易被氧化；Ag/AgCl 电极是常用参比电极。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{Ag}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "$\\varphi^{\\ominus}(\\ce{Ag^+/Ag}) = +0.7996\\ \\mathrm{V}$"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "$\\varphi^{\\ominus}(\\ce{Ag^+/Ag}) = +0.7996\\ \\mathrm{V}$",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Ag（银单质）课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-c": {
    "englishName": "Carbon (Graphite)",
    "definition": "标准态稳定单质规定为石墨 $\\ce{C(s, 石墨)}$（$\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\ominus}=0$），金刚石生成焓不为 0！",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{C}$",
        "calcTemplateId": "ch1_hess",
        "calcChapterId": "ch1",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "热化学高频判断考点：石墨为 0、金刚石不为 0"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "热化学高频判断考点：石墨为 0、金刚石不为 0",
        "source": "第 1 章 · 热化学与能源"
      }
    ],
    "chapters": [
      "ch1"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "C（碳单质（石墨））课本印刷体：下标正体、电荷上标规范写。"
  },
  "sp-hclo": {
    "englishName": "Hypochlorous Acid",
    "definition": "极弱一元酸（$K_{\\mathrm{a}}^{\\ominus}=2.95\\times 10^{-8}$），强氧化性，不稳定见光分解。",
    "formulas": [
      {
        "label": "标准化学式",
        "latex": "$\\ce{HClO}$",
        "calcTemplateId": "ch3_ph_acid",
        "calcChapterId": "ch3",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "物质的量单位 $\\mathrm{mol}$，溶液浓度常用 $\\mathrm{mol\\cdot L^{-1}}$。",
    "typicalValues": [
      "酸强度弱于碳酸一级电离"
    ],
    "confusable": [
      {
        "vsSymbol": "sp³",
        "vsId": "hyb-sp3",
        "diff": "注意区分化学式下标数字与方程式配平计量系数。"
      }
    ],
    "signConvention": "中性分子电荷代数和为 0。",
    "examExamples": [
      {
        "text": "酸强度弱于碳酸一级电离",
        "source": "第 3 章 · 水溶液与酸碱平衡"
      }
    ],
    "chapters": [
      "ch3"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "HClO（次氯酸）课本印刷体：下标正体、电荷上标规范写。"
  },
  "pair-h2": {
    "englishName": "Standard Hydrogen Electrode Couple",
    "definition": "规定所有温度下标准电极电势 $\\varphi^{\\ominus}(\\ce{H^+/H2}) \\equiv 0.000\\ \\mathrm{V}$，作为全电化学电势零点基准。",
    "formulas": [
      {
        "label": "能斯特电极电势关联",
        "latex": "$\\ce{H+/H2}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "标准电势单位 V（298.15 K，离子浓度 $1\\ \\mathrm{mol\\cdot L^{-1}}$，气体分压 $100\\ \\mathrm{kPa}$）。",
    "typicalValues": [
      "298 K 时 $\\varphi(\\ce{H^+/H2}) = -0.05917\\,\\mathrm{pH}$（$p_{\\ce{H2}}=p^{\\ominus}$）"
    ],
    "confusable": [
      {
        "vsSymbol": "φ°",
        "vsId": "phi-std",
        "diff": "电极电对习惯写成“氧化型 / 还原型”，计算能斯特方程时氧化型居分子、还原型居分母。"
      }
    ],
    "signConvention": "斜杠左侧为高价氧化型，右侧为低价还原型。",
    "examExamples": [
      {
        "text": "298 K 时 $\\varphi(\\ce{H^+/H2}) = -0.05917\\,\\mathrm{pH}$（$p_{\\ce{H2}}=p^{\\ominus}$）",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "H⁺/H₂ 氧化型居前，能斯特方程氧化型在分子！"
  },
  "pair-cu": {
    "englishName": "Copper(II)/Copper Couple",
    "definition": "高频电化学正极电对，$\\varphi^{\\ominus} = +0.3419\\ \\mathrm{V}$（2 电子转移）。",
    "formulas": [
      {
        "label": "能斯特电极电势关联",
        "latex": "$\\ce{Cu^2+/Cu}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "标准电势单位 V（298.15 K，离子浓度 $1\\ \\mathrm{mol\\cdot L^{-1}}$，气体分压 $100\\ \\mathrm{kPa}$）。",
    "typicalValues": [
      "$\\varphi = 0.3419 + \\dfrac{0.05917}{2}\\lg c(\\ce{Cu^{2+}})$"
    ],
    "confusable": [
      {
        "vsSymbol": "φ°",
        "vsId": "phi-std",
        "diff": "电极电对习惯写成“氧化型 / 还原型”，计算能斯特方程时氧化型居分子、还原型居分母。"
      }
    ],
    "signConvention": "斜杠左侧为高价氧化型，右侧为低价还原型。",
    "examExamples": [
      {
        "text": "$\\varphi = 0.3419 + \\dfrac{0.05917}{2}\\lg c(\\ce{Cu^{2+}})$",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Cu²⁺/Cu 氧化型居前，能斯特方程氧化型在分子！"
  },
  "pair-zn": {
    "englishName": "Zinc(II)/Zinc Couple",
    "definition": "高频电化学负极电对，$\\varphi^{\\ominus} = -0.7618\\ \\mathrm{V}$（2 电子转移）。",
    "formulas": [
      {
        "label": "能斯特电极电势关联",
        "latex": "$\\ce{Zn^2+/Zn}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "标准电势单位 V（298.15 K，离子浓度 $1\\ \\mathrm{mol\\cdot L^{-1}}$，气体分压 $100\\ \\mathrm{kPa}$）。",
    "typicalValues": [
      "$\\varphi = -0.7618 + \\dfrac{0.05917}{2}\\lg c(\\ce{Zn^{2+}})$"
    ],
    "confusable": [
      {
        "vsSymbol": "φ°",
        "vsId": "phi-std",
        "diff": "电极电对习惯写成“氧化型 / 还原型”，计算能斯特方程时氧化型居分子、还原型居分母。"
      }
    ],
    "signConvention": "斜杠左侧为高价氧化型，右侧为低价还原型。",
    "examExamples": [
      {
        "text": "$\\varphi = -0.7618 + \\dfrac{0.05917}{2}\\lg c(\\ce{Zn^{2+}})$",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Zn²⁺/Zn 氧化型居前，能斯特方程氧化型在分子！"
  },
  "pair-fe32": {
    "englishName": "Iron(III)/Iron(II) Couple",
    "definition": "典型均相氧化还原电对，需配惰性 Pt 电极，$\\varphi^{\\ominus} = +0.771\\ \\mathrm{V}$（1 电子转移）。",
    "formulas": [
      {
        "label": "能斯特电极电势关联",
        "latex": "$\\ce{Fe^3+/Fe^2+}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "标准电势单位 V（298.15 K，离子浓度 $1\\ \\mathrm{mol\\cdot L^{-1}}$，气体分压 $100\\ \\mathrm{kPa}$）。",
    "typicalValues": [
      "$\\varphi = 0.771 + 0.05917\\lg\\dfrac{c(\\ce{Fe^{3+}})}{c(\\ce{Fe^{2+}})}$"
    ],
    "confusable": [
      {
        "vsSymbol": "φ°",
        "vsId": "phi-std",
        "diff": "电极电对习惯写成“氧化型 / 还原型”，计算能斯特方程时氧化型居分子、还原型居分母。"
      }
    ],
    "signConvention": "斜杠左侧为高价氧化型，右侧为低价还原型。",
    "examExamples": [
      {
        "text": "$\\varphi = 0.771 + 0.05917\\lg\\dfrac{c(\\ce{Fe^{3+}})}{c(\\ce{Fe^{2+}})}$",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Fe³⁺/Fe²⁺ 氧化型居前，能斯特方程氧化型在分子！"
  },
  "pair-ag": {
    "englishName": "Silver(I)/Silver Couple",
    "definition": "1 电子转移电极，$\\varphi^{\\ominus} = +0.7996\\ \\mathrm{V}$，常与 AgCl 溶度积联动求 $\\varphi^{\\ominus}(\\ce{AgCl/Ag})$。",
    "formulas": [
      {
        "label": "能斯特电极电势关联",
        "latex": "$\\ce{Ag+/Ag}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "标准电势单位 V（298.15 K，离子浓度 $1\\ \\mathrm{mol\\cdot L^{-1}}$，气体分压 $100\\ \\mathrm{kPa}$）。",
    "typicalValues": [
      "加 Cl⁻ 形成沉淀会大幅降低 $\\varphi(\\ce{Ag^+/Ag})$"
    ],
    "confusable": [
      {
        "vsSymbol": "φ°",
        "vsId": "phi-std",
        "diff": "电极电对习惯写成“氧化型 / 还原型”，计算能斯特方程时氧化型居分子、还原型居分母。"
      }
    ],
    "signConvention": "斜杠左侧为高价氧化型，右侧为低价还原型。",
    "examExamples": [
      {
        "text": "加 Cl⁻ 形成沉淀会大幅降低 $\\varphi(\\ce{Ag^+/Ag})$",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Ag⁺/Ag 氧化型居前，能斯特方程氧化型在分子！"
  },
  "pair-cl2": {
    "englishName": "Chlorine/Chloride Couple",
    "definition": "气体电极（需 Pt 电极），$\\varphi^{\\ominus} = +1.358\\ \\mathrm{V}$（2 电子转移），具强氧化性。",
    "formulas": [
      {
        "label": "能斯特电极电势关联",
        "latex": "$\\ce{Cl2/Cl-}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "标准电势单位 V（298.15 K，离子浓度 $1\\ \\mathrm{mol\\cdot L^{-1}}$，气体分压 $100\\ \\mathrm{kPa}$）。",
    "typicalValues": [
      "能氧化 $\\ce{Br-}$、$\\ce{I-}$、$\\ce{Fe^{2+}}$"
    ],
    "confusable": [
      {
        "vsSymbol": "φ°",
        "vsId": "phi-std",
        "diff": "电极电对习惯写成“氧化型 / 还原型”，计算能斯特方程时氧化型居分子、还原型居分母。"
      }
    ],
    "signConvention": "斜杠左侧为高价氧化型，右侧为低价还原型。",
    "examExamples": [
      {
        "text": "能氧化 $\\ce{Br-}$、$\\ce{I-}$、$\\ce{Fe^{2+}}$",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Cl₂/Cl⁻ 氧化型居前，能斯特方程氧化型在分子！"
  },
  "pair-mno4": {
    "englishName": "Permanganate/Manganese(II) Couple",
    "definition": "老师重点强调的含 H⁺ 能斯特电对（$n=5$，含 $8\\ce{H+}$），$\\varphi^{\\ominus} = +1.507\\ \\mathrm{V}$。",
    "formulas": [
      {
        "label": "能斯特电极电势关联",
        "latex": "$\\ce{MnO4-/Mn^2+}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "标准电势单位 V（298.15 K，离子浓度 $1\\ \\mathrm{mol\\cdot L^{-1}}$，气体分压 $100\\ \\mathrm{kPa}$）。",
    "typicalValues": [
      "增大 $c(\\ce{H+})$ 会使电势显著升高（8 次方效应！）"
    ],
    "confusable": [
      {
        "vsSymbol": "φ°",
        "vsId": "phi-std",
        "diff": "电极电对习惯写成“氧化型 / 还原型”，计算能斯特方程时氧化型居分子、还原型居分母。"
      }
    ],
    "signConvention": "斜杠左侧为高价氧化型，右侧为低价还原型。",
    "examExamples": [
      {
        "text": "增大 $c(\\ce{H+})$ 会使电势显著升高（8 次方效应！）",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "MnO₄⁻/Mn²⁺ 氧化型居前，能斯特方程氧化型在分子！"
  },
  "pair-ni": {
    "englishName": "Nickel(II)/Nickel Couple",
    "definition": "2 电子转移金属电极，$\\varphi^{\\ominus} = -0.257\\ \\mathrm{V}$，模拟卷与例题常考电对。",
    "formulas": [
      {
        "label": "能斯特电极电势关联",
        "latex": "$\\ce{Ni^2+/Ni}$",
        "calcTemplateId": "ch4_nernst_elec",
        "calcChapterId": "ch4",
        "calcLabel": "打开关联化学计算模板"
      }
    ],
    "unitConversion": "标准电势单位 V（298.15 K，离子浓度 $1\\ \\mathrm{mol\\cdot L^{-1}}$，气体分压 $100\\ \\mathrm{kPa}$）。",
    "typicalValues": [
      "比 Cu²⁺/Cu 电势低，作负极"
    ],
    "confusable": [
      {
        "vsSymbol": "φ°",
        "vsId": "phi-std",
        "diff": "电极电对习惯写成“氧化型 / 还原型”，计算能斯特方程时氧化型居分子、还原型居分母。"
      }
    ],
    "signConvention": "斜杠左侧为高价氧化型，右侧为低价还原型。",
    "examExamples": [
      {
        "text": "比 Cu²⁺/Cu 电势低，作负极",
        "source": "第 4 章 · 电化学基础"
      }
    ],
    "chapters": [
      "ch4"
    ],
    "conceptLinks": [],
    "exerciseLinks": [],
    "mnemonic": "Ni²⁺/Ni 氧化型居前，能斯特方程氧化型在分子！"
  }
};
