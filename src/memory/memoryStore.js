import { getMemoryCardStatus, scheduleFSRS } from './fsrs';

export const MEMORY_STORAGE_KEY = 'putonghuaxue_fsrs_memory_v1';
export const TOTAL_CONCEPT_RECALL_CARDS = 80; // 77 张概念卡共 80 道主动回忆题
const DAILY_NEW_CAP = 12;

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
    records: {}, // { [cardId]: FSRSRecord }
    wrongCards: {}, // { [cardId]: { cardId, kind:'wrong', chapterId, chapterTitle, sectionId, exerciseId, question, answer, mnemonic, addedAt } }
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
  const wrongIds = Object.keys(wrongMap);
  const today = getLocalDateKey(now);
  const reviewedToday = memState?.reviewedTodayDate === today ? memState.reviewedTodayCount || 0 : 0;

  let dueCount = 0;
  let masteredCount = 0;
  let learningCount = 0;
  let seenConceptCount = 0;

  Object.entries(records).forEach(([cid, rec]) => {
    if (!wrongMap[cid]) seenConceptCount += 1;
    const st = getMemoryCardStatus(rec, now);
    if (st === 'due') dueCount += 1;
    else if (st === 'mastered') masteredCount += 1;
    else if (st === 'learning') learningCount += 1;
  });

  // 未被记录的错题也计入到期
  wrongIds.forEach((wid) => {
    if (!records[wid]) dueCount += 1;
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
    reviewedToday,
    streakDays: getActiveStreakDays(memState, now),
    totalCards: totalConceptCards + wrongIds.length,
  };
}

export function buildTodayReviewQueue(memState, conceptCards, now = Date.now()) {
  const records = memState?.records || {};
  const wrongList = Object.values(memState?.wrongCards || {});
  const allCards = [...wrongList, ...conceptCards];

  const dueWrong = [];
  const dueConcept = [];
  const newCards = [];

  allCards.forEach((card) => {
    const rec = records[card.cardId];
    const status = getMemoryCardStatus(rec, now);
    if (card.kind === 'wrong') {
      if (status === 'due' || status === 'new') {
        dueWrong.push({ ...card, record: rec || null, status: 'due' });
      }
    } else if (status === 'due') {
      dueConcept.push({ ...card, record: rec, status });
    } else if (status === 'new') {
      newCards.push({ ...card, record: null, status: 'new' });
    }
  });

  // 按最久到期优先排序
  dueWrong.sort((a, b) => (a.record?.dueAt || 0) - (b.record?.dueAt || 0));
  dueConcept.sort((a, b) => (a.record?.dueAt || 0) - (b.record?.dueAt || 0));

  const today = getLocalDateKey(now);
  const reviewedToday = memState?.reviewedTodayDate === today ? memState.reviewedTodayCount || 0 : 0;
  const newLimit = Math.max(0, DAILY_NEW_CAP + (memState?.dailyNewBonus || 0) - reviewedToday);

  return [...dueWrong, ...dueConcept, ...newCards.slice(0, newLimit)];
}
