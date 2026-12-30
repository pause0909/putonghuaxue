/**
 * 全局学习经验 + 《斗破苍穹》十二大境界九星体系 + 防刷递减持久化引擎
 * - 100% 沿用并无损迁移旧 pt_gamification_v1（保留全部已有 xp / 成就 / 错题 / 模考记录，绝不清零）
 * - 12 大境界：斗之气(一至九段) → 斗者 → 斗师 → 大斗师 → 斗灵 → 斗王 → 斗皇 → 斗宗 → 斗尊 → 半圣 → 斗圣 → 斗帝
 * - 全局学习行为明码标价：概念卡回忆自评 / B站视频 / 老师重点掌握 / 必做清单 / 符号详情 / 计算器计算 / 模拟考 / 刷题连击 / 错题复仇 / 每日首登与连签
 * - 防刷递减：同一目标当日重复操作经验递减（100% → 40% → 0%），单次打卡类第 2 次起 0%，纯挂机不加经验
 */

export const GAME_STORAGE_KEY = 'pt_gamification_v1';

const CN_NUMS = ['一', '二', '三', '四', '五', '六', '七', '八', '九'];

/**
 * 12 大境界配置（阈值按期末复习强度精心校准）：
 * - 认真学 1 周（约 2,000–3,800 XP）→ 斗师
 * - 学完五章 + 5 套模拟卷（约 10,600–14,500 XP）→ 斗王
 * - 斗帝（138,870+ XP）需长期坚持，防刷机制下绝无法一天刷满
 */
export const DOUPO_REALMS = [
  { index: 0, id: 'douzhiqi', name: '斗之气', unit: '段', minXp: 0, stepXp: 60, color: '#64748b', accent: '#94a3b8', motto: '凝气初成，夯实基础' },
  { index: 1, id: 'douzhe', name: '斗者', unit: '星', minXp: 540, stepXp: 140, color: '#0d9488', accent: '#14b8a6', motto: '聚气化旋，步入化途' },
  { index: 2, id: 'doushi', name: '斗师', unit: '星', minXp: 1800, stepXp: 240, color: '#2563eb', accent: '#3b82f6', motto: '斗气纱衣，渐成体系' },
  { index: 3, id: 'dadoushi', name: '大斗师', unit: '星', minXp: 3960, stepXp: 320, color: '#4f46e5', accent: '#6366f1', motto: '斗气铠甲，融会贯通' },
  { index: 4, id: 'douling', name: '斗灵', unit: '星', minXp: 6840, stepXp: 420, color: '#7c3aed', accent: '#8b5cf6', motto: '凝聚固态，公式随心' },
  { index: 5, id: 'douwang', name: '斗王', unit: '星', minXp: 10620, stepXp: 600, color: '#c2410c', accent: '#ea580c', motto: '斗气化翼，五章通达' },
  { index: 6, id: 'douhuang', name: '斗皇', unit: '星', minXp: 16020, stepXp: 950, color: '#d97706', accent: '#f59e0b', motto: '调动天地，压轴稳拿' },
  { index: 7, id: 'douzong', name: '斗宗', unit: '星', minXp: 24570, stepXp: 1500, color: '#db2777', accent: '#ec4899', motto: '踏空而行，推演无碍' },
  { index: 8, id: 'douzun', name: '斗尊', unit: '星', minXp: 38070, stepXp: 2400, color: '#9333ea', accent: '#c084fc', motto: '空间之力，纵横考场' },
  { index: 9, id: 'bansheng', name: '半圣', unit: '星', minXp: 59670, stepXp: 3600, color: '#b91c1c', accent: '#ef4444', motto: '初窥圣境，炉火纯青' },
  { index: 10, id: 'dousheng', name: '斗圣', unit: '星', minXp: 92070, stepXp: 5200, color: '#b45309', accent: '#fbbf24', motto: '举手投足，化境自成' },
  { index: 11, id: 'doudi', name: '斗帝', unit: '星', minXp: 138870, stepXp: 8000, color: '#a21caf', accent: '#f472b6', motto: '万化归宗，登峰造极' },
];

// 兼容历史导入名
export const CHEM_LEVELS = DOUPO_REALMS;

/**
 * 全局学习行为经验明码标价表（同时在成就页向用户公示）
 * decay: 'standard' (100% -> 40% -> 0%) | 'once' (当日同目标仅第1次 100%，此后 0%) | 'low_once' (少量参与，当日同目标仅第1次有效)
 */
