import { lazy, Suspense, useCallback, useEffect, useState } from 'react';

// 仅在首次点击站内符号时按需懒加载详情卡与符号库，首屏零体积增量
const SymbolDetailPopover = lazy(() => import('./SymbolDetailPopover'));

const SKIP_SELECTOR =
  '.calc-key, .no-sym-pop, .sym-tool-card-copy, .lb-quiz-opt, .lib-opt-btn:not(.is-locked), .me-opt, .quiz-single-options button, .step-options button, .subitem-controls button, .qb-opt, .mock-opt, .quiz-opt, .opt-btn, .mcq-opt';

/**
 * 顶层极轻量符号点选监听器：
 * - 委托监听全站任意 [data-sym] 元素的点击与键盘 Enter/Space，直接在当前界面弹出详情卡；
 * - 支持在详情卡的「② 核心公式」中继续点击其他符号原地钻取（保留返回栈，点击返回上一个符号）。
 */
export default function SymbolPopoverHost({
  favorites = [],
  queuedSymbolIds = [],
  onToggleFavorite,
  onToggleMemorySymbol,
  onOpenCalculator,
  onOpenInTool,
  onJumpConcept,
  onJumpExercise,
  onViewSymbol,
  onNotify,
}) {
  const [active, setActive] = useState(null); // { id, rect }
  const [historyStack, setHistoryStack] = useState([]); // Array<string>

  const close = useCallback(() => {
    setActive(null);
    setHistoryStack([]);
  }, []);

    // 在详情卡内部点击公式/易混符号时原地钻取，不关窗、可逐级返回
  const navigateInside = useCallback((nextSymId) => {
    if (!nextSymId) return;
    onViewSymbol?.(nextSymId);
    setActive((prev) => {
      if (!prev) return prev;
      if (prev.id === nextSymId) return prev;
      setHistoryStack((stk) => [...stk.slice(-11), prev.id]);
      return { ...prev, id: nextSymId };
    });
  }, [onViewSymbol]);

  const goBackInside = useCallback(() => {
    setHistoryStack((stk) => {
      if (stk.length === 0) return stk;
      const prevId = stk[stk.length - 1];
      setActive((cur) => (cur ? { ...cur, id: prevId } : cur));
      return stk.slice(0, -1);
    });
  }, []);

  const triggerFromTarget = useCallback((target, event) => {
    if (!target || typeof target.closest !== 'function') return;
    const hit = target.closest('[data-sym]');
    if (!hit) return;
    if (hit.closest(SKIP_SELECTOR)) return;

    const symId = hit.getAttribute('data-sym');
    if (!symId) return;

    event.preventDefault();
    event.stopPropagation();

    // 若点击来自当前已打开的符号详情弹窗内部（如核心公式内符号），原地钻取并记录返回栈
    if (hit.closest('#symbolDetailPopover')) {
      navigateInside(symId);
      return;
    }

    const r = hit.getBoundingClientRect();
    setHistoryStack([]);
    setActive((prev) => {
      const closingSame =
        prev &&
        prev.id === symId &&
        Math.abs(prev.rect.top - r.top) < 8 &&
        Math.abs(prev.rect.left - r.left) < 8;
      if (closingSame) return null;
      onViewSymbol?.(symId);
      return {
        id: symId,
        rect: {
          top: r.top,
          bottom: r.bottom,
          left: r.left,
          right: r.right,
          width: r.width,
          height: r.height,
        },
      };
    });
  }, [navigateInside, onViewSymbol]);

  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented) return;
      triggerFromTarget(e.target, e);
    };
    const onKeyDown = (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      if (!e.target || !e.target.hasAttribute?.('data-sym')) return;
      triggerFromTarget(e.target, e);
    };
    document.addEventListener('click', onClick, false);
    document.addEventListener('keydown', onKeyDown, false);
    window.addEventListener('hashchange', close);
    window.addEventListener('popstate', close);
    return () => {
      document.removeEventListener('click', onClick, false);
      document.removeEventListener('keydown', onKeyDown, false);
      window.removeEventListener('hashchange', close);
      window.removeEventListener('popstate', close);
    };
  }, [triggerFromTarget, close]);

  if (!active) return null;

  return (
    <Suspense fallback={null}>
      <SymbolDetailPopover
        symId={active.id}
        anchorRect={active.rect}
        historyStack={historyStack}
        onNavigateSymbol={navigateInside}
        onGoBackSymbol={goBackInside}
        favorites={favorites}
        queuedSymbolIds={queuedSymbolIds}
        onToggleFavorite={onToggleFavorite}
        onToggleMemorySymbol={onToggleMemorySymbol}
        onOpenCalculator={onOpenCalculator}
        onOpenInTool={onOpenInTool}
        onJumpConcept={onJumpConcept}
        onJumpExercise={onJumpExercise}
        onClose={close}
        onNotify={onNotify}
      />
    </Suspense>
  );
}
