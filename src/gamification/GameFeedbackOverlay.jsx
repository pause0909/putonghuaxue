import { useEffect } from 'react';
import { Award, Flame, Sparkles, Swords } from 'lucide-react';
import './gamification.css';

/**
 * 顶部右侧非阻塞游戏化反馈浮层：
 * - 经验值飘字（+10 XP / 连击加成 / 复仇成功）
 * - 连击计数器（x2, x3...）
 * - 5 连 / 10 连 / 升级 / 成就解锁横幅
 * - 答错暖心鼓励轻提示
 * 纯 transform/opacity 实现，pointer-events: none 绝不遮挡题目和选项。
 */
export default function GameFeedbackOverlay({ event, combo = 0, onClear }) {
  useEffect(() => {
    if (!event) return undefined;
    const t = window.setTimeout(() => {
      onClear?.();
    }, 2650);
    return () => window.clearTimeout(t);
  }, [event, onClear]);

  if (!event && combo < 2) return null;

  return (
    <div className="gf-hud-root" aria-live="polite" aria-atomic="true">
      {combo >= 2 && (
        <div className="gf-combo-pill" key={`combo-${combo}`} id="gameComboBadge">
          <Flame size={15} strokeWidth={2.4} />
          <span>连击 x{combo}</span>
        </div>
      )}

      {event && event.isCorrect && event.xpGained > 0 && (
        <div
          key={`xp-${event.id}`}
          id="gameXpFloat"
          className={`gf-xp-float ${event.isRevenge ? 'is-revenge' : ''}`}
        >
          {event.isRevenge ? <Swords size={15} strokeWidth={2.4} /> : <Sparkles size={15} strokeWidth={2.4} />}
          <span>
            +{event.xpGained} XP{event.isRevenge ? ' · 复仇成功！' : ''}
          </span>
        </div>
      )}

      {event && event.milestoneTitle && (
        <div key={`ms-${event.id}`} className="gf-milestone-banner" id="gameMilestoneBanner">
          <Flame size={16} strokeWidth={2.3} />
          <span>{event.milestoneTitle}</span>
        </div>
      )}

      {event && event.leveledUp && (
        <div key={`lv-${event.id}`} className="gf-milestone-banner">
          <Award size={16} strokeWidth={2.3} />
          <span>
            升级！{event.leveledUp.badge} {event.leveledUp.title}
          </span>
        </div>
      )}

      {event &&
        (event.newlyUnlocked || []).slice(0, 2).map((ach) => (
          <div key={`ach-${event.id}-${ach.id}`} className="gf-milestone-banner">
            <Award size={16} strokeWidth={2.3} />
            <span>成就解锁：{ach.name}</span>
          </div>
        ))}

      {event && !event.isCorrect && event.encourageText && (
        <div key={`enc-${event.id}`} className="gf-encourage-toast">
          {event.encourageText}
        </div>
      )}
    </div>
  );
}
