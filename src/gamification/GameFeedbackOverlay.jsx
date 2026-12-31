/* Lucian UX/UI Prompt #435 · #070 · #372 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#435 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { Award, Crown, Flame, Sparkles, Star, Swords } from 'lucide-react';
import './gamification.css';

const MAX_VISIBLE_ITEMS = 2;
const XP_HOLD_MS = 1850;
const BANNER_HOLD_MS = 2150;
const FADE_OUT_MS = 260;
const REALM_MODAL_MS = 3400;

/**
 * 全站非阻塞游戏化反馈浮层 + 角落经验小字 + 升境界全屏突破动画
 * 防残留设计：
 * 1. 每条提示拥有独立的 hold + fade-out 硬兜底定时器，不依赖 animationend/transitionend，组件卸载全部清理；
 * 2. 同类经验提示（xp）连续触发时原地累加合并为一条（连击一并展示，不再常驻右上角焊死）；
 * 3. 队列严格限制最多同时显示 2 条，超额时最旧项立即淡出并强制移除；
 * 4. 路由切换（routeKey 变化）时立即清空残余浮字；境界突破全屏层支持点击任意处或按 Esc 立即跳过无残留。
 */
export default function GameFeedbackOverlay({
  event,
  combo = 0,
  levelInfo = null,
  showCornerChip = false,
  routeKey = '',
  onOpenAchievements,
  onClear,
}) {
  const [items, setItems] = useState([]);
  const [realmModal, setRealmModal] = useState(null);
  const [cornerPulse, setCornerPulse] = useState(false);

  const onClearRef = useRef(onClear);
  onClearRef.current = onClear;

  const comboRef = useRef(combo);
  comboRef.current = combo;

  const lastEventRef = useRef(null);
  const seqRef = useRef(0);
  const timersRef = useRef(new Map()); // itemKey -> { holdId, removeId }
  const pulseTimerRef = useRef(null);
  const realmTimerRef = useRef(null);

  const clearItemTimers = useCallback((key) => {
    const entry = timersRef.current.get(key);
    if (entry) {
      if (entry.holdId) window.clearTimeout(entry.holdId);
      if (entry.removeId) window.clearTimeout(entry.removeId);
      timersRef.current.delete(key);
    }
  }, []);

  const clearAllHudTimers = useCallback(() => {
    timersRef.current.forEach((entry) => {
      if (entry.holdId) window.clearTimeout(entry.holdId);
      if (entry.removeId) window.clearTimeout(entry.removeId);
    });
    timersRef.current.clear();
  }, []);

  const scheduleDismiss = useCallback(
    (key, holdMs) => {
      clearItemTimers(key);
      const holdId = window.setTimeout(() => {
        setItems((prev) =>
          prev.map((it) => (it.key === key ? { ...it, exiting: true } : it))
        );
        const removeId = window.setTimeout(() => {
          timersRef.current.delete(key);
          setItems((prev) => prev.filter((it) => it.key !== key));
        }, FADE_OUT_MS);
        timersRef.current.set(key, { holdId: null, removeId });
      }, holdMs);
      timersRef.current.set(key, { holdId, removeId: null });
    },
    [clearItemTimers]
  );

  const dismissRealmModal = useCallback(() => {
    if (realmTimerRef.current) {
      window.clearTimeout(realmTimerRef.current);
      realmTimerRef.current = null;
    }
    setRealmModal(null);
  }, []);

  // 组件卸载时彻底清理所有定时器
  useEffect(() => {
    return () => {
      clearAllHudTimers();
      if (pulseTimerRef.current) window.clearTimeout(pulseTimerRef.current);
      if (realmTimerRef.current) window.clearTimeout(realmTimerRef.current);
    };
  }, [clearAllHudTimers]);

  // 切换页面时立即清空浮字队列，避免旧页面残留遮挡新页面
  const prevRouteRef = useRef(routeKey);
  useEffect(() => {
    if (prevRouteRef.current !== routeKey) {
      prevRouteRef.current = routeKey;
      clearAllHudTimers();
      setItems([]);
      onClearRef.current?.();
    }
  }, [routeKey, clearAllHudTimers]);

  // 境界突破层：Esc 键支持跳过 + 定时器兜底自动关闭
  useEffect(() => {
    if (!realmModal) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        dismissRealmModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    if (realmTimerRef.current) window.clearTimeout(realmTimerRef.current);
    realmTimerRef.current = window.setTimeout(() => {
      realmTimerRef.current = null;
      setRealmModal(null);
    }, REALM_MODAL_MS);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [realmModal, dismissRealmModal]);

  // 消费来自 App 的新反馈事件：同类经验合并，队列上限 2 条，消费后立即释放父状态
  useEffect(() => {
    if (!event || event === lastEventRef.current) return;
    lastEventRef.current = event;

    if (event.realmUp) {
      setRealmModal({
        id: event.id || ++seqRef.current,
        realm: event.realmUp,
      });
    }

    const hasXpGain = Boolean(event.isCorrect && event.xpGained > 0);
    const hasDiminishedZero = Boolean(
      event.isCorrect && event.xpGained === 0 && event.diminished && event.dimReason
    );
    const curCombo = comboRef.current || 0;

    if (hasXpGain) {
      setCornerPulse(true);
      if (pulseTimerRef.current) window.clearTimeout(pulseTimerRef.current);
      pulseTimerRef.current = window.setTimeout(() => setCornerPulse(false), 450);
    }

    // 构造本次需要进入队列的提示项（同一次行为最多产出 1 条经验 + 1 条最高优先级亮点）
    const incoming = [];

    if (hasXpGain) {
      incoming.push({
        kind: 'xp',
        xp: event.xpGained,
        count: 1,
        isRevenge: Boolean(event.isRevenge),
        actionLabel: event.actionLabel || '',
        diminished: Boolean(event.diminished),
        combo: curCombo >= 2 ? curCombo : 0,
        holdMs: XP_HOLD_MS,
      });
    } else if (hasDiminishedZero) {
      incoming.push({
        kind: 'diminished',
        text: `+0 经验 · ${event.dimReason}`,
        holdMs: XP_HOLD_MS,
      });
    } else if (!event.isCorrect && event.encourageText) {
      incoming.push({
        kind: 'encourage',
        text: event.encourageText,
        holdMs: XP_HOLD_MS,
      });
    }

    // 高亮事件只保留最高优先级 1 条，绝不刷屏堆积
    if (event.starUp && !event.realmUp) {
      incoming.push({
        kind: 'starup',
        text: `升星突破：${event.starUp.fullTitle}`,
        color: event.starUp.color,
        accent: event.starUp.accent,
        holdMs: BANNER_HOLD_MS,
      });
    } else if (event.milestoneTitle) {
      incoming.push({
        kind: 'milestone',
        text: event.milestoneTitle,
        holdMs: BANNER_HOLD_MS,
      });
    } else if (Array.isArray(event.newlyUnlocked) && event.newlyUnlocked.length > 0) {
      const firstAch = event.newlyUnlocked[0];
      const extraCount = event.newlyUnlocked.length - 1;
      incoming.push({
        kind: 'achievement',
        text:
          extraCount > 0
            ? `成就解锁：${firstAch.name} 等 ${event.newlyUnlocked.length} 项`
            : `成就解锁：${firstAch.name}`,
        holdMs: BANNER_HOLD_MS,
      });
    }

    if (incoming.length > 0) {
      const toSchedule = [];

      setItems((prev) => {
        let next = [...prev];

        incoming.forEach((entry) => {
          if (entry.kind === 'xp') {
            // 同类经验提示原地累加合并，防止连续答题/刷卡堆积
            const idx = next.findIndex((it) => it.kind === 'xp' && !it.exiting);
            if (idx !== -1) {
              const old = next[idx];
              const merged = {
                ...old,
                xp: old.xp + entry.xp,
                count: (old.count || 1) + 1,
                isRevenge: old.isRevenge || entry.isRevenge,
                actionLabel: entry.actionLabel || old.actionLabel,
                diminished: entry.diminished,
                combo: entry.combo || old.combo,
                exiting: false,
              };
              next[idx] = merged;
              toSchedule.push({ key: merged.key, holdMs: entry.holdMs });
              return;
            }
          }

          if (entry.kind === 'diminished' || entry.kind === 'encourage') {
            const idx = next.findIndex((it) => it.kind === entry.kind && !it.exiting);
            if (idx !== -1) {
              const updated = { ...next[idx], text: entry.text, exiting: false };
              next[idx] = updated;
              toSchedule.push({ key: updated.key, holdMs: entry.holdMs });
              return;
            }
          }

          const key = `gf-${++seqRef.current}`;
          next.push({ ...entry, key, exiting: false });
          toSchedule.push({ key, holdMs: entry.holdMs });
        });

        // 严格维持最多 2 条可见提示：超出时直接裁掉最旧条目并清理其定时器，杜绝 DOM 超过 2 条
        if (next.length > MAX_VISIBLE_ITEMS) {
          const dropped = next.slice(0, next.length - MAX_VISIBLE_ITEMS);
          dropped.forEach((d) => clearItemTimers(d.key));
          next = next.slice(-MAX_VISIBLE_ITEMS);
        }

        return next;
      });

      toSchedule.forEach(({ key, holdMs }) => scheduleDismiss(key, holdMs));
    }

    // 立即通知父组件清空单次事件槽位，避免任何重渲染重复消费或重置计时器
    onClearRef.current?.();
  }, [event, scheduleDismiss, clearItemTimers]);

  return (
    <>
      {/* 角落当前经验小字（非总览的学习界面常驻，360px 窄屏自动隐藏不遮挡） */}
      {showCornerChip && levelInfo && (
        <button
          type="button"
          id="cornerXpChip"
          className={`gf-corner-xp ${cornerPulse ? 'is-pulse' : ''}`}
          style={{ '--realm-color': levelInfo.color, '--realm-accent': levelInfo.accent }}
          onClick={() => onOpenAchievements?.()}
          title="查看境界与成就详情"
        >
          <span className="gf-corner-dot" aria-hidden="true" />
          <span className="gf-corner-realm">{levelInfo.fullTitle}</span>
          <span className="gf-corner-val num-tab">{levelInfo.xp} 经验</span>
        </button>
      )}

      {/* 右上角 Lucian #435 非阻塞经验/成就 Toast 栈（最多 2 条，1.85–2.15s 自动淡出移除，同类合并，永不残留） */}
      {items.length > 0 && (
        <div className="ux gf-hud-root" id="gameFeedbackHud" aria-live="polite" aria-atomic="false">
          {items.map((item) => {
            const exitCls = item.exiting ? ' is-exiting' : '';
            const barStyle = { animationDuration: `${item.holdMs || XP_HOLD_MS}ms` };

            if (item.kind === 'xp') {
              return (
                <div
                  key={item.key}
                  id="gameXpFloat"
                  data-gf-item="xp"
                  className={`u435-item gf-xp-float${item.isRevenge ? ' is-revenge' : ' is-ok'}${exitCls}`}
                >
                  <span className="u435-ic" aria-hidden="true">
                    {item.isRevenge ? (
                      <Swords size={13} strokeWidth={2.1} />
                    ) : (
                      <Sparkles size={13} strokeWidth={2.1} />
                    )}
                  </span>
                  <span className="num-tab">
                    +{item.xp} 经验
                    {item.combo >= 2 ? ` · 连击 x${item.combo}` : ''}
                    {item.count > 1 && item.combo < 2
                      ? `（连续 ${item.count} 次）`
                      : item.actionLabel && item.combo < 2
                        ? ` · ${item.actionLabel}`
                        : ''}
                    {item.diminished ? '（递减）' : ''}
                  </span>
                  <span className="u435-pb" aria-hidden="true">
                    <i style={barStyle} />
                  </span>
                </div>
              );
            }

            if (item.kind === 'diminished') {
              return (
                <div
                  key={item.key}
                  id="gameXpDiminished"
                  data-gf-item="diminished"
                  className={`u435-item gf-diminished-pill${exitCls}`}
                >
                  <span>{item.text}</span>
                  <span className="u435-pb" aria-hidden="true">
                    <i style={barStyle} />
                  </span>
                </div>
              );
            }

            if (item.kind === 'starup') {
              return (
                <div
                  key={item.key}
                  id="gameStarUpBanner"
                  data-gf-item="starup"
                  className={`u435-item gf-starup-banner${exitCls}`}
                  style={{ '--realm-color': item.color, '--realm-accent': item.accent }}
                >
                  <span className="u435-ic" aria-hidden="true">
                    <Star size={13} strokeWidth={2.1} />
                  </span>
                  <span>{item.text}</span>
                  <span className="u435-pb" aria-hidden="true">
                    <i style={barStyle} />
                  </span>
                </div>
              );
            }

            if (item.kind === 'milestone' || item.kind === 'achievement') {
              return (
                <div
                  key={item.key}
                  id={item.kind === 'milestone' ? 'gameMilestoneBanner' : undefined}
                  data-gf-item={item.kind}
                  className={`u435-item gf-milestone-banner${exitCls}`}
                >
                  <span className="u435-ic" aria-hidden="true">
                    {item.kind === 'milestone' ? (
                      <Flame size={13} strokeWidth={2.1} />
                    ) : (
                      <Award size={13} strokeWidth={2.1} />
                    )}
                  </span>
                  <span>{item.text}</span>
                  <span className="u435-pb" aria-hidden="true">
                    <i style={barStyle} />
                  </span>
                </div>
              );
            }

            return (
              <div
                key={item.key}
                data-gf-item="encourage"
                className={`u435-item gf-encourage-toast${exitCls}`}
              >
                <span>{item.text}</span>
                <span className="u435-pb" aria-hidden="true">
                  <i style={barStyle} />
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* 跨大境界突破全屏庆祝层（点击任意处或按 Esc 立即跳过，无残留层） */}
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
          onClick={dismissRealmModal}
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
            <span className="gf-realm-skip">点击任意处或按 Esc 继续学习</span>
          </div>
        </div>
      )}
    </>
  );
}
