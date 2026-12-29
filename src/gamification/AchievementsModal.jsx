import { Award, Check, Flame, Lock, Sparkles, Trophy } from 'lucide-react';
import { BottomSheet } from '../components/dawnui';
import { ACHIEVEMENTS, getLevelInfo } from './gamificationStore';
import './achievements.css';

export default function AchievementsModal({ open, gameState, onClose }) {
  const levelInfo = getLevelInfo(gameState?.xp || 0);
  const unlockedMap = gameState?.unlockedAchievements || {};
  const unlockedCount = ACHIEVEMENTS.filter((a) => Boolean(unlockedMap[a.id])).length;

  return (
    <BottomSheet
      open={open}
      title={`化学成就墙（${unlockedCount}/${ACHIEVEMENTS.length}）`}
      onClose={onClose}
    >
      <div className="ach-summary-grid">
        <div className="ach-stat-box">
          <strong>
            {levelInfo.badge} {levelInfo.title}
          </strong>
          <span>累计 {gameState?.xp || 0} XP</span>
        </div>
        <div className="ach-stat-box">
          <strong>{gameState?.maxCombo || 0} 连击</strong>
          <span>历史最高连对 · 复仇 {gameState?.revengeCount || 0} 次</span>
        </div>
        <div className="ach-stat-box">
          <strong>{gameState?.streakDays || 0} 天</strong>
          <span>
            今日 {gameState?.dailyXp || 0}/{gameState?.dailyGoalXp || 150} XP
          </span>
        </div>
      </div>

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
                    <Trophy size={18} strokeWidth={2.2} />
                  ) : ach.tier === 'gold' ? (
                    <Award size={18} strokeWidth={2.2} />
                  ) : (
                    <Sparkles size={18} strokeWidth={2.2} />
                  )
                ) : (
                  <Lock size={16} strokeWidth={2} />
                )}
              </span>
              <div className="ach-card-body">
                <div className="ach-card-title">
                  <span>{ach.name}</span>
                  {isUnlocked && (
                    <span className="u-pill-badge is-accent">
                      <Check size={11} strokeWidth={2.8} />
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

      <p className="t-caption" style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
        <Flame size={14} strokeWidth={2.2} />
        <span>所有经验、连击、复仇徽章与模拟考记录均自动保存，刷新不丢。</span>
      </p>
    </BottomSheet>
  );
}
