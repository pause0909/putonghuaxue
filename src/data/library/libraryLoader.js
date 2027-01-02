/**
 * 无机化学资料库分章按需懒加载入口（< 1.8 KB 轻量元数据，正文 JSON 均按章动态 import）
 */

export const LIBRARY_CHAPTERS = [
  { id: 'ch1', num: 1, short: '第1章 热化学', title: '第 1 章 · 热化学与气体基础' },
  { id: 'ch2', num: 2, short: '第2章 平衡与动力学', title: '第 2 章 · 化学平衡与动力学' },
  { id: 'ch3', num: 3, short: '第3章 溶液与酸碱', title: '第 3 章 · 溶液、酸碱与沉淀' },
  { id: 'ch4', num: 4, short: '第4章 电化学', title: '第 4 章 · 氧化还原与电化学' },
  { id: 'ch5', num: 5, short: '第5章 物质结构', title: '第 5 章 · 原子与分子结构' },
];

export const LIBRARY_META = {
  "totalQuestions": 510,
  "questionsByChapter": {
    "ch1": 52,
    "ch2": 95,
    "ch3": 141,
    "ch4": 66,
    "ch5": 156
  },
  "questionsByType": {
    "single": 231,
    "multi": 24,
    "tf": 71,
    "fill": 128,
    "calc": 56
  },
  "uncertainQuestions": 2,
  "totalPdfNotes": 69,
  "totalNotesMerged": 119,
  "notesByChapter": {
    "ch1": 12,
    "ch2": 13,
    "ch3": 15,
    "ch4": 12,
    "ch5": 17
  },
  "totalMethods": 24,
  "methodsByChapter": {
    "ch1": 4,
    "ch2": 5,
    "ch3": 5,
    "ch4": 5,
    "ch5": 5
  },
  "totalGlossary": 125,
  "glossaryByChapter": {
    "ch1": 20,
    "ch2": 24,
    "ch3": 25,
    "ch4": 12,
    "ch5": 44
  },
  "totalSymbols": "315+"
};

const questionImporters = {
  ch1: () => import('./questions-ch1.json'),
  ch2: () => import('./questions-ch2.json'),
  ch3: () => import('./questions-ch3.json'),
  ch4: () => import('./questions-ch4.json'),
  ch5: () => import('./questions-ch5.json'),
};

const noteImporters = {
  ch1: () => import('./notes-ch1.json'),
  ch2: () => import('./notes-ch2.json'),
  ch3: () => import('./notes-ch3.json'),
  ch4: () => import('./notes-ch4.json'),
  ch5: () => import('./notes-ch5.json'),
};

const methodImporters = {
  ch1: () => import('./methods-ch1.json'),
  ch2: () => import('./methods-ch2.json'),
  ch3: () => import('./methods-ch3.json'),
  ch4: () => import('./methods-ch4.json'),
  ch5: () => import('./methods-ch5.json'),
};

const qCache = new Map();
const nCache = new Map();
const mCache = new Map();
let allQPromise = null;
let glossaryPromise = null;

export async function loadLibraryQuestions(chapterId) {
  const id = questionImporters[chapterId] ? chapterId : 'ch1';
  if (qCache.has(id)) return qCache.get(id);
  const mod = await questionImporters[id]();
  const data = mod.default || mod;
  qCache.set(id, data);
  return data;
}

export async function loadAllLibraryQuestions() {
  if (!allQPromise) {
    allQPromise = Promise.all(LIBRARY_CHAPTERS.map((c) => loadLibraryQuestions(c.id))).then((arr) =>
      arr.flat()
    );
  }
  return allQPromise;
}

export async function loadLibraryNotes(chapterId) {
  const id = noteImporters[chapterId] ? chapterId : 'ch1';
  if (nCache.has(id)) return nCache.get(id);
  const mod = await noteImporters[id]();
  const data = mod.default || mod;
  nCache.set(id, data);
  return data;
}

export async function loadChapterMethods(chapterId) {
  const id = methodImporters[chapterId] ? chapterId : 'ch1';
  if (mCache.has(id)) return mCache.get(id);
  const mod = await methodImporters[id]();
  const data = mod.default || mod;
  mCache.set(id, data);
  return data;
}

export async function loadGlossaryData() {
  if (!glossaryPromise) {
    glossaryPromise = import('./glossary.json').then((m) => m.default || m);
  }
  return glossaryPromise;
}
