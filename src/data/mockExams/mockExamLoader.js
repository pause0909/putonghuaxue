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
  },
  {
    "id": "paper-dynamic",
    "num": 6,
    "title": "智能题库随机卷 · 含 2026 雨课堂真题",
    "subtitle": "从全站 510 题库（自动纳入第 3/4 章 2026 雨课堂新题，排除待核对题）按真实考纲权重动态组卷",
    "difficulty": "动态题池",
    "focus": "新整合真题优先抽入 · 每次开考重新组卷",
    "durationMin": 120,
    "minSubmitMin": 90,
    "totalScore": 100,
    "questionCount": 42,
    "isDynamic": true,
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

function shuffleArr(arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function pickPreferNew(pool, count) {
  const fresh = shuffleArr(pool.filter((q) => String(q.id || '').includes('_yk26_')));
  const rest = shuffleArr(pool.filter((q) => !String(q.id || '').includes('_yk26_')));
  return [...fresh, ...rest].slice(0, count);
}

function buildCalcRubric(q) {
  return [
    { label: '写出正确的化学方程式/核心公式并统一已知量单位（3分）', score: 3 },
    { label: '代入数值正确完成中间关键步核算（4分）', score: 4 },
    { label: '最终数值、有效数字与单位/方向结论完整准确（3分）', score: 3 },
  ];
}

export async function generateDynamicMockPaper() {
  const [{ loadAllLibraryQuestions }, basePaper] = await Promise.all([
    import('../library/libraryLoader'),
    loadMockPaper(`paper${1 + Math.floor(Math.random() * 5)}`),
  ]);
  const allLib = (await loadAllLibraryQuestions()).filter(
    (q) => !q.uncertain && q.answer && String(q.answer).trim().length > 0
  );

  // 1. 选择题 15 道（ch1:2, ch2:3, ch3:4 优先含2026新题, ch4:3, ch5:3）
  const choiceQuotas = { ch1: 2, ch2: 3, ch3: 4, ch4: 3, ch5: 3 };
  const choiceItems = [];
  for (const [ch, n] of Object.entries(choiceQuotas)) {
    const pool = allLib.filter((q) => q.chapterId === ch && q.type === 'single' && (q.options || []).length >= 4);
    pickPreferNew(pool, n).forEach((q) => {
      choiceItems.push({
        id: `dyn_c_${q.id}`,
        type: 'choice',
        score: 2,
        chapterId: q.chapterId,
        stem: q.stem,
        options: q.options,
        answer: String(q.answer).trim().toUpperCase(),
        explain: q.explain || '',
        source: q.source || '题库动态抽题',
        difficulty: q.difficulty || 'medium',
      });
    });
  }

  // 2. 判断题 10 道（ch1:1, ch2:2, ch3:3 优先含2026新题, ch4:2, ch5:2）
  const tfQuotas = { ch1: 1, ch2: 2, ch3: 3, ch4: 2, ch5: 2 };
  const tfItems = [];
  for (const [ch, n] of Object.entries(tfQuotas)) {
    const pool = allLib.filter((q) => q.chapterId === ch && q.type === 'tf');
    pickPreferNew(pool, n).forEach((q) => {
      tfItems.push({
        id: `dyn_t_${q.id}`,
        type: 'tf',
        score: 1,
        chapterId: q.chapterId,
        stem: q.stem,
        answer: String(q.answer).trim(),
        explain: q.explain || '',
        source: q.source || '题库动态抽题',
        difficulty: q.difficulty || 'basic',
      });
    });
  }

  // 3. 填空题 10 道（取自考纲基线卷中可自动精确判分的 10 道填空题）
  const baseFill = (basePaper.sections.find((s) => s.id === 'fill')?.items || []).map((q, i) => ({
    ...q,
    id: `dyn_f_${i + 1}`,
  }));

  // 4. 简答题 4 道（取自考纲基线卷带逐分 rubric 的四类核心简答题）
  const baseShort = (basePaper.sections.find((s) => s.id === 'short')?.items || []).map((q, i) => ({
    ...q,
    id: `dyn_s_${i + 1}`,
  }));

  // 5. 计算题 3 道：一二章综合（基线卷）+ 第三章酸碱缓冲（优先2026雨课堂新题）+ 第四章电化学（优先2026雨课堂新题）
  const baseCalc1 = basePaper.sections.find((s) => s.id === 'calc')?.items?.[0];
  const ch3CalcPool = allLib.filter((q) => q.chapterId === 'ch3' && q.type === 'calc');
  const ch4CalcPool = allLib.filter((q) => q.chapterId === 'ch4' && q.type === 'calc');
  const pickedCh3Calc = pickPreferNew(ch3CalcPool, 1)[0];
  const pickedCh4Calc = pickPreferNew(ch4CalcPool, 1)[0];

  const calcItems = [
    baseCalc1
      ? { ...baseCalc1, id: 'dyn_k_1' }
      : null,
    pickedCh3Calc
      ? {
          id: `dyn_k_${pickedCh3Calc.id}`,
          type: 'calc',
          score: 10,
          chapterId: 'ch3',
          stem: pickedCh3Calc.stem,
          answer: `${pickedCh3Calc.answer}\n\n${pickedCh3Calc.explain || ''}`,
          explain: pickedCh3Calc.explain || '',
          source: pickedCh3Calc.source || '题库动态抽题',
          rubric: buildCalcRubric(pickedCh3Calc),
          difficulty: pickedCh3Calc.difficulty || 'medium',
        }
      : basePaper.sections.find((s) => s.id === 'calc')?.items?.[1],
    pickedCh4Calc
      ? {
          id: `dyn_k_${pickedCh4Calc.id}`,
          type: 'calc',
          score: 10,
          chapterId: 'ch4',
          stem: pickedCh4Calc.stem,
          answer: `${pickedCh4Calc.answer}\n\n${pickedCh4Calc.explain || ''}`,
          explain: pickedCh4Calc.explain || '',
          source: pickedCh4Calc.source || '题库动态抽题',
          rubric: buildCalcRubric(pickedCh4Calc),
          difficulty: pickedCh4Calc.difficulty || 'medium',
        }
      : basePaper.sections.find((s) => s.id === 'calc')?.items?.[2],
  ].filter(Boolean);

  return {
    id: 'paper-dynamic',
    num: 6,
    title: '智能题库随机卷 · 含 2026 雨课堂真题',
    subtitle: '实时从全站 510 题库按权重动态抽题，自动纳入第 3/4 章新整合真题',
    difficulty: '动态题池',
    durationMin: 120,
    minSubmitMin: 90,
    totalScore: 100,
    chapterWeights: { ch1: 10, ch2: 25, ch3: 25, ch4: 25, ch5: 15 },
    sections: [
      { id: 'choice', title: '一、选择题', desc: '共 15 小题，每题 2 分，共 30 分（自动判分）', items: choiceItems },
      { id: 'tf', title: '二、判断题', desc: '共 10 小题，每题 1 分，共 10 分（自动判分）', items: tfItems },
      { id: 'fill', title: '三、填空题', desc: '共 10 小题，每题 1 分，共 10 分（自动判分）', items: baseFill },
      { id: 'short', title: '四、简答题', desc: '共 4 小题，每题 5 分，共 20 分（交卷后逐项自评）', items: baseShort },
      { id: 'calc', title: '五、计算题', desc: '共 3 小题，每题 10 分，共 30 分（含 2026 雨课堂真题，交卷后自评）', items: calcItems },
    ],
  };
}

export async function loadMockPaper(paperId) {
  if (paperId === 'paper-dynamic') {
    return generateDynamicMockPaper();
  }
  if (cache.has(paperId)) return cache.get(paperId);
  const fn = LOADERS[paperId];
  if (!fn) throw new Error('Unknown mock exam paper: ' + paperId);
  const mod = await fn();
  const data = mod.default || mod;
  cache.set(paperId, data);
  return data;
}
