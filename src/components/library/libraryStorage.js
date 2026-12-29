/**
 * 无机化学资料库本地持久化（全自动 localStorage 留存，刷新不丢）
 */

export const LIBRARY_STORAGE_KEY = 'putonghuaxue_inorg_library_v1';

export function createDefaultLibraryState() {
  return {
    activeTab: 'bank', // 'bank' | 'notes' | 'glossary' | 'teacher' | 'symbols'
    bankFilter: {
      chapterIds: [], // [] 表示全五章
      types: [], // [] 表示全题型
      difficulties: [], // [] 表示全难度
      count: 15, // 10 | 15 | 25 | 'all'
      order: 'random', // 'random' | 'sequential'
    },
    // { [qId]: { chosen, isCorrect, wrongCount, rightStreak, inWrongBook, updatedAt } }
    bankRecords: {},
    notesChapter: 'ch1',
    notesIdxByCh: { ch1: 0, ch2: 0, ch3: 0, ch4: 0, ch5: 0 },
    notesMastered: {}, // { [cardId]: true }
    glossaryChapter: 'all',
    glossaryRecallMode: false,
    glossaryMastered: {}, // { [termId]: true }
  };
}

export function loadLibraryState() {
  const base = createDefaultLibraryState();
  try {
    const raw = localStorage.getItem(LIBRARY_STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return base;
    const validTabs = new Set(['bank', 'notes', 'glossary', 'teacher', 'symbols']);
    return {
      ...base,
      ...parsed,
      activeTab: validTabs.has(parsed.activeTab) ? parsed.activeTab : 'bank',
      bankFilter:
        parsed.bankFilter && typeof parsed.bankFilter === 'object'
          ? {
              ...base.bankFilter,
              ...parsed.bankFilter,
              chapterIds: Array.isArray(parsed.bankFilter.chapterIds)
                ? parsed.bankFilter.chapterIds
                : [],
              types: Array.isArray(parsed.bankFilter.types) ? parsed.bankFilter.types : [],
              difficulties: Array.isArray(parsed.bankFilter.difficulties)
                ? parsed.bankFilter.difficulties
                : [],
            }
          : base.bankFilter,
      bankRecords:
        parsed.bankRecords && typeof parsed.bankRecords === 'object' ? parsed.bankRecords : {},
      notesIdxByCh:
        parsed.notesIdxByCh && typeof parsed.notesIdxByCh === 'object'
          ? { ...base.notesIdxByCh, ...parsed.notesIdxByCh }
          : base.notesIdxByCh,
      notesMastered:
        parsed.notesMastered && typeof parsed.notesMastered === 'object'
          ? parsed.notesMastered
          : {},
      glossaryMastered:
        parsed.glossaryMastered && typeof parsed.glossaryMastered === 'object'
          ? parsed.glossaryMastered
          : {},
    };
  } catch {
    return base;
  }
}

export function saveLibraryState(next) {
  try {
    localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore quota errors
  }
}

export function clearLibraryState() {
  try {
    localStorage.removeItem(LIBRARY_STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function getLibraryBankStats(libState) {
  const recs = Object.values(libState?.bankRecords || {});
  const totalAttempted = recs.length;
  const correctCount = recs.filter((r) => r.isCorrect).length;
  const wrongBookCount = recs.filter((r) => r.inWrongBook).length;
  const accuracy = totalAttempted ? Math.round((correctCount / totalAttempted) * 100) : 0;
  return { totalAttempted, correctCount, wrongBookCount, accuracy };
}
