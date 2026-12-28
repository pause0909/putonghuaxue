/**
 * 老师《无机化学复习重点》（30页）七大命题板块分值版图轻量元数据
 * - 供首屏总览页渲染紧凑分值版图条形图（体积 < 1.2KB，不含 30 页详卡正文）
 * - 排序与条形比例严格对齐老师 PDF 第 02 页《命题分值版图》及第 30 页三级优先级
 */

export const TEACHER_TOTAL_PAGES = 30;

export const TEACHER_SECTORS = [
  {
    id: 'thermo',
    name: '化学热力学',
    shortName: '热力学',
    barPercent: 100,
    tier: '一级 · 必拿分',
    tierLevel: 1,
    summary: '状态函数、自发性判据、盖斯定律与热力学数据链',
    colorKey: 'indigo',
    primaryPages: [4, 5, 6, 25],
    relatedPages: [4, 5, 6, 24, 25, 28],
    chapterId: 'ch1',
  },
  {
    id: 'electro',
    name: '电化学',
    shortName: '电化学',
    barPercent: 95,
    tier: '一级 · 必拿分',
    tierLevel: 1,
    summary: '原电池图式、能斯特方程、pH 影响与 E/ΔG/K 联算',
    colorKey: 'violet',
    primaryPages: [20, 21, 22, 23, 26],
    relatedPages: [20, 21, 22, 23, 24, 26, 29],
    chapterId: 'ch4',
  },
  {
    id: 'acid',
    name: '酸碱与缓冲',
    shortName: '酸碱缓冲',
    barPercent: 76,
    tier: '一级 · 必拿分',
    tierLevel: 1,
    summary: '共轭酸碱对、Kw 与 pH、弱电解质解离与缓冲配制',
    colorKey: 'rose',
    primaryPages: [14, 15, 16, 17, 18, 19, 27],
    relatedPages: [14, 15, 16, 17, 18, 19, 24, 27, 29],
    chapterId: 'ch3',
  },
  {
    id: 'colligative',
    name: '稀溶液依数性',
    shortName: '依数性',
    barPercent: 67,
    tier: '二级 · 稳拿分',
    tierLevel: 2,
    summary: '蒸气压下降、沸点升高、凝固点降低、渗透压与有效粒子数排序',
    colorKey: 'cyan',
    primaryPages: [11, 12, 13],
    relatedPages: [11, 12, 13, 24, 27, 29],
    chapterId: 'ch3',
  },
  {
    id: 'atom',
    name: '原子结构',
    shortName: '原子结构',
    barPercent: 52,
    tier: '三级 · 冲刺分',
    tierLevel: 3,
    summary: '四个量子数、排布三原则、能级交错与周期定位',
    colorKey: 'amber',
    primaryPages: [9],
    relatedPages: [9, 29],
    chapterId: 'ch5',
  },
  {
    id: 'kinetics',
    name: '动力学与平衡',
    shortName: '动力平衡',
    barPercent: 52,
    tier: '二级 · 稳拿分',
    tierLevel: 2,
    summary: '速率常数 k 与平衡常数 K 辨析、多重平衡与 Q/K 判向',
    colorKey: 'emerald',
    primaryPages: [7, 8],
    relatedPages: [7, 8, 28],
    chapterId: 'ch2',
  },
  {
    id: 'molecule',
    name: '分子结构',
    shortName: '分子结构',
    barPercent: 33,
    tier: '三级 · 冲刺分',
    tierLevel: 3,
    summary: '杂化轨道、等性与不等性杂化、σ/π 键与分子极性',
    colorKey: 'pink',
    primaryPages: [10],
    relatedPages: [10, 29],
    chapterId: 'ch5',
  },
];

export const TEACHER_SECTOR_MAP = Object.fromEntries(
  TEACHER_SECTORS.map((s) => [s.id, s])
);
