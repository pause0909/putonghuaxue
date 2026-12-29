/**
 * 游戏化正反馈与成就徽章持久化引擎（全部自动留存 localStorage）
 * - 10 级化学主题等级体系 + XP 经验条
 * - 每日目标 + 连续打卡天数
 * - 实时连击（x2/x3/.../x5/x10 称号）、复仇成功徽章、24 个化学成就徽章
 */

export const GAME_STORAGE_KEY = 'pt_gamification_v1';

export const CHEM_LEVELS = [
  { level: 1, title: '炼金学徒', minXp: 0, badge: 'Lv.1' },
  { level: 2, title: '试剂新秀', minXp: 120, badge: 'Lv.2' },
  { level: 3, title: '滴定能手', minXp: 300, badge: 'Lv.3' },
  { level: 4, title: '平衡掌控者', minXp: 560, badge: 'Lv.4' },
  { level: 5, title: '热力学学者', minXp: 900, badge: 'Lv.5' },
  { level: 6, title: '缓冲大师', minXp: 1350, badge: 'Lv.6' },
  { level: 7, title: '电化学专家', minXp: 1900, badge: 'Lv.7' },
  { level: 8, title: '量子筑梦师', minXp: 2600, badge: 'Lv.8' },
  { level: 9, title: '化学院士', minXp: 3500, badge: 'Lv.9' },
  { level: 10, title: '诺贝尔候补', minXp: 4600, badge: 'Lv.10' },
];

export const ACHIEVEMENTS = [
  { id: 'first-blood', name: '初试锋芒', desc: '首次答对 1 道化学题', icon: 'Sparkles', tier: 'bronze' },
  { id: 'combo-5', name: '五连暴击', desc: '练习模式连续答对 5 题', icon: 'Flame', tier: 'silver' },
  { id: 'combo-10', name: '十连超神', desc: '练习模式连续答对 10 题', icon: 'Zap', tier: 'gold' },
  { id: 'combo-20', name: '零活化能', desc: '练习模式连续答对 20 题', icon: 'Crown', tier: 'legend' },
  { id: 'revenge-1', name: '复仇成功', desc: '曾经答错的题目再次挑战答对', icon: 'Swords', tier: 'silver' },
  { id: 'revenge-5', name: '错题终结者', desc: '累计完成 5 次复仇成功', icon: 'ShieldCheck', tier: 'gold' },
  { id: 'q-30', name: '渐入佳境', desc: '累计答对 30 道题目', icon: 'CheckCircle2', tier: 'bronze' },
  { id: 'q-100', name: '百题斩', desc: '累计答对 100 道题目', icon: 'Award', tier: 'silver' },
  { id: 'q-250', name: '题海领航员', desc: '累计答对 250 道题目', icon: 'Trophy', tier: 'gold' },
  { id: 'master-ch1', name: '热化学先锋', desc: '第一章累计答对 12 题', icon: 'Flame', tier: 'silver' },
  { id: 'master-ch2', name: '平衡掌控大师', desc: '第二章累计答对 18 题', icon: 'Scale', tier: 'gold' },
  { id: 'master-ch3', name: '缓冲溶液大师', desc: '第三章累计答对 18 题', icon: 'FlaskConical', tier: 'gold' },
  { id: 'master-ch4', name: '电化学大师', desc: '第四章累计答对 18 题', icon: 'BatteryCharging', tier: 'gold' },
  { id: 'master-ch5', name: '量子数大师', desc: '第五章累计答对 18 题', icon: 'Atom', tier: 'gold' },
  { id: 'mustdo-half', name: '必做过半', desc: '考试导航必做清单完成 50%', icon: 'ListChecks', tier: 'silver' },
  { id: 'mustdo-all', name: '必做全通关', desc: '考试导航必做清单 100% 勾选完成', icon: 'Medal', tier: 'legend' },
  { id: 'daily-goal', name: '今日达标', desc: '完成单日学习经验目标（150 XP）', icon: 'Target', tier: 'bronze' },
  { id: 'streak-3', name: '三日连签', desc: '连续学习打卡 3 天', icon: 'CalendarCheck', tier: 'silver' },
  { id: 'streak-7', name: '七日坚持', desc: '连续学习打卡 7 天', icon: 'CalendarCheck', tier: 'gold' },
  { id: 'exam-first', name: '初入考场', desc: '完成第 1 套完整模拟考试', icon: 'FileCheck2', tier: 'bronze' },
  { id: 'exam-60', name: '首战及格', desc: '模拟考试总分达到 60 分及以上', icon: 'BadgeCheck', tier: 'bronze' },
  { id: 'exam-80', name: '稳健优良', desc: '模拟考试总分达到 80 分及以上', icon: 'Star', tier: 'silver' },
  { id: 'exam-90', name: '学霸登顶', desc: '模拟考试总分达到 90 分及以上', icon: 'Crown', tier: 'gold' },
  { id: 'exam-100', name: '首套满分', desc: '模拟考试斩获 100 分满分', icon: 'Trophy', tier: 'legend' },
  { id: 'exam-calc-full', name: '计算题全对', desc: '模拟考试三道计算大题拿下满分 30/30', icon: 'Calculator', tier: 'legend' },
  { id: 'exam-all5', name: '五卷大满贯', desc: '完成全部 5 套普通化学模拟卷', icon: 'Gem', tier: 'legend' },
];

