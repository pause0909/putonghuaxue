/**
 * Free Spaced Repetition Scheduler (FSRS v4.5 simplified core)
 * 三档自评映射：
 *  - rating = 1 ("忘了" / Again)：记忆遗忘，重置稳定度，间隔 1 天（明天重现，且当轮可重练）
 *  - rating = 2 ("模糊" / Hard)：回忆吃力，保守增长，间隔缩短
 *  - rating = 3 ("记住" / Good)：清晰回忆，FSRS 稳定度阶梯拉长（1天 → 3天 → 7天 → 15天 → 30+天）
 */

export const DAY_MS = 24 * 60 * 60 * 1000;

// FSRS-4.5 standard default weights (subset used for D, S, R updates)
const W = {
  initS: { 1: 0.4, 2: 1.0, 3: 1.0 },
  initD: { 1: 7.2, 2: 5.8, 3: 4.5 },
  factor: 19 / 81,
  decay: -0.5,
  targetR: 0.9,
};

export function createInitialRecord(now = Date.now()) {
  return {
    state: 'new', // 'new' | 'learning' | 'review'
    stability: 0,
    difficulty: 5.0,
    reps: 0,
    lapses: 0,
    intervalDays: 0,
    dueAt: now,
    lastReviewedAt: null,
  };
}

export function computeRetrievability(stability, elapsedDays) {
  if (!stability || stability <= 0) return 0;
  return Math.pow(1 + (W.factor * Math.max(0, elapsedDays)) / stability, W.decay);
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

/**
 * 计算下一次复习调度记录（纯函数，无副作用）
 * @param {object|null} prevRecord
 * @param {1|2|3} rating 1=忘了, 2=模糊, 3=记住
 * @param {number} now 当前时间戳 ms
 */
export function scheduleFSRS(prevRecord, rating, now = Date.now()) {
  const prev = prevRecord && prevRecord.reps > 0 ? prevRecord : createInitialRecord(now);
  const isFirst = !prevRecord || prev.reps === 0;

  let nextD = prev.difficulty;
  let nextS = prev.stability;
  let nextInterval = 1;
  let nextState = 'learning';
  let lapses = prev.lapses || 0;
  const reps = (prev.reps || 0) + 1;

  if (rating === 1) {
    // 忘了 (Again): 重置间隔，明天重现
    lapses += 1;
    nextD = clamp(isFirst ? W.initD[1] : prev.difficulty + 1.15, 1, 10);
    nextS = 0.6;
    nextInterval = 1;
    nextState = 'learning';
  } else if (rating === 2) {
    // 模糊 (Hard): 轻微增加难度，保守拉长间隔
    nextD = clamp(isFirst ? W.initD[2] : prev.difficulty + 0.35, 1, 10);
    if (isFirst) {
      nextS = 1.0;
      nextInterval = 1;
    } else {
      const prevInt = Math.max(1, prev.intervalDays || 1);
      nextS = Math.max(1.2, prev.stability * 1.25);
      nextInterval = Math.max(1, Math.round(prevInt * 1.35));
    }
    nextState = nextInterval >= 3 ? 'review' : 'learning';
  } else {
    // 记住 (Good): 阶梯拉长 1天 → 3天 → 7天 → 15天 → ...
    nextD = clamp(isFirst ? W.initD[3] : prev.difficulty - 0.35, 1, 10);
    if (isFirst) {
      nextS = 1.0;
      nextInterval = 1;
      nextState = 'learning';
    } else {
      const elapsedDays = prev.lastReviewedAt
        ? Math.max(0, (now - prev.lastReviewedAt) / DAY_MS)
        : prev.intervalDays || 1;
      const R = computeRetrievability(Math.max(1, prev.stability), elapsedDays);
      const dFactor = Math.max(1.25, (11 - nextD) * 0.24);
      const recallBoost = 1 + dFactor * Math.exp(0.35 * (1 - R));
      const baseInt = Math.max(1, prev.intervalDays || 1);

      if (baseInt <= 1) {
        nextInterval = 3;
        nextS = 3.0;
      } else if (baseInt <= 3) {
        nextInterval = 7;
        nextS = 7.0;
      } else if (baseInt <= 7) {
        nextInterval = 15;
        nextS = 15.0;
      } else {
        nextS = Math.max(baseInt * 1.9, prev.stability * recallBoost);
        nextInterval = Math.min(180, Math.max(baseInt + 8, Math.round(nextS)));
      }
      nextState = 'review';
    }
  }

  return {
    state: nextState,
    stability: Number(nextS.toFixed(2)),
    difficulty: Number(nextD.toFixed(2)),
    reps,
    lapses,
    intervalDays: nextInterval,
    lastRating: rating,
    lastReviewedAt: now,
    dueAt: now + nextInterval * DAY_MS,
  };
}

/**
 * 返回前端展示的 4 态：'new' | 'learning' | 'due' | 'mastered'
 */
export function getMemoryCardStatus(record, now = Date.now()) {
  if (!record || !record.reps) return 'new';
  if (record.dueAt <= now) return 'due';
  if (record.intervalDays >= 7 && record.state === 'review') return 'mastered';
  return 'learning';
}

export function previewFSRSIntervals(record, now = Date.now()) {
  return {
    1: scheduleFSRS(record, 1, now).intervalDays,
    2: scheduleFSRS(record, 2, now).intervalDays,
    3: scheduleFSRS(record, 3, now).intervalDays,
  };
}

export function formatIntervalLabel(days) {
  if (days <= 1) return '1 天后（明天）';
  return `${days} 天后`;
}
