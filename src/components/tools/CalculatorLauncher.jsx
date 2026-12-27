import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Calculator } from 'lucide-react';

const LazyFloatingCalculator = lazy(() => import('./FloatingCalculator'));

/**
 * 首屏零 mathjs 开销的计算器唤醒器：
 * 仅在用户点击悬浮球、按 C / Ctrl+K 或附录「填入计算器」时才按需加载 FloatingCalculator 与 mathjs。
 */
export default function CalculatorLauncher({
  toolsState,
  onUpdateTools,
  externalCommand,
  onClearExternalCommand,
  onNotify,
}) {
  const [mounted, setMounted] = useState(() => Boolean(toolsState?.calc?.isOpen));
  const [pendingCmd, setPendingCmd] = useState(null);
  const longPressTimerRef = useRef(null);

  useEffect(() => {
    if (toolsState?.calc?.isOpen) {
      setMounted(true);
    }
  }, [toolsState?.calc?.isOpen]);

  useEffect(() => {
    if (externalCommand) {
      setMounted(true);
      setPendingCmd(externalCommand);
    }
  }, [externalCommand]);

  // Global shortcut: C or Ctrl+K before heavy calculator mounts
  useEffect(() => {
    if (mounted) return undefined;
    const onKey = (e) => {
      const tag = (e.target?.tagName || '').toLowerCase();
      const editable = tag === 'input' || tag === 'textarea' || e.target?.isContentEditable;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setMounted(true);
        setPendingCmd({ openOnly: true });
        return;
      }
      if (!editable && !e.ctrlKey && !e.metaKey && !e.altKey && e.key.toLowerCase() === 'c') {
        e.preventDefault();
        setMounted(true);
        setPendingCmd({ openOnly: true });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mounted]);

  const handleOpen = () => {
    setMounted(true);
    setPendingCmd({ openOnly: true });
  };

  if (mounted) {
    return (
      <Suspense fallback={null}>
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
    <button
      type="button"
      id="floatingCalcFab"
      className="calc-fab"
      aria-label="打开科学计算器（快捷键 C）"
      title="打开科学计算器（快捷键 C / Ctrl+K）"
      onClick={handleOpen}
      onTouchStart={() => {
        longPressTimerRef.current = window.setTimeout(handleOpen, 420);
      }}
      onTouchEnd={() => {
        if (longPressTimerRef.current) clearTimeout(longPressTimerRef.current);
      }}
      onTouchCancel={() => {
        if (longPressTimerRef.current) clearTimeout(longPressTimerRef.current);
      }}
    >
      <Calculator size={22} strokeWidth={2.1} />
    </button>
  );
}
