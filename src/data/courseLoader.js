import courseSummary from './courseSummary.json';

const chapterImporters = {
  ch1: () => import('./chapters/ch1.json'),
  ch2: () => import('./chapters/ch2.json'),
  ch3: () => import('./chapters/ch3.json'),
  ch4: () => import('./chapters/ch4.json'),
  ch5: () => import('./chapters/ch5.json'),
};

const chapterCache = new Map();
let allPromise = null;

export { courseSummary };

export function getCachedChapter(chapterId) {
  return chapterCache.get(chapterId) || null;
}

export async function loadChapter(chapterId) {
  const id = chapterImporters[chapterId] ? chapterId : 'ch1';
  if (chapterCache.has(id)) return chapterCache.get(id);
  const mod = await chapterImporters[id]();
  const data = mod.default || mod;
  chapterCache.set(id, data);
  return data;
}

export async function loadAllChapters() {
  if (!allPromise) {
    allPromise = Promise.all(courseSummary.map((c) => loadChapter(c.id)));
  }
  return allPromise;
}
