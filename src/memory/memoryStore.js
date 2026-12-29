import { getMemoryCardStatus, scheduleFSRS } from './fsrs';

export const MEMORY_STORAGE_KEY = 'putonghuaxue_fsrs_memory_v1';
export const TOTAL_CONCEPT_RECALL_CARDS = 80; // 77 张概念卡共 80 道主动回忆题
const DAILY_NEW_CAP = 12;

export const DEFAULT_CUSTOM_MEMORY_CONFIG = {
  chapterIds: [], // [] 表示全部章节
  sectionIds: [], // [] 表示所选章节下的全部小节
  scope: 'all', // 'all' | 'wrong' | 'unremembered'
  order: 'random', // 'random' | 'sequential'
  count: 10, // 10 | 20 | 'all'
};

export function normalizeCustomConfig(raw) {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_CUSTOM_MEMORY_CONFIG };
  const scope = ['all', 'wrong', 'unremembered'].includes(raw.scope) ? raw.scope : 'all';
  const order = raw.order === 'sequential' ? 'sequential' : 'random';
  const count = raw.count === 20 || raw.count === 'all' ? raw.count : 10;
  return {
    chapterIds: Array.isArray(raw.chapterIds) ? raw.chapterIds.filter((x) => typeof x === 'string') : [],
    sectionIds: Array.isArray(raw.sectionIds) ? raw.sectionIds.filter((x) => typeof x === 'string') : [],
    scope,
    order,
    count,
  };
}

