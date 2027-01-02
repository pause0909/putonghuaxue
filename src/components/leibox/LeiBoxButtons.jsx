/* LeiBox Tactile Push Button Family · Source: https://ui.byunie.com/docs/animations/tactile-push-button */
import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Download, Search, Trash2 } from 'lucide-react';

/**
 * LeiBox `tactile-push-button` — 立体按压按钮（纯 CSS 双层外框+内凹按压反馈）
 */
export function LeiBoxButton({
  variant = 'secondary', // 'primary' | 'secondary' | 'ghost' | 'danger'
  size = 'md', // 'md' | 'sm'
  weight: _weight,
  className = '',
  children,
  disabled = false,
  onClick,
  type = 'button',
  ...rest
}) {
  const cls = [
    'lb',
    'lb-tactile-btn',
    variant !== 'secondary' ? `is-${variant}` : '',
    size === 'sm' ? 'is-sm' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} disabled={disabled} className={cls} onClick={onClick} {...rest}>
      <span className="lb-tactile-outer">
        <span className="lb-tactile-inner">{children}</span>
      </span>
    </button>
  );
}

/**
 * LeiBox `tactile-push-button` 状态切换胶囊
 */
export function LeiBoxTogglePill({
  active = false,
  offLabel = '标记为已弄懂',
  onLabel = '已掌握本节概念',
  onClick,
  className = '',
}) {
  return (
    <button
      type="button"
      className={`lb lb-toggle-pill ${active ? 'is-on' : ''} ${className}`}
      aria-pressed={active}
      onClick={onClick}
    >
      <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
        <path d={active ? 'M5 12.5L9.5 17M9.5 17L19 7.5' : 'M12 5L12 19M5 12L19 12'} />
      </svg>
      <span>{active ? onLabel : offLabel}</span>
    </button>
  );
}

/**
 * LeiBox `tactile-push-button` 长按二次确认按钮（危险操作防误触）
 */
export function LeiBoxHoldButton({
  label = '按住 1.2 秒清空全部本地记录',
  holdingLabel = '继续按住确认清空…',
  doneLabel = '已清空全部记录',
  holdSeconds = 1.15,
  onConfirm,
  className = '',
}) {
  const btnRef = useRef(null);
  const rafRef = useRef(0);
  const resetTimerRef = useRef(0);
  const stateRef = useRef({ p: 0, holding: false, done: false, last: 0 });
  const [phase, setPhase] = useState('idle');

  useEffect(() => {
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.clearTimeout(resetTimerRef.current);
    };
  }, []);

  const paint = (v) => {
    if (btnRef.current) {
      btnRef.current.style.setProperty('--p', v.toFixed(4));
      btnRef.current.classList.toggle('is-filled', v > 0.52);
    }
  };

  const tick = (now) => {
    const st = stateRef.current;
    const dt = (now - (st.last || now)) / 1000;
    st.last = now;
    st.p = st.holding ? Math.min(1, st.p + dt / holdSeconds) : Math.max(0, st.p - dt / (holdSeconds * 0.4));
    paint(st.p);
    if (st.holding && st.p >= 1) {
      st.holding = false;
      st.done = true;
      rafRef.current = 0;
      setPhase('done');
      onConfirm?.();
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = window.setTimeout(() => {
        st.done = false;
        st.p = 0;
        paint(0);
        setPhase('idle');
      }, 1300);
      return;
    }
    if (st.holding || st.p > 0) {
      rafRef.current = requestAnimationFrame(tick);
    } else {
      rafRef.current = 0;
      st.last = 0;
    }
  };

  const startHold = () => {
    const st = stateRef.current;
    if (st.done) return;
    const reduced =
      typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      st.p = 1;
      paint(1);
      st.done = true;
      setPhase('done');
      onConfirm?.();
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = window.setTimeout(() => {
        st.done = false;
        st.p = 0;
        paint(0);
        setPhase('idle');
      }, 1000);
      return;
    }
    st.holding = true;
    setPhase('holding');
    if (!rafRef.current) {
      st.last = 0;
      rafRef.current = requestAnimationFrame(tick);
    }
  };

  const stopHold = () => {
    const st = stateRef.current;
    if (!st.holding) return;
    st.holding = false;
    if (!st.done) setPhase('idle');
    if (!rafRef.current && st.p > 0) {
      st.last = 0;
      rafRef.current = requestAnimationFrame(tick);
    }
  };

  const text = phase === 'done' ? doneLabel : phase === 'holding' ? holdingLabel : label;

  return (
    <button
      ref={btnRef}
      type="button"
      className={`lb lb-hold-btn ${phase === 'holding' ? 'is-holding' : ''} ${phase === 'done' ? 'is-done' : ''} ${className}`}
      onPointerDown={(e) => {
        if (e.button === 0) startHold();
      }}
      onPointerUp={stopHold}
      onPointerLeave={stopHold}
      onPointerCancel={stopHold}
      onKeyDown={(e) => {
        if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
          e.preventDefault();
          startHold();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === ' ' || e.key === 'Enter') stopHold();
      }}
    >
      <span className="lb-hold-fill" aria-hidden="true" />
      <span className="lb-hold-lab">
        {phase === 'done' ? <Check size={16} strokeWidth={1.75} /> : <Trash2 size={16} strokeWidth={1.75} />}
        <span>{text}</span>
      </span>
    </button>
  );
}

