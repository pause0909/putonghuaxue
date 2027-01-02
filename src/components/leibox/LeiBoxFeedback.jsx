/* LeiBox Feedback: nav-serif-drawer, dot-status, ai-generating, sailing-toc · https://ui.byunie.com */
import { useEffect, useState } from 'react';
import { Bell, Check, SearchX, X } from 'lucide-react';

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

/**
 * 轻量数字滚轮（LeiBox 主题令牌适配）
 */
export function LeiBoxOdometer({ value = 0, suffix = '', className = '' }) {
  const num = Number.isFinite(Number(value)) ? Math.max(0, Math.round(Number(value))) : 0;
  const chars = String(num).split('');
  return (
    <span className={`lb lb-odo ${className}`} aria-label={`${num}${suffix}`}>
      {chars.map((ch, idx) => (
        <span key={idx} className="lb-odo-col" aria-hidden="true">
          <span className="lb-odo-strip" style={{ transform: `translateY(${-Number(ch) * 10}%)` }}>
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
 * LeiBox `sailing-toc` 章节分段掌握航迹进度条
 */
export function LeiBoxChapterBar({ segments = [], onSelectSegment, className = '' }) {
  const [hoverIdx, setHoverIdx] = useState(-1);
  const activeSeg = hoverIdx >= 0 ? segments[hoverIdx] : null;
  const tipLeft = hoverIdx >= 0 && segments.length > 0 ? ((hoverIdx + 0.5) / segments.length) * 100 : 50;

  return (
    <div className={`lb lb-sailing-bar ${className}`} onMouseLeave={() => setHoverIdx(-1)}>
      <div
        className="lb-sailing-tip"
        style={{ left: `${Math.min(86, Math.max(14, tipLeft))}%`, opacity: activeSeg ? 1 : 0 }}
        aria-hidden={!activeSeg}
      >
        {activeSeg ? `${activeSeg.label} · ${Math.round((activeSeg.ratio || 0) * 100)}%` : ''}
      </div>
      <div className="lb-sailing-segs" role="group" aria-label="分章节掌握进度条">
        {segments.map((seg, i) => {
          const ratio = Math.max(0, Math.min(1, seg.ratio || 0));
          return (
            <button
              key={seg.id || i}
              type="button"
              className={`lb-sailing-seg ${hoverIdx === i ? 'is-hover' : ''}`}
              aria-label={`${seg.label}，进度 ${Math.round(ratio * 100)}%`}
              onMouseEnter={() => setHoverIdx(i)}
              onFocus={() => setHoverIdx(i)}
              onBlur={() => setHoverIdx(-1)}
              onClick={() => onSelectSegment?.(seg, i)}
            >
              <span className="lb-sailing-fill" style={{ transform: `scaleX(${ratio})` }} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * LeiBox `sailing-toc` 虚线航迹步骤进度条
 */
export function LeiBoxStepProgress({ statuses = [], className = '' }) {
  if (!statuses.length) return null;
  const doneCount = statuses.filter((s) => s === 'done' || s === 'wrong').length;
  const ratio =
    statuses.length > 1
      ? Math.min(doneCount, statuses.length - 1) / (statuses.length - 1)
      : doneCount > 0
        ? 1
        : 0;

  return (
    <div className={`lb lb-steps ${className}`} aria-label={`步骤进度 ${doneCount}/${statuses.length}`}>
      <i className="lb-steps-line" aria-hidden="true">
        <b style={{ transform: `scaleX(${ratio})` }} />
      </i>
      {statuses.map((st, idx) => (
        <span
          key={idx}
          className={`lb-step-dot ${
            st === 'done' ? 'is-done' : st === 'wrong' ? 'is-wrong' : st === 'current' ? 'is-cur' : ''
          }`}
        >
          {st === 'done' ? (
            <Check size={14} strokeWidth={2.2} />
          ) : st === 'wrong' ? (
            <X size={14} strokeWidth={2.2} />
          ) : (
            idx + 1
          )}
        </span>
      ))}
    </div>
  );
}

/**
 * LeiBox `nav-serif-drawer` 衬线侧滑/底弹抽屉（设置 / 附录 / 成就弹层）
 */
export function LeiBoxSheet({ open = false, title = '', onClose, children }) {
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
      <div className={`lb lb-drawer-backdrop ${open ? 'is-open' : ''}`} onClick={onClose} aria-hidden={!open} />
      <aside
        className={`lb lb-drawer-panel ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={title || '弹层面板'}
        aria-hidden={!open}
      >
        <div className="lb-drawer-handle" aria-hidden="true" />
        <div className="lb-drawer-head">
          <h2>{title}</h2>
          <button type="button" className="lb lb-tactile-btn is-ghost is-sm" onClick={onClose} aria-label="关闭">
            <span className="lb-tactile-outer">
              <span className="lb-tactile-inner">
                <X size={15} strokeWidth={1.75} />
                <span>关闭</span>
              </span>
            </span>
          </button>
        </div>
        <div className="lb-drawer-body">{children}</div>
      </aside>
    </>
  );
}

/**
 * LeiBox `dot-status` 胶囊状态通知栈（最多 2 条，自动淡出，永不残留）
 */
export function LeiBoxToastStack({ toasts = [], onDismiss }) {
  if (!toasts.length) return null;
  return (
    <div className="lb lb-dot-stack" role="status" aria-live="polite">
      {toasts.slice(0, 2).map((t) => (
        <div
          key={t.id}
          className={`lb-dot-toast ${t.tone === 'ok' ? 'is-ok' : t.tone === 'err' ? 'is-err' : ''}`}
          onClick={() => onDismiss?.(t.id)}
        >
          <span className="lb-dot-ic" aria-hidden="true">
            {t.tone === 'ok' ? (
              <Check size={13} strokeWidth={2.4} />
            ) : t.tone === 'err' ? (
              <X size={13} strokeWidth={2.4} />
            ) : (
              <Bell size={13} strokeWidth={2} />
            )}
          </span>
          <span>{t.text}</span>
          <span className="lb-dot-pb" aria-hidden="true">
            <i />
          </span>
        </div>
      ))}
    </div>
  );
}

/**
 * LeiBox `ai-generating` 轻量 3×3 点阵呼吸加载反馈
 */
export function LeiBoxLoader({ label = '正在按需加载…' }) {
  return (
    <div className="lb lb-matrix-loader" role="status" aria-live="polite">
      <span className="lb-matrix-grid" aria-hidden="true">
        {Array.from({ length: 9 }).map((_, idx) => (
          <i key={idx} />
        ))}
      </span>
      {label && <span>{label}</span>}
    </div>
  );
}

/**
 * LeiBox `ai-generating` 骨架占位卡片
 */
export function LeiBoxSkeleton({ lines = 3 }) {
  return (
    <div className="lb lb-skeleton" aria-hidden="true">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="lb-skeleton-bar"
          style={{ width: `${i === 0 ? 54 : i === lines - 1 ? 70 : 92}%` }}
        />
      ))}
    </div>
  );
}

/**
 * LeiBox `dot-status` 空状态反馈卡片
 */
export function LeiBoxEmptyState({ title = '暂无匹配内容', description = '', actionLabel = '', onAction }) {
  return (
    <div className="lb lb-empty">
      <span className="lb-empty-ic" aria-hidden="true">
        <SearchX size={22} strokeWidth={1.75} />
      </span>
      <b>{title}</b>
      {description && <p>{description}</p>}
      {actionLabel && onAction && (
        <button type="button" className="lb lb-tactile-btn is-sm" onClick={onAction}>
          <span className="lb-tactile-outer">
            <span className="lb-tactile-inner">{actionLabel}</span>
          </span>
        </button>
      )}
    </div>
  );
}
