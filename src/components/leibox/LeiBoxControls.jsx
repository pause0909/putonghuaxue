/* LeiBox Controls: status-picker, nav-expanding-pill, stacked-metadata, glass-tab-menu · https://ui.byunie.com */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Check, Moon, Sun, X } from 'lucide-react';

/**
 * LeiBox `status-picker` 弹性开关
 */
export function LeiBoxSwitch({ checked = false, onChange, label, className = '', id }) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      className={`lb lb-switch ${checked ? 'is-on' : ''} ${className}`}
      onClick={() => onChange?.(!checked)}
    >
      <span className="lb-switch-track" aria-hidden="true">
        <span className="lb-switch-knob" />
      </span>
      {label && <span>{label}</span>}
    </button>
  );
}

/**
 * LeiBox `nav-expanding-pill` + `status-picker` 日夜主题切换胶囊
 */
export function LeiBoxThemeSwitch({ theme = 'dark', onToggle, id = 'leiboxThemeSwitch', className = '' }) {
  const isDark = theme === 'dark';
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? '当前深色主题，点击切换到浅色暖纸主题' : '当前浅色暖纸主题，点击切换到深色主题'}
      className={`lb lb-theme-pill ${isDark ? 'is-dark' : 'is-light'} ${className}`}
      onClick={() => onToggle?.(isDark ? 'light' : 'dark')}
    >
      <span className="lb-theme-knob" aria-hidden="true">
        {isDark ? <Moon size={13} strokeWidth={2.1} /> : <Sun size={13} strokeWidth={2.1} />}
      </span>
    </button>
  );
}

/**
 * LeiBox `stacked-metadata` 弹簧胶囊标签
 */
export function LeiBoxChip({ selected = false, onClick, children, className = '', ...rest }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={`lb lb-meta-chip ${selected ? 'is-on' : ''} ${className}`}
      onClick={onClick}
      {...rest}
    >
      <span className="lb-meta-chip-ic" aria-hidden="true">
        <Check size={14} strokeWidth={2.4} />
      </span>
      <span>{children}</span>
    </button>
  );
}

/**
 * LeiBox `glass-tab-menu` 滑动选中块分段选项卡
 */
export function LeiBoxPillTabs({ tabs = [], activeId, onChange, className = '', ariaLabel = '选项卡' }) {
  const trackRef = useRef(null);
  const btnRefs = useRef([]);
  const [pill, setPill] = useState({ x: 4, w: 0, ready: false });

  const measure = () => {
    const idx = Math.max(0, tabs.findIndex((t) => t.id === activeId));
    const el = btnRefs.current[idx];
    if (el) {
      setPill({ x: el.offsetLeft, w: el.offsetWidth, ready: true });
    }
  };

  useLayoutEffect(measure, [activeId, tabs]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    return () => ro.disconnect();
  }, [activeId, tabs]);

  const onKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const dir = e.key === 'ArrowRight' ? 1 : -1;
      const next = (idx + dir + tabs.length) % tabs.length;
      onChange?.(tabs[next].id);
      btnRefs.current[next]?.focus();
    }
  };

  return (
    <div className={`lb lb-pill-tabs ${className}`} ref={trackRef} role="tablist" aria-label={ariaLabel}>
      {pill.ready && (
        <span
          className="lb-pill-slider"
          aria-hidden="true"
          style={{ width: `${pill.w}px`, transform: `translateX(${pill.x}px)` }}
        />
      )}
      {tabs.map((tab, idx) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            ref={(el) => {
              btnRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`lb-pill-tab ${isActive ? 'is-active' : ''}`}
            onClick={() => onChange?.(tab.id)}
            onKeyDown={(e) => onKeyDown(e, idx)}
          >
            {tab.icon}
            <span>{tab.label}</span>
            {tab.badge}
          </button>
        );
      })}
    </div>
  );
}

/**
 * LeiBox `glass-tab-menu` 下划线滑动选项卡
 */
export function LeiBoxUnderlineTabs({ tabs = [], activeId, onChange, className = '', ariaLabel = '标签页' }) {
  const trackRef = useRef(null);
  const btnRefs = useRef([]);
  const [line, setLine] = useState({ x: 0, w: 0, ready: false });

  const measure = () => {
    const idx = Math.max(0, tabs.findIndex((t) => t.id === activeId));
    const el = btnRefs.current[idx];
    if (el) {
      setLine({ x: el.offsetLeft, w: el.offsetWidth, ready: true });
    }
  };

  useLayoutEffect(measure, [activeId, tabs]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    return () => ro.disconnect();
  }, [activeId, tabs]);

  return (
    <div className={`lb lb-ul-tabs ${className}`} ref={trackRef} role="tablist" aria-label={ariaLabel}>
      {tabs.map((tab, idx) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            ref={(el) => {
              btnRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`lb-ul-tab ${isActive ? 'is-active' : ''}`}
            onClick={() => onChange?.(tab.id)}
          >
            {tab.label}
            {tab.badge}
          </button>
        );
      })}
      {line.ready && (
        <i
          className="lb-ul-line"
          aria-hidden="true"
          style={{ width: `${line.w}px`, transform: `translateX(${line.x}px)` }}
        />
      )}
    </div>
  );
}

/**
 * LeiBox `tactile-push-button` + `status-picker` 做题单选卡（对绿错红反馈）
 */
export function LeiBoxQuizOption({
  letter,
  children,
  state = 'idle', // 'idle' | 'selected' | 'correct' | 'wrong' | 'dim'
  disabled = false,
  onClick,
  className = '',
}) {
  const cls = [
    'lb',
    'lb-quiz-opt',
    state === 'selected' ? 'is-selected' : '',
    state === 'correct' ? 'is-correct' : '',
    state === 'wrong' ? 'is-wrong' : '',
    state === 'dim' ? 'is-dim' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type="button" className={cls} disabled={disabled} onClick={onClick} data-option={letter}>
      <span className="lb-quiz-opt-main">
        {letter !== undefined && letter !== null && (
          <span className="lb-quiz-dot" aria-hidden="true">
            {letter}
          </span>
        )}
        <span className="lb-quiz-txt">{children}</span>
      </span>

      {state === 'correct' && (
        <span className="lb-quiz-mark" aria-hidden="true">
          <Check size={14} strokeWidth={2.5} />
        </span>
      )}

      {state === 'wrong' && (
        <span className="lb-quiz-mark" aria-hidden="true">
          <X size={14} strokeWidth={2.5} />
        </span>
      )}
    </button>
  );
}