/**
 * LeiBox `tactile-push-button` 进度导出按钮
 */
export function LeiBoxDownloadButton({ label = '导出学习记录 JSON', onDownload, className = '' }) {
  const [stage, setStage] = useState('idle');
  const [prog, setProg] = useState(0);
  const rafRef = useRef(0);
  const timerRef = useRef(0);

  useEffect(() => {
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = () => {
    if (stage !== 'idle') return;
    onDownload?.();
    setStage('run');
    setProg(0);
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / 520);
      setProg(p);
      if (p < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setStage('done');
        timerRef.current = window.setTimeout(() => {
          setStage('idle');
          setProg(0);
        }, 1400);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  return (
    <button
      type="button"
      className={`lb lb-dl-btn ${stage === 'done' ? 'is-done' : ''} ${className}`}
      style={{ '--p': prog.toFixed(3) }}
      onClick={handleClick}
    >
      <span className="lb-dl-bar" aria-hidden="true" />
      <span className="lb-dl-in">
        {stage === 'done' ? <Check size={16} strokeWidth={1.75} /> : <Download size={16} strokeWidth={1.75} />}
        <span>{stage === 'done' ? '已导出' : stage === 'run' ? `${Math.round(prog * 100)}%` : label}</span>
      </span>
    </button>
  );
}

/**
 * LeiBox `tactile-push-button` 一键复制按钮
 */
export function LeiBoxCopyButton({ text = '', label = '复制', copiedLabel = '已复制', onCopied, className = '' }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(0);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const handleCopy = () => {
    if (text && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopied(true);
    onCopied?.();
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      className={`lb lb-copy-btn ${copied ? 'is-copied' : ''} ${className}`}
      onClick={handleCopy}
    >
      {copied ? <Check size={15} strokeWidth={2} /> : <Copy size={15} strokeWidth={1.75} />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}

/**
 * LeiBox `nav-expanding-pill` + `tactile-push-button` 顶部搜索触发胶囊
 */
export function LeiBoxCmdKButton({ id = 'btnOpenFullSearch', label = '搜索', shortcut = '/', onClick, className = '' }) {
  return (
    <button
      type="button"
      id={id}
      className={`lb lb-cmdk-btn ${className}`}
      aria-label={`打开全站搜索（快捷键 ${shortcut}）`}
      title={`搜索物质、知识点与习题（${shortcut}）`}
      onClick={onClick}
    >
      <Search size={16} strokeWidth={1.75} aria-hidden="true" />
      <span className="minimal-search-label">{label}</span>
      <kbd className="lb-cmdk-k minimal-search-label" aria-hidden="true">{shortcut}</kbd>
    </button>
  );
}