export function getLocalDateKey(now = Date.now()) {
  const d = new Date(now);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getYesterdayKey(now = Date.now()) {
  return getLocalDateKey(now - 24 * 60 * 60 * 1000);
}

export function createDefaultMemoryState() {
  return {
    records: {}, // { [cardId]: FSRSRecord } 仅用于今日 FSRS 调度
    wrongCards: {}, // { [cardId]: { cardId, kind:'wrong', chapterId, chapterTitle, sectionId, exerciseId, question, answer, mnemonic, addedAt } }
    studyCards: {}, // { [cardId]: { cardId, kind:'glossary'|'symbol'|'note', chapterId, chapterTitle, sectionId, question, answer, mnemonic, source, addedAt } }
    customConfig: { ...DEFAULT_CUSTOM_MEMORY_CONFIG }, // 自选记忆筛选配置（自动留存）
    customRatings: {}, // { [cardId]: { lastRating: 1|2|3, updatedAt: number } } 与 FSRS 队列完全隔离
    streak: {
      count: 0,
      lastActiveDate: null,
      activeDates: [],
    },
    reviewedTodayDate: null,
    reviewedTodayCount: 0,
    dailyNewBonus: 0,
  };
}

export function loadMemoryState() {
  const base = createDefaultMemoryState();
  try {
    const raw = localStorage.getItem(MEMORY_STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return base;
    return {
      ...base,
      ...parsed,
      records: parsed.records && typeof parsed.records === 'object' ? parsed.records : {},
      wrongCards: parsed.wrongCards && typeof parsed.wrongCards === 'object' ? parsed.wrongCards : {},
      studyCards: parsed.studyCards && typeof parsed.studyCards === 'object' ? parsed.studyCards : {},
      customConfig: normalizeCustomConfig(parsed.customConfig),
      customRatings: parsed.customRatings && typeof parsed.customRatings === 'object' ? parsed.customRatings : {},
      streak: parsed.streak && typeof parsed.streak === 'object' ? { ...base.streak, ...parsed.streak } : base.streak,
    };
  } catch {
    return base;
  }
}

export function saveMemoryState(memState) {
  try {
    localStorage.setItem(MEMORY_STORAGE_KEY, JSON.stringify(memState));
  } catch {
    // ignore quota
  }
}

export function clearMemoryState() {
  try {
    localStorage.removeItem(MEMORY_STORAGE_KEY);
  } catch {
    // ignore
  }
}

/**
 * 计算当前有效的连续学习天数（若上次学习不是今天也不是昨天则归 0）
 */
export function getActiveStreakDays(memState, now = Date.now()) {
  const st = memState?.streak;
  if (!st || !st.lastActiveDate || !st.count) return 0;
  const today = getLocalDateKey(now);
  const yesterday = getYesterdayKey(now);
  if (st.lastActiveDate === today || st.lastActiveDate === yesterday) {
    return st.count;
  }
  return 0;
}

/**
 * 记录一次 FSRS 评分，自动更新卡片调度、今日计数和连续学习天数
 */
export function applyMemoryReview(memState, cardId, rating, now = Date.now()) {
  const prevRec = memState.records?.[cardId] || null;
  const nextRec = scheduleFSRS(prevRec, rating, now);
  const today = getLocalDateKey(now);
  const yesterday = getYesterdayKey(now);

  const prevStreak = memState.streak || { count: 0, lastActiveDate: null, activeDates: [] };
  let nextCount = prevStreak.count || 0;
  if (prevStreak.lastActiveDate === today) {
    nextCount = Math.max(1, nextCount);
  } else if (prevStreak.lastActiveDate === yesterday) {
    nextCount = nextCount + 1;
  } else {
    nextCount = 1;
  }
  const activeDates = prevStreak.activeDates?.includes(today)
    ? prevStreak.activeDates
    : [...(prevStreak.activeDates || []).slice(-60), today];

  const reviewedTodayCount =
    memState.reviewedTodayDate === today ? (memState.reviewedTodayCount || 0) + 1 : 1;

  const next = {
    ...memState,
    records: {
      ...(memState.records || {}),
      [cardId]: nextRec,
    },
    streak: {
      count: nextCount,
      lastActiveDate: today,
      activeDates,
    },
    reviewedTodayDate: today,
    reviewedTodayCount,
  };
  saveMemoryState(next);
  return next;
}

/**
 * 错题自动进入记忆队列（若该错题尚未加入，立即标记为到期可复习；若之前记住但又做错，重置回今日到期）
 */
export function enqueueWrongCard(memState, cardPayload, now = Date.now()) {
  if (!cardPayload || !cardPayload.cardId) return memState;
  const cid = cardPayload.cardId;
  const existing = memState.wrongCards?.[cid];
  const prevRec = memState.records?.[cid];
  // 已经存在且当前已经到期，则不重复写入
  if (existing && prevRec && prevRec.dueAt <= now) {
    return memState;
  }
  const nextRec = prevRec
    ? { ...prevRec, state: 'learning', dueAt: now, intervalDays: 1, lapses: (prevRec.lapses || 0) + 1 }
    : {
        state: 'learning',
        stability: 0.6,
        difficulty: 6.5,
        reps: 1,
        lapses: 1,
        intervalDays: 1,
        lastReviewedAt: null,
        dueAt: now,
      };
  const next = {
    ...memState,
    wrongCards: {
      ...(memState.wrongCards || {}),
      [cid]: {
        ...cardPayload,
        kind: 'wrong',
        addedAt: existing?.addedAt || now,
      },
    },
    records: {
      ...(memState.records || {}),
      [cid]: nextRec,
    },
  };
  saveMemoryState(next);
  return next;
}

/**
 * 将名词解释、符号档案或知识点加入 FSRS 记忆队列（立即可复习，支持移除与自动持久化）
 */
export function enqueueStudyCard(memState, cardPayload, now = Date.now()) {
  if (!cardPayload || !cardPayload.cardId) return memState;
  const cid = cardPayload.cardId;
  const existing = memState.studyCards?.[cid];
  const prevRec = memState.records?.[cid];
  const nextRec = prevRec
    ? { ...prevRec, dueAt: Math.min(prevRec.dueAt || now, now) }
    : {
        state: 'learning',
        stability: 0.8,
        difficulty: 5.5,
        reps: 0,
        lapses: 0,
        intervalDays: 1,
        lastReviewedAt: null,
        dueAt: now,
      };
  const next = {
    ...memState,
    studyCards: {
      ...(memState.studyCards || {}),
      [cid]: {
        ...cardPayload,
        kind: cardPayload.kind || 'glossary',
        addedAt: existing?.addedAt || now,
      },
    },
    records: {
      ...(memState.records || {}),
      [cid]: nextRec,
    },
  };
  saveMemoryState(next);
  return next;
}

export function removeStudyCard(memState, cardId) {
  if (!cardId || !memState?.studyCards?.[cardId]) return memState;
  const nextStudy = { ...(memState.studyCards || {}) };
  delete nextStudy[cardId];
  const nextRecords = { ...(memState.records || {}) };
  delete nextRecords[cardId];
  const next = {
    ...memState,
    studyCards: nextStudy,
    records: nextRecords,
  };
  saveMemoryState(next);
  return next;
}

/**
 * 概念卡「练这道」做完返回标记已掌握时，正向同步记忆记录
 */
export function markConceptCardPracticed(memState, conceptId, now = Date.now()) {
  const primaryCardId = `${conceptId}_r1`;
  const prevRec = memState.records?.[primaryCardId];
  if (prevRec && getMemoryCardStatus(prevRec, now) === 'mastered') {
    return memState;
  }
  return applyMemoryReview(memState, primaryCardId, 3, now);
}

/**
 * 轻量首页摘要：无需加载 77 张概念卡正文即可秒算今日待复习、已掌握与连续天数
 */
export function getMemorySummary(memState, totalConceptCards = TOTAL_CONCEPT_RECALL_CARDS, now = Date.now()) {
  const records = memState?.records || {};
  const wrongMap = memState?.wrongCards || {};
  const studyMap = memState?.studyCards || {};
  const wrongIds = Object.keys(wrongMap);
  const studyIds = Object.keys(studyMap);
  const today = getLocalDateKey(now);
  const reviewedToday = memState?.reviewedTodayDate === today ? memState.reviewedTodayCount || 0 : 0;

  let dueCount = 0;
  let masteredCount = 0;
  let learningCount = 0;
  let seenConceptCount = 0;

  Object.entries(records).forEach(([cid, rec]) => {
    if (!wrongMap[cid] && !studyMap[cid]) seenConceptCount += 1;
    const st = getMemoryCardStatus(rec, now);
    if (st === 'due') dueCount += 1;
    else if (st === 'mastered') masteredCount += 1;
    else if (st === 'learning') learningCount += 1;
  });

  // 未被记录的错题与自选加入的名词/符号卡也计入到期
  wrongIds.forEach((wid) => {
    if (!records[wid]) dueCount += 1;
  });
  studyIds.forEach((sid) => {
    if (!records[sid]) dueCount += 1;
  });

  const unseenNewCount = Math.max(0, totalConceptCards - seenConceptCount);
  const dailyNewBudget = Math.max(0, DAILY_NEW_CAP + (memState?.dailyNewBonus || 0) - reviewedToday);
  const todayNewCount = Math.min(unseenNewCount, dailyNewBudget);
  const todayQueueCount = dueCount + todayNewCount;

  return {
    dueCount,
    todayNewCount,
    todayQueueCount,
    masteredCount,
    learningCount,
    unseenNewCount,
    wrongQueueCount: wrongIds.length,
    studyQueueCount: studyIds.length,
    reviewedToday,
    streakDays: getActiveStreakDays(memState, now),
    totalCards: totalConceptCards + wrongIds.length + studyIds.length,
  };
}

export function buildTodayReviewQueue(memState, conceptCards, now = Date.now()) {
  const records = memState?.records || {};
  const wrongList = Object.values(memState?.wrongCards || {});
  const studyList = Object.values(memState?.studyCards || {});
  const allCards = [...wrongList, ...studyList, ...conceptCards];

  const dueWrong = [];
  const dueStudy = [];
  const dueConcept = [];
  const newCards = [];

  allCards.forEach((card) => {
    const rec = records[card.cardId];
    const status = getMemoryCardStatus(rec, now);
    if (card.kind === 'wrong') {
      if (status === 'due' || status === 'new') {
        dueWrong.push({ ...card, record: rec || null, status: 'due' });
      }
    } else if (card.kind === 'glossary' || card.kind === 'symbol' || card.kind === 'note') {
      if (status === 'due' || status === 'new') {
        dueStudy.push({ ...card, record: rec || null, status: 'due' });
      }
    } else if (status === 'due') {
      dueConcept.push({ ...card, record: rec, status });
    } else if (status === 'new') {
      newCards.push({ ...card, record: null, status: 'new' });
    }
  });

  // 按最久到期优先排序
  dueWrong.sort((a, b) => (a.record?.dueAt || 0) - (b.record?.dueAt || 0));
  dueStudy.sort((a, b) => (a.record?.dueAt || 0) - (b.record?.dueAt || 0));
  dueConcept.sort((a, b) => (a.record?.dueAt || 0) - (b.record?.dueAt || 0));

  const today = getLocalDateKey(now);
  const reviewedToday = memState?.reviewedTodayDate === today ? memState.reviewedTodayCount || 0 : 0;
  const newLimit = Math.max(0, DAILY_NEW_CAP + (memState?.dailyNewBonus || 0) - reviewedToday);

  return [...dueWrong, ...dueStudy, ...dueConcept, ...newCards.slice(0, newLimit)];
}

/**
 * 自动留存自选记忆配置（章节/小节/范围/顺序/数量）
 */
export function updateCustomMemoryConfig(memState, patchOrUpdater) {
  const prevCfg = normalizeCustomConfig(memState?.customConfig);
  const rawNext =
    typeof patchOrUpdater === 'function' ? patchOrUpdater(prevCfg) : { ...prevCfg, ...patchOrUpdater };
  const next = {
    ...memState,
    customConfig: normalizeCustomConfig(rawNext),
  };
  saveMemoryState(next);
  return next;
}

/**
 * 自选记忆自评（仅记录 customRatings 与连续学习天数，绝不修改 FSRS records 与今日复习队列）
 */
export function applyCustomMemoryRating(memState, cardId, rating, now = Date.now()) {
  const today = getLocalDateKey(now);
  const yesterday = getYesterdayKey(now);
  const prevStreak = memState?.streak || { count: 0, lastActiveDate: null, activeDates: [] };
  let nextCount = prevStreak.count || 0;
  if (prevStreak.lastActiveDate === today) {
    nextCount = Math.max(1, nextCount);
  } else if (prevStreak.lastActiveDate === yesterday) {
    nextCount = nextCount + 1;
  } else {
    nextCount = 1;
  }
  const activeDates = prevStreak.activeDates?.includes(today)
    ? prevStreak.activeDates
    : [...(prevStreak.activeDates || []).slice(-60), today];

  const next = {
    ...memState,
    customRatings: {
      ...(memState?.customRatings || {}),
      [cardId]: { lastRating: rating, updatedAt: now },
    },
    streak: {
      count: nextCount,
      lastActiveDate: today,
      activeDates,
    },
  };
  saveMemoryState(next);
  return next;
}

/**
 * 判断卡片是否属于「没记住的（忘了/模糊）」
 * 综合 FSRS 评分与自选记忆评分，取最近一次自评；兼容无 lastRating 的旧记录
 */
export function isCardUnremembered(memState, cardId) {
  const fsrsRec = memState?.records?.[cardId];
  const customRec = memState?.customRatings?.[cardId];

  const fsrsTime = fsrsRec?.lastReviewedAt || 0;
  const customTime = customRec?.updatedAt || 0;

  if (customRec && customTime >= fsrsTime) {
    return customRec.lastRating === 1 || customRec.lastRating === 2;
  }
  if (fsrsRec) {
    if (fsrsRec.lastRating === 1 || fsrsRec.lastRating === 2) return true;
    if (fsrsRec.lastRating === 3) return false;
    // 兼容旧版未记录 lastRating 的 FSRS 历史数据
    if ((fsrsRec.lapses || 0) > 0 || fsrsRec.state === 'learning') return true;
  }
  return false;
}

/**
 * 汇总自选记忆可用卡片池（根据 scope / chapterIds / sectionIds 过滤）
 */
export function filterCustomMemoryCards(memState, conceptCards, config) {
  const cfg = normalizeCustomConfig(config);
  const wrongList = Object.values(memState?.wrongCards || {});
  const studyList = Object.values(memState?.studyCards || {});
  const allCards = [...wrongList, ...studyList, ...conceptCards];
  const chSet = cfg.chapterIds.length ? new Set(cfg.chapterIds) : null;
  const secSet = cfg.sectionIds.length ? new Set(cfg.sectionIds) : null;

  return allCards.filter((card) => {
    if (cfg.scope === 'wrong' && card.kind !== 'wrong') return false;
    if (cfg.scope === 'unremembered' && !isCardUnremembered(memState, card.cardId)) return false;
    if (chSet && !chSet.has(card.chapterId)) return false;
    if (secSet && !secSet.has(card.sectionId)) return false;
    return true;
  });
}

/**
 * 按顺序或随机抽选生成本次自选记忆牌堆
 */
export function drawCustomMemoryDeck(pool, config) {
  const cfg = normalizeCustomConfig(config);
  const list = [...pool];
  if (cfg.order === 'random') {
    for (let i = list.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = list[i];
      list[i] = list[j];
      list[j] = tmp;
    }
  }
  if (cfg.count === 'all') return list;
  const limit = Math.max(1, Number(cfg.count) || 10);
  return list.slice(0, limit);
}
