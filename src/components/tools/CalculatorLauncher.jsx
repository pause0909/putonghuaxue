import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Calculator } from 'lucide-react';
import { ensureKatexLoaded } from '../../utils/katex';

const LazyFloatingCalculator = lazy(() => import('./FloatingCalculator'));

function CalcFabShell({ onOpen, pressing, onPointerDown, onPointerUp }) {
  return (
    <div className="calc-fab-wrap">
      <button
        type="button"
        id="floatingCalcFab"
        className={`calc-fab ${pressing ? 'is-pressing' : ''}`}
        aria-label="打开科学计算器（快捷键 C 或 Ctrl+K）"
        title="科学计算器（点击或长按呼唤 · 快捷键 C / Ctrl+K）"
        onClick={onOpen}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        <span className="calc-fab-ring" aria-hidden="true" />
        <Calculator size={20} strokeWidth={1.75} />
        <span className="calc-fab-kbd">C</span>
      </button>
    </div>
  );
}

/**
 * 首屏零 mathjs 开销的常驻悬浮计算器唤醒器：
 * - 独立挂载在根容器最外层，不随总览/章节/记忆/工具/做题切换卸载
 * - 固定在右下角底部导航栏上方，z-index 高于底部导航与启动层
 * - 首次点击悬浮球、长按、按 C / Ctrl+K 或附录「填入计算器」时才按需加载 FloatingCalculator 与 mathjs
 */
export default function CalculatorLauncher({
  toolsState,
  onUpdateTools,
  externalCommand,
  onClearExternalCommand,
  onNotify,
}) {
  // 首屏绝不阻塞：即使上次未关闭计算器，也延后到首帧渲染完成后再异步挂载 mathjs
  const [mounted, setMounted] = useState(false);
  const [pendingCmd, setPendingCmd] = useState(null);
  const [pressing, setPressing] = useState(false);
  const longPressTimerRef = useRef(null);
  const longPressTriggeredRef = useRef(false);

  const wakeAndOpen = useCallback((cmd = { openOnly: true }) => {
    window.dispatchEvent(new Event('app:dismiss-splash'));
    ensureKatexLoaded();
    setMounted(true);
    setPendingCmd(cmd);
    onUpdateTools?.({ calcOpen: true });
  }, [onUpdateTools]);

  useEffect(() => {
    if (!toolsState?.calcOpen || mounted) return undefined;
    const timer = window.setTimeout(() => {
      setMounted(true);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [toolsState?.calcOpen, mounted]);

  useEffect(() => {
    if (externalCommand) {
      window.dispatchEvent(new Event('app:dismiss-splash'));
      setMounted(true);
      setPendingCmd(externalCommand);
    }
  }, [externalCommand]);

  // Global shortcut: C or Ctrl+K before heavy calculator mounts
  useEffect(() => {
    if (mounted) return undefined;
    const onKey = (e) => {
      const tag = (e.target?.tagName || '').toLowerCase();
      const editable =
        tag === 'input' || tag === 'textarea' || tag === 'math-field' || e.target?.isContentEditable;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        wakeAndOpen({ openOnly: true });
        return;
      }
      if (!editable && !e.ctrlKey && !e.metaKey && !e.altKey && e.key.toLowerCase() === 'c') {
        e.preventDefault();
        wakeAndOpen({ openOnly: true });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mounted, wakeAndOpen]);

  const handlePointerDown = () => {
    setPressing(true);
    longPressTriggeredRef.current = false;
    longPressTimerRef.current = window.setTimeout(() => {
      longPressTriggeredRef.current = true;
      setPressing(false);
      wakeAndOpen({ openOnly: true });
      if (navigator.vibrate) navigator.vibrate(18);
    }, 360);
  };

  const handlePointerUp = () => {
    setPressing(false);
    if (longPressTimerRef.current) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  };

  const handleClick = () => {
    if (longPressTriggeredRef.current) {
      longPressTriggeredRef.current = false;
      return;
    }
    wakeAndOpen({ openOnly: true });
  };

  if (mounted) {
    return (
      <Suspense
        fallback={
          <CalcFabShell
            onOpen={handleClick}
            pressing
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
          />
        }
      >
        <LazyFloatingCalculator
          toolsState={toolsState}
          onUpdateTools={onUpdateTools}
          externalCommand={externalCommand || pendingCmd}
          onClearExternalCommand={() => {
            setPendingCmd(null);
            onClearExternalCommand?.();
          }}
          onNotify={onNotify}
        />
      </Suspense>
    );
  }

  return (
    <CalcFabShell
      onOpen={handleClick}
      pressing={pressing}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    />
  );
}
