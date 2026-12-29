/**
 * 考试导航轻量元数据 & 全站星级/降权映射（严格对齐 chemistry_reorganized.docx）
 * 仅保留极轻量结构，可安全供总览页、章节、概念卡、老师重点、题库引用，不拖累首屏包体积。
 */

export const MUST_DO_STORAGE_KEY = 'pt_must_do_checklist_v1';

export const EXAM_SUMMARY_META = {
  scope: '第 1–5 章',
  durationMin: 120,
  minSubmitMin: 90,
  totalScore: 100,
  calculatorRequired: true,
  homeworkDue: '考试当天提交',
  mustMemorizeConstants: [
    {
      id: 'const-R',
      symbol: 'R',
      name: '摩尔气体常数',
      latex: 'R = 8.314\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}',
      plain: 'R = 8.314 J·mol⁻¹·K⁻¹',
      note: '热力学计算统一换算 kJ 与 J，老师强调考试不提供，必须背！',
    },
    {
      id: 'const-F',
      symbol: 'F',
      name: '法拉第常数',
      latex: 'F = 96485\\ \\mathrm{C\\cdot mol^{-1}}',
      plain: 'F = 96485 C·mol⁻¹',
      note: '用于 $\\Delta_r G_m^\\circ = -nFE^\\circ$ 与能斯特联算，老师强调考试不提供，必须背！',
    },
  ],
  scoreBreakdown: [
    { type: 'choice', label: '选择题', count: 15, unitScore: 2, total: 30 },
    { type: 'tf', label: '判断题', count: 10, unitScore: 1, total: 10 },
    { type: 'fill', label: '填空题', count: 10, unitScore: 1, total: 10 },
    { type: 'short', label: '简答题', count: 4, unitScore: 5, total: 20 },
    { type: 'calc', label: '计算题', count: 3, unitScore: 10, total: 30 },
  ],
  timeAllocation: [
    { chapterId: 'ch1', label: '第一章 · 热化学', percent: 10, color: '#6366f1' },
    { chapterId: 'ch2', label: '第二章 · 化学反应基本原理', percent: 25, color: '#8b5cf6' },
    { chapterId: 'ch3', label: '第三章 · 水溶液化学', percent: 25, color: '#ec4899' },
    { chapterId: 'ch4', label: '第四章 · 电化学与金属腐蚀', percent: 25, color: '#f59e0b' },
    { chapterId: 'ch5', label: '第五章 · 物质结构基础', percent: 15, color: '#10b981' },
  ],
};

/**
 * 期末复习必做清单（按章分组，与文档 P17–18 及各章教材索引一一对应）
 */
