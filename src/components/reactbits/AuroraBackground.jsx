/**
 * AuroraBackground — inspired by React Bits Aurora (https://github.com/DavidHDev/react-bits)
 * Licensed under MIT + Commons Clause v1.0, Copyright (c) 2026 David Haz.
 * Deep midnight blue-black gradient + 2 soft radial orbs (zero filter:blur GPU cost).
 * Automatically pauses drift during scroll or when tab is hidden.
 */
import { useEffect } from 'react';
import './reactbits.css';

export default function AuroraBackground({ theme = 'indigo' }) {
  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return undefined;
    const root = document.documentElement;
    root.dataset.pageHidden = document.hidden ? '1' : '0';
    root.dataset.scrolling = '0';

    const onVis = () => {
      root.dataset.pageHidden = document.hidden ? '1' : '0';
    };

    let scrollTimer = null;
    const onScroll = () => {
      if (root.dataset.scrolling !== '1') {
        root.dataset.scrolling = '1';
      }
      if (scrollTimer) window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        root.dataset.scrolling = '0';
      }, 180);
    };

    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (scrollTimer) window.clearTimeout(scrollTimer);
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className={`rb-aurora rb-aurora--${theme}`} aria-hidden="true">
      <div className="rb-aurora-orb rb-aurora-orb-1" />
      <div className="rb-aurora-orb rb-aurora-orb-2" />
    </div>
  );
}
