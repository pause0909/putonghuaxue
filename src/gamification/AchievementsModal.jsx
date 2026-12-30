import { useState } from 'react';
import {
  Award,
  Check,
  Crown,
  Flame,
  Info,
  Lock,
  ShieldAlert,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import { BottomSheet } from '../components/dawnui';
import {
  ACHIEVEMENTS,
  ANTI_FARM_RULES,
  DOUPO_REALMS,
  getActiveRealmTitle,
  getLevelInfo,
  getUnlockedRealmTitles,
  REALM_TITLES,
  XP_RULES,
} from './gamificationStore';
import './achievements.css';

export default function AchievementsModal({ open, gameState, onEquipTitle, onClose }) {
  const [activeTab, setActiveTab] = useState('wall'); // wall | titles | rules
  const levelInfo = getLevelInfo(gameState?.xp || 0);
  const unlockedMap = gameState?.unlockedAchievements || {};
  const unlockedCount = ACHIEVEMENTS.filter((a) => Boolean(unlockedMap[a.id])).length;
  const unlockedTitles = getUnlockedRealmTitles(gameState);
  const unlockedTitleIds = new Set(unlockedTitles.map((t) => t.id));
  const activeTitle = getActiveRealmTitle(gameState);

  return (
    <BottomSheet
      open={open}
      title={`斗气修炼与成就墙（${unlockedCount}/${ACHIEVEMENTS.length}）`}
      onClose={onClose}
    >
      {/* 1. 当前境界主卡片（九星进度条 + 距下一星/下一境界差值） */}
      <div
        className="ach-realm-hero"
        id="achRealmHero"
        style={{ '--realm-color': levelInfo.color, '--realm-accent': levelInfo.accent }}
      >
        <div className="ach-realm-hero-top">
          <div className="ach-realm-title-group">
            <span className="ach-realm-pill">{levelInfo.realmName}</span>
            <strong className="ach-realm-star-label">{levelInfo.starLabel}</strong>
            {activeTitle && (
              <span className="ach-equipped-title">
                <Crown size={14} strokeWidth={1.75} />
                <span>{activeTitle.label}</span>
              </span>
            )}
          </div>
          <span className="ach-realm-xp-total num-tab">总计 {levelInfo.xp} 经验</span>
        </div>

        <p className="ach-realm-motto">{levelInfo.motto}</p>

        {/* 九星 / 九段点亮条 */}
        <div className="ach-star-pips" aria-label={`当前${levelInfo.starLabel}`}>
          {Array.from({ length: 9 }).map((_, idx) => (
            <span
              key={idx}
              className={`ach-star-pip ${idx < levelInfo.star ? 'is-lit' : ''}`}
              title={`${levelInfo.realmName} 第 ${idx + 1} ${levelInfo.unit}`}
            >
              <Star size={14} strokeWidth={1.75} />
            </span>
          ))}
        </div>

        {/* 距下一星进度条 */}
        <div className="ach-progress-block">
          <div className="ach-progress-row">
            <span>距下一星（{levelInfo.nextStarLabel}）</span>
            <strong className="num-tab">
              {levelInfo.isPeak ? '已达巅峰' : `还差 ${levelInfo.xpToNextStar} 经验`}
            </strong>
          </div>
          <div className="ach-progress-track">
            <div
              className="ach-progress-fill"
              style={{ transform: `scaleX(${Math.max(0.03, levelInfo.starProgress)})` }}
            />
          </div>
          {levelInfo.nextRealmName && (
            <div className="ach-progress-sub num-tab">
              距突破「{levelInfo.nextRealmName}」还差 {levelInfo.xpToNextRealm} 经验
            </div>
          )}
        </div>

        {/* 十二大境界修炼路径缩略条 */}
        <div className="ach-realm-ladder" aria-label="十二大境界阶梯">
          {DOUPO_REALMS.map((r) => {
            const isCur = r.index === levelInfo.realmIndex;
            const isPassed = r.index < levelInfo.realmIndex;
            return (
              <span
                key={r.id}
                className={`ach-ladder-node ${isCur ? 'is-current' : isPassed ? 'is-passed' : ''}`}
                title={`${r.name}：${r.minXp} 经验起`}
              >
                {r.name}
              </span>
            );
          })}
        </div>
      </div>

      {/* 2. 核心战绩摘要（大号等宽数字 + 弱化副标签，手机 3 列紧凑不挤压首屏） */}
      <div className="ach-summary-grid">
        <div className="ach-stat-box">
          <div className="ach-stat-val num-tab">
            <strong>{gameState?.maxCombo || 0}</strong>
            <small>连击</small>
          </div>
          <span>连对 · 复仇 {gameState?.revengeCount || 0}</span>
        </div>
        <div className="ach-stat-box">
          <div className="ach-stat-val num-tab">
            <strong>{gameState?.streakDays || 0}</strong>
            <small>天</small>
          </div>
          <span>今日 {gameState?.dailyXp || 0}/{gameState?.dailyGoalXp || 150}</span>
        </div>
        <div className="ach-stat-box">
          <div className="ach-stat-val num-tab">
            <strong>{unlockedCount}</strong>
            <small>/{ACHIEVEMENTS.length}</small>
          </div>
          <span>徽章 · {unlockedTitles.length}/{REALM_TITLES.length} 称号</span>
        </div>
      </div>

      {/* 3. 分页切换：成就徽章墙 / 境界称号 / 经验与防刷规则 */}
      <div className="ach-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'wall'}
          className={`ach-tab-btn ${activeTab === 'wall' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('wall')}
        >
          <Trophy size={14} strokeWidth={1.75} />
          <span>成就徽章墙</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'titles'}
          className={`ach-tab-btn ${activeTab === 'titles' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('titles')}
        >
          <Crown size={14} strokeWidth={1.75} />
          <span>境界称号（{unlockedTitles.length}）</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'rules'}
          className={`ach-tab-btn ${activeTab === 'rules' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('rules')}
        >
          <Info size={14} strokeWidth={1.75} />
          <span>经验与防刷规则</span>
        </button>
      </div>

      {/* Tab 1: 成就徽章墙 */}
      {activeTab === 'wall' && (
        <div className="ach-wall-grid">
          {ACHIEVEMENTS.map((ach) => {
            const isUnlocked = Boolean(unlockedMap[ach.id]);
            return (
              <div
                key={ach.id}
                className={`ach-card tier-${ach.tier} ${isUnlocked ? 'is-unlocked' : ''}`}
              >
                <span className="ach-icon-box" aria-hidden="true">
                  {isUnlocked ? (
                    ach.tier === 'legend' ? (
                      <Trophy size={18} strokeWidth={1.75} />
                    ) : ach.tier === 'gold' ? (
                      <Award size={18} strokeWidth={1.75} />
                    ) : (
                      <Sparkles size={18} strokeWidth={1.75} />
                    )
                  ) : (
                    <Lock size={16} strokeWidth={1.75} />
                  )}
                </span>
                <div className="ach-card-body">
                  <div className="ach-card-title">
                    <span>{ach.name}</span>
                    {isUnlocked && (
                      <span className="u-pill-badge is-accent">
                        <Check size={14} strokeWidth={1.75} />
                        已解锁
                      </span>
                    )}
                  </div>
                  <p className="ach-card-desc">{ach.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 2: 与境界挂钩的专属称号（点击佩戴到总览） */}
      {activeTab === 'titles' && (
        <div className="ach-titles-list">
          <p className="t-caption" style={{ marginBottom: 10 }}>
            达成对应境界与化学成就后自动解锁专属称号，点击「佩戴展示」即可亮在总览顶部境界条。
          </p>
          <div className="ach-wall-grid">
            {REALM_TITLES.map((t) => {
              const unlocked = unlockedTitleIds.has(t.id);
              const equipped = activeTitle?.id === t.id;
              return (
                <div
                  key={t.id}
                  className={`ach-card ${unlocked ? 'is-unlocked tier-gold' : ''}`}
                >
                  <span className="ach-icon-box" aria-hidden="true">
                    {unlocked ? <Crown size={18} strokeWidth={1.75} /> : <Lock size={16} strokeWidth={1.75} />}
                  </span>
                  <div className="ach-card-body">
                    <div className="ach-card-title">
                      <span>{t.label}</span>
                      {equipped && <span className="u-pill-badge is-accent">展示中</span>}
                    </div>
                    <p className="ach-card-desc">{t.desc}</p>
                    {unlocked && !equipped && (
                      <button
                        type="button"
                        className="ach-equip-btn"
                        onClick={() => onEquipTitle?.(t.id)}
                      >
                        佩戴展示到总览
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 3: 全局经验明码标价表 & 防刷规则说明 */}
      {activeTab === 'rules' && (
        <div className="ach-rules-panel" id="achRulesPanel">
          <div className="ach-rules-section">
            <h3 className="ach-rules-heading">
              <Sparkles size={16} strokeWidth={1.75} />
              <span>全局学习行为经验明码标价</span>
            </h3>
            <div className="ach-rules-table">
              {Object.entries(XP_RULES).map(([key, r]) => (
                <div key={key} className="ach-rule-row">
                  <div className="ach-rule-main">
                    <strong>{r.label}</strong>
                    <span>{r.desc}</span>
                  </div>
                  <span className="ach-rule-xp num-tab">
                    {key === 'mock_exam'
                      ? '+50~150'
                      : key === 'streak_bonus'
                        ? '+5~35'
                        : `+${r.baseXp}`}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="ach-rules-section is-antifarm">
            <h3 className="ach-rules-heading">
              <ShieldAlert size={16} strokeWidth={1.75} />
              <span>防刷递减与真实修炼规则</span>
            </h3>
            <ul className="ach-antifarm-list">
              {ANTI_FARM_RULES.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
            <p className="ach-pace-note">
              境界节奏参考：认真复习约 1 周可破境「斗师」，学完五章并刷完 5 套模拟卷可晋升「斗王」，「斗帝」（138,870 经验起）需长期坚持修炼方可登顶。
            </p>
          </div>
        </div>
      )}

      <p className="t-caption" style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
        <Flame size={14} strokeWidth={1.75} />
        <span>所有经验、斗破境界、称号与历史成就均自动本地保存，旧存档经验无损继承。</span>
      </p>
    </BottomSheet>
  );
}