export const MUST_DO_ITEMS = [
  // 第一章
  { id: 'md-1-1', chapterId: 'ch1', ref: 'P15–17 公式及概念', title: '等压/等容反应热、标准摩尔生成焓与反应焓公式（1.16、1.17、1.19）', stars: 5, target: { view: 'chapter', chapterId: 'ch1', expandKey: '1.2', secTab: 'notes' } },
  { id: 'md-1-2', chapterId: 'ch1', ref: '章末计算作业', title: '老师布置的第一章全部热化学计算作业（盖斯定律与 $\\Delta_r H_m^\\circ$）', stars: 5, target: { view: 'chapter', chapterId: 'ch1', expandKey: '1.2', secTab: 'exercises' } },

  // 第二章
  { id: 'md-2-1', chapterId: 'ch2', ref: 'P37 例题 2.1、P37–38 例题 2.2', title: '冰融化熵变 & CaCO₃ 分解的焓变与熵变', stars: 4, target: { view: 'exam-guide', tab: 'demos', demoId: 'demo-ch2-caco3' } },
  { id: 'md-2-2', chapterId: 'ch2', ref: 'P41–42 例题 2.3', title: '吉布斯自由能综合计算（298.15 K / 1273 K 与转变温度）', stars: 5, target: { view: 'exam-guide', tab: 'demos', demoId: 'demo-ch2-caco3' } },
  { id: 'md-2-3', chapterId: 'ch2', ref: 'P42–43 例题 2.4', title: '非标准条件下 Ag₂CO₃ 分解方向（热力学等温方程）', stars: 5, target: { view: 'chapter', chapterId: 'ch2', expandKey: '2.1', secTab: 'notes' } },
  { id: 'md-2-4', chapterId: 'ch2', ref: 'P46–47 例题 2.5', title: 'C 与 CO₂ 反应的标准平衡常数 K° 计算', stars: 5, target: { view: 'chapter', chapterId: 'ch2', expandKey: '2.2', secTab: 'notes' } },
  { id: 'md-2-5', chapterId: 'ch2', ref: 'P77 第 3 题 (1)(2)', title: '合成氨升温 & C(s)+CO₂(g)⇌2CO(g) 速率与平衡影响', stars: 5, target: { view: 'chapter', chapterId: 'ch2', expandKey: '2.1', secTab: 'exercises', scrollTargetId: 'ex-card-2-3' } },
  { id: 'md-2-6', chapterId: 'ch2', ref: 'P77–79 第 6、8、11、18 题', title: '热力学、平衡与速率计算题（含 P79 第 16 题核对作业本）', stars: 5, target: { view: 'chapter', chapterId: 'ch2', expandKey: '2.1', secTab: 'exercises', scrollTargetId: 'ex-card-2-6' } },

  // 第三章
  { id: 'md-3-1', chapterId: 'ch3', ref: 'P100 例题 3.3', title: 'HAc + NaAc 同离子效应与缓冲溶液 pH 及解离度计算', stars: 5, target: { view: 'exam-guide', tab: 'demos', demoId: 'demo-ch3-buffer' } },
  { id: 'md-3-2', chapterId: 'ch3', ref: 'P117 思考题 1、4', title: '依数性实际应用（食盐冰冷冻剂、乙二醇冷却液、干燥剂）', stars: 5, target: { view: 'exam-guide', tab: 'shorts' } },
  { id: 'md-3-3', chapterId: 'ch3', ref: 'P120 第 4 题', title: '稀溶液凝固点高低比较（粒子数判据）', stars: 4, target: { view: 'chapter', chapterId: 'ch3', expandKey: '3.1', secTab: 'exercises', scrollTargetId: 'ex-card-3-4' } },
  { id: 'md-3-4', chapterId: 'ch3', ref: 'P121 第 9、11 题', title: '一元弱酸碱解离常数 & 弱碱同离子效应（NH₃/NH₄Cl）', stars: 5, target: { view: 'chapter', chapterId: 'ch3', expandKey: '3.2', secTab: 'exercises', scrollTargetId: 'ex-card-3-11' } },
  { id: 'md-3-5', chapterId: 'ch3', ref: 'P121 第 15 题', title: '弱碱加入不同量强酸后的 pH（缓冲 / 共轭酸 / 强酸过量三情形）', stars: 5, target: { view: 'chapter', chapterId: 'ch3', expandKey: '3.2', secTab: 'exercises', scrollTargetId: 'ex-card-3-15' } },
  { id: 'md-3-6', chapterId: 'ch3', ref: 'P121 第 17 题', title: '由目标 pH 反求缓冲溶液配制所需弱酸体积', stars: 5, target: { view: 'chapter', chapterId: 'ch3', expandKey: '3.2', secTab: 'exercises', scrollTargetId: 'ex-card-3-17' } },
  { id: 'md-3-7', chapterId: 'ch3', ref: '第三章雨课堂测试', title: '核对酸碱质子理论、依数性与缓冲计算雨课堂错题', stars: 4, target: { view: 'library', tab: 'bank', chapterId: 'ch3' } },

  // 第四章
  { id: 'md-4-1', chapterId: 'ch4', ref: 'P132–133 例题 4.1、4.2', title: '能斯特方程计算电极电势与含氧电对 pH 影响', stars: 5, target: { view: 'exam-guide', tab: 'demos', demoId: 'demo-ch4-nernst' } },
  { id: 'md-4-2', chapterId: 'ch4', ref: 'P135–137 例题 4.4、4.5、4.6', title: '氧化还原性强弱、反应方向判断与反应程度 K°', stars: 5, target: { view: 'chapter', chapterId: 'ch4', expandKey: '4.3', secTab: 'notes' } },
  { id: 'md-4-3', chapterId: 'ch4', ref: 'P162 第 7、8 题', title: '锡/铅原电池与 Zn/Fe 平衡常数求浓度（核对第 8 题作业本）', stars: 5, target: { view: 'chapter', chapterId: 'ch4', expandKey: '4.2', secTab: 'exercises', scrollTargetId: 'ex-card-4-7' } },
  { id: 'md-4-4', chapterId: 'ch4', ref: 'P162 第 9 题', title: '原电池电动势 E、ΔrGm 与电池图式综合计算', stars: 5, target: { view: 'chapter', chapterId: 'ch4', expandKey: '4.1', secTab: 'exercises', scrollTargetId: 'ex-card-4-9' } },
  { id: 'md-4-5', chapterId: 'ch4', ref: 'P162 第 10 题', title: 'pH 对含氧酸根电对氧化能力及反应方向的影响', stars: 5, target: { view: 'chapter', chapterId: 'ch4', expandKey: '4.3', secTab: 'exercises', scrollTargetId: 'ex-card-4-10' } },
  { id: 'md-4-6', chapterId: 'ch4', ref: 'P163 第 18 题', title: '原电池图式书写与标准平衡常数 K° 联算', stars: 5, target: { view: 'chapter', chapterId: 'ch4', expandKey: '4.1', secTab: 'exercises', scrollTargetId: 'ex-card-4-18' } },
  { id: 'md-4-7', chapterId: 'ch4', ref: '第四章雨课堂测试', title: '巩固电极电势非广延性、盐桥作用与能斯特系数', stars: 4, target: { view: 'library', tab: 'bank', chapterId: 'ch4' } },

  // 第五章
  { id: 'md-5-1', chapterId: 'ch5', ref: 'P166–167 四个量子数', title: 'n / l / m / ms 取值范围、物理意义及 2l+1、n²、2n²', stars: 5, target: { view: 'chapter', chapterId: 'ch5', expandKey: '5.1', secTab: 'notes' } },
  { id: 'md-5-2', chapterId: 'ch5', ref: 'P209 第 1–4 题', title: '量子数判断、氢键判断（B/D/E）、电子构型分区与氧化数', stars: 5, target: { view: 'chapter', chapterId: 'ch5', expandKey: '5.1', secTab: 'exercises', scrollTargetId: 'ex-card-5-1' } },
  { id: 'md-5-3', chapterId: 'ch5', ref: 'P209 第 6 题表格', title: 'S / K / Cu / Mo / Cd 核外电子排布、未成对电子与周期族区', stars: 5, target: { view: 'exam-guide', tab: 'demos', demoId: 'demo-ch5-config' } },
  { id: 'md-5-4', chapterId: 'ch5', ref: 'P210 第 11、12 题', title: 'SiH₄/H₂S/BCl₃/BeCl₂/PH₃ 杂化构型 & BBr₃ vs NCl₃ 简答', stars: 5, target: { view: 'exam-guide', tab: 'demos', demoId: 'demo-ch5-hybrid' } },
  { id: 'md-5-5', chapterId: 'ch5', ref: 'P210 第 13 题 & 雨课堂量子数测试', title: '分子间作用力类型辨析与雨课堂量子数专项巩固', stars: 4, target: { view: 'chapter', chapterId: 'ch5', expandKey: '5.6', secTab: 'exercises', scrollTargetId: 'ex-card-5-13' } },
];

