/**
 * Claude-style Launch Intro for Putonghuaxue
 *
 * Engine: GSAP (https://github.com/greensock/GSAP) + @gsap/react (useGSAP)
 * Curtain-reveal & staggered page handoff pattern adapted from:
 *   free-gsap-effects — loading-screen-counter
 *   https://github.com/jaydickinson/free-gsap-effects
 *   MIT License — Copyright (c) 2026 GSAP Vault (gsapvault.com)
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './splash.css';

gsap.registerPlugin(useGSAP);

const SPLASH_PLAYED_KEY = 'pt_splash_played_session_v1';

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

const TITLE_CHARS = ['普', '通', '化', '学'];

// 5 outer atoms on a regular pentagon (radius 21 in 64x64 viewBox), echoing 5 chapters
const RING_RADIUS = 21;
const PENTAGON_NODES = Array.from({ length: 5 }, (_, i) => {
  const angle = ((-90 + i * 72) * Math.PI) / 180;
  return {
    dx: Math.cos(angle) * RING_RADIUS,
    dy: Math.sin(angle) * RING_RADIUS,
    cx: 32 + Math.cos(angle) * RING_RADIUS,
    cy: 32 + Math.sin(angle) * RING_RADIUS,
  };
});

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function getRevealTargets() {
  const homeTargets = Array.from(
    document.querySelectorAll('.home-view .home-hero, .home-view .entry-card, .home-view .chapter-card')
  );
  if (homeTargets.length > 0) return homeTargets;
  const fallback = document.querySelector('.layered-main');
  return fallback ? [fallback] : [];
}

function computeDotDestinations(originX, originY) {
  const vw = window.innerWidth || 390;
  const vh = window.innerHeight || 844;
  const cards = Array.from(document.querySelectorAll('.chapter-cards-grid .chapter-card'));

  if (cards.length >= 5) {
    const firstRect = cards[0].getBoundingClientRect();
    const cardsNearViewport = firstRect.top < vh * 1.35;

    if (cardsNearViewport) {
      return cards.slice(0, 5).map((card, i) => {
        const rect = card.getBoundingClientRect();
        // Clamp vertically into viewport lower band if card lies below fold on short screens
        const targetX = rect.left + rect.width / 2;
        const rawY = rect.top + Math.min(rect.height / 2, 76);
        const targetY =
          rawY <= vh - 24
            ? rawY
            : Math.min(vh - 38, originY + 150 + (i % 3) * 28);
        return {
          dx: targetX - originX,
          dy: targetY - originY,
        };
      });
    }
  }

  // Graceful fallback arc toward lower card grid zone (e.g., mobile fold or non-home resume)
  const spread = Math.min(vw * 0.72, 520);
  return PENTAGON_NODES.map((_, i) => {
    const t = i / 4 - 0.5;
    return {
      dx: t * spread,
      dy: Math.min(vh * 0.34, 240) + Math.abs(t) * 28,
    };
  });
}

export default function SplashIntro() {
  const [mounted, setMounted] = useState(() => !prefersReducedMotion() && !hasPlayedSplash());
  const rootRef = useRef(null);
  const curtainRef = useRef(null);
  const molWrapRef = useRef(null);
  const molSvgRef = useRef(null);
  const dotsRef = useRef([]);
  const tlRef = useRef(null);
  const revealTargetsRef = useRef([]);
  const finishedRef = useRef(false);

  const finalize = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    markSplashPlayed();
    document.documentElement.dataset.splash = 'done';
    if (revealTargetsRef.current.length) {
      gsap.set(revealTargetsRef.current, { clearProps: 'transform,opacity,willChange' });
    }
    setMounted(false);
  }, []);

  // 不阻塞搜索与计算器：监听外部关闭事件或 `/` 快捷键立即收起启动层
  useEffect(() => {
    if (!mounted) return undefined;
    const onDismiss = () => finalize();
    const onKey = (e) => {
      if (e.key === '/' || e.key === 'Escape') {
        finalize();
      }
    };
    window.addEventListener('app:dismiss-splash', onDismiss);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('app:dismiss-splash', onDismiss);
      window.removeEventListener('keydown', onKey);
    };
  }, [mounted, finalize]);

  const handleSkip = useCallback(() => {
    if (finishedRef.current) return;
    if (tlRef.current) {
      tlRef.current.kill();
      tlRef.current = null;
    }

    const targets = revealTargetsRef.current;
    const curtain = curtainRef.current;
    const dots = dotsRef.current.filter(Boolean);

    if (dots.length) {
      gsap.killTweensOf(dots);
      gsap.set(dots, { opacity: 0 });
    }

    if (!curtain) {
      finalize();
      return;
    }

    const skipTl = gsap.timeline({ onComplete: finalize });
    skipTl.to(
      curtain,
      {
        yPercent: -100,
        duration: 0.24,
        ease: 'expo.out',
      },
      0
    );

    if (targets.length) {
      skipTl.to(
        targets,
        {
          y: 0,
          opacity: 1,
          duration: 0.24,
          stagger: 0.015,
          ease: 'power3.out',
          clearProps: 'transform,opacity,willChange',
        },
        0.04
      );
    }
  }, [finalize]);

  useGSAP(
    () => {
      if (!mounted) {
        document.documentElement.dataset.splash = 'done';
        return;
      }

      if (prefersReducedMotion()) {
        finalize();
        return;
      }

      document.documentElement.dataset.splash = 'running';

      const curtain = curtainRef.current;
      const molWrap = molWrapRef.current;
      const molSvg = molSvgRef.current;
      const dots = dotsRef.current.filter(Boolean);
      const targets = getRevealTargets();
      revealTargetsRef.current = targets;

      // Prepare underlying overview cards for seamless post-curtain reveal (no flash)
      if (targets.length) {
        gsap.set(targets, { y: 22, opacity: 0, willChange: 'transform,opacity' });
      }

      // Position the 5 scatter dots at the SVG molecule's exact viewport center
      const molRect = molWrap
        ? molWrap.getBoundingClientRect()
        : { left: window.innerWidth / 2 - 32, top: window.innerHeight * 0.36, width: 64, height: 64 };
      const originX = molRect.left + molRect.width / 2;
      const originY = molRect.top + molRect.height / 2;
      const destinations = computeDotDestinations(originX, originY);

      dots.forEach((dot, i) => {
        const node = PENTAGON_NODES[i];
        gsap.set(dot, {
          left: originX,
          top: originY,
          x: node.dx,
          y: node.dy,
          scale: 0.72,
          opacity: 0,
        });
      });

      const onKeyDown = (e) => {
        if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          handleSkip();
        }
      };
      window.addEventListener('keydown', onKeyDown);

      // Total splash timeline: ~1.65s (strictly within 1.2s–1.8s)
      const tl = gsap.timeline({
        onComplete: finalize,
      });
      tlRef.current = tl;

      // 1. Serif title "普通化学" fades in and rises char-by-char (power3.out, 80ms stagger)
      tl.fromTo(
        '.claude-splash-char',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.46,
          stagger: 0.08,
          ease: 'power3.out',
        },
        0.04
      );

      // 3a. Minimal SVG molecule gently fades in and completes one full 360° rotation
      tl.fromTo(
        molSvg,
        { opacity: 0, scale: 0.84, rotation: 0, transformOrigin: '50% 50%' },
        {
          opacity: 1,
          scale: 1,
          duration: 0.34,
          ease: 'power2.out',
        },
        0.04
      );
      tl.to(
        molSvg,
        {
          rotation: 360,
          duration: 0.72,
          ease: 'power2.inOut',
          transformOrigin: '50% 50%',
        },
        0.06
      );

      // 2. Subtitle & author credit fade in, followed by terracotta #C15F3C hairline growing left -> right
      tl.fromTo(
        '.claude-splash-sub',
        { y: 10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.36,
          ease: 'power3.out',
        },
        0.26
      );
      tl.fromTo(
        '.claude-splash-author',
        { y: 8, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.34,
          ease: 'power3.out',
        },
        0.34
      );
      tl.to(
        '.claude-splash-rule',
        {
          scaleX: 1,
          duration: 0.4,
          ease: 'power3.out',
        },
        0.38
      );

      // 3b. Molecule dissolves into 5 terracotta dots that glide toward the 5 chapter card positions
      tl.to(
        molSvg,
        {
          opacity: 0,
          scale: 0.4,
          duration: 0.18,
          ease: 'power2.in',
        },
        0.72
      );

      dots.forEach((dot, i) => {
        const dest = destinations[i];
        const startAt = 0.72 + i * 0.025;
        tl.to(
          dot,
          {
            opacity: 1,
            scale: 1,
            duration: 0.09,
            ease: 'power2.out',
          },
          startAt
        );
        tl.to(
          dot,
          {
            x: dest.dx,
            y: dest.dy,
            scale: 0.65,
            duration: 0.4,
            ease: 'power3.inOut',
          },
          startAt + 0.02
        );
        tl.to(
          dot,
          {
            opacity: 0,
            scale: 0.25,
            duration: 0.12,
            ease: 'power2.in',
          },
          startAt + 0.34
        );
      });

      // 4. Curtain glides upward (expo.out) while overview cards stagger smoothly into place
      tl.to(
        '.claude-splash-stage, .claude-splash-hint',
        {
          y: -14,
          opacity: 0,
          duration: 0.24,
          ease: 'power2.in',
        },
        0.96
      );

      tl.set(curtain, { pointerEvents: 'none' }, 1.04);

      tl.to(
        curtain,
        {
          yPercent: -100,
          duration: 0.54,
          ease: 'expo.out',
        },
        1.04
      );

      if (targets.length) {
        tl.to(
          targets,
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.024,
            ease: 'power3.out',
            clearProps: 'transform,opacity,willChange',
          },
          1.1
        );
      }

      return () => {
        window.removeEventListener('keydown', onKeyDown);
        if (targets.length) {
          gsap.set(targets, { clearProps: 'transform,opacity,willChange' });
        }
      };
    },
    { scope: rootRef, dependencies: [mounted] }
  );

  if (!mounted) return null;

  return (
    <div ref={rootRef}>
      <div
        ref={curtainRef}
        className="claude-splash"
        role="button"
        tabIndex={0}
        aria-label="普通化学启动动画，点击任意处跳过"
        onClick={handleSkip}
      >
        <div className="claude-splash-stage">
          <div ref={molWrapRef} className="claude-splash-mol-wrap" aria-hidden="true">
            <svg
              ref={molSvgRef}
              className="claude-splash-mol-svg"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Subtle orbital ring */}
              <circle
                cx="32"
                cy="32"
                r={RING_RADIUS}
                stroke="#C15F3C"
                strokeOpacity="0.22"
                strokeWidth="1"
                strokeDasharray="2.5 3.5"
              />
              {/* Five radial covalent bonds */}
              {PENTAGON_NODES.map((n, idx) => (
                <line
                  key={`b-${idx}`}
                  x1="32"
                  y1="32"
                  x2={n.cx}
                  y2={n.cy}
                  stroke="#A89F94"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                />
              ))}
              {/* Central terracotta nucleus */}
              <circle cx="32" cy="32" r="5.6" fill="#C15F3C" />
              <circle cx="30.4" cy="30.4" r="1.5" fill="#FAF8F3" fillOpacity="0.65" />
              {/* Five outer ligand nodes */}
              {PENTAGON_NODES.map((n, idx) => (
                <circle
                  key={`a-${idx}`}
                  cx={n.cx}
                  cy={n.cy}
                  r="3.2"
                  fill={idx === 0 ? '#C15F3C' : '#292524'}
                  stroke="#FAF8F3"
                  strokeWidth="1.1"
                />
              ))}
            </svg>
          </div>

          <h1 className="claude-splash-title" aria-label="普通化学">
            {TITLE_CHARS.map((ch, i) => (
              <span key={i} className="claude-splash-char">
                {ch}
              </span>
            ))}
          </h1>

          <p className="claude-splash-sub">前五章 · 批注与习题精讲</p>
          <p className="claude-splash-author">龚显贡（PAUSE）· 南京财经大学</p>

          <div className="claude-splash-rule" aria-hidden="true" />
        </div>

        <span className="claude-splash-hint" aria-hidden="true">
          轻触任意处跳过
        </span>
      </div>

      {/* Independent scatter-dot layer so dots glide across the curtain cleanly */}
      <div className="claude-splash-dots-layer" aria-hidden="true">
        {PENTAGON_NODES.map((_, i) => (
          <span
            key={i}
            className="claude-splash-dot"
            ref={(el) => {
              dotsRef.current[i] = el;
            }}
          />
        ))}
      </div>
    </div>
  );
}