export const ENCOURAGEMENTS = [
  '错题是最值钱的提分点，已自动记进错题本！',
  '现在错一次，考场上就少踩一次坑！',
  '看一眼核心解析，下次就是你的「复仇成功」！',
  '没关系，把这道题记进 FSRS 队列，三天后一定稳过！',
  '每揪出一个易错点，离 90+ 又近了一步！',
];

function todayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function diffDays(a, b) {
  if (!a || !b) return 999;
  const ta = new Date(`${a}T00:00:00`).getTime();
  const tb = new Date(`${b}T00:00:00`).getTime();
  return Math.round((tb - ta) / 86400000);
}

export function createDefaultGameState() {
  return {
    xp: 0,
    dailyGoalXp: 150,
    dailyXp: 0,
    dailyDate: todayStr(),
    streakDays: 0,
    lastActiveDate: null,
    combo: 0,
    maxCombo: 0,
    totalAnswered: 0,
    totalCorrect: 0,
    revengeCount: 0,
    everWrongIds: {},
    revengeDoneIds: {},
    chapterCorrect: { ch1: 0, ch2: 0, ch3: 0, ch4: 0, ch5: 0 },
    unlockedAchievements: {}, // { [id]: timestamp }
    examHistory: [], // [{ paperId, score, calcScore, submittedAt, delta }]
  };
}

