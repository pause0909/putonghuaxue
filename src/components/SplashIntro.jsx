/**
 * Editorial Figma-Canvas Launch Intro for Putonghuaxue
 * Inspired by the warm drafting-paper & Figma selection aesthetic of winc.si.
 * Pure GPU-composited CSS animations (no GSAP / Three.js / image assets),
 * auto-degrades blur on mobile & low-end devices, and completes within 1.7s.
 */

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import './splash.css';

const SPLASH_PLAYED_KEY = 'pt_splash_played_session_v1';

// Total duration strictly inside 1.2s–1.8s (including cold-boot budget cap):
// 0.00–0.56s emblem intro -> recede, 0.24–0.72s text focus-in,
// 0.60–1.04s Figma boxes + pills + cursors, 1.26s start exit, 1.50s unmount.
const EXIT_START_MS = 1260;
const TOTAL_DONE_MS = 1500;
const MAX_WALL_FROM_NAV_MS = 1720;
const MIN_DISPLAY_MS = 1200;
const SKIP_DONE_MS = 160;

const HANDLES = ['tl', 'tc', 'tr', 'ml', 'mr', 'bl', 'bc', 'br'];

const COLLABORATORS = [
  { id: 1, label: '复习中', color: '#E05A47' },
  { id: 2, label: 'H₂O', color: '#2E9E6B' },
  { id: 3, label: 'sp³', color: '#7C5CE6' },
];

function hasPlayedSplash() {
  try {
    return typeof sessionStorage !== 'undefined' && sessionStorage.getItem(SPLASH_PLAYED_KEY) === '1';
  } catch {
    return false;
  }
}