export const XP_RULES = {
  daily_login: { label: '每日首次打开', baseXp: 20, decay: 'once', dailyCap: 20, desc: '每日首次进入网站自动领取 +20 经验' },
  streak_bonus: { label: '连续打卡奖励', baseXp: 5, decay: 'once', dailyCap: 35, desc: '连续学习第 2 天起每日额外 +5×天数（封顶 +35）' },
  recall_good: { label: '概念回忆 · 记住', baseXp: 18, decay: 'standard', dailyCap: 360, desc: '概念卡/记忆页遮盖回忆自评「记住」+18 经验' },
  recall_fuzzy: { label: '概念回忆 · 模糊', baseXp: 10, decay: 'standard', dailyCap: 200, desc: '概念卡/记忆页遮盖回忆自评「模糊」+10 经验' },
  recall_forgot: { label: '概念回忆 · 忘了', baseXp: 3, decay: 'low_once', dailyCap: 45, desc: '自评「忘了」给少量参与经验 +3（当日同卡仅1次）' },
  bili_video: { label: '看完 B 站讲解', baseXp: 25, decay: 'once', dailyCap: 250, desc: '站内有效观看或完成概念卡 B 站讲解 +25 经验' },
  teacher_master: { label: '老师重点掌握', baseXp: 20, decay: 'once', dailyCap: 240, desc: '标记掌握 1 张老师重点页卡 +20 经验' },
  mustdo_check: { label: '必做清单勾选', baseXp: 15, decay: 'once', dailyCap: 225, desc: '勾选完成 1 项期末必做例题/习题 +15 经验' },
  symbol_view: { label: '符号详情查看', baseXp: 5, decay: 'once', dailyCap: 60, desc: '点击站内化学符号查阅五段详情 +5 经验（每日上限 60）' },
  calc_compute: { label: '科学计算器演算', baseXp: 8, decay: 'standard', dailyCap: 80, desc: '用悬浮计算器完成 1 次有效运算 +8 经验（每日上限 80）' },
  practice_answer: { label: '刷题答对 + 连击', baseXp: 10, decay: 'standard', dailyCap: 600, desc: '答对基础 +10，连击加成最高 +12，同题当日重复递减' },
  revenge_bonus: { label: '错题复仇成功', baseXp: 15, decay: 'once', dailyCap: 150, desc: '曾做错的题目再次挑战答对，额外 +15 经验' },
  mock_exam: { label: '模拟卷完整交卷', baseXp: 100, decay: 'standard', dailyCap: 450, desc: '完成并提交一套模拟卷，按得分发放 50~150 经验' },
};

export const ANTI_FARM_RULES = [
  '同一卡片 / 同一道题 / 同一表达式当天重复操作：第 1 次 100% 经验、第 2 次 40% 经验、第 3 次起 0 经验。',
  '必做勾选、老师重点标记掌握、符号查看、B 站观看与每日首登：同一目标当天仅第 1 次生效，取消再点不重复加分。',
  '遮盖回忆自评「忘了」仅发放少量参与经验（+3），鼓励如实自评，绝不鼓励乱点刷分。',
  '所有经验均由真实学习动作触发，页面挂机、后台停留不会产生任何经验。',
];

