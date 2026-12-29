/**
 * 5 套完整模拟考试卷按需懒加载入口（单套动态 import，绝不进首屏包）
 */
export const MOCK_EXAM_PAPERS = [
  {
    "id": "paper1",
    "num": 1,
    "title": "模拟试卷一 · 考纲基准全真卷",
    "subtitle": "精准对标老师重整版重点：CaCO₃ 分解、例题 3.3 缓冲、Zn/Cu 能斯特与 BBr₃/NCl₃",
    "difficulty": "标准考纲",
    "focus": "必做母题与核心模型全覆盖",
    "durationMin": 120,
    "minSubmitMin": 90,
    "totalScore": 100,
    "questionCount": 42,
    "chapterWeights": {
      "ch1": 10,
      "ch2": 25,
      "ch3": 25,
      "ch4": 25,
      "ch5": 15
    }
  },
  {
    "id": "paper2",
    "num": 2,
    "title": "模拟试卷二 · 弱碱同离子与锡铅电池卷",
    "subtitle": "重点强化合成氨 ΔH/ΔU、P121 第 11 题弱碱同离子、P162 第 7 题 Sn/Pb 电池与四量子数",
    "difficulty": "标准考纲",
    "focus": "热力学内能换算 + 弱碱缓冲 + 量子数",
    "durationMin": 120,
    "minSubmitMin": 90,
    "totalScore": 100,
    "questionCount": 42,
    "chapterWeights": {
      "ch1": 10,
      "ch2": 25,
      "ch3": 25,
      "ch4": 25,
      "ch5": 15
    }
  },
  {
    "id": "paper3",
    "num": 3,
    "title": "模拟试卷三 · 酸碱三情形与惰性电极卷",
    "subtitle": "覆盖例题 2.5 C/CO₂ 平衡、P121 第 15 题弱碱加不同量强酸、Fe³⁺/I⁻ 惰性 Pt 电池与电子排布",
    "difficulty": "中高难度",
    "focus": "酸碱滴定三段法 + 惰性电极图式 + 洪特特例",
    "durationMin": 120,
    "minSubmitMin": 90,
    "totalScore": 100,
    "questionCount": 42,
    "chapterWeights": {
      "ch1": 10,
      "ch2": 25,
      "ch3": 25,
      "ch4": 25,
      "ch5": 15
    }
  },
  {
    "id": "paper4",
    "num": 4,
    "title": "模拟试卷四 · 非标判向与 pH 调控卷",
    "subtitle": "直击例题 2.4 Ag₂CO₃ 非标分解、P121 第 17 题缓冲配制反求、P162 第 10 题 MnO₄⁻ pH 临界值",
    "difficulty": "中高难度",
    "focus": "等温方程 + 缓冲配制 + 含氧电对 pH 效应",
    "durationMin": 120,
    "minSubmitMin": 90,
    "totalScore": 100,
    "questionCount": 42,
    "chapterWeights": {
      "ch1": 10,
      "ch2": 25,
      "ch3": 25,
      "ch4": 25,
      "ch5": 15
    }
  },
  {
    "id": "paper5",
    "num": 5,
    "title": "模拟试卷五 · 考前终极冲刺压轴卷",
    "subtitle": "涵盖 CH₄ 重整制氢、缓冲抗酸抗碱定量验算、P163 第 18 题 Cu/Ag 电池与氢键辨析",
    "difficulty": "冲刺压轴",
    "focus": "综合抗压演练 · 查漏补缺",
    "durationMin": 120,
    "minSubmitMin": 90,
    "totalScore": 100,
    "questionCount": 42,
    "chapterWeights": {
      "ch1": 10,
      "ch2": 25,
      "ch3": 25,
      "ch4": 25,
      "ch5": 15
    }
  }
];

const cache = new Map();

const LOADERS = {
  paper1: () => import('./paper1.json'),
  paper2: () => import('./paper2.json'),
  paper3: () => import('./paper3.json'),
  paper4: () => import('./paper4.json'),
  paper5: () => import('./paper5.json'),
};

export async function loadMockPaper(paperId) {
  if (cache.has(paperId)) return cache.get(paperId);
  const fn = LOADERS[paperId];
  if (!fn) throw new Error('Unknown mock exam paper: ' + paperId);
  const mod = await fn();
  const data = mod.default || mod;
  cache.set(paperId, data);
  return data;
}
