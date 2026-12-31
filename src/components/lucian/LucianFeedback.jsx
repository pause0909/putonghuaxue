/* Lucian UX/UI Prompt #042 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#042 */
/* Lucian UX/UI Prompt #080 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#080 */
/* Lucian UX/UI Prompt #092 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#092 */
/* Lucian UX/UI Prompt #098 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#098 */
/* Lucian UX/UI Prompt #336 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#336 */
/* Lucian UX/UI Prompt #435 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#435 */
/* Lucian UX/UI Prompt #439 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#439 */
/* Lucian UX/UI Prompt #472 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#472 */

import { useEffect, useState } from 'react';
import { Bell, Check, SearchX, X } from 'lucide-react';

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

/**
 * #098 Lucian Rolling Odometer (replaces DawnUI Odometer)
 */
export function LucianOdometer({ value = 0, suffix = '', className = '' }) {
  const num = Number.isFinite(Number(value)) ? Math.max(0, Math.round(Number(value))) : 0;
  const chars = String(num).split('');
  return (
    <span className={`ux u098-odo ${className}`} aria-label={`${num}${suffix}`}>
      {chars.map((ch, idx) => (
        <span key={idx} className="u098-col" aria-hidden="true">
          <span className="u098-strip" style={{ transform: `translateY(${-Number(ch) * 10}%)` }}>
            {DIGITS.map((dg) => (
              <span key={dg}>{dg}</span>
            ))}
          </span>
        </span>
      ))}
      {suffix && <span aria-hidden="true">{suffix}</span>}
    </span>
  );
}

/**
 * #472 Lucian Segmented Progress Bar (replaces DawnUI ChapterBar)
 */
export function LucianChapterBar({ segments = [], onSelectSegment, className = '' }) {
  const [hoverIdx, setHoverIdx] = useState(-1);
  const activeSeg = hoverIdx >= 0 ? segments[hoverIdx] : null;
  const tipLeft = hoverIdx >= 0 && segments.length > 0 ? ((hoverIdx + 0.5) / segments.length) * 100 : 50;

  return (
    <div className={`ux u472-bar ${className}`} onMouseLeave={() => setHoverIdx(-1)}>
      <div
        className="u472-tip"
        style={{ left: `${Math.min(86, Math.max(14, tipLeft))}%`, opacity: activeSeg ? 1 : 0 }}
        aria-hidden={!activeSeg}
      >
        {activeSeg ? `${activeSeg.label} · ${Math.round((activeSeg.ratio || 0) * 100)}%` : ''}
      </div>
      <div className="u472-segs" role="group" aria-label="分章节掌握进度条">
        {segments.map((seg, i) => {
          const ratio = Math.max(0, Math.min(1, seg.ratio || 0));
          return (
            <button
              key={seg.id || i}
              type="button"
              className={`u472-seg ${hoverIdx === i ? 'is-hover' : ''}`}
              aria-label={`${seg.label}，进度 ${Math.round(ratio * 100)}%`}
              onMouseEnter={() => setHoverIdx(i)}
              onFocus={() => setHoverIdx(i)}
              onBlur={() => setHoverIdx(-1)}
              onClick={() => onSelectSegment?.(seg, i)}
            >
              <span className="u472-fill" style={{ transform: `scaleX(${ratio})` }} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * #042 Lucian Step Progress Wizard (replaces DawnUI StepProgress)
 */
export function LucianStepProgress({ statuses = [], className = '' }) {
  if (!statuses.length) return null;
  const doneCount = statuses.filter((s) => s === 'done' || s === 'wrong').length;
  const ratio =
    statuses.length > 1
      ? Math.min(doneCount, statuses.length - 1) / (statuses.length - 1)
      : doneCount > 0
        ? 1
        : 0;

  return (
    <div className={`ux u042-steps ${className}`} aria-label={`步骤进度 ${doneCount}/${statuses.length}`}>
      <i className="u042-line" aria-hidden="true">
        <b style={{ transform: `scaleX(${ratio})` }} />
      </i>
      {statuses.map((st, idx) => (
        <span
          key={idx}
          className={`u042-dot ${
            st === 'done' ? 'is-done' : st === 'wrong' ? 'is-wrong' : st === 'current' ? 'is-cur' : ''
          }`}
        >
          {st === 'done' ? <Check size={14} strokeWidth={2.2} /> : st === 'wrong' ? <X size={14} strokeWidth={2.2} /> : idx + 1}
        </span>
      ))}
    </div>
  );
}

/**
 * #336 Lucian Bottom/Side Sheet (replaces DawnUI BottomSheet)
 */
export function LucianSheet({ open = false, title = '', onClose, children }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <>
      <div className={`ux u336-backdrop ${open ? 'is-open' : ''}`} onClick={onClose} aria-hidden={!open} />
      <aside
        className={`ux u336-panel ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={title || '弹层面板'}
        aria-hidden={!open}
      >
        <div className="u336-handle" aria-hidden="true" />
        <div className="u336-head">
          <h2>{title}</h2>
          <button type="button" className="u002-btn is-ghost is-sm" onClick={onClose} aria-label="关闭">
            <X size={15} strokeWidth={1.75} />
            <span>关闭</span>
          </button>
        </div>
        <div className="u336-body">{children}</div>
      </aside>
    </>
  );
}

/**
 * #435 Lucian Stacking Toast Notifications (replaces DawnUI ToastStack)
 * Max 2 visible items, auto-dismiss time bar, zero residue.
 */
export function LucianToastStack({ toasts = [], onDismiss }) {
  if (!toasts.length) return null;
  return (
    <div className="ux u435-stack" role="status" aria-live="polite">
      {toasts.slice(0, 2).map((t) => (
        <div
          key={t.id}
          className={`u435-item ${t.tone === 'ok' ? 'is-ok' : t.tone === 'err' ? 'is-err' : ''}`}
          onClick={() => onDismiss?.(t.id)}
        >
          <span className="u435-ic" aria-hidden="true">
            {t.tone === 'ok' ? (
              <Check size={13} strokeWidth={2.4} />
            ) : t.tone === 'err' ? (
              <X size={13} strokeWidth={2.4} />
            ) : (
              <Bell size={13} strokeWidth={2} />
            )}
          </span>
          <span>{t.text}</span>
          <span className="u435-pb" aria-hidden="true">
            <i />
          </span>
        </div>
      ))}
    </div>
  );
}

/**
 * #080 Lucian Orbit Loader (replaces DawnUI OrbitDots)
 */
export function LucianLoader({ label = '正在按需加载…' }) {
  return (
    <div className="ux u080-loader" role="status" aria-live="polite">
      <span className="u080-ring" aria-hidden="true" />
      {label && <span>{label}</span>}
    </div>
  );
}

/**
 * #439 Lucian Skeleton Card (replaces DawnUI SkeletonLoad)
 */
export function LucianSkeleton({ lines = 3 }) {
  return (
    <div className="ux u439-sk" aria-hidden="true">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="u439-sk-bar"
          style={{ width: `${i === 0 ? 54 : i === lines - 1 ? 70 : 92}%` }}
        />
      ))}
    </div>
  );
}

/**
 * #092 Lucian Empty State Card
 */
export function LucianEmptyState({ title = '暂无匹配内容', description = '', actionLabel = '', onAction }) {
  return (
    <div className="ux u092-empty">
      <span className="u092-empty-ic" aria-hidden="true">
        <SearchX size={22} strokeWidth={1.75} />
      </span>
      <b>{title}</b>
      {description && <p>{description}</p>}
      {actionLabel && onAction && (
        <button type="button" className="u002-btn is-sm" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
