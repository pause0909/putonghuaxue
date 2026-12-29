/**
 * 《普通化学期末复习资料｜完整重整版》（chemistry_reorganized.docx）权威结构化数据
 * 100% 按需懒加载（独立 chunk: exam-guide-data），绝不进入首屏包。
 * 严格核对原文档 31 个 Word OMML 公式与全部 1–18 页考点，冲突时以本文档为准；
 * 第 19–20 页录音错误术语对照表按要求不上站。
 */

export const CALC_DIRECTIONS = [
  {
    id: 'calc-dir-1',
    rank: '计算大题 1 · 最高优先级',
    chapters: '第一、二章综合计算',
    chain: '焓变 $\\Delta_r H_m^\\circ$ → 熵变 $\\Delta_r S_m^\\circ$ → 吉布斯自由能 $\\Delta_r G_m^\\circ$ → 转变温度 $T$ → 标准平衡常数 $K^\\circ$',
    keyFormulas: [
      '$\\Delta_r H_m^\\circ = \\sum\\limits_B \\nu_B \\Delta_f H_m^\\circ(B)$',
      '$\\Delta_r S_m^\\circ = \\sum\\limits_B \\nu_B S_m^\\circ(B)$',
      '$\\Delta_r G_m^\\circ = \\Delta_r H_m^\\circ - T\\Delta_r S_m^\\circ$',
      '$T = \\dfrac{\\Delta_r H_m^\\circ}{\\Delta_r S_m^\\circ}$',
      '$\\Delta_r G_m = \\Delta_r G_m^\\circ + RT\\ln Q,\\quad \\Delta_r G_m^\\circ = -RT\\ln K^\\circ$',
    ],
    tips: '答题顺序：写方程式和物态 → 生成物减反应物 → 统一 $\\mathrm{J}$ / $\\mathrm{kJ}$ → 判 $\\Delta G$ 符号 → 算 $T$ 或 $K^\\circ$；非标准态再写 $Q$ 用等温方程。',
    demoId: 'demo-ch2-caco3',
    calcTemplateId: 'ch2-gibbs',
    calcChapterId: 'ch2',
  },
  {
    id: 'calc-dir-2',
    rank: '计算大题 2 · 最高优先级',
    chapters: '第三章酸碱平衡计算',
    chain: '弱酸弱碱解离 → 同离子效应 → 缓冲溶液 → $\\mathrm{pH}$ 及解离度 $\\alpha$',
    keyFormulas: [
      '$c(\\mathrm{H^+}) \\approx \\sqrt{K_a c},\\quad \\alpha = \\dfrac{c_{\\text{已解离}}}{c_0} \\approx \\sqrt{K_a / c}$',
      '$K_a = \\dfrac{c\\alpha^2}{1-\\alpha},\\quad \\mathrm{pH} = -\\lg c(\\mathrm{H^+}),\\quad \\mathrm{pH} + \\mathrm{pOH} = 14$',
      '$\\mathrm{pH} = \\mathrm{p}K_a + \\lg\\dfrac{c(\\text{共轭碱})}{c(\\text{弱酸})}$',
      '$\\mathrm{pOH} = \\mathrm{p}K_b + \\lg\\dfrac{c(\\text{共轭酸})}{c(\\text{弱碱})}$',
    ],
    tips: '重点练透例题 3.3（缓冲与解离度抑制）、P121 第 11 题（弱碱同离子）、P121 第 15 题（先算物质的量再判三情形）与第 17 题（反求配制体积）。',
    demoId: 'demo-ch3-buffer',
    calcTemplateId: 'ch3-buffer-acid',
    calcChapterId: 'ch3',
  },
  {
    id: 'calc-dir-3',
    rank: '计算大题 3 · 最高优先级',
    chapters: '第四章电化学综合计算',
    chain: '电极电势 $\\varphi$ → 正负极判断 → 原电池图式 → 电动势 $E$ → 自发性及标准平衡常数 $K^\\circ$',
    keyFormulas: [
      '$E^\\circ = \\varphi^\\circ(\\text{正极}) - \\varphi^\\circ(\\text{负极})$',
      '$E = E^\\circ - \\dfrac{0.05917}{n}\\lg Q\\ (298.15\\ \\mathrm{K})$',
      '$\\varphi = \\varphi^\\circ + \\dfrac{0.05917}{n}\\lg\\dfrac{a_{\\text{氧化态}}}{a_{\\text{还原态}}}$',
      '$\\Delta_r G_m^\\circ = -nFE^\\circ,\\quad \\lg K^\\circ = \\dfrac{nE^\\circ}{0.05917}$',
    ],
    tips: '非标准条件下先算实际电极电势，不能直接用标准电极电势判断方向；复杂含氧电对（如 $\\ce{MnO4^-}/\\ce{Mn^{2+}}$）必须把 $\\ce{H^+}$ 的化学计量数次方计入！',
    demoId: 'demo-ch4-nernst',
    calcTemplateId: 'ch4-nernst-cell',
    calcChapterId: 'ch4',
  },
];

