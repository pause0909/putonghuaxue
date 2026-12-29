import { lazy, Suspense, useCallback, useEffect, useState } from 'react';

// 仅在首次点击站内符号时按需懒加载详情卡与符号库，首屏零体积增量
const SymbolDetailPopover = lazy(() => import('./SymbolDetailPopover'));

const SKIP_SELECTOR =
  '.calc-key, .no-sym-pop, .sym-tool-card-copy, .dawn-qopt, .quiz-single-options button, .step-options button, .subitem-controls button, .qb-opt, .mock-opt, .quiz-opt, .opt-btn, .mcq-opt';

/**
 * 顶层极轻量符号点选监听器：
 * 委托监听全站任意 [data-sym] 元素的点击与键盘 Enter/Space，
 * 直接在当前界面弹出详情卡，不跳页、不逐页重复编写。
 */
export default function SymbolPopoverHost({
  favorites = [],
  queuedSymbolIds = [],
  onToggleFavorite,
  onToggleMemorySymbol,
  onOpenCalculator,
  onOpenInTool,
  onNotify,
}) {
  const [active, setActive] = useState(null); // { id, rect }

  const close = useCallback(() => setActive(null), []);

  const triggerFromTarget = useCallback((target, event) => {
    if (!target || typeof target.closest !== 'function') return;
    const hit = target.closest('[data-sym]');
    if (!hit) return;
    if (hit.closest(SKIP_SELECTOR)) return;

    const symId = hit.getAttribute('data-sym');
    if (!symId) return;

    // 阻止点击公式内符号时误触发外层折叠/跳转按钮
    event.preventDefault();
    event.stopPropagation();

    const r = hit.getBoundingClientRect();
    setActive((prev) =>
      prev && prev.id === symId && Math.abs(prev.rect.top - r.top) < 8 && Math.abs(prev.rect.left - r.left) < 8
        ? null
        : {
            id: symId,
            rect: {
              top: r.top,
              bottom: r.bottom,
              left: r.left,
              right: r.right,
              width: r.width,
              height: r.height,
            },
          }
    );
  }, []);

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
    return () => {
      document.removeEventListener('click', onClick, false);
      document.removeEventListener('keydown', onKeyDown, false);
    };
  }, [triggerFromTarget]);

  if (!active) return null;

  return (
    <Suspense fallback={null}>
      <SymbolDetailPopover
        symId={active.id}
        anchorRect={active.rect}
        favorites={favorites}
        queuedSymbolIds={queuedSymbolIds}
        onToggleFavorite={onToggleFavorite}
        onToggleMemorySymbol={onToggleMemorySymbol}
        onOpenCalculator={onOpenCalculator}
        onOpenInTool={onOpenInTool}
        onClose={close}
        onNotify={onNotify}
      />
    </Suspense>
  );
}
