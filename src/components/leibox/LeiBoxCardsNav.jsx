/* LeiBox Cards & Navigation: perforated-stamp-cards, blister-dropdown, sailing-toc · https://ui.byunie.com */
import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Check, ChevronDown, ChevronRight } from 'lucide-react';

/**
 * LeiBox `perforated-stamp-cards` 纸质/深墨双主题卡片壳体
 */
export function LeiBoxCard({ as = 'div', className = '', children, interactive = false, tiltStrength, glareColor, onClick, ...rest }) {
  const Comp = as;
  return (
    <Comp
      className={`lb lb-stamp-card ${interactive ? 'is-interactive' : ''} ${className}`}
      onClick={onClick}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/**
 * LeiBox `blister-dropdown` 胶囊折叠手风琴
 */
export function LeiBoxAccordion({ id, isOpen, onToggle, headerLeft, headerRight, children, className = '' }) {
  return (
    <div id={id} className={`lb lb-blister ${isOpen ? 'is-open' : ''} ${className}`}>
      <button type="button" className="lb-blister-head" aria-expanded={isOpen} onClick={onToggle}>
        <div className="acc-left">{headerLeft}</div>
        <div className="acc-right">
          {headerRight}
          <span className="lb-blister-cue" aria-hidden="true">
            <ChevronDown size={14} strokeWidth={2} />
          </span>
        </div>
      </button>
      <div className="lb-blister-body">
        <div>{isOpen ? children : null}</div>
      </div>
    </div>
  );
}

/**
 * LeiBox `blister-dropdown` 展开更多折叠区
 */
export function LeiBoxShowMore({ isOpen, onToggle, label, icon, children, className = '' }) {
  return (
    <div className={`lb lb-blister ${isOpen ? 'is-open' : ''} ${className}`}>
      <button type="button" className="lb-blister-head" aria-expanded={isOpen} onClick={onToggle}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
          {icon}
          <span>{label}</span>
        </span>
        <span className="lb-blister-cue" aria-hidden="true">
          <ChevronDown size={14} strokeWidth={2} />
        </span>
      </button>
      <div className="lb-blister-body">
        <div>{isOpen ? <div style={{ padding: '0 16px 14px' }}>{children}</div> : null}</div>
      </div>
    </div>
  );
}

/**
 * LeiBox `blister-dropdown` 面包屑同级弹出菜单
 */
export function LeiBoxBreadcrumb({ crumbs = [] }) {
  const [openIdx, setOpenIdx] = useState(-1);
  const navRef = useRef(null);

  useEffect(() => {
    const onDocDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenIdx(-1);
    };
    document.addEventListener('mousedown', onDocDown);
    return () => document.removeEventListener('mousedown', onDocDown);
  }, []);

  return (
    <nav className="lb lb-bc" ref={navRef} aria-label="路径导航">
      {crumbs.map((crumb, idx) => {
        const isLast = idx === crumbs.length - 1;
        const hasSiblings = Boolean(crumb.siblings?.length > 1);
        const isOpen = openIdx === idx;
        return (
          <span key={`${crumb.label}-${idx}`} className="lb-bc-node">
            {idx > 0 && <ChevronRight size={13} strokeWidth={1.75} style={{ color: 'var(--lb-ink-3)' }} />}
            <button
              type="button"
              className={`lb-bc-btn ${isLast ? 'is-current' : ''}`}
              aria-haspopup={hasSiblings ? 'listbox' : undefined}
              aria-expanded={hasSiblings ? isOpen : undefined}
              onClick={() => {
                if (hasSiblings) setOpenIdx(isOpen ? -1 : idx);
                else crumb.onClick?.();
              }}
            >
              <span>{crumb.label}</span>
              {hasSiblings && <ChevronDown size={13} strokeWidth={1.75} />}
            </button>
            {isOpen && hasSiblings && (
              <div className="lb-bc-menu" role="listbox" aria-label={`${crumb.label} 切换`}>
                {crumb.siblings.map((sib, sIdx) => (
                  <button
                    key={`${sib.label}-${sIdx}`}
                    type="button"
                    role="option"
                    aria-selected={Boolean(sib.active)}
                    className={`lb-bc-opt ${sib.active ? 'is-active' : ''}`}
                    onClick={() => {
                      sib.onSelect?.();
                      setOpenIdx(-1);
                    }}
                  >
                    <span>{sib.label}</span>
                    {sib.active && <Check size={14} strokeWidth={2} />}
                  </button>
                ))}
              </div>
            )}
          </span>
        );
      })}
    </nav>
  );
}

/**
 * LeiBox `sailing-toc` 阅读进度环返回顶部按钮
 */
export function LeiBoxBackToTop() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY || document.documentElement.scrollTop || 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, top / max)));
      setVisible(top > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const R = 19.5;
  const CIRC = 2 * Math.PI * R;

  return (
    <button
      type="button"
      className={`lb lb-back-top ${visible ? 'is-visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="回到顶部"
      title="回到顶部"
    >
      <svg className="lb-back-top-rg" viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r={R} className="tr" />
        <circle
          cx="22"
          cy="22"
          r={R}
          className="pr"
          strokeDasharray={CIRC}
          strokeDashoffset={CIRC * (1 - progress)}
        />
      </svg>
      <ArrowUp size={17} strokeWidth={2} aria-hidden="true" />
    </button>
  );
}