export const CHAPTER_FIVE_FOCUS = {
  title: '第五章主攻方向：选择 / 判断 / 填空 / 简答（不作为三大计算大题）',
  highlights: [
    '四个量子数 $n, l, m, m_s$ 的取值约束与亚层/电子层容量公式（$2l+1$、$n^2$、$2n^2$）。',
    '多电子原子核外电子排布（含 $\\mathrm{Cr, Cu, Mo}$ 特殊排布及过渡金属阳离子先失最外层 $ns$ 电子）。',
    '杂化轨道与空间构型比较（$sp, sp^2, \\text{等性 }sp^3, \\text{不等性 }sp^3$，重点 $\\ce{BBr3}$ vs $\\ce{NCl3}$）。',
    '氢键判断（$\\mathrm{F, O, N}$ 相连的 $\\mathrm{H}$）与分子间作用力类型辨析（色散力/取向力/诱导力/氢键）。',
  ],
};

export const WORKED_DEMOS = [
  {
    id: 'demo-ch1-nh3',
    chapterId: 'ch1',
    stars: 5,
    badge: '第一章 · 反应热与盖斯定律',
    title: '等压反应热与等容反应热换算示范（合成氨反应）',
    problem:
      '反应 $\\ce{N2(g) + 3H2(g) -> 2NH3(g)}$ 在 $298.15\\ \\mathrm{K}$ 时 $\\Delta_r H_m = -92.2\\ \\mathrm{kJ\\cdot mol^{-1}}$，求 $\\Delta_r U_m$。',
    steps: [
      '仅计气态物质的化学计量数变化：$\\Delta\\nu_g = \\sum \\nu_{\\text{气态生成物}} - \\sum \\nu_{\\text{气态反应物}} = 2 - (1 + 3) = -2$。',
      '利用理想气体等压与等容关系：$\\Delta_r H_m - \\Delta_r U_m = \\Delta\\nu_g RT$，故 $\\Delta_r U_m = \\Delta_r H_m - \\Delta\\nu_g RT$。',
      '注意统一单位（$R = 8.314\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$ 换算为 $\\mathrm{kJ}$ 须除以 $1000$）：\n$$\\Delta_r U_m = -92.2 - \\frac{(-2) \\times 8.314 \\times 298.15}{1000} = -87.24\\ \\mathrm{kJ\\cdot mol^{-1}}$$',
    ],
    formulas: [
      '$\\xi = \\dfrac{\\Delta n_B}{\\nu_B},\\quad \\Delta U = Q + W,\\quad Q_p = \\Delta H,\\quad Q_V = \\Delta U$',
      '$\\Delta_r H_m - \\Delta_r U_m = \\Delta\\nu_g RT,\\quad \\Delta_r H_m^\\circ = \\sum\\limits_B \\nu_B \\Delta_f H_m^\\circ(B)$',
      '$pV = nRT,\\quad T = t + 273.15,\\quad p_i = x_i p$',
    ],
    pitfalls: [
      '系统吸热、环境对系统做功取正；系统放热、系统对环境做功取负。',
      '指定参考态单质标准摩尔生成焓 $\\Delta_f H_m^\\circ = 0$；水溶液 $\\ce{H^+}$ 标准生成焓约定为 $0$。',
      '反应方程式扩大两倍，反应焓变扩大两倍；逆转则变号；物质本身的标准生成焓不随系数改变。',
    ],
    calcTemplateId: 'ch1-qp-qv',
    calcChapterId: 'ch1',
  },
  {
    id: 'demo-ch2-caco3',
    chapterId: 'ch2',
    stars: 5,
    badge: '第二章 · 例题 2.2 / 2.3 重点计算示范',
    title: '$\\ce{CaCO3(s)}$ 热分解综合计算（$\\Delta G^\\circ \\to T \\to K^\\circ$ 全链条）',
    problem:
      '根据教材 P37–38、41–42：$\\ce{CaCO3(s) -> CaO(s) + CO2(g)}$，已知标准摩尔反应焓 $\\Delta_r H_m^\\circ \\approx 178.32\\ \\mathrm{kJ\\cdot mol^{-1}}$，标准摩尔反应熵 $\\Delta_r S_m^\\circ \\approx 160.59\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$。求：(1) $298.15\\ \\mathrm{K}$ 时自发性；(2) $1273\\ \\mathrm{K}$ 时自发性；(3) 转变温度 $T$；(4) $1273\\ \\mathrm{K}$ 时的标准平衡常数 $K^\\circ$。',
    steps: [
      '(1) 先统一单位：$\\Delta_r S_m^\\circ = 160.59\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}} = 0.16059\\ \\mathrm{kJ\\cdot mol^{-1}\\cdot K^{-1}}$。在 $298.15\\ \\mathrm{K}$ 时：\n$$\\Delta_r G_m^\\circ(298.15\\ \\mathrm{K}) \\approx 178.32 - 298.15 \\times 0.16059 = 130.44\\ \\mathrm{kJ\\cdot mol^{-1}} > 0$$\n标准状态下正向不自发。',
      '(2) 在 $1273\\ \\mathrm{K}$ 时近似采用 $298.15\\ \\mathrm{K}$ 的焓变、熵变：\n$$\\Delta_r G_m^\\circ(1273\\ \\mathrm{K}) \\approx 178.32 - 1273 \\times 0.16059 = -26.12\\ \\mathrm{kJ\\cdot mol^{-1}} < 0$$\n标准状态下正向自发。',
      '(3) 令 $\\Delta_r G_m^\\circ = 0$，得转变温度：\n$$T = \\frac{\\Delta_r H_m^\\circ}{\\Delta_r S_m^\\circ} \\approx \\frac{178.32}{0.16059} = 1110\\ \\mathrm{K}$$',
      '(4) 延伸练习：$1273\\ \\mathrm{K}$ 时利用 $\\Delta_r G_m^\\circ = -RT\\ln K^\\circ$（注意分子用 $\\mathrm{J\\cdot mol^{-1}}$）：\n$$K^\\circ = e^{-\\Delta_r G_m^\\circ / (RT)} \\approx \\exp\\left(\\frac{26120}{8.314 \\times 1273}\\right) \\approx 11.8$$',
    ],
    formulas: [
      '$\\Delta_r S_m^\\circ = \\sum\\limits_B \\nu_B S_m^\\circ(B),\\quad \\Delta_r G_m^\\circ = \\sum\\limits_B \\nu_B \\Delta_f G_m^\\circ(B) = \\Delta_r H_m^\\circ - T\\Delta_r S_m^\\circ$',
      '$T = \\dfrac{\\Delta_r H_m^\\circ}{\\Delta_r S_m^\\circ},\\quad \\Delta_r G_m = \\Delta_r G_m^\\circ + RT\\ln Q,\\quad Q = \\dfrac{a_G^g a_D^d}{a_A^a a_B^b}$',
      '$\\Delta_r G_m^\\circ = -RT\\ln K^\\circ,\\quad K^\\circ = e^{-\\Delta_r G_m^\\circ / (RT)}$',
    ],
    pitfalls: [
      '298.15 K 指定单质标准摩尔熵通常不为 0；绝对零度完美晶体熵才为 0；水溶液 $\\ce{H^+}$ 标准摩尔熵约定为 0。',
      '焓变通常为 $\\mathrm{kJ\\cdot mol^{-1}}$，熵变通常为 $\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$，相减或相除前必须统一单位！',
      'P77 第 3 题第 (2) 小题 $\\ce{C(s) + CO2(g) <=> 2CO(g)}$（正反应吸热）：压缩增压使正逆速率增大、$k, K$ 不变、平衡左移；升温使 $k$、速率与 $K$ 均增大、平衡右移；催化剂加快正逆反应，$K$ 不变、平衡不移动。',
    ],
    calcTemplateId: 'ch2-gibbs',
    calcChapterId: 'ch2',
  },
  {
    id: 'demo-ch3-buffer',
    chapterId: 'ch3',
    stars: 5,
    badge: '第三章 · 例题 3.3 与 P121 第 11 / 15 / 17 题示范',
    title: '同离子效应、缓冲溶液与酸碱混合计算示范',
    problem:
      '(1) 例题 3.3：$0.100\\ \\mathrm{mol\\cdot L^{-1}}$ $\\ce{HAc}$ 与 $0.100\\ \\mathrm{mol\\cdot L^{-1}}$ $\\ce{NaAc}$ 混合液（$K_a = 1.76\\times 10^{-5}$），求 $\\mathrm{pH}$ 与解离度 $\\alpha$ 并与纯醋酸对比；\n(2) 弱碱变式（P121 第 11 题思路）：$0.20\\ \\mathrm{mol\\cdot L^{-1}}$ $\\ce{NH3}$（$K_b = 1.8\\times 10^{-5}$）加 $\\ce{NH4Cl}$ 至 $0.20\\ \\mathrm{mol\\cdot L^{-1}}$；\n(3) P121 第 17 题：用 $1\\ \\mathrm{mol\\cdot L^{-1}}$ $\\ce{NaAc}$ 溶液 $125\\ \\mathrm{mL}$ 与 $6\\ \\mathrm{mol\\cdot L^{-1}}$ $\\ce{HAc}$ 配制 $250\\ \\mathrm{mL}$、$\\mathrm{pH}=5.0$ 的缓冲液，求需 $\\ce{HAc}$ 体积。',
    steps: [
      '(1) 例题 3.3 缓冲近似：$c(\\ce{H^+}) \\approx K_a \\cdot \\dfrac{c(\\ce{HAc})}{c(\\ce{Ac^-})} = 1.76\\times 10^{-5}\\ \\mathrm{mol\\cdot L^{-1}}$，$\\mathrm{pH} = 4.75$；解离度 $\\alpha \\approx \\dfrac{1.76\\times 10^{-5}}{0.100} = 1.76\\times 10^{-4} = 0.0176\\%$。对比纯醋酸：$c(\\ce{H^+}) \\approx \\sqrt{K_a c} = 1.33\\times 10^{-3}\\ \\mathrm{mol\\cdot L^{-1}}$，$\\mathrm{pH} \\approx 2.88$，$\\alpha \\approx 1.33\\%$——加入共轭碱后弱酸解离显著受抑制。',
      '(2) 弱碱变式（P121 第 11 题）：纯氨水 $c(\\ce{OH^-}) \\approx \\sqrt{0.20\\times 1.8\\times 10^{-5}} = 1.90\\times 10^{-3}\\ \\mathrm{mol\\cdot L^{-1}}$，$\\mathrm{pOH}\\approx 2.72$，$\\mathrm{pH}\\approx 11.28$，$\\alpha\\approx 0.95\\%$；加 $\\ce{NH4Cl}$ 至 $0.20\\ \\mathrm{mol\\cdot L^{-1}}$ 后，$c(\\ce{OH^-})\\approx 1.8\\times 10^{-5}\\ \\mathrm{mol\\cdot L^{-1}}$，$\\mathrm{pH}\\approx 9.26$，$\\alpha\\approx 0.009\\%$。',
      '(3) P121 第 15 题三情形流程（弱碱 $\\ce{NH3}$ 加不同量强酸 $\\ce{HCl}$）：先用 $n = cV$ 算物质的量，反应 $\\ce{NH3 + H+ -> NH4+}$；若强酸少于弱碱 → 剩余氨+生成铵构成缓冲溶液；若恰好相等 → 纯共轭酸 $\\ce{NH4+}$ 弱酸平衡（$K_a = K_w / K_b$）；若强酸过量 → 剩余强酸控制 $\\mathrm{pH}$（总体积取混合后体积）。',
      '(4) P121 第 17 题缓冲配制：$n(\\ce{Ac^-}) = 1 \\times 0.125 = 0.125\\ \\mathrm{mol}$。由 $\\mathrm{pH} = \\mathrm{p}K_a + \\lg\\dfrac{n(\\ce{Ac^-})}{n(\\ce{HAc})}$，代入 $\\mathrm{pH}=5.0$、$\\mathrm{p}K_a = -\\lg(1.76\\times 10^{-5}) \\approx 4.754$，得 $\\lg\\dfrac{0.125}{n(\\ce{HAc})} \\approx 0.246 \\Rightarrow n(\\ce{HAc}) \\approx 0.0710\\ \\mathrm{mol}$，故需 $6\\ \\mathrm{mol\\cdot L^{-1}}$ $\\ce{HAc}$ 体积 $V \\approx \\dfrac{0.0710}{6} \\approx 11.8\\ \\mathrm{mL}$，最后定容至 $250\\ \\mathrm{mL}$。',
    ],
    formulas: [
      '$c(\\ce{H+}) \\approx \\sqrt{K_a c},\\quad c(\\ce{OH-}) \\approx \\sqrt{K_b c},\\quad \\alpha = \\dfrac{c_{\\text{已解离}}}{c_0} \\approx \\sqrt{K_a/c},\\quad K_a = \\dfrac{c\\alpha^2}{1-\\alpha}$',
      '$\\mathrm{pH} = \\mathrm{p}K_a + \\lg\\dfrac{c(\\text{共轭碱})}{c(\\text{弱酸})},\\quad \\mathrm{pOH} = \\mathrm{p}K_b + \\lg\\dfrac{c(\\text{共轭酸})}{c(\\text{弱碱})}$',
      '$\\Delta T_b = K_b m,\\quad \\Delta T_f = K_f m,\\quad \\Pi = cRT$',
    ],
    pitfalls: [
      '$\\ce{H2CO3}$ 与 $\\ce{CO3^{2-}}$ 相差两个 $\\ce{H^+}$，不是共轭酸碱对！共轭酸碱对严格只差一个 $\\ce{H^+}$。',
      '混合溶液计算浓度时务必除以混合后总体积；求缓冲比值时由于同处于同一总体积，可直接用物质的量之比 $\\dfrac{n(\\text{共轭碱})}{n(\\text{弱酸})}$。',
      '依数性不要把质量摩尔浓度 $m$ 与物质的量浓度 $c$ 混为一谈；电解质按有效粒子数计算（如 $\\ce{NaCl}$ 约 2 倍、$\\ce{CaCl2}$ 约 3 倍）。',
    ],
    calcTemplateId: 'ch3-buffer-acid',
    calcChapterId: 'ch3',
  },
  {
    id: 'demo-ch4-nernst',
    chapterId: 'ch4',
    stars: 5,
    badge: '第四章 · 能斯特方程综合示范与 pH 影响',
    title: '$\\ce{Zn}/\\ce{Cu}$ 原电池综合计算 & 酸性 $\\ce{MnO4^-}$ 的 $\\mathrm{pH}$ 效应',
    problem:
      '$298.15\\ \\mathrm{K}$ 时，$\\varphi^\\circ(\\ce{Zn^{2+}/Zn}) = -0.763\\ \\mathrm{V}$，$\\varphi^\\circ(\\ce{Cu^{2+}/Cu}) = +0.340\\ \\mathrm{V}$。设 $c(\\ce{Zn^{2+}}) = 0.10\\ \\mathrm{mol\\cdot L^{-1}}$，$c(\\ce{Cu^{2+}}) = 0.010\\ \\mathrm{mol\\cdot L^{-1}}$。求：(1) 正负极、半反应与总反应；(2) 原电池图式；(3) $E^\\circ$ 与实际电动势 $E$；(4) $\\Delta_r G_m^\\circ$ 与 $K^\\circ$。',
    steps: [
      '(1) 电极电势较高者为正极：$\\ce{Zn}$ 为负极（氧化）：$\\ce{Zn -> Zn^{2+} + 2e-}$；$\\ce{Cu}$ 为正极（还原）：$\\ce{Cu^{2+} + 2e- -> Cu}$；总反应：$\\ce{Zn + Cu^{2+} -> Zn^{2+} + Cu}$（转移电子数 $n = 2$）。',
      '(2) 原电池图式（负极在左、正极在右，离子在中间，电极在外侧，盐桥双竖线）：\n$$(-)\\ \\ce{Zn} \\mid \\ce{Zn^{2+}}(0.10\\ \\mathrm{mol\\cdot L^{-1}}) \\parallel \\ce{Cu^{2+}}(0.010\\ \\mathrm{mol\\cdot L^{-1}}) \\mid \\ce{Cu}\\ (+)$$',
      '(3) 标准电动势 $E^\\circ = 0.340 - (-0.763) = 1.103\\ \\mathrm{V}$；反应商 $Q = \\dfrac{0.10}{0.010} = 10$；代入能斯特方程：\n$$E = 1.103 - \\frac{0.05917}{2}\\lg 10 = 1.073\\ \\mathrm{V} > 0 \\quad (\\text{正向自发})$$',
      '(4) 联算自由能与标准平衡常数（牢记 $F = 96485\\ \\mathrm{C\\cdot mol^{-1}}$）：\n$$\\Delta_r G_m^\\circ = -nFE^\\circ = -2 \\times 96485 \\times 1.103 \\approx -212.85\\ \\mathrm{kJ\\cdot mol^{-1}}$$\n$$\\lg K^\\circ = \\frac{nE^\\circ}{0.05917} = \\frac{2 \\times 1.103}{0.05917} \\approx 37.28 \\implies K^\\circ \\approx 1.9 \\times 10^{37}$$',
      '(5) 含氧电对 $\\mathrm{pH}$ 影响专项：$\\ce{MnO4- + 8H+ + 5e- -> Mn^{2+} + 4H2O}$，能斯特方程应计入 $a(\\ce{H+})^8$；在其他活度固定时，$\\mathrm{pH}$ 每升高 $1$，电势下降约 $\\dfrac{8 \\times 0.05917}{5} = 0.0947\\ \\mathrm{V}$。',
    ],
    formulas: [
      '$E^\\circ = \\varphi^\\circ(\\text{正极}) - \\varphi^\\circ(\\text{负极}),\\quad E = E^\\circ - \\dfrac{0.05917}{n}\\lg Q$',
      '$\\varphi = \\varphi^\\circ - \\dfrac{0.05917}{n}\\lg Q_{\\text{半反应}} = \\varphi^\\circ + \\dfrac{0.05917}{n}\\lg\\dfrac{a_{\\text{氧化态}}}{a_{\\text{还原态}}}$',
      '$\\Delta_r G_m^\\circ = -nFE^\\circ,\\quad \\lg K^\\circ = \\dfrac{nE^\\circ}{0.05917}$',
    ],
    pitfalls: [
      '标准电极电势是强度量，绝不能乘以半反应配平系数；而吉布斯自由能变 $\\Delta_r G_m^\\circ$ 是广延量，可按计量数缩放。',
      '非标准条件下必须先算实际电极电势 $\\varphi$ 或实际电动势 $E$，不能直接拿 $\\varphi^\\circ$ 下结论。',
      '同相不同物质之间用逗号分隔，必要时在无固体导体的电极端加入 $\\ce{Pt}$ 等惰性电极。',
    ],
    calcTemplateId: 'ch4-nernst-cell',
    calcChapterId: 'ch4',
  },
  {
    id: 'demo-ch5-config',
    chapterId: 'ch5',
    stars: 5,
    badge: '第五章 · P209 第 6 题电子排布 & 四个量子数',
    title: '核外电子排布完整参考表（S / K / Cu / Mo / Cd）与量子数自测',
    problem:
      '按能量最低原理、泡利不相容原理、洪特规则写出 $16(\\mathrm{S}), 19(\\mathrm{K}), 29(\\mathrm{Cu}), 42(\\mathrm{Mo}), 48(\\mathrm{Cd})$ 的外层电子构型、未成对电子数、周期、族与区。',
    steps: [
      '填充顺序：$1s \\to 2s \\to 2p \\to 3s \\to 3p \\to 4s \\to 3d \\to 4p \\to 5s \\to 4d$。特别注意半充满/全充满特例：$\\mathrm{Cr}: [\\mathrm{Ar}]3d^5 4s^1$、$\\mathrm{Cu}: [\\mathrm{Ar}]3d^{10}4s^1$、$\\mathrm{Mo}: [\\mathrm{Kr}]4d^5 5s^1$。',
      '$16(\\mathrm{S})$：外层 $3s^2 3p^4$，未成对电子 $2$（$3p: [\\uparrow\\downarrow][\\uparrow][\\uparrow]$），第 $3$ 周期、$\\mathrm{VIA}$ 族、$p$ 区。',
      '$19(\\mathrm{K})$：外层 $4s^1$，未成对电子 $1$（$4s: [\\uparrow]$），第 $4$ 周期、$\\mathrm{IA}$ 族、$s$ 区。',
      '$29(\\mathrm{Cu})$：外层 $3d^{10}4s^1$，未成对电子 $1$，第 $4$ 周期、$\\mathrm{IB}$ 族、$ds$ 区。',
      '$42(\\mathrm{Mo})$：外层 $4d^5 5s^1$，未成对电子 $6$（$4d$ 5 个 + $5s$ 1 个），第 $5$ 周期、$\\mathrm{VIB}$ 族、$d$ 区；$48(\\mathrm{Cd})$：外层 $4d^{10}5s^2$，未成对电子 $0$，第 $5$ 周期、$\\mathrm{IIB}$ 族、$ds$ 区。',
    ],
    formulas: [
      '亚层轨道数 $= 2l + 1$，电子层轨道总数 $= n^2$，电子层最多电子数 $= 2n^2$',
      '$n = 1,2,3\\cdots$；$l = 0,1,\\dots,n-1$；$m = -l,\\dots,0,\\dots,+l$；$m_s = \\pm\\dfrac{1}{2}$',
    ],
    pitfalls: [
      '氢原子轨道能量只由 $n$ 决定；多电子原子受屏蔽与钻穿效应影响，能量由 $n$ 和 $l$ 共同决定。',
      '填充顺序与电离顺序不同：形成过渡金属阳离子时通常先失最外层 $ns$ 电子，再失 $(n-1)d$ 电子。',
      '量子数自测：$n=2, l=2$ 错误（$l$ 只能取 $0,1$）；$n=3, l=2, m=-2$ 正确；$3d$ 亚层最多容纳 $10$ 个电子。',
    ],
  },
  {
    id: 'demo-ch5-hybrid',
    chapterId: 'ch5',
    stars: 5,
    badge: '第五章 · P210 第 11 / 12 题 & P209 第 2 / 13 题',
    title: '杂化轨道、空间构型比较（$\\ce{BBr3}$ vs $\\ce{NCl3}$）与分子间作用力',
    problem:
      '(1) 按课堂基础杂化模型判定 $\\ce{SiH4}, \\ce{H2S}, \\ce{BCl3}, \\ce{BeCl2}, \\ce{PH3}$ 的杂化与构型；\n(2) 简答：为什么 $\\ce{BBr3}$ 与 $\\ce{NCl3}$ 空间构型不同？\n(3) P209 第 2 题能形成分子间氢键的物质是哪些？',
    steps: [
      '(1) P210 第 11 题（基础杂化模型）：$\\ce{SiH4}$（等性 $sp^3$，正四面体，$109.5^\\circ$）；$\\ce{H2S}$（不等性 $sp^3$，V 形）；$\\ce{BCl3}$（$sp^2$，平面三角形，$120^\\circ$）；$\\ce{BeCl2}$（$sp$，直线形，$180^\\circ$）；$\\ce{PH3}$（不等性 $sp^3$，三角锥形）。注：严格来说 $\\ce{H2S}$、$\\ce{PH3}$ 实际成键并非典型 $sp^3$，考试按老师课堂模型作答。',
      '(2) P210 第 12 题：$\\ce{BBr3}$ 中心 $\\mathrm{B}$ 采用 $sp^2$ 杂化，形成 $3$ 个 $\\sigma$ 键、无孤电子对，呈平面三角形；$\\ce{NCl3}$ 中心 $\\mathrm{N}$ 按基础模型采用不等性 $sp^3$ 杂化，形成 $3$ 个 $\\sigma$ 键、保留 $1$ 对孤电子对，因孤对对成键电子对的排斥更大，呈三角锥形。',
      '(3) P209 第 2 题氢键选项：$\\ce{HCl}$(A)、$\\ce{HF}$(B)、$\\ce{CH4}$(C)、$\\ce{HCOOH}$(D)、$\\ce{H3BO3}$(E) 中，含与 $\\mathrm{F, O, N}$ 相连的 $\\mathrm{H}$ 且有孤对受体的为 B、D、E。',
      '(4) P210 第 13 题主要分子间作用力：$\\ce{H2}, \\ce{SiH4}, \\ce{CCl4}$ 仅色散力；$\\ce{HCHO}$ 有色散力、取向力、诱导力；$\\ce{CH3COOH}$ 有色散力、取向力、诱导力与氢键。',
    ],
    formulas: [
      '$sp$（直线形，$180^\\circ$）｜ $sp^2$（平面三角形，$120^\\circ$）｜ 等性 $sp^3$（正四面体，$109.5^\\circ$）',
      '不等性 $sp^3$：$\\ce{NH3}$ 三角锥形（约 $107^\\circ$），$\\ce{H2O}$ V 形（$104.5^\\circ$）',
    ],
    pitfalls: [
      '$\\ce{NH3}$ 的约 $107^\\circ$ 和 $\\ce{H2O}$ 的 $104.5^\\circ$ 是各自实际键角，不能直接套给所有同类构型。',
      '简答杂化题标准三步：先定中心原子 → 再数成键电子域与孤电子对 → 最后写杂化类型、构型及代表键角。',
    ],
  },
];

