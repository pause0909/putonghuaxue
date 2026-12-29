export const STORAGE_KEY = 'gen_chem_7e_ch1_5_state_v1';

const VALID_VIEWS = new Set([
  'home',
  'exam-guide',
  'mock-exam',
  'teacher',
  'chapter',
  'mol3d',
  'orbital3d',
  'hybrid',
  'quiz',
  'wrongbook',
  'appendix',
  'symbols',
  'library',
  'memory',
  'tools',
]);

export function createDefaultState(chapters) {
  return {
    chapterId: chapters[0] ? chapters[0].id : 'ch1',
    view: 'home',
    expandedByChapter: {},
    activeConceptBySec: {},
    sectionTab: 'notes',
    scrollByView: {},
    lastStudy: null,
    quizSession: null,
    stage: 'toc',
    sidebarAllChapters: false,
    activeExampleIdx: {},
    activeVariantIdx: {},
    exampleProgress: {},
    tocDone: {},
    conceptMastered: {},
    mastery: {},
    drafts: {},
    subAnswers: {},
    filterStatus: 'all',
    filterSection: 'all',
    searchQuery: '',
    selectedExerciseId: null,
    teacherState: {
      sector: 'all',
      sort: 'score',
      activeIdx: 0,
      mastered: {},
      tfAnswers: {},
    },
    hybridHistory: [],
  };
}

export function saveStateNow(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export function clearStoredState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function loadInitialState(chapters) {
  const base = createDefaultState(chapters);
  let state = base;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        state = {
          ...base,
          ...parsed,
          view: VALID_VIEWS.has(parsed.view) ? parsed.view : 'home',
          chapterId: chapters.some((c) => c.id === parsed.chapterId)
            ? parsed.chapterId
            : base.chapterId,
          expandedByChapter:
            parsed.expandedByChapter && typeof parsed.expandedByChapter === 'object'
              ? parsed.expandedByChapter
              : {},
          activeConceptBySec:
            parsed.activeConceptBySec && typeof parsed.activeConceptBySec === 'object'
              ? parsed.activeConceptBySec
              : {},
          conceptMastered:
            parsed.conceptMastered && typeof parsed.conceptMastered === 'object'
              ? parsed.conceptMastered
              : {},
          sectionTab: parsed.sectionTab === 'exercises' ? 'exercises' : 'notes',
          scrollByView:
            parsed.scrollByView && typeof parsed.scrollByView === 'object'
              ? parsed.scrollByView
              : {},
          lastStudy:
            parsed.lastStudy && typeof parsed.lastStudy === 'object' ? parsed.lastStudy : null,
          quizSession:
            parsed.quizSession && typeof parsed.quizSession === 'object'
              ? parsed.quizSession
              : null,
          teacherState:
            parsed.teacherState && typeof parsed.teacherState === 'object'
              ? {
                  sector: parsed.teacherState.sector || 'all',
                  sort: parsed.teacherState.sort === 'page' ? 'page' : 'score',
                  activeIdx: Number.isInteger(parsed.teacherState.activeIdx)
                    ? parsed.teacherState.activeIdx
                    : 0,
                  mastered:
                    parsed.teacherState.mastered && typeof parsed.teacherState.mastered === 'object'
                      ? parsed.teacherState.mastered
                      : {},
                  tfAnswers:
                    parsed.teacherState.tfAnswers && typeof parsed.teacherState.tfAnswers === 'object'
                      ? parsed.teacherState.tfAnswers
                      : {},
                }
              : base.teacherState,
          hybridHistory: Array.isArray(parsed.hybridHistory) ? parsed.hybridHistory.slice(0, 12) : [],
        };
      }
    }
  } catch {
    state = base;
  }

  // Apply URL hash if present (#ch1/toc or #ch2/exercises/2-5)
  if (typeof window !== 'undefined' && window.location.hash) {
    const parts = window.location.hash.replace(/^#/, '').split('/');
    if (parts[0] && chapters.some((c) => c.id === parts[0])) {
      state.chapterId = parts[0];
      state.view = 'chapter';
    }
    if (['toc', 'examples', 'exercises'].includes(parts[1])) {
      state.stage = parts[1];
      if (parts[1] === 'exercises') state.sectionTab = 'exercises';
      if (parts[1] === 'examples') {
        state.expandedByChapter = { ...state.expandedByChapter, [state.chapterId]: '__examples__' };
      }
    }
    if (parts[2]) {
      state.selectedExerciseId = parts[2];
    }
  }
  return state;
}

export function getMastery(state, exId) {
  return state.mastery?.[exId] || 'unstarted';
}

export function isExampleVariantDone(state, exId, vIdx, totalSteps) {
  const rec = state.exampleProgress?.[`${exId}_v${vIdx}`];
  if (!rec || !rec.solved) return false;
  return Object.keys(rec.solved).length >= totalSteps;
}

export function isExampleDone(state, ex) {
  if (Array.isArray(ex.variantStepCounts)) {
    return ex.variantStepCounts.some((cnt, idx) => isExampleVariantDone(state, ex.id, idx, cnt));
  }
  return (ex.variants || []).some((v, idx) => isExampleVariantDone(state, ex.id, idx, v.steps.length));
}

export function extractOptTag(opt) {
  const m = String(opt).trim().match(/^(\([a-zA-Z]\)|[+-])/);
  return m ? m[1] : String(opt).trim();
}

export function normalizeChoice(s) {
  return String(s || '')
    .trim()
    .toLowerCase()
    .replace(/[（）()]/g, '');
}
