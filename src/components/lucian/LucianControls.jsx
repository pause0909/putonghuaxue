/* Lucian UX/UI Prompt #013 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#013 */
/* Lucian UX/UI Prompt #015 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#015 */
/* Lucian UX/UI Prompt #019 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#019 */
/* Lucian UX/UI Prompt #039 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#039 */
/* Lucian UX/UI Prompt #048 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#048 */
/* Lucian UX/UI Prompt #433 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#433 */
/* Lucian UX/UI Prompt #447 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#447 */

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Check, Moon, Sun, X } from 'lucide-react';

/**
 * #013 / #433 Lucian Stretchy Switch (replaces DawnUI ElasticSwitch)
 */
export function LucianSwitch({ checked = false, onChange, label, className = '', id }) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      className={`ux u013-wrap ${checked ? 'is-on' : ''} ${className}`}
      onClick={() => onChange?.(!checked)}
    >
      <span className="u013-track" aria-hidden="true">
        <span className="u013-knob" />
      </span>
      {label && <span>{label}</span>}
    </button>
  );
}

/**
 * #447 Lucian Day-Night Theme Switch
 */
export function LucianThemeSwitch({ theme = 'dark', onToggle, id = 'lucianThemeSwitch', className = '' }) {
  const isDark = theme === 'dark';
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? '当前深色主题，点击切换到浅色暖纸主题' : '当前浅色暖纸主题，点击切换到深色主题'}
      className={`ux u447-b ${isDark ? 'is-dark' : 'is-light'} ${className}`}
      onClick={() => onToggle?.(isDark ? 'light' : 'dark')}
    >
      <span className="u447-th" aria-hidden="true">
        {isDark ? <Moon size={14} strokeWidth={2} /> : <Sun size={14} strokeWidth={2} />}
      </span>
    </button>
  );
}

/**
 * #019 Lucian Multi-Select Chip (replaces DawnUI ChipSelect)
 */
export function LucianChip({ selected = false, onClick, children, className = '', ...rest }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={`ux u019-chip ${selected ? 'is-on' : ''} ${className}`}
      onClick={onClick}
      {...rest}
    >
      <span className="u019-ic" aria-hidden="true">
        <Check size={14} strokeWidth={2.4} />
      </span>
      <span>{children}</span>
    </button>
  );
}

/**
 * #039 Lucian Sliding Pill Tabs (replaces DawnUI ElasticTabs)
 */
export function LucianPillTabs({ tabs = [], activeId, onChange, className = '', ariaLabel = '选项卡' }) {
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
    <div className={`ux u039-tabs ${className}`} ref={trackRef} role="tablist" aria-label={ariaLabel}>
      {pill.ready && (
        <span
          className="u039-pill"
          aria-hidden="true"
          style={{ width: `${pill.w}px`, transform: `translateX(${pill.x}px)` }}
        />
      )}
      {tabs.map((tab, idx) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            ref={(el) => { btnRefs.current[idx] = el; }}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`u039-tab ${isActive ? 'is-active' : ''}`}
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
 * #048 Lucian Underline Tabs (replaces DawnUI UnderlineTabs)
 */
export function LucianUnderlineTabs({ tabs = [], activeId, onChange, className = '', ariaLabel = '标签页' }) {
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
    <div className={`ux u048-tabs ${className}`} ref={trackRef} role="tablist" aria-label={ariaLabel}>
      {tabs.map((tab, idx) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            ref={(el) => { btnRefs.current[idx] = el; }}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`u048-tab ${isActive ? 'is-active' : ''}`}
            onClick={() => onChange?.(tab.id)}
          >
            {tab.label}
            {tab.badge}
          </button>
        );
      })}
      {line.ready && (
        <i
          className="u048-line"
          aria-hidden="true"
          style={{ width: `${line.w}px`, transform: `translateX(${line.x}px)` }}
        />
      )}
    </div>
  );
}

/**
 * #015 / #433 Lucian Quiz Radio Option Card (replaces DawnUI QuizOption)
 */
export function LucianQuizOption({
  letter,
  children,
  state = 'idle', // 'idle' | 'selected' | 'correct' | 'wrong' | 'dim'
  disabled = false,
  onClick,
  className = '',
}) {
  const cls = [
    'ux',
    'u015-opt',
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
      <span className="u015-opt-main">
        {letter !== undefined && letter !== null && (
          <span className="u015-dot" aria-hidden="true">
            {letter}
          </span>
        )}
        <span className="u015-txt">{children}</span>
      </span>

      {state === 'correct' && (
        <span className="u015-mark" aria-hidden="true">
          <Check size={14} strokeWidth={2.5} />
        </span>
      )}

      {state === 'wrong' && (
        <span className="u015-mark" aria-hidden="true">
          <X size={14} strokeWidth={2.5} />
        </span>
      )}
    </button>
  );
}