export const SHORT_ANSWER_TEMPLATES = [
  {
    id: 'sa-1',
    stars: 5,
    chapterId: 'ch3',
    category: '稀溶液依数性与实际应用',
    question: '简述稀溶液依数性的四项变化规律，并解释为什么食盐和冰的混合物可作冷冻剂、汽车冷却液为什么要加入乙二醇？',
    answer:
      '加入非挥发性溶质后，稀溶液发生蒸气压降低、沸点升高、凝固点降低，同温下渗透压增大，且主要取决于有效溶质粒子浓度而非溶质种类。食盐溶于冰表面的水后使溶液凝固点降低，冰继续融化并大量吸热，从而使冰盐混合物显著降温；汽车冷却液中加入乙二醇既能降低凝固点防止冬季结冰，又能升高沸点防止夏季开锅。',
    points: [
      '答出四项变化（蒸气压降、沸点升、凝固点降、渗透压增）及粒子数本质',
      '食盐降凝固点 + 冰继续融化吸热降温',
      '乙二醇同时起到防冻（降凝固点）和提高沸点的作用',
    ],
  },
  {
    id: 'sa-2',
    stars: 5,
    chapterId: 'ch2',
    category: '化学反应速率与平衡',
    question: '增大反应物浓度、升高温度与加入催化剂分别如何影响化学反应速率、活化分子分数、速率常数 $k$ 与平衡常数 $K^\\circ$？',
    answer:
      '增大反应物浓度、升温及加入催化剂通常都能加快反应速率：增大浓度提高单位体积活化分子数（活化分子百分数不变），$k$、$K^\\circ$ 均不变；升温提高活化分子百分数，$k$ 增大，且 $K^\\circ$ 随温度改变（升温使吸热方向更有利）；催化剂提供活化能更低的反应途径，同等程度加快正逆反应速率，改变 $k$ 但既不改变 $K^\\circ$，也不改变化学平衡位置。',
    points: [
      '浓度：增大单位体积活化分子数，活化分子百分数、$k$、$K^\\circ$ 不变',
      '温度：提高活化分子百分数，$k$ 增大，$K^\\circ$ 改变且吸热方向有利',
      '催化剂：降低活化能、同等加快正逆反应，改 $k$ 不改 $K^\\circ$ 与平衡位置',
    ],
  },
  {
    id: 'sa-3',
    stars: 5,
    chapterId: 'ch4',
    category: '原电池与氧化还原反应',
    question: '简述原电池正负极反应类型、外电路电子流向、盐桥的作用，以及如何利用电极电势判断氧化还原性强弱与反应方向。',
    answer:
      '原电池中电极电势较低的一极为负极，失电子发生氧化反应；电极电势较高的一极为正极，得电子发生还原反应。电子经外电路由负极流向正极；盐桥在内电路中传递离子以沟通回路并维持两半电池溶液电中性。电极电势越高的电对，其氧化态氧化性越强；电极电势越低，其还原态还原性越强。实际条件下当电动势 $E > 0$（即 $\\varphi_+ > \\varphi_-$）时，所写反应正向自发。',
    points: [
      '负极氧化失电子、正极还原得电子；外电路电子由负流向正',
      '盐桥传递离子、沟通内电路并维持电中性',
      '电势高→氧化态氧化性强；实际 $E > 0$ 反应正向自发',
    ],
  },
  {
    id: 'sa-4',
    stars: 5,
    chapterId: 'ch5',
    category: '杂化轨道与分子空间构型',
    question: '试用杂化轨道理论解释为什么 $\\ce{BBr3}$ 呈平面三角形，而 $\\ce{NCl3}$ 呈三角锥形？',
    answer:
      '$\\ce{BBr3}$ 的中心原子 $\\mathrm{B}$ 周围有 $3$ 个成键电子域、无孤电子对，采用 $sp^2$ 杂化形成 $3$ 个等价 $\\sigma$ 键，空间构型为平面三角形（键角 $120^\\circ$）。$\\ce{NCl3}$ 的中心原子 $\\mathrm{N}$ 周围有 $3$ 个成键电子域和 $1$ 对孤电子对，按课堂基础模型采用不等性 $sp^3$ 杂化形成 $3$ 个 $\\sigma$ 键并保留 $1$ 对孤电子对；由于孤电子对对成键电子对有较强排斥作用，分子呈三角锥形。',
    points: [
      '$\\ce{BBr3}$：中心 $\\mathrm{B}$ 为 $sp^2$ 杂化，3 个 $\\sigma$ 键无孤对 → 平面三角形',
      '$\\ce{NCl3}$：中心 $\\mathrm{N}$ 为不等性 $sp^3$ 杂化，3 个 $\\sigma$ 键 + 1 对孤对 → 三角锥形',
      '指出孤电子对对成键电子对的排斥作用',
    ],
  },
];