export function loadGameState() {
  const base = createDefaultGameState();
  try {
    const raw = localStorage.getItem(GAME_STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return base;
    const today = todayStr();
    const sameDay = parsed.dailyDate === today;
    return {
      ...base,
      ...parsed,
      dailyDate: today,
      dailyXp: sameDay ? Number(parsed.dailyXp || 0) : 0,
      chapterCorrect: { ...base.chapterCorrect, ...(parsed.chapterCorrect || {}) },
      everWrongIds: parsed.everWrongIds && typeof parsed.everWrongIds === 'object' ? parsed.everWrongIds : {},
      revengeDoneIds: parsed.revengeDoneIds && typeof parsed.revengeDoneIds === 'object' ? parsed.revengeDoneIds : {},
      unlockedAchievements:
        parsed.unlockedAchievements && typeof parsed.unlockedAchievements === 'object'
          ? parsed.unlockedAchievements
          : {},
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
    };
  } catch {
    return base;
  }
}

export function saveGameState(state) {
  try {
    localStorage.setItem(GAME_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

export function clearGameState() {
  try {
    localStorage.removeItem(GAME_STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function getLevelInfo(xp = 0) {
  let cur = CHEM_LEVELS[0];
  let next = CHEM_LEVELS[1] || null;
  for (let i = 0; i < CHEM_LEVELS.length; i += 1) {
    if (xp >= CHEM_LEVELS[i].minXp) {
      cur = CHEM_LEVELS[i];
      next = CHEM_LEVELS[i + 1] || null;
    }
  }
  if (!next) {
    return {
      ...cur,
      xp,
      nextXp: cur.minXp,
      progress: 1,
      xpToNext: 0,
    };
  }
  const span = Math.max(1, next.minXp - cur.minXp);
  return {
    ...cur,
    xp,
    nextTitle: next.title,
    nextXp: next.minXp,
    progress: Math.min(1, Math.max(0, (xp - cur.minXp) / span)),
    xpToNext: Math.max(0, next.minXp - xp),
  };
}

function touchStreak(state) {
  const today = todayStr();
  let streakDays = state.streakDays || 0;
  if (state.lastActiveDate !== today) {
    const gap = diffDays(state.lastActiveDate, today);
    streakDays = gap === 1 ? streakDays + 1 : 1;
  }
  return {
    ...state,
    dailyDate: today,
    dailyXp: state.dailyDate === today ? state.dailyXp || 0 : 0,
    lastActiveDate: today,
    streakDays,
  };
}

function evaluateAchievements(nextState, extra = {}) {
  const now = Date.now();
  const unlocked = { ...(nextState.unlockedAchievements || {}) };
  const newlyUnlocked = [];

  const grant = (id) => {
    if (!unlocked[id]) {
      unlocked[id] = now;
      const meta = ACHIEVEMENTS.find((a) => a.id === id);
      if (meta) newlyUnlocked.push(meta);
    }
  };

  if (nextState.totalCorrect >= 1) grant('first-blood');
  if (nextState.maxCombo >= 5) grant('combo-5');
  if (nextState.maxCombo >= 10) grant('combo-10');
  if (nextState.maxCombo >= 20) grant('combo-20');
  if (nextState.revengeCount >= 1) grant('revenge-1');
  if (nextState.revengeCount >= 5) grant('revenge-5');
  if (nextState.totalCorrect >= 30) grant('q-30');
  if (nextState.totalCorrect >= 100) grant('q-100');
  if (nextState.totalCorrect >= 250) grant('q-250');

  const ch = nextState.chapterCorrect || {};
  if ((ch.ch1 || 0) >= 12) grant('master-ch1');
  if ((ch.ch2 || 0) >= 18) grant('master-ch2');
  if ((ch.ch3 || 0) >= 18) grant('master-ch3');
  if ((ch.ch4 || 0) >= 18) grant('master-ch4');
  if ((ch.ch5 || 0) >= 18) grant('master-ch5');

  if (nextState.dailyXp >= (nextState.dailyGoalXp || 150)) grant('daily-goal');
  if (nextState.streakDays >= 3) grant('streak-3');
  if (nextState.streakDays >= 7) grant('streak-7');

  if (extra.mustDoPercent >= 50) grant('mustdo-half');
  if (extra.mustDoPercent >= 100) grant('mustdo-all');

  if (extra.exam) {
    grant('exam-first');
    if (extra.exam.score >= 60) grant('exam-60');
    if (extra.exam.score >= 80) grant('exam-80');
    if (extra.exam.score >= 90) grant('exam-90');
    if (extra.exam.score >= 100) grant('exam-100');
    if (extra.exam.calcScore >= 30) grant('exam-calc-full');
    const uniquePapers = new Set((nextState.examHistory || []).map((e) => e.paperId));
    if (uniquePapers.size >= 5) grant('exam-all5');
  }

  return {
    state: { ...nextState, unlockedAchievements: unlocked },
    newlyUnlocked,
  };
}

/**
 * 练习模式答题结算：返回 { nextState, feedback }
 */
export function applyPracticeAnswer(prevState, { questionId, chapterId, isCorrect, isWrongReview = false }) {
  let base = touchStreak(prevState);
  const qKey = String(questionId || '');
  const everWrong = { ...(base.everWrongIds || {}) };
  const revengeDone = { ...(base.revengeDoneIds || {}) };
  const chCorrect = { ...(base.chapterCorrect || {}) };

  let xpGained = 0;
  let nextCombo = base.combo || 0;
  let maxCombo = base.maxCombo || 0;
  let isRevenge = false;
  let milestoneTitle = null;
  let encourageText = '';

  if (isCorrect) {
    nextCombo += 1;
    maxCombo = Math.max(maxCombo, nextCombo);
    const comboBonus = nextCombo >= 10 ? 12 : nextCombo >= 5 ? 8 : nextCombo >= 3 ? 5 : nextCombo >= 2 ? 2 : 0;
    xpGained = 10 + comboBonus;

    if ((qKey && everWrong[qKey] && !revengeDone[qKey]) || isWrongReview) {
      isRevenge = true;
      xpGained += 15;
      if (qKey) revengeDone[qKey] = true;
    }

    if (chapterId && Object.prototype.hasOwnProperty.call(chCorrect, chapterId)) {
      chCorrect[chapterId] = (chCorrect[chapterId] || 0) + 1;
    }

    if (nextCombo === 5) milestoneTitle = '五连暴击 · 反应速率飙升！';
    else if (nextCombo === 10) milestoneTitle = '十连超神 · 零活化能催化态！';
    else if (nextCombo > 10 && nextCombo % 10 === 0) milestoneTitle = `${nextCombo} 连击 · 学神降临！`;
  } else {
    nextCombo = 0;
    if (qKey) everWrong[qKey] = true;
    encourageText = ENCOURAGEMENTS[Math.floor(Math.random() * ENCOURAGEMENTS.length)];
  }

  const prevLevel = getLevelInfo(base.xp).level;
  const rawNext = {
    ...base,
    xp: (base.xp || 0) + xpGained,
    dailyXp: (base.dailyXp || 0) + xpGained,
    combo: nextCombo,
    maxCombo,
    totalAnswered: (base.totalAnswered || 0) + 1,
    totalCorrect: (base.totalCorrect || 0) + (isCorrect ? 1 : 0),
    revengeCount: (base.revengeCount || 0) + (isRevenge ? 1 : 0),
    everWrongIds: everWrong,
    revengeDoneIds: revengeDone,
    chapterCorrect: chCorrect,
  };

  const { state: finalState, newlyUnlocked } = evaluateAchievements(rawNext);
  const newLevelInfo = getLevelInfo(finalState.xp);

  return {
    nextState: finalState,
    feedback: {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      isCorrect,
      xpGained,
      combo: nextCombo,
      isRevenge,
      milestoneTitle,
      encourageText,
      leveledUp: newLevelInfo.level > prevLevel ? newLevelInfo : null,
      newlyUnlocked,
    },
  };
}

/**
 * 必做清单勾选 XP & 成就
 */
export function applyMustDoProgress(prevState, { checked, percent }) {
  let base = touchStreak(prevState);
  const xpGained = checked ? 15 : 0;
  const rawNext = {
    ...base,
    xp: (base.xp || 0) + xpGained,
    dailyXp: (base.dailyXp || 0) + xpGained,
  };
  const { state: finalState, newlyUnlocked } = evaluateAchievements(rawNext, {
    mustDoPercent: percent,
  });
  return {
    nextState: finalState,
    xpGained,
    newlyUnlocked,
  };
}

/**
 * 模拟考试成绩结算：自动对比上一套进步分、发 XP、解锁考试成就
 */
export function applyMockExamResult(prevState, { paperId, paperTitle, score, calcScore, chapterScores }) {
  let base = touchStreak(prevState);
  const history = [...(base.examHistory || [])];
  const prevRecord = history.length > 0 ? history[history.length - 1] : null;
  const delta = prevRecord ? Math.round((score - prevRecord.score) * 10) / 10 : null;
  const xpGained = Math.max(30, Math.round(score * 1.5));

  history.push({
    paperId,
    paperTitle,
    score,
    calcScore,
    chapterScores,
    delta,
    submittedAt: Date.now(),
  });

  const rawNext = {
    ...base,
    xp: (base.xp || 0) + xpGained,
    dailyXp: (base.dailyXp || 0) + xpGained,
    examHistory: history.slice(-30),
  };

  const { state: finalState, newlyUnlocked } = evaluateAchievements(rawNext, {
    exam: { paperId, score, calcScore },
  });

  return {
    nextState: finalState,
    delta,
    xpGained,
    newlyUnlocked,
  };
}
