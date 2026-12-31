/* Lucian UX/UI Prompt #044 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#044 */
/* Lucian UX/UI Prompt #050 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#050 */
/* Lucian UX/UI Prompt #415 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#415 */
/* Lucian UX/UI Prompt #450 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#450 */

import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Check, ChevronDown, ChevronRight } from 'lucide-react';

/**
 * #050 Lucian Card Surface (replaces DawnUI TiltCard — zero 3D wobble/blur, crisp Lucian elevation)
 */
export function LucianCard({ as = 'div', className = '', children, interactive = false, onClick, ...rest }) {
  const Comp = as;
  return (
    <Comp
      className={`ux u050-card ${interactive ? 'is-interactive' : ''} ${className}`}
      onClick={onClick}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/**
 * #044 Lucian FAQ Accordion (replaces DawnUI AccordionItem)
 */
export function LucianAccordion({ id, isOpen, onToggle, headerLeft, headerRight, children, className = '' }) {
  return (
    <div id={id} className={`ux u044-it ${isOpen ? 'is-open' : ''} ${className}`}>
      <button type="button" className="u044-q" aria-expanded={isOpen} onClick={onToggle}>
        <div className="acc-left">{headerLeft}</div>
        <div className="acc-right">
          {headerRight}
          <span className="u044-pm" aria-hidden="true" />
        </div>
      </button>
      <div className="u044-body">
        <div>{isOpen ? children : null}</div>
      </div>
    </div>
  );
}

/**
 * #044 Lucian Disclosure / ShowMore (replaces DawnUI ShowMore)
 */
export function LucianShowMore({ isOpen, onToggle, label, icon, children, className = '' }) {
  return (
    <div className={`ux u044-it ${isOpen ? 'is-open' : ''} ${className}`}>
      <button type="button" className="u044-q" aria-expanded={isOpen} onClick={onToggle}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
          {icon}
          <span>{label}</span>
        </span>
        <span className="u044-pm" aria-hidden="true" />
      </button>
      <div className="u044-body">
        <div>{isOpen ? <div style={{ padding: '0 16px 14px' }}>{children}</div> : null}</div>
      </div>
    </div>
  );
}

/**
 * #415 Lucian Breadcrumb with Sibling Switcher (replaces DawnUI SiblingCrumbs)
 */
export function LucianBreadcrumb({ crumbs = [] }) {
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
    <nav className="ux u415-bc" ref={navRef} aria-label="路径导航">
      {crumbs.map((crumb, idx) => {
        const isLast = idx === crumbs.length - 1;
        const hasSiblings = Boolean(crumb.siblings?.length > 1);
        const isOpen = openIdx === idx;
        return (
          <span key={`${crumb.label}-${idx}`} className="u415-node">
            {idx > 0 && <ChevronRight size={13} strokeWidth={1.75} style={{ color: 'var(--ux-ink-3)' }} />}
            <button
              type="button"
              className={`u415-btn ${isLast ? 'is-current' : ''}`}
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
              <div className="u415-menu" role="listbox" aria-label={`${crumb.label} 切换`}>
                {crumb.siblings.map((sib, sIdx) => (
                  <button
                    key={`${sib.label}-${sIdx}`}
                    type="button"
                    role="option"
                    aria-selected={Boolean(sib.active)}
                    className={`u415-opt ${sib.active ? 'is-active' : ''}`}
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
 * #450 Lucian Back-to-Top with Reading Progress Ring (replaces DawnUI BackToTop)
 */
export function LucianBackToTop() {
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
      className={`ux u450-top ${visible ? 'is-visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="回到顶部"
      title="回到顶部"
    >
      <svg className="u450-rg" viewBox="0 0 44 44" aria-hidden="true">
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
