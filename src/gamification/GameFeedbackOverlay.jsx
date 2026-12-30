import { useEffect, useState } from 'react';
import { Award, Crown, Flame, Sparkles, Star, Swords } from 'lucide-react';
import './gamification.css';

/**
 * 全站非阻塞游戏化反馈浮层 + 角落经验小字 + 升境界全屏突破动画
 * - 任意学习行为涨经验统一飘字「+X 经验」
 * - 当日防刷递减至 0 时轻提示原因
 * - 升星小特效横幅
 * - 跨大境界突破全屏庆祝动画（大字境界名 + 光效 + 点击任意处跳过）
 * - 非总览学习界面角落常驻轻量境界/经验小徽章（涨经验时微脉动，点击可打开成就墙）
 * - 纯 transform/opacity GPU 动画，不引起重排，低端机与 reduced-motion 自动降级
 */
export default function GameFeedbackOverlay({
  event,
  combo = 0,
  levelInfo = null,
  showCornerChip = false,
  onOpenAchievements,
  onClear,
}) {
  const [realmModal, setRealmModal] = useState(null);

  useEffect(() => {
    if (!event) return undefined;
    if (event.realmUp) {
      setRealmModal({
        id: event.id,
        realm: event.realmUp,
      });
    }
    const t = window.setTimeout(() => {
      onClear?.();
    }, 2800);
    return () => window.clearTimeout(t);
  }, [event, onClear]);

  useEffect(() => {
    if (!realmModal) return undefined;
    const t = window.setTimeout(() => {
      setRealmModal(null);
    }, 3600);
    return () => window.clearTimeout(t);
  }, [realmModal]);

  const hasXpGain = Boolean(event && event.isCorrect && event.xpGained > 0);
  const hasDiminishedZero = Boolean(
    event && event.isCorrect && event.xpGained === 0 && event.diminished && event.dimReason
  );

  return (
    <>
      {/* 角落当前经验小字（非总览的学习界面常驻，不遮挡操作） */}
      {showCornerChip && levelInfo && (
        <button
          type="button"
          id="cornerXpChip"
          className={`gf-corner-xp ${hasXpGain ? 'is-pulse' : ''}`}
          style={{ '--realm-color': levelInfo.color, '--realm-accent': levelInfo.accent }}
          onClick={() => onOpenAchievements?.()}
          title="查看境界与成就详情"
        >
          <span className="gf-corner-dot" aria-hidden="true" />
          <span className="gf-corner-realm">{levelInfo.fullTitle}</span>
          <span className="gf-corner-val num-tab">{levelInfo.xp} 经验</span>
        </button>
      )}

      {/* 右上角非阻塞飘字与横幅 HUD */}
      {(event || combo >= 2) && (
        <div className="gf-hud-root" aria-live="polite" aria-atomic="true">
          {combo >= 2 && (
            <div className="gf-combo-pill" key={`combo-${combo}`} id="gameComboBadge">
              <Flame size={16} strokeWidth={1.75} />
              <span>连击 x{combo}</span>
            </div>
          )}

          {hasXpGain && (
            <div
              key={`xp-${event.id}`}
              id="gameXpFloat"
              className={`gf-xp-float ${event.isRevenge ? 'is-revenge' : ''}`}
            >
              {event.isRevenge ? (
                <Swords size={16} strokeWidth={1.75} />
              ) : (
                <Sparkles size={16} strokeWidth={1.75} />
              )}
              <span>
                +{event.xpGained} 经验
                {event.actionLabel ? ` · ${event.actionLabel}` : ''}
                {event.diminished && event.xpGained > 0 ? '（递减）' : ''}
              </span>
            </div>
          )}

          {hasDiminishedZero && (
            <div key={`dim-${event.id}`} id="gameXpDiminished" className="gf-diminished-pill">
              <span>+0 经验 · {event.dimReason}</span>
            </div>
          )}

          {event && event.starUp && !event.realmUp && (
            <div
              key={`star-${event.id}`}
              id="gameStarUpBanner"
              className="gf-starup-banner"
              style={{ '--realm-color': event.starUp.color, '--realm-accent': event.starUp.accent }}
            >
              <Star size={16} strokeWidth={1.75} />
              <span>升星突破！{event.starUp.fullTitle}</span>
            </div>
          )}

          {event && event.milestoneTitle && (
            <div key={`ms-${event.id}`} className="gf-milestone-banner" id="gameMilestoneBanner">
              <Flame size={16} strokeWidth={1.75} />
              <span>{event.milestoneTitle}</span>
            </div>
          )}

          {event &&
            (event.newlyUnlocked || []).slice(0, 2).map((ach) => (
              <div key={`ach-${event.id}-${ach.id}`} className="gf-milestone-banner">
                <Award size={16} strokeWidth={1.75} />
                <span>成就解锁：{ach.name}</span>
              </div>
            ))}

          {event && !event.isCorrect && event.encourageText && (
            <div key={`enc-${event.id}`} className="gf-encourage-toast">
              {event.encourageText}
            </div>
          )}
        </div>
      )}

      {/* 跨大境界突破全屏庆祝层（点击任意处立即跳过） */}
      {realmModal && (
        <div
          id="realmBreakthroughOverlay"
          className="gf-realm-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={`境界突破至${realmModal.realm.realmName}`}
          style={{
            '--realm-color': realmModal.realm.color,
            '--realm-accent': realmModal.realm.accent,
          }}
          onClick={() => setRealmModal(null)}
        >
          <div className="gf-realm-aura" aria-hidden="true" />
          <div className="gf-realm-ring" aria-hidden="true" />
          <div className="gf-realm-card">
            <div className="gf-realm-kicker">
              <Crown size={18} strokeWidth={1.75} />
              <span>境界突破</span>
            </div>
            <div className="gf-realm-name">{realmModal.realm.realmName}</div>
            <div className="gf-realm-star">{realmModal.realm.starLabel}</div>
            <p className="gf-realm-motto">{realmModal.realm.motto}</p>
            <span className="gf-realm-skip">点击任意处继续学习</span>
          </div>
        </div>
      )}
    </>
  );
}
