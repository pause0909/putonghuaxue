export const STORAGE_KEY = 'gen_chem_7e_ch1_5_state_v1';

export function createDefaultState(chapters) {
  return {
    chapterId: chapters[0] ? chapters[0].id : 'ch1',
    stage: 'toc',
    sidebarAllChapters: false,
    activeExampleIdx: {},
    activeVariantIdx: {},
    exampleProgress: {},
    tocDone: {},
    mastery: {},
    drafts: {},
    subAnswers: {},
    filterStatus: 'all',
    filterSection: 'all',
    searchQuery: '',
    selectedExerciseId: null,
  };
}

export function loadInitialState(chapters) {
  const base = createDefaultState(chapters);
  let state = base;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        state = { ...base, ...parsed };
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
    }
    if (['toc', 'examples', 'exercises'].includes(parts[1])) {
      state.stage = parts[1];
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
  return ex.variants.some((v, idx) => isExampleVariantDone(state, ex.id, idx, v.steps.length));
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