export const ACHIEVEMENTS = [
  // —— 原有 26 项成就全部保留（ID 不变，旧数据 100% 无损保留）——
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
  { id: 'daily-goal', name: '今日达标', desc: '完成单日学习经验目标（150 经验）', icon: 'Target', tier: 'bronze' },
  { id: 'streak-3', name: '三日连签', desc: '连续学习打卡 3 天', icon: 'CalendarCheck', tier: 'silver' },
  { id: 'streak-7', name: '七日坚持', desc: '连续学习打卡 7 天', icon: 'CalendarCheck', tier: 'gold' },
  { id: 'exam-first', name: '初入考场', desc: '完成第 1 套完整模拟考试', icon: 'FileCheck2', tier: 'bronze' },
  { id: 'exam-60', name: '首战及格', desc: '模拟考试总分达到 60 分及以上', icon: 'BadgeCheck', tier: 'bronze' },
  { id: 'exam-80', name: '稳健优良', desc: '模拟考试总分达到 80 分及以上', icon: 'Star', tier: 'silver' },
  { id: 'exam-90', name: '学霸登顶', desc: '模拟考试总分达到 90 分及以上', icon: 'Crown', tier: 'gold' },
  { id: 'exam-100', name: '首套满分', desc: '模拟考试斩获 100 分满分', icon: 'Trophy', tier: 'legend' },
  { id: 'exam-calc-full', name: '计算题全对', desc: '模拟考试三道计算大题拿下满分 30/30', icon: 'Calculator', tier: 'legend' },
  { id: 'exam-all5', name: '五卷大满贯', desc: '完成全部 5 套普通化学模拟卷', icon: 'Gem', tier: 'legend' },
  // —— 新增全局学习行为 & 斗破苍穹境界成就 ——
  { id: 'recall-10', name: '过目不忘', desc: '累计完成 10 次概念卡遮盖回忆自评', icon: 'Brain', tier: 'bronze' },
  { id: 'video-5', name: '名师入耳', desc: '累计看完 5 个概念卡 B 站讲解视频', icon: 'Tv', tier: 'silver' },
  { id: 'symbol-15', name: '符号通晓', desc: '累计查阅 15 个不同化学符号详情', icon: 'Sigma', tier: 'bronze' },
  { id: 'calc-10', name: '精算达人', desc: '累计用悬浮科学计算器完成 10 次演算', icon: 'Calculator', tier: 'bronze' },
  { id: 'teacher-10', name: '直击考点', desc: '老师重点累计标记掌握 10 页重点卡', icon: 'BookCheck', tier: 'silver' },
  { id: 'realm-douzhe', name: '聚气化旋', desc: '境界突破至「斗者」', icon: 'Sparkles', tier: 'bronze' },
  { id: 'realm-doushi', name: '斗气纱衣', desc: '境界突破至「斗师」', icon: 'Award', tier: 'silver' },
  { id: 'realm-douwang', name: '斗气化翼', desc: '境界突破至「斗王」', icon: 'Crown', tier: 'gold' },
  { id: 'realm-douhuang', name: '踏空御化', desc: '境界突破至「斗皇」及以上', icon: 'Trophy', tier: 'legend' },
  { id: 'realm-doudi', name: '万化斗帝', desc: '长期坚持修炼，登临「斗帝」巅峰', icon: 'Crown', tier: 'legend' },
];

/**
 * 与境界挂钩的可佩戴专属称号（解锁后可在成就页点击佩戴，展示在总览顶部境界条）
 */
export const REALM_TITLES = [
  { id: 'title-douzhe-start', label: '斗者·初探化境', minRealm: 1, reqAch: 'first-blood', desc: '达到斗者并完成首次答对' },
  { id: 'title-douzhe-sym', label: '斗者·符文见习', minRealm: 1, reqAch: 'symbol-15', desc: '达到斗者并查阅 15 个化学符号' },
  { id: 'title-doushi-base', label: '斗师·青莲初绽', minRealm: 2, reqAch: null, desc: '境界突破至斗师即可佩戴' },
  { id: 'title-doushi-ch1', label: '斗师·异火热力学', minRealm: 2, reqAch: 'master-ch1', desc: '达到斗师并解锁「热化学先锋」' },
  { id: 'title-doushi-ch3', label: '斗师·缓冲溶液大师', minRealm: 2, reqAch: 'master-ch3', desc: '达到斗师并解锁「缓冲溶液大师」' },
  { id: 'title-dadoushi-ch2', label: '大斗师·化学平衡宗', minRealm: 3, reqAch: 'master-ch2', desc: '达到大斗师并解锁「平衡掌控大师」' },
  { id: 'title-douling-ch4', label: '斗灵·雷霆电化学', minRealm: 4, reqAch: 'master-ch4', desc: '达到斗灵并解锁「电化学大师」' },
  { id: 'title-douwang-ch5', label: '斗王·量子化翼', minRealm: 5, reqAch: 'master-ch5', desc: '达到斗王并解锁「量子数大师」' },
  { id: 'title-douwang-exam', label: '斗王·五卷试炼尊', minRealm: 5, reqAch: 'exam-all5', desc: '达到斗王并完成五卷大满贯' },
  { id: 'title-douhuang-must', label: '斗皇·丹塔首席', minRealm: 6, reqAch: 'mustdo-all', desc: '达到斗皇并必做清单 100% 通关' },
  { id: 'title-douzong-calc', label: '斗宗·精密推演者', minRealm: 7, reqAch: 'exam-calc-full', desc: '达到斗宗并达成模拟考计算题满分' },
  { id: 'title-doudi-peak', label: '斗帝·万化归一', minRealm: 11, reqAch: null, desc: '登临斗帝至高境界专属称号' },
];