function markSplashPlayed() {
  try {
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem(SPLASH_PLAYED_KEY, '1');
    }
  } catch {
    // ignore storage errors
  }
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function shouldUseLiteMode() {
  if (typeof window === 'undefined') return true;
  const isNarrowOrTouch =
    window.innerWidth <= 768 ||
    (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  const lowCores =
    typeof navigator !== 'undefined' &&
    typeof navigator.hardwareConcurrency === 'number' &&
    navigator.hardwareConcurrency <= 4;
  const lowMemory =
    typeof navigator !== 'undefined' &&
    typeof navigator.deviceMemory === 'number' &&
    navigator.deviceMemory <= 4;
  const saveData =
    typeof navigator !== 'undefined' &&
    navigator.connection &&
    navigator.connection.saveData === true;
  return Boolean(isNarrowOrTouch || lowCores || lowMemory || saveData);
}

function FoldedFlaskEmblem() {
  return (
    <svg
      className="winc-splash-emblem"
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="wsFacetLight" x1="28" y1="14" x2="72" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#99F6FF" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient id="wsFacetMid" x1="48" y1="22" x2="88" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="55%" stopColor="#0D99FF" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id="wsFacetDeep" x1="58" y1="54" x2="96" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id="wsFacetAqua" x1="24" y1="62" x2="64" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#67E8F9" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <radialGradient id="wsFloorShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft grounded shadow (pure vector, zero GPU filter pass) */}
      <ellipse cx="60" cy="110" rx="34" ry="5.5" fill="url(#wsFloorShadow)" />

      {/* Folded geometric flask neck */}
      <polygon points="48,14 60,14 60,36 49,38" fill="url(#wsFacetLight)" />
      <polygon points="60,14 72,14 71,38 60,36" fill="url(#wsFacetMid)" />
      <polygon points="45,14 75,14 72,19 48,19" fill="#BAE6FD" fillOpacity="0.88" />

      {/* Upper left & right folded body facets */}
      <polygon points="49,38 60,36 60,64 26,86" fill="url(#wsFacetLight)" />
      <polygon points="60,36 71,38 94,86 60,64" fill="url(#wsFacetMid)" />

      {/* Lower left & right folded prism liquid planes */}
      <polygon points="26,86 60,64 60,102 32,102" fill="url(#wsFacetAqua)" />
      <polygon points="60,64 94,86 88,102 60,102" fill="url(#wsFacetDeep)" />

      {/* Inner crystalline tetrahedral core facet */}
      <polygon
        points="60,48 76,76 60,86 44,76"
        fill="#E0F2FE"
        fillOpacity="0.24"
        stroke="#FFFFFF"
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />
      {/* Crisp origami fold ridges */}
      <path
        d="M60 14V102M49 38L60 64L71 38M26 86L60 64L94 86"
        stroke="#FFFFFF"
        strokeOpacity="0.42"
        strokeWidth="0.95"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FigmaSelectionChrome({ dimText }) {
  return (
    <>
      <span className="winc-box-chrome" aria-hidden="true">
        {HANDLES.map((pos) => (
          <span key={pos} className={`winc-handle winc-handle--${pos}`} />
        ))}
      </span>
      <span className="winc-dim-pill" aria-hidden="true">
        {dimText}
      </span>
    </>
  );
}

function CollaboratorCursor({ id, label, color }) {
  return (
    <span className={`winc-cursor winc-cursor--${id}`} aria-hidden="true">
      <svg
        className="winc-cursor-arrow"
        viewBox="0 0 16 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M1.5 1.5L13.5 7.4L7.9 9.2L5.5 15.2L1.5 1.5Z"
          fill={color}
          stroke="var(--ws-cursor-stroke)"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
      </svg>
      <span className="winc-cursor-badge" style={{ backgroundColor: color }}>
        {label}
      </span>
    </span>
  );
}

export default function SplashIntro() {
  const [mounted, setMounted] = useState(() => !prefersReducedMotion() && !hasPlayedSplash());
  const [phase, setPhase] = useState('running'); // 'running' | 'exiting' | 'skipping'
  const [liteMode] = useState(() => shouldUseLiteMode());
  const [dims, setDims] = useState({ title: '340 × 86', desc: '520 × 110' });

  const titleBoxRef = useRef(null);
  const descBoxRef = useRef(null);
  const timersRef = useRef([]);
  const finishedRef = useRef(false);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const finalize = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    clearTimers();
    markSplashPlayed();
    document.documentElement.dataset.splash = 'done';
    setMounted(false);
  }, [clearTimers]);

  const handleSkip = useCallback(() => {
    if (finishedRef.current) return;
    clearTimers();
    setPhase('skipping');
    const id = window.setTimeout(finalize, SKIP_DONE_MS);
    timersRef.current.push(id);
  }, [clearTimers, finalize]);

  // Measure actual rendered box dimensions ONCE before first paint (zero reflow during animation)
  useLayoutEffect(() => {
    if (!mounted) return;
    const tEl = titleBoxRef.current;
    const dEl = descBoxRef.current;
    if (!tEl || !dEl) return;
    const tw = Math.round(tEl.offsetWidth);
    const th = Math.round(tEl.offsetHeight);
    const dw = Math.round(dEl.offsetWidth);
    const dh = Math.round(dEl.offsetHeight);
    if (tw > 0 && th > 0 && dw > 0 && dh > 0) {
      setDims({
        title: `${tw} × ${th}`,
        desc: `${dw} × ${dh}`,
      });
    }
  }, [mounted]);

  // Timeline scheduler & skip/dismiss listeners
  useEffect(() => {
    if (!mounted) {
      document.documentElement.dataset.splash = 'done';
      return undefined;
    }

    if (prefersReducedMotion()) {
      finalize();
      return undefined;
    }

    document.documentElement.dataset.splash = 'running';

    // Cap total wall-clock time from navigation start <= 1.72s (strictly within 1.8s)
    const elapsedSinceNav = typeof performance !== 'undefined' ? performance.now() : 0;
    const totalMs = Math.max(
      MIN_DISPLAY_MS,
      Math.min(TOTAL_DONE_MS, Math.round(MAX_WALL_FROM_NAV_MS - elapsedSinceNav))
    );
    const exitMs = Math.max(1020, Math.min(EXIT_START_MS, totalMs - 240));

    const exitId = window.setTimeout(() => {
      if (!finishedRef.current) setPhase('exiting');
    }, exitMs);
    const doneId = window.setTimeout(finalize, totalMs);
    timersRef.current.push(exitId, doneId);

    const onDismiss = () => finalize();
    const onKeyDown = (e) => {
      if (e.key === '/') {
        finalize();
      } else if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        handleSkip();
      }
    };

    window.addEventListener('app:dismiss-splash', onDismiss);
    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearTimers();
      window.removeEventListener('app:dismiss-splash', onDismiss);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mounted, finalize, handleSkip, clearTimers]);

  if (!mounted) return null;

  const rootClasses = [
    'winc-splash',
    liteMode ? 'winc-splash--lite' : '',
    phase === 'exiting' ? 'winc-splash--exiting' : '',
    phase === 'skipping' ? 'winc-splash--skipping' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={rootClasses}
      role="button"
      tabIndex={0}
      aria-label="普通化学启动界面，点击任意处跳过"
      onClick={handleSkip}
    >
      {/* Left & Right 45° hatched architectural drafting bands */}
      <div className="winc-splash-rail winc-splash-rail--left" aria-hidden="true" />
      <div className="winc-splash-rail winc-splash-rail--right" aria-hidden="true" />

      {/* Opening geometric folded-facet emblem */}
      <div className="winc-splash-emblem-pos" aria-hidden="true">
        <FoldedFlaskEmblem />
      </div>

      {/* Centered editorial single-column stack */}
      <div className="winc-splash-stage">
        <p className="winc-splash-kicker">龚显贡</p>

        <div ref={titleBoxRef} className="winc-figma-box winc-figma-box--title">
          <h1 className="winc-splash-title">普通化学</h1>
          <FigmaSelectionChrome dimText={dims.title} />
        </div>

        <div ref={descBoxRef} className="winc-figma-box winc-figma-box--desc">
          <p className="winc-splash-desc">
            <span className="winc-desc-line">第 1–5 章核心概念、例题与习题精讲，</span>
            <span className="winc-desc-line">集成全站题库、模拟考试与 FSRS 记忆，</span>
            <span className="winc-desc-line">热力学、酸碱、电化学与物质结构全覆盖。</span>
          </p>
          <FigmaSelectionChrome dimText={dims.desc} />
        </div>

        {/* Multiplayer collaborator cursors & badges */}
        {COLLABORATORS.map((c) => (
          <CollaboratorCursor key={c.id} id={c.id} label={c.label} color={c.color} />
        ))}
      </div>

      <span className="winc-splash-hint" aria-hidden="true">
        轻触任意处跳过
      </span>
    </div>
  );
}