export function loadMustDoDone() {
  try {
    const raw = localStorage.getItem(MUST_DO_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveMustDoDone(map) {
  try {
    localStorage.setItem(MUST_DO_STORAGE_KEY, JSON.stringify(map || {}));
  } catch {
    // ignore
  }
}

export function clearMustDoDone() {
  try {
    localStorage.removeItem(MUST_DO_STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function getMustDoStats(doneMap = {}) {
  const total = MUST_DO_ITEMS.length;
  const done = MUST_DO_ITEMS.filter((it) => Boolean(doneMap[it.id])).length;
  const byChapter = {};
  ['ch1', 'ch2', 'ch3', 'ch4', 'ch5'].forEach((cid) => {
    const list = MUST_DO_ITEMS.filter((it) => it.chapterId === cid);
    byChapter[cid] = {
      total: list.length,
      done: list.filter((it) => Boolean(doneMap[it.id])).length,
    };
  });
  return { total, done, percent: total ? Math.round((done / total) * 100) : 0, byChapter };
}

/* ---------- 全站统一重要程度星级 & 降权（了解即可/非重点）映射 ---------- */

const CONCEPT_PRIORITY_MAP = {
  // ch1
  '1.1_c0': { stars: 4, label: '简答/判断常考' },
  '1.1_c1': { stars: 4, label: '高频判断' },
  '1.1_c2': { stars: 4 },
  '1.1_c3': { stars: 3 },
  '1.2_c0': { stars: 4 },
  '1.2_c1': { stars: 4 },
  '1.2_c2': { stars: 3, ref: 'P15 公式 1.16/1.17' },
  '1.2_c3': { stars: 5, ref: 'P17 公式 1.19', label: '一二章计算核心' },
  '1.3_c0': { stars: 0, lowPriority: true, reason: '了解即可/非重点' },
  '1.3_c1': { stars: 0, lowPriority: true, reason: '了解即可/非重点' },
  '1.3_c2': { stars: 0, lowPriority: true, reason: '了解即可/非重点' },
  // ch2
  '2.1_c0': { stars: 4, ref: 'P37 公式 2.5 / 例题 2.1–2.2' },
  '2.1_c1': { stars: 5, ref: 'P40 公式 2.11 / 例题 2.3', label: '计算大题必考' },
  '2.1_c2': { stars: 5, ref: 'P42–43 例题 2.4', label: '计算大题必考' },
  '2.1_c3': { stars: 3 },
  '2.2_c0': { stars: 5, ref: 'P46–47 例题 2.5', label: '计算大题必考' },
  '2.2_c1': { stars: 5 },
  '2.2_c2': { stars: 5, ref: 'P77 第 3 题', label: '简答/计算高频' },
  '2.3_c0': { stars: 4, ref: 'P59 / P77 第 3 题' },
  '2.3_c1': { stars: 0, lowPriority: true, reason: '复杂动力学·了解即可/非重点' },
  '2.3_c2': { stars: 0, lowPriority: true, reason: '阿伦尼乌斯复杂计算·了解即可' },
  '2.3_c3': { stars: 4, ref: 'P59 催化剂' },
  '2.4_c0': { stars: 0, lowPriority: true, reason: '了解即可/非重点' },
  '2.4_c1': { stars: 0, lowPriority: true, reason: '了解即可/非重点' },
  '2.4_c2': { stars: 0, lowPriority: true, reason: '了解即可/非重点' },
  // ch3
  '3.1_c0': { stars: 5, ref: 'P117 思考题 1/4', label: '简答最高频（重应用）' },
  '3.1_c1': { stars: 4, ref: 'P120 第 4 题' },
  '3.1_c2': { stars: 0, lowPriority: true, reason: '依数性复杂计算·了解即可' },
  '3.2_c0': { stars: 5, label: '酸碱基础核心' },
  '3.2_c1': { stars: 5, ref: 'P95 公式 3.9', label: '第三章计算核心' },
  '3.2_c2': { stars: 5, ref: 'P100 例题 3.3 / 公式 3.16–3.17', label: '第三章大题核心' },
  '3.2_c3': { stars: 4, ref: 'P121 第 15 题' },
  '3.3_c0': { stars: 0, lowPriority: true, reason: '沉淀平衡·录音未讲/非重点' },
  '3.3_c1': { stars: 0, lowPriority: true, reason: '沉淀平衡·录音未讲/非重点' },
  '3.3_c2': { stars: 0, lowPriority: true, reason: '沉淀平衡·录音未讲/非重点' },
  '3.4_c0': { stars: 0, lowPriority: true, reason: '了解即可/非重点' },
  '3.4_c1': { stars: 0, lowPriority: true, reason: '了解即可/非重点' },
  '3.4_c2': { stars: 0, lowPriority: true, reason: '了解即可/非重点' },
  // ch4
  '4.1_c0': { stars: 5, ref: 'P162 第 7/9 题', label: '第四章大题必考' },
  '4.1_c1': { stars: 5, ref: 'P163 第 18 题', label: '第四章大题必考' },
  '4.1_c2': { stars: 5, ref: 'ΔrGm° = -nFE°', label: '第四章大题必考' },
  '4.2_c0': { stars: 5 },
  '4.2_c1': { stars: 5, ref: 'P132 例题 4.1–4.2', label: '能斯特核心' },
  '4.2_c2': { stars: 3 },
  '4.3_c0': { stars: 5, ref: 'P134–135 例题 4.4' },
  '4.3_c1': { stars: 5, ref: 'P136 例题 4.5 / P162 第 10 题' },
  '4.3_c2': { stars: 5, ref: 'P136–137 例题 4.6' },
  '4.4_c0': { stars: 0, lowPriority: true, reason: '了解即可/非重点' },
  '4.4_c1': { stars: 0, lowPriority: true, reason: '了解即可/非重点' },
  '4.4_c2': { stars: 0, lowPriority: true, reason: '了解即可/非重点' },
  '4.5_c0': { stars: 0, lowPriority: true, reason: '了解即可/非重点' },
  '4.5_c1': { stars: 0, lowPriority: true, reason: '了解即可/非重点' },
  '4.5_c2': { stars: 0, lowPriority: true, reason: '了解即可/非重点' },
  '4.6_c0': { stars: 0, lowPriority: true, reason: '了解即可/非重点' },
  '4.6_c1': { stars: 0, lowPriority: true, reason: '了解即可/非重点' },
  '4.6_c2': { stars: 0, lowPriority: true, reason: '了解即可/非重点' },
  // ch5
  '5.1_c0': { stars: 0, lowPriority: true, reason: '薛定谔与波函数推导·了解即可' },
  '5.1_c1': { stars: 0, lowPriority: true, reason: '角度分布推导·了解即可' },
  '5.1_c2': { stars: 5, ref: 'P166–167 / P209 第 1 题', label: '第五章必考' },
  '5.2_c0': { stars: 5, ref: '5.2.1 节多电子能级' },
  '5.2_c1': { stars: 5, ref: 'P209 第 6 题', label: '第五章必考' },
  '5.2_c2': { stars: 5, ref: '过渡金属失电子' },
  '5.2_c3': { stars: 3 },
  '5.2_c4': { stars: 0, lowPriority: true, reason: '了解即可/非重点' },
  '5.3_c0': { stars: 4 },
  '5.3_c1': { stars: 4 },
  '5.4_c0': { stars: 3 },
  '5.4_c1': { stars: 4 },
  '5.4_c2': { stars: 5, ref: 'P210 第 11–12 题', label: '第五章核心简答' },
  '5.5_c0': { stars: 3 },
  '5.5_c1': { stars: 0, lowPriority: true, reason: '了解即可/非重点' },
  '5.6_c0': { stars: 4, ref: 'P210 第 13 题' },
  '5.6_c1': { stars: 4, ref: 'P209 第 2 题' },
  '5.6_c2': { stars: 0, lowPriority: true, reason: '了解即可/非重点' },
  '5.6_c3': { stars: 0, lowPriority: true, reason: '了解即可/非重点' },
  '5.7_c0': { stars: 0, lowPriority: true, reason: '了解即可/非重点' },
  '5.7_c1': { stars: 0, lowPriority: true, reason: '了解即可/非重点' },
};

const SECTION_LOW_PRIORITY = new Set(['1.3', '2.4', '3.3', '3.4', '4.4', '4.5', '4.6', '5.7']);
const SECTION_STARS_MAP = {
  '1.1': 4, '1.2': 5, '2.1': 5, '2.2': 5, '2.3': 4,
  '3.1': 5, '3.2': 5, '4.1': 5, '4.2': 5, '4.3': 5,
  '5.1': 5, '5.2': 5, '5.3': 4, '5.4': 5, '5.5': 3, '5.6': 4,
};

const EXERCISE_STARS_MAP = {
  '1-1': 4, '1-2': 4, '1-6': 5, '1-9': 5, '1-10': 5, '1-11': 5,
  '2-1': 4, '2-2': 4, '2-3': 5, '2-6': 5, '2-8': 5, '2-11': 5, '2-16': 4, '2-18': 5,
  '3-1': 4, '3-2': 4, '3-4': 4, '3-9': 4, '3-11': 5, '3-15': 5, '3-17': 5,
  '4-1': 4, '4-2': 4, '4-7': 5, '4-8': 4, '4-9': 5, '4-10': 5, '4-18': 5,
  '5-1': 5, '5-2': 4, '5-3': 4, '5-4': 4, '5-6': 5, '5-11': 5, '5-12': 5, '5-13': 4,
};

const TEACHER_CARD_PRIORITY = {
  'tp-04': { stars: 4 },
  'tp-05': { stars: 5 },
  'tp-06': { stars: 5 },
  'tp-07': { stars: 5 },
  'tp-08': { stars: 5 },
  'tp-09': { stars: 5 },
  'tp-10': { stars: 5 },
  'tp-11': { stars: 4, note: '重应用·复杂计算了解即可' },
  'tp-12': { stars: 5, note: '重应用·复杂计算了解即可' },
  'tp-13': { stars: 4, note: '重粒子数排序' },
  'tp-14': { stars: 5 },
  'tp-15': { stars: 5 },
  'tp-16': { stars: 5 },
  'tp-17': { stars: 5 },
  'tp-18': { stars: 5 },
  'tp-19': { stars: 5 },
  'tp-20': { stars: 5 },
  'tp-21': { stars: 5 },
  'tp-22': { stars: 5 },
  'tp-23': { stars: 5 },
  'tp-24': { stars: 5 },
  'tp-25': { stars: 5 },
  'tp-26': { stars: 5 },
  'tp-27': { stars: 5 },
  'tp-28': { stars: 5 },
  'tp-29': { stars: 5 },
  'tp-30': { stars: 5 },
};

const LOW_PRIORITY_REGEX =
  /阿伦尼乌斯|Arrhenius|溶度积|K_?\{?sp\}?|沉淀平衡|沉淀转化|分步沉淀|难溶电解质|薛定谔|角度分布|径向分布|零级反应|二级反应|复杂反应速率|半衰期公式推导|渗透压复杂计算/;

export function getConceptPriority(conceptId) {
  return CONCEPT_PRIORITY_MAP[conceptId] || { stars: 3 };
}

export function getSectionPriority(secId) {
  if (SECTION_LOW_PRIORITY.has(secId)) {
    return {
      stars: 0,
      lowPriority: true,
      reason: secId === '3.3' ? '沉淀平衡·录音未讲/了解即可' : '了解即可/非重点',
    };
  }
  return { stars: SECTION_STARS_MAP[secId] || 3, lowPriority: false };
}

export function getExercisePriority(exId, sectionId) {
  if (SECTION_LOW_PRIORITY.has(sectionId)) {
    return { stars: 0, lowPriority: true, reason: '了解即可/非重点' };
  }
  const s = EXERCISE_STARS_MAP[exId];
  if (s) return { stars: s, mustDo: s >= 4, lowPriority: false };
  return { stars: 3, lowPriority: false };
}

export function getTeacherCardPriority(cardId) {
  return TEACHER_CARD_PRIORITY[cardId] || { stars: 4 };
}

export function getLibraryQuestionPriority(q) {
  const hay = `${q?.stem || ''} ${(q?.tags || []).join(' ')} ${q?.explain || ''}`;
  if (LOW_PRIORITY_REGEX.test(hay)) {
    return { stars: 0, lowPriority: true, reason: '了解即可/非重点' };
  }
  if (/缓冲|同离子|能斯特|吉布斯|转变温度|平衡常数|量子数|电子排布|杂化|原电池图式|盖斯定律/.test(hay)) {
    return { stars: 5, lowPriority: false };
  }
  if (/依数性|凝固点|沸点|氢键|分子间作用力|状态函数|焓变|熵变|催化剂|反应速率/.test(hay)) {
    return { stars: 4, lowPriority: false };
  }
  return { stars: 3, lowPriority: false };
}

export function renderStarsText(stars) {
  const n = Math.max(0, Math.min(5, Number(stars) || 0));
  return n > 0 ? '★'.repeat(n) : '';
}