export const HIGH_FREQ_TF = [
  {
    id: 'hftf-1',
    chapterId: 'ch1',
    statement: '热 $Q$ 和功 $W$ 都是系统的状态函数。',
    isTrue: false,
    explain: '错误。热 $Q$ 和功 $W$ 与具体过程途径有关，属于途径函数；$T, p, V, U, H, S, G$ 才是状态函数。',
  },
  {
    id: 'hftf-2',
    chapterId: 'ch2',
    statement: '任何温度下，稳定单质的标准摩尔熵 $S_m^\\circ$ 都等于 $0$。',
    isTrue: false,
    explain: '错误。按热力学第三定律，纯物质完美晶体在绝对零度（$0\\ \\mathrm{K}$）时熵才为 $0$；$298.15\\ \\mathrm{K}$ 单质标准摩尔熵通常大于 $0$。',
  },
  {
    id: 'hftf-3',
    chapterId: 'ch1',
    statement: '凡是有气体参与的化学反应，等压反应热 $Q_p$ 必不等于等容反应热 $Q_V$。',
    isTrue: false,
    explain: '错误。由 $\\Delta_r H_m - \\Delta_r U_m = \\Delta\\nu_g RT$，当气态物质化学计量数变化 $\\Delta\\nu_g = 0$ 时（如 $\\ce{H2(g) + I2(g) -> 2HI(g)}$），$Q_p$ 与 $Q_V$ 近似相等。',
  },
  {
    id: 'hftf-4',
    chapterId: 'ch2',
    statement: '$\\Delta_r G_m^\\circ > 0$ 意味着该反应在任何条件下都不能正向自发进行。',
    isTrue: false,
    explain: '错误。$\\Delta_r G_m^\\circ > 0$ 只代表标准状态下不自发；非标准态须看 $\\Delta_r G_m = \\Delta_r G_m^\\circ + RT\\ln Q$，若 $Q$ 足够小仍可能正向自发。',
  },
  {
    id: 'hftf-5',
    chapterId: 'ch2',
    statement: '加入正催化剂可以降低反应活化能，同时使化学平衡常数 $K^\\circ$ 增大。',
    isTrue: false,
    explain: '错误。温度不变时平衡常数 $K^\\circ$ 不变；催化剂同等加快正逆反应速率，既不改变 $K^\\circ$ 也不改变平衡位置。',
  },
  {
    id: 'hftf-6',
    chapterId: 'ch3',
    statement: '在一元弱酸溶液中加入含有其共轭碱的强电解质，通常会降低弱酸的解离度。',
    isTrue: true,
    explain: '正确。这是典型的同离子效应，共轭碱浓度增大促使解离平衡逆向移动，显著抑制弱酸解离。',
  },
  {
    id: 'hftf-7',
    chapterId: 'ch4',
    statement: '原电池工作时，负极发生还原反应，正极发生氧化反应。',
    isTrue: false,
    explain: '错误。原电池负极失电子发生氧化反应，正极得电子发生还原反应（口诀：负氧正还）。',
  },
  {
    id: 'hftf-8',
    chapterId: 'ch4',
    statement: '将电极半反应的化学计量系数全部翻倍，该电对的标准电极电势 $\\varphi^\\circ$ 也随之翻倍。',
    isTrue: false,
    explain: '错误。电极电势是强度量而非广延量，不随半反应配平系数缩放（但 $\\Delta_r G_m^\\circ$ 会随系数翻倍）。',
  },
  {
    id: 'hftf-9',
    chapterId: 'ch5',
    statement: '量子数组合 $n = 3, l = 3$ 是合理存在的原子轨道状态。',
    isTrue: false,
    explain: '错误。角量子数必须满足 $0 \\le l \\le n - 1$，当 $n = 3$ 时 $l$ 只能取 $0, 1, 2$。',
  },
  {
    id: 'hftf-10',
    chapterId: 'ch5',
    statement: '$3p$ 亚层最多可以容纳 $6$ 个电子。',
    isTrue: true,
    explain: '正确。$p$ 亚层 $l = 1$，轨道数为 $2l + 1 = 3$（$p_x, p_y, p_z$），每个轨道最多容纳 $2$ 个自旋相反电子，共 $6$ 个。',
  },
];

export const LOW_PRIORITY_TOPICS = [
  { topic: '阿伦尼乌斯公式复杂计算', chapter: '第二章', note: '了解即可（记住 $k = Ae^{-E_a/(RT)}$ 定性意义即可）' },
  { topic: '稀溶液依数性复杂计算', chapter: '第三章', note: '重点理解实际应用与粒子数排序，不做繁琐计算' },
  { topic: '难溶电解质沉淀平衡（$K_{sp}$）', chapter: '第三章', note: '按课堂录音理解为未讲，列为非重点/了解即可' },
  { topic: '复杂非一级反应动力学', chapter: '第二章', note: '不作为期末重点' },
  { topic: '薛定谔方程数学推导', chapter: '第五章', note: '不作为期末重点，掌握四个量子数与结论即可' },
  { topic: '波函数角度分布数学推导', chapter: '第五章', note: '此前教材划去，了解轨道形状即可' },
  { topic: '第六章及以后内容', chapter: '超范围', note: '不在本次期末考试范围（仅考第 1–5 章）' },
];