export const ENCOURAGEMENTS = [
  '错题是最值钱的提分点，已自动记进错题本！',
  '现在错一次，考场上就少踩一次坑！',
  '看一眼核心解析，下次就是你的「复仇成功」！',
  '没关系，把这道题记进 FSRS 队列，三天后一定稳过！',
  '每揪出一个易错点，离突破下一境界又近了一步！',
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

/**
 * 计算任意经验值对应的《斗破苍穹》境界与星级（兼容旧字段 badge/title/level/progress/xpToNext）
 */
export function getLevelInfo(rawXp = 0) {
  const xp = Math.max(0, Math.floor(Number(rawXp) || 0));
  let realm = DOUPO_REALMS[0];
  for (let i = 0; i < DOUPO_REALMS.length; i += 1) {
    if (xp >= DOUPO_REALMS[i].minXp) {
      realm = DOUPO_REALMS[i];
    }
  }
  const nextRealm = DOUPO_REALMS[realm.index + 1] || null;
  const inRealmXp = Math.max(0, xp - realm.minXp);
  const rawStarIdx = Math.floor(inRealmXp / realm.stepXp); // 0..8
  const starIdx = Math.min(8, rawStarIdx);
  const star = starIdx + 1; // 1..9
  const isPeak = !nextRealm && rawStarIdx >= 9;

  const starStartXp = realm.minXp + starIdx * realm.stepXp;
  const nextStarXp =
    star < 9
      ? realm.minXp + (starIdx + 1) * realm.stepXp
      : nextRealm
        ? nextRealm.minXp
        : realm.minXp + 9 * realm.stepXp;

  const starSpan = Math.max(1, nextStarXp - starStartXp);
  const starProgress = isPeak ? 1 : Math.min(1, Math.max(0, (xp - starStartXp) / starSpan));
  const xpToNextStar = isPeak ? 0 : Math.max(0, nextStarXp - xp);

  const starLabel = isPeak ? '九星巅峰' : `${CN_NUMS[starIdx]}${realm.unit}`;
  const fullTitle = `${realm.name}·${starLabel}`;

  let nextStarLabel = '已臻化境巅峰';
  if (!isPeak) {
    if (star < 9) {
      nextStarLabel = `${realm.name}·${CN_NUMS[star]}${realm.unit}`;
    } else if (nextRealm) {
      nextStarLabel = `${nextRealm.name}·一${nextRealm.unit}`;
    } else {
      nextStarLabel = '斗帝·九星巅峰';
    }
  }

  const xpToNextRealm = nextRealm ? Math.max(0, nextRealm.minXp - xp) : 0;
  const realmSpan = nextRealm ? Math.max(1, nextRealm.minXp - realm.minXp) : Math.max(1, 9 * realm.stepXp);
  const realmProgress = nextRealm
    ? Math.min(1, Math.max(0, (xp - realm.minXp) / realmSpan))
    : isPeak
      ? 1
      : Math.min(1, inRealmXp / realmSpan);

  // 全局阶位序号（1 ~ 108），用于精准检测升星与跨大境界突破
  const totalRank = realm.index * 9 + star;

  return {
    // 斗破苍穹核心字段
    realmIndex: realm.index,
    realmId: realm.id,
    realmName: realm.name,
    unit: realm.unit,
    star,
    starLabel,
    fullTitle,
    isPeak,
    totalRank,
    color: realm.color,
    accent: realm.accent,
    motto: realm.motto,
    xp,
    starStartXp,
    nextStarXp,
    starProgress,
    xpToNextStar,
    nextStarLabel,
    nextRealmName: nextRealm ? nextRealm.name : null,
    nextRealmXp: nextRealm ? nextRealm.minXp : nextStarXp,
    xpToNextRealm,
    realmProgress,
    // 兼容历史调用字段
    level: totalRank,
    badge: realm.name,
    title: starLabel,
    nextTitle: nextStarLabel,
    nextXp: nextStarXp,
    progress: starProgress,
    xpToNext: xpToNextStar,
  };
}

export function getUnlockedRealmTitles(gameState) {
  const info = getLevelInfo(gameState?.xp || 0);
  const unlockedAch = gameState?.unlockedAchievements || {};
  return REALM_TITLES.filter(
    (t) => info.realmIndex >= t.minRealm && (!t.reqAch || Boolean(unlockedAch[t.reqAch]))
  );
}

export function getActiveRealmTitle(gameState) {
  const unlocked = getUnlockedRealmTitles(gameState);
  if (unlocked.length === 0) return null;
  if (gameState?.equippedTitleId) {
    const found = unlocked.find((t) => t.id === gameState.equippedTitleId);
    if (found) return found;
  }
  return unlocked[unlocked.length - 1];
}

export function createDefaultGameState() {
  return {
    xp: 0,
    dailyGoalXp: 150,
    dailyXp: 0,
    dailyDate: todayStr(),
    streakDays: 0,
    lastActiveDate: null,
    lastLoginRewardDate: null,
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
    // —— 新增：全局行为计数、当日防刷记录、佩戴称号（旧存档无损平滑补齐）——
    equippedTitleId: null,
    actionTotals: {
      recall: 0,
      video: 0,
      teacherMaster: 0,
      mustDo: 0,
      symbolView: 0,
      calcCompute: 0,
    },
    viewedSymbols: {},
    watchedVideos: {},
    dailyActionCounts: {}, // { [actionType:targetId]: count } 每日自动清零
    dailyActionXpByType: {}, // { [actionType]: earnedXpToday } 每日自动清零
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
      xp: Math.max(0, Number(parsed.xp || 0)),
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
      actionTotals: { ...base.actionTotals, ...(parsed.actionTotals || {}) },
      viewedSymbols: parsed.viewedSymbols && typeof parsed.viewedSymbols === 'object' ? parsed.viewedSymbols : {},
      watchedVideos: parsed.watchedVideos && typeof parsed.watchedVideos === 'object' ? parsed.watchedVideos : {},
      dailyActionCounts:
        sameDay && parsed.dailyActionCounts && typeof parsed.dailyActionCounts === 'object'
          ? parsed.dailyActionCounts
          : {},
      dailyActionXpByType:
        sameDay && parsed.dailyActionXpByType && typeof parsed.dailyActionXpByType === 'object'
          ? parsed.dailyActionXpByType
          : {},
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

function touchStreak(state) {
  const today = todayStr();
  const sameDay = state.dailyDate === today;
  let streakDays = state.streakDays || 0;
  if (state.lastActiveDate !== today) {
    const gap = diffDays(state.lastActiveDate, today);
    streakDays = gap === 1 ? streakDays + 1 : 1;
  }
  return {
    ...state,
    dailyDate: today,
    dailyXp: sameDay ? state.dailyXp || 0 : 0,
    dailyActionCounts: sameDay ? { ...(state.dailyActionCounts || {}) } : {},
    dailyActionXpByType: sameDay ? { ...(state.dailyActionXpByType || {}) } : {},
    lastActiveDate: today,
    streakDays,
  };
}

/**
 * 防刷递减核心计算：
 * - standard: 第1次 100%、第2次 40%、第3次起 0%
 * - once / low_once: 第1次 100%、第2次起 0%
 * - 同时受该行为类型的 dailyCap 封顶限制
 */
function calcAntiFarmXp(baseState, actionType, targetId, rawXp) {
  const rule = XP_RULES[actionType];
  const counts = { ...(baseState.dailyActionCounts || {}) };
  const byType = { ...(baseState.dailyActionXpByType || {}) };
  const key = `${actionType}:${String(targetId || '_global').slice(0, 80)}`;
  const prevCount = counts[key] || 0;
  const nextCount = prevCount + 1;
  counts[key] = nextCount;

  let factor = 1;
  let dimReason = '';
  const decayMode = rule?.decay || 'standard';
  if (decayMode === 'once' || decayMode === 'low_once') {
    if (prevCount >= 1) {
      factor = 0;
      dimReason = '今日该项已领过经验';
    }
  } else {
    if (prevCount === 1) {
      factor = 0.4;
      dimReason = '当日重复递减 40%';
    } else if (prevCount >= 2) {
      factor = 0;
      dimReason = '今日该项已达防刷上限';
    }
  }

  let awarded = Math.round(rawXp * factor);
  if (awarded > 0 && rule?.dailyCap) {
    const used = byType[actionType] || 0;
    const remain = Math.max(0, rule.dailyCap - used);
    if (remain <= 0) {
      awarded = 0;
      dimReason = `今日「${rule.label}」经验已达上限`;
    } else if (awarded > remain) {
      awarded = remain;
    }
    byType[actionType] = used + awarded;
  }

  return {
    awarded,
    repeatCount: nextCount,
    diminished: factor < 1,
    dimReason,
    dailyActionCounts: counts,
    dailyActionXpByType: byType,
  };
}

function detectBreakthrough(prevXp, nextXp) {
  const prev = getLevelInfo(prevXp);
  const next = getLevelInfo(nextXp);
  const realmUp = next.realmIndex > prev.realmIndex ? next : null;
  const starUp = !realmUp && next.totalRank > prev.totalRank ? next : null;
  return { prevInfo: prev, nextInfo: next, starUp, realmUp };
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

  const totals = nextState.actionTotals || {};
  if ((totals.recall || 0) >= 10) grant('recall-10');
  if (Object.keys(nextState.watchedVideos || {}).length >= 5 || (totals.video || 0) >= 5) grant('video-5');
  if (Object.keys(nextState.viewedSymbols || {}).length >= 15) grant('symbol-15');
  if ((totals.calcCompute || 0) >= 10) grant('calc-10');
  if ((totals.teacherMaster || 0) >= 10) grant('teacher-10');

  const lvl = getLevelInfo(nextState.xp || 0);
  if (lvl.realmIndex >= 1) grant('realm-douzhe');
  if (lvl.realmIndex >= 2) grant('realm-doushi');
  if (lvl.realmIndex >= 5) grant('realm-douwang');
  if (lvl.realmIndex >= 6) grant('realm-douhuang');
  if (lvl.realmIndex >= 11) grant('realm-doudi');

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
 * 每日首次打开 + 连续打卡奖励（每天仅触发一次）
 */
export function applyDailyCheckIn(prevState) {
  const today = todayStr();
  if (prevState.lastLoginRewardDate === today) {
    return { nextState: prevState, awarded: false, feedback: null };
  }
  const base = touchStreak(prevState);
  const prevXp = base.xp || 0;
  const loginXp = XP_RULES.daily_login.baseXp;
  const streakBonus = base.streakDays >= 2 ? Math.min(35, base.streakDays * 5) : 0;
  const totalGain = loginXp + streakBonus;

  const rawNext = {
    ...base,
    xp: prevXp + totalGain,
    dailyXp: (base.dailyXp || 0) + totalGain,
    lastLoginRewardDate: today,
  };
  const { state: finalState, newlyUnlocked } = evaluateAchievements(rawNext);
  const { starUp, realmUp } = detectBreakthrough(prevXp, finalState.xp);

  const actionLabel =
    streakBonus > 0
      ? `每日打卡 · 连续 ${base.streakDays} 天`
      : '每日首次学习';

  return {
    nextState: finalState,
    awarded: true,
    feedback: {
      id: `checkin-${Date.now()}`,
      isCorrect: true,
      xpGained: totalGain,
      actionType: 'daily_login',
      actionLabel,
      combo: finalState.combo || 0,
      starUp,
      realmUp,
      leveledUp: realmUp || starUp,
      newlyUnlocked,
    },
  };
}

/**
 * 全局通用学习行为经验结算（含防刷递减、升星/跨境界检测、成就判定）
 * 支持 actionType: recall_good | recall_fuzzy | recall_forgot | bili_video | teacher_master | symbol_view | calc_compute
 */
export function applyLearningAction(prevState, { actionType, targetId, customLabel, extra = {} }) {
  const rule = XP_RULES[actionType];
  if (!rule) return { nextState: prevState, feedback: null };

  const base = touchStreak(prevState);
  const prevXp = base.xp || 0;
  const farm = calcAntiFarmXp(base, actionType, targetId, rule.baseXp);

  const nextTotals = { ...(base.actionTotals || {}) };
  const viewedSymbols = { ...(base.viewedSymbols || {}) };
  const watchedVideos = { ...(base.watchedVideos || {}) };

  if (farm.awarded > 0) {
    if (actionType.startsWith('recall_')) nextTotals.recall = (nextTotals.recall || 0) + 1;
    else if (actionType === 'bili_video') {
      nextTotals.video = (nextTotals.video || 0) + 1;
      if (targetId) watchedVideos[String(targetId)] = true;
    } else if (actionType === 'teacher_master') {
      nextTotals.teacherMaster = (nextTotals.teacherMaster || 0) + 1;
    } else if (actionType === 'symbol_view') {
      nextTotals.symbolView = (nextTotals.symbolView || 0) + 1;
      if (targetId) viewedSymbols[String(targetId)] = true;
    } else if (actionType === 'calc_compute') {
      nextTotals.calcCompute = (nextTotals.calcCompute || 0) + 1;
    }
  }

  const rawNext = {
    ...base,
    xp: prevXp + farm.awarded,
    dailyXp: (base.dailyXp || 0) + farm.awarded,
    actionTotals: nextTotals,
    viewedSymbols,
    watchedVideos,
    dailyActionCounts: farm.dailyActionCounts,
    dailyActionXpByType: farm.dailyActionXpByType,
  };

  const { state: finalState, newlyUnlocked } = evaluateAchievements(rawNext, extra);
  const { starUp, realmUp } = detectBreakthrough(prevXp, finalState.xp);

  const label = customLabel || rule.label;
  return {
    nextState: finalState,
    xpGained: farm.awarded,
    diminished: farm.diminished,
    dimReason: farm.dimReason,
    repeatCount: farm.repeatCount,
    feedback: {
      id: `act-${actionType}-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      isCorrect: true,
      xpGained: farm.awarded,
      actionType,
      actionLabel: label,
      diminished: farm.diminished,
      dimReason: farm.dimReason,
      combo: finalState.combo || 0,
      starUp,
      realmUp,
      leveledUp: realmUp || starUp,
      newlyUnlocked,
    },
  };
}

/**
 * 练习模式答题结算（接入同题当日递减防刷 + 连击 + 复仇成功 + 斗破突破检测）
 */
export function applyPracticeAnswer(prevState, { questionId, chapterId, isCorrect, isWrongReview = false }) {
  const base = touchStreak(prevState);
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
  let dimReason = '';
  let diminished = false;
  let nextCounts = base.dailyActionCounts || {};
  let nextByType = base.dailyActionXpByType || {};

  if (isCorrect) {
    nextCombo += 1;
    maxCombo = Math.max(maxCombo, nextCombo);
    const comboBonus = nextCombo >= 10 ? 12 : nextCombo >= 5 ? 8 : nextCombo >= 3 ? 5 : nextCombo >= 2 ? 2 : 0;
    const rawPracticeXp = 10 + comboBonus;
    const farm = calcAntiFarmXp(base, 'practice_answer', qKey || `q_${Date.now()}`, rawPracticeXp);
    xpGained = farm.awarded;
    dimReason = farm.dimReason;
    diminished = farm.diminished;
    nextCounts = farm.dailyActionCounts;
    nextByType = farm.dailyActionXpByType;

    if ((qKey && everWrong[qKey] && !revengeDone[qKey]) || isWrongReview) {
      isRevenge = true;
      const revFarm = calcAntiFarmXp(
        { ...base, dailyActionCounts: nextCounts, dailyActionXpByType: nextByType },
        'revenge_bonus',
        qKey || `rev_${Date.now()}`,
        XP_RULES.revenge_bonus.baseXp
      );
      xpGained += revFarm.awarded;
      nextCounts = revFarm.dailyActionCounts;
      nextByType = revFarm.dailyActionXpByType;
      if (qKey) revengeDone[qKey] = true;
    }

    if (chapterId && Object.prototype.hasOwnProperty.call(chCorrect, chapterId)) {
      chCorrect[chapterId] = (chCorrect[chapterId] || 0) + 1;
    }

    if (nextCombo === 5) milestoneTitle = '五连暴击 · 斗气沸腾！';
    else if (nextCombo === 10) milestoneTitle = '十连超神 · 零活化能催化态！';
    else if (nextCombo > 10 && nextCombo % 10 === 0) milestoneTitle = `${nextCombo} 连击 · 化境无双！`;
  } else {
    nextCombo = 0;
    if (qKey) everWrong[qKey] = true;
    encourageText = ENCOURAGEMENTS[Math.floor(Math.random() * ENCOURAGEMENTS.length)];
  }

  const prevXp = base.xp || 0;
  const rawNext = {
    ...base,
    xp: prevXp + xpGained,
    dailyXp: (base.dailyXp || 0) + xpGained,
    combo: nextCombo,
    maxCombo,
    totalAnswered: (base.totalAnswered || 0) + 1,
    totalCorrect: (base.totalCorrect || 0) + (isCorrect ? 1 : 0),
    revengeCount: (base.revengeCount || 0) + (isRevenge ? 1 : 0),
    everWrongIds: everWrong,
    revengeDoneIds: revengeDone,
    chapterCorrect: chCorrect,
    dailyActionCounts: nextCounts,
    dailyActionXpByType: nextByType,
  };

  const { state: finalState, newlyUnlocked } = evaluateAchievements(rawNext);
  const { starUp, realmUp } = detectBreakthrough(prevXp, finalState.xp);

  return {
    nextState: finalState,
    feedback: {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      isCorrect,
      xpGained,
      actionType: 'practice_answer',
      actionLabel: isRevenge ? '错题复仇成功' : '答对题目',
      diminished,
      dimReason,
      combo: nextCombo,
      isRevenge,
      milestoneTitle,
      encourageText,
      starUp,
      realmUp,
      leveledUp: realmUp || starUp,
      newlyUnlocked,
    },
  };
}

/**
 * 必做清单勾选 XP & 成就（防刷：同一项取消再勾当日不重复给分）
 */
export function applyMustDoProgress(prevState, { itemId, checked, percent }) {
  const base = touchStreak(prevState);
  if (!checked) {
    return { nextState: base, xpGained: 0, newlyUnlocked: [], feedback: null };
  }
  const prevXp = base.xp || 0;
  const farm = calcAntiFarmXp(base, 'mustdo_check', itemId || `p_${percent}`, XP_RULES.mustdo_check.baseXp);
  const nextTotals = {
    ...(base.actionTotals || {}),
    mustDo: (base.actionTotals?.mustDo || 0) + (farm.awarded > 0 ? 1 : 0),
  };
  const rawNext = {
    ...base,
    xp: prevXp + farm.awarded,
    dailyXp: (base.dailyXp || 0) + farm.awarded,
    actionTotals: nextTotals,
    dailyActionCounts: farm.dailyActionCounts,
    dailyActionXpByType: farm.dailyActionXpByType,
  };
  const { state: finalState, newlyUnlocked } = evaluateAchievements(rawNext, {
    mustDoPercent: percent,
  });
  const { starUp, realmUp } = detectBreakthrough(prevXp, finalState.xp);
  return {
    nextState: finalState,
    xpGained: farm.awarded,
    diminished: farm.diminished,
    dimReason: farm.dimReason,
    newlyUnlocked,
    feedback: {
      id: `md-${Date.now()}`,
      isCorrect: true,
      xpGained: farm.awarded,
      actionType: 'mustdo_check',
      actionLabel: '必做清单勾选',
      diminished: farm.diminished,
      dimReason: farm.dimReason,
      combo: finalState.combo || 0,
      starUp,
      realmUp,
      leveledUp: realmUp || starUp,
      newlyUnlocked,
    },
  };
}

/**
 * 模拟考试成绩结算：自动对比上一套进步分、发 XP（含防刷与突破检测）、解锁考试成就
 */
export function applyMockExamResult(prevState, { paperId, paperTitle, score, calcScore, chapterScores }) {
  const base = touchStreak(prevState);
  const history = [...(base.examHistory || [])];
  const prevRecord = history.length > 0 ? history[history.length - 1] : null;
  const delta = prevRecord ? Math.round((score - prevRecord.score) * 10) / 10 : null;
  const rawExamXp = Math.min(150, Math.max(50, Math.round(score * 1.5)));
  const farm = calcAntiFarmXp(base, 'mock_exam', paperId || 'paper', rawExamXp);
  const xpGained = farm.awarded;

  history.push({
    paperId,
    paperTitle,
    score,
    calcScore,
    chapterScores,
    delta,
    submittedAt: Date.now(),
  });

  const prevXp = base.xp || 0;
  const rawNext = {
    ...base,
    xp: prevXp + xpGained,
    dailyXp: (base.dailyXp || 0) + xpGained,
    examHistory: history.slice(-30),
    dailyActionCounts: farm.dailyActionCounts,
    dailyActionXpByType: farm.dailyActionXpByType,
  };

  const { state: finalState, newlyUnlocked } = evaluateAchievements(rawNext, {
    exam: { score, calcScore },
  });
  const { starUp, realmUp } = detectBreakthrough(prevXp, finalState.xp);

  return {
    nextState: finalState,
    delta,
    xpGained,
    diminished: farm.diminished,
    dimReason: farm.dimReason,
    newlyUnlocked,
    starUp,
    realmUp,
    feedback: {
      id: `ex-${Date.now()}`,
      isCorrect: true,
      xpGained,
      actionType: 'mock_exam',
      actionLabel: `模拟卷交卷 · ${score}分`,
      diminished: farm.diminished,
      dimReason: farm.dimReason,
      combo: finalState.combo || 0,
      starUp,
      realmUp,
      leveledUp: realmUp || starUp,
      newlyUnlocked,
    },
  };
}

/**
 * 切换佩戴的境界联动称号
 */
export function equipRealmTitle(prevState, titleId) {
  return {
    ...prevState,
    equippedTitleId: titleId || null,
  };
}
