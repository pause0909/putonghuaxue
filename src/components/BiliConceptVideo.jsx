import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertTriangle,
  ExternalLink,
  Gauge,
  Maximize2,
  Minimize2,
  Play,
  RotateCcw,
  RotateCw,
  Tv,
  User,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  claimActiveAnimation,
  releaseActiveAnimation,
  subscribeMediaState,
} from '../utils/mediaCoordinator';
import {
  formatSec,
  getVideoProgress,
  saveVideoProgress,
} from '../utils/biliProgress';

function isWeChatBrowser() {
  if (typeof navigator === 'undefined') return false;
  return /MicroMessenger/i.test(navigator.userAgent || '');
}

function isTouchDevice() {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia?.('(pointer: coarse)')?.matches ||
    'ontouchstart' in window ||
    window.innerWidth <= 900
  );
}

function isPortraitViewport() {
  if (typeof window === 'undefined') return false;
  return window.innerHeight > window.innerWidth;
}

function getTouchDistance(t1, t2) {
  const dx = t1.clientX - t2.clientX;
  const dy = t1.clientY - t2.clientY;
  return Math.hypot(dx, dy);
}

/**
 * 概念卡内嵌 B 站讲解组件：
 * - 默认仅渲染封面卡片（零首屏 iframe 开销），点击「卡内播放」再按需加载 player.bilibili.com 播放器
 * - 诚实告知：B 站外链播放器跨域限制无法由站内 JS 控速，明确提示在播放器右下角设置选 0.5–2.0 倍
 * - 「去B站看」按钮与站内播放并存（带当前分 P 和时间戳参数），方便在 B 站网页/App 使用倍速、全屏与弹幕
 * - 「全屏观看」支持站内横屏全屏（原生 Fullscreen + 手机竖屏横置铺满 + 双指缩放），微信受限时显示封面+「去B站看」兜底
 */
export default function BiliConceptVideo({ conceptId, secCode, video, isOpen, onOpen, onClose }) {
  const isWeChat = useMemo(() => isWeChatBrowser(), []);
  const saved = useMemo(() => getVideoProgress(conceptId), [conceptId, isOpen]);

  const initialSec =
    saved && saved.bvid === video.bvid && saved.p === video.p
      ? saved.sec
      : video.startSec || 0;

  const [watchedSec, setWatchedSec] = useState(initialSec);
  const [embedStartSec, setEmbedStartSec] = useState(initialSec);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [weChatFallbackVisible, setWeChatFallbackVisible] = useState(false);

  const isTouch = useMemo(() => isTouchDevice(), []);

  // 全屏与放大状态
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [rotateLandscape, setRotateLandscape] = useState(false);
  const [zoomScale, setZoomScale] = useState(1);
  const [isPortrait, setIsPortrait] = useState(() => isPortraitViewport());

  const secRef = useRef(watchedSec);
  secRef.current = watchedSec;
  const cardBoxRef = useRef(null);
  const fsOverlayRef = useRef(null);
  const autoEnteredFsRef = useRef(false);
  const enteredNativeFsRef = useRef(false);
  const pinchStartDistRef = useRef(0);
  const pinchStartScaleRef = useRef(1);
  const lastTapRef = useRef(0);
  const watchActiveSecRef = useRef(0);
  const watchRewardedRef = useRef(false);
  const [watchDone, setWatchDone] = useState(false);

  const emitVideoWatched = useCallback(() => {
    setWatchDone(true);
    try {
      window.dispatchEvent(
        new CustomEvent('pt:bili-watched', {
          detail: { conceptId, bvid: video.bvid, title: video.title },
        })
      );
    } catch {
      // ignore
    }
  }, [conceptId, video.bvid, video.title]);

  const mediaId = `bili:${conceptId}`;

  useEffect(() => {
    const latest = getVideoProgress(conceptId);
    const base =
      latest && latest.bvid === video.bvid && latest.p === video.p
        ? latest.sec
        : video.startSec || 0;
    setWatchedSec(base);
    setEmbedStartSec(base);
    setWeChatFallbackVisible(false);
  }, [conceptId, video.bvid, video.p, video.startSec]);

  const persistProgress = useCallback(() => {
    saveVideoProgress({
      conceptId,
      bvid: video.bvid,
      p: video.p,
      title: video.title,
      sec: secRef.current,
      durationSec: video.durationSec,
    });
  }, [conceptId, video.bvid, video.p, video.title, video.durationSec]);

  const exitFullscreenMode = useCallback(() => {
    autoEnteredFsRef.current = false;
    enteredNativeFsRef.current = false;
    setIsFullscreen(false);
    setRotateLandscape(false);
    setZoomScale(1);
    setEmbedStartSec(secRef.current);
    try {
      if (document.fullscreenElement || document.webkitFullscreenElement) {
        (document.exitFullscreen || document.webkitExitFullscreen)?.call(document)?.catch?.(() => {});
      }
      window.screen?.orientation?.unlock?.();
    } catch {
      // ignore unsupported orientation/fullscreen APIs
    }
  }, []);

  const enterFullscreenMode = useCallback(
    (autoTriggered = false) => {
      persistProgress();
      setEmbedStartSec(secRef.current);
      autoEnteredFsRef.current = autoTriggered;
      enteredNativeFsRef.current = false;
      const portraitNow = isPortraitViewport();
      setIsPortrait(portraitNow);
      setRotateLandscape(!autoTriggered && portraitNow && window.innerWidth <= 900);
      setZoomScale(1);
      setIsFullscreen(true);
      if (!isOpen) {
        onOpen?.(conceptId);
      }
    },
    [persistProgress, isOpen, onOpen, conceptId]
  );

  // 进入站内全屏后尝试原生 Fullscreen API + 横屏锁定 + 禁止底层滚动
  useEffect(() => {
    if (!isFullscreen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const el = fsOverlayRef.current;
    if (el && !autoEnteredFsRef.current) {
      const reqFs = el.requestFullscreen || el.webkitRequestFullscreen;
      if (typeof reqFs === 'function') {
        Promise.resolve(reqFs.call(el))
          .then(() => {
            enteredNativeFsRef.current = true;
            if (isTouchDevice() && window.screen?.orientation?.lock) {
              window.screen.orientation
                .lock('landscape')
                .then(() => {
                  setRotateLandscape(false);
                  setIsPortrait(false);
                })
                .catch(() => {
                  // 不支持方向锁定时沿用 CSS 横屏旋转铺满
                });
            }
          })
          .catch(() => {
            // 原生全屏被拦截时仍由全屏 Portal 铺满视口
          });
      }
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        exitFullscreenMode();
      }
    };
    const onNativeFsChange = () => {
      if (enteredNativeFsRef.current && !document.fullscreenElement && !document.webkitFullscreenElement) {
        exitFullscreenMode();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('fullscreenchange', onNativeFsChange);
    document.addEventListener('webkitfullscreenchange', onNativeFsChange);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('fullscreenchange', onNativeFsChange);
      document.removeEventListener('webkitfullscreenchange', onNativeFsChange);
    };
  }, [isFullscreen, exitFullscreenMode]);

  // 手机物理横屏自动进入站内全屏，竖回自动退出
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const handleOrientation = () => {
      const portraitNow = isPortraitViewport();
      setIsPortrait(portraitNow);

      if (!isOpen || !isTouchDevice()) return;

      if (!portraitNow && window.innerHeight <= 600) {
        setRotateLandscape(false);
        if (!isFullscreen) {
          enterFullscreenMode(true);
        }
      } else if (portraitNow && isFullscreen && autoEnteredFsRef.current) {
        exitFullscreenMode();
      }
    };

    const mql = window.matchMedia?.('(orientation: landscape)');
    window.addEventListener('resize', handleOrientation);
    window.addEventListener('orientationchange', handleOrientation);
    mql?.addEventListener?.('change', handleOrientation);

    return () => {
      window.removeEventListener('resize', handleOrientation);
      window.removeEventListener('orientationchange', handleOrientation);
      mql?.removeEventListener?.('change', handleOrientation);
    };
  }, [isOpen, isFullscreen, enterFullscreenMode, exitFullscreenMode]);

  // 接入全局媒体协调器：搜索打开或另一播放器/3D启动时自动保存进度并收起
  useEffect(() => {
    if (!isOpen) {
      if (isFullscreen) exitFullscreenMode();
      return undefined;
    }
    claimActiveAnimation(mediaId);
    const unsub = subscribeMediaState((m) => {
      if (m.searchPaused || (m.activeAnimId && m.activeAnimId !== mediaId)) {
        persistProgress();
        exitFullscreenMode();
        onClose?.();
      }
    });
    return () => {
      unsub();
      releaseActiveAnimation(mediaId);
    };
  }, [isOpen, isFullscreen, mediaId, persistProgress, exitFullscreenMode, onClose]);

  // 离屏自动释放内嵌 iframe，防止后台耗电与卡顿
  useEffect(() => {
    if (!isOpen || isFullscreen || typeof IntersectionObserver === 'undefined') return undefined;
    const el = cardBoxRef.current;
    if (!el) return undefined;
    let seenInView = false;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        if (visible) {
          seenInView = true;
        } else if (seenInView) {
          persistProgress();
          onClose?.();
        }
      },
      { rootMargin: '280px 0px 280px 0px', threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [isOpen, isFullscreen, persistProgress, onClose]);

  // 播放期间每 2 秒记录观看时长与进度
  useEffect(() => {
    if (!isOpen) return undefined;
    watchActiveSecRef.current = 0;
    persistProgress();
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      watchActiveSecRef.current += 2;
      if (!watchRewardedRef.current && watchActiveSecRef.current >= 12) {
        watchRewardedRef.current = true;
        emitVideoWatched();
      }
      const next =
        video.durationSec > 0
          ? Math.min(secRef.current + 2, Math.max(0, video.durationSec - 3))
          : secRef.current + 2;
      secRef.current = next;
      setWatchedSec(next);
      saveVideoProgress({
        conceptId,
        bvid: video.bvid,
        p: video.p,
        title: video.title,
        sec: next,
        durationSec: video.durationSec,
      });
    }, 2000);

    return () => {
      window.clearInterval(timer);
      persistProgress();
    };
  }, [isOpen, conceptId, video.bvid, video.p, video.title, video.durationSec, persistProgress, emitVideoWatched]);

  const hasSavedResume = Boolean(
    saved &&
      saved.bvid === video.bvid &&
      saved.p === video.p &&
      saved.sec > (video.startSec || 0) + 4
  );

  const biliWatchUrl = `https://www.bilibili.com/video/${video.bvid}/?p=${video.p || 1}&t=${Math.floor(watchedSec)}`;
  const cidParam = video.cid ? `&cid=${encodeURIComponent(video.cid)}` : '';
  const aidParam = video.aid ? `&aid=${encodeURIComponent(video.aid)}` : '';
  const embedSrc = `https://player.bilibili.com/player.html?isOutside=true${aidParam}&bvid=${encodeURIComponent(video.bvid)}${cidParam}&p=${video.p || 1}&page=${video.p || 1}&t=${Math.floor(embedStartSec)}&as_wide=1&high_quality=1&danmaku=0&autoplay=1`;

  const handleOpenPlayer = () => {
    const startAt = secRef.current;
    setEmbedStartSec(startAt);
    persistProgress();
    onOpen?.(conceptId);
  };

  const handleClosePlayer = () => {
    persistProgress();
    exitFullscreenMode();
    setWeChatFallbackVisible(false);
    onClose?.();
  };

  const handleJumpSec = (targetSec) => {
    const clamped = Math.max(
      0,
      video.durationSec > 0 ? Math.min(targetSec, Math.max(0, video.durationSec - 3)) : targetSec
    );
    secRef.current = clamped;
    setWatchedSec(clamped);
    setEmbedStartSec(clamped);
    setReloadNonce((n) => n + 1);
    saveVideoProgress({
      conceptId,
      bvid: video.bvid,
      p: video.p,
      title: video.title,
      sec: clamped,
      durationSec: video.durationSec,
    });
  };

  const handleExternalClick = () => {
    persistProgress();
  };

  const adjustZoom = (delta) => {
    setZoomScale((prev) => {
      const next = Math.round((prev + delta) * 100) / 100;
      return Math.max(1, Math.min(2.2, next));
    });
  };

  const handleTouchStart = (e) => {
    if (e.touches.length === 2) {
      pinchStartDistRef.current = getTouchDistance(e.touches[0], e.touches[1]);
      pinchStartScaleRef.current = zoomScale;
    } else if (e.touches.length === 1) {
      const now = Date.now();
      if (now - lastTapRef.current < 280) {
        setZoomScale((s) => (s > 1.05 ? 1 : 1.4));
        lastTapRef.current = 0;
      } else {
        lastTapRef.current = now;
      }
    }
  };

  const handleTouchMove = (e) => {
    if (e.touches.length === 2 && pinchStartDistRef.current > 0) {
      const dist = getTouchDistance(e.touches[0], e.touches[1]);
      const ratio = dist / pinchStartDistRef.current;
      const next = Math.max(1, Math.min(2.2, Math.round(pinchStartScaleRef.current * ratio * 100) / 100));
      setZoomScale(next);
    }
  };

  const handleTouchEnd = () => {
    pinchStartDistRef.current = 0;
  };

  // 站内全屏影院 Portal 层
  const fullscreenOverlay =
    isFullscreen && typeof document !== 'undefined'
      ? createPortal(
          <div
            ref={fsOverlayRef}
            className={`bili-fs-overlay${rotateLandscape ? ' is-rotated-landscape' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-label={`${video.title} 站内全屏播放`}
            data-bili-fullscreen-overlay={conceptId}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div className="bili-fs-shell">
              <div className="bili-fs-topbar">
                <div className="bili-fs-title-wrap">
                  <span className="bili-badge">站内全屏</span>
                  <span className="bili-fs-title">{video.title}</span>
                  <span className="bili-fs-meta num-tab">
                    {video.bvid}
                    {video.p > 1 ? ` · P${video.p}` : ''} · {formatSec(watchedSec)} / {video.durationText}
                  </span>
                </div>

                <div className="bili-fs-actions">
                  <div className="bili-fs-zoom-group" aria-label="画面缩放">
                    <button
                      type="button"
                      className="bili-fs-btn"
                      onClick={() => adjustZoom(-0.2)}
                      disabled={zoomScale <= 1}
                      title="缩小画面"
                    >
                      <ZoomOut size={14} strokeWidth={1.75} />
                    </button>
                    <button
                      type="button"
                      className="bili-fs-btn is-zoom-val num-tab"
                      onClick={() => setZoomScale(1)}
                      title="重置缩放"
                    >
                      {Math.round(zoomScale * 100)}%
                    </button>
                    <button
                      type="button"
                      className="bili-fs-btn"
                      onClick={() => adjustZoom(0.2)}
                      disabled={zoomScale >= 2.2}
                      title="放大画面"
                    >
                      <ZoomIn size={14} strokeWidth={1.75} />
                    </button>
                  </div>

                  {isPortrait && (
                    <button
                      type="button"
                      className="bili-fs-btn"
                      onClick={() => setRotateLandscape((v) => !v)}
                      title={rotateLandscape ? '切换竖屏铺满' : '旋转为横屏全屏'}
                    >
                      <RotateCw size={14} strokeWidth={1.75} />
                      <span>{rotateLandscape ? '竖屏' : '横屏'}</span>
                    </button>
                  )}

                  <a
                    href={biliWatchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bili-fs-btn"
                    data-bili-fs-ext={conceptId}
                    onClick={handleExternalClick}
                  >
                    <ExternalLink size={14} strokeWidth={1.75} />
                    <span>去B站看</span>
                  </a>

                  <button
                    type="button"
                    className="bili-fs-btn is-exit"
                    data-bili-fs-exit={conceptId}
                    onClick={exitFullscreenMode}
                  >
                    <Minimize2 size={14} strokeWidth={1.75} />
                    <span>退出全屏</span>
                  </button>
                </div>
              </div>

              <div className="bili-fs-stage">
                <div
                  className="bili-fs-video-box"
                  style={{ transform: `scale(${zoomScale})` }}
                >
                  <iframe
                    key={`fs-${video.bvid}-${video.p}-${reloadNonce}`}
                    src={embedSrc}
                    title={`${video.title} - B站站内全屏讲解`}
                    allow="autoplay; fullscreen; accelerometer; gyroscope; picture-in-picture"
                    allowFullScreen
                    webkitallowfullscreen="true"
                    mozallowfullscreen="true"
                    referrerPolicy="no-referrer"
                    onError={() => {
                      if (isWeChat) setWeChatFallbackVisible(true);
                    }}
                  />
                </div>
              </div>

              <div className="bili-fs-foot-bar" data-bili-fs-speed-tip={conceptId}>
                <span className="bili-fs-speed-text">
                  <Gauge size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>倍速：点播放器右下角设置选择 0.5–2.0 倍</span>
                </span>
                <span className="bili-fs-foot-note">
                  {isTouch ? '点右上角退出全屏' : '按 Esc 退出全屏'}
                </span>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <div ref={cardBoxRef} className="bili-card-box" data-bili-concept={conceptId} data-bvid={video.bvid}>
      <div className="bili-card-header">
        <div className="bili-badge-group">
          <span className="bili-badge">
            <Tv size={14} strokeWidth={1.75} />
            <span>B站讲解</span>
          </span>
          <span className="bili-meta-line num-tab">
            {[
              video.subCode ? `${video.subCode}${video.subTitle ? ` ${video.subTitle}` : ''}` : secCode ? `${secCode} 小节` : '',
              video.year ? `${video.year}年` : '',
              video.durationText || '',
              hasSavedResume ? `上次看到 ${formatSec(watchedSec)}` : `从 ${video.startText} 起讲`,
            ]
              .filter(Boolean)
              .join(' · ')}
          </span>
          <span className="bili-bvid-code num-tab">
            {video.bvid}
            {video.p > 1 ? ` P${video.p}` : ''}
          </span>
        </div>
      </div>

      {!isOpen || (isWeChat && weChatFallbackVisible) ? (
        <div className="bili-cover-surface">
          <div className="bili-cover-main">
            <div className="bili-cover-course">{video.course}</div>
            <div className="bili-cover-title">{video.title}</div>
            <div className="bili-cover-up">
              <User size={14} strokeWidth={1.75} />
              <span>{video.up}</span>
              {video.views && <span className="bili-views-dot">· {video.views} 播放</span>}
            </div>
            {video.note && <div className="bili-cover-note">定位：{video.note}</div>}
          </div>

          <div className="bili-cover-actions">
            {!(isWeChat && weChatFallbackVisible) && (
              <>
                <button
                  type="button"
                  className="bili-play-cta"
                  data-bili-play-btn={conceptId}
                  onClick={handleOpenPlayer}
                >
                  <Play size={14} strokeWidth={1.75} fill="currentColor" />
                  <span>
                    {hasSavedResume
                      ? `继续播放（${formatSec(watchedSec)}）`
                      : `卡内播放（${video.startText} 起）`}
                  </span>
                </button>
                <button
                  type="button"
                  className="bili-action-btn is-fullscreen"
                  data-bili-cover-fs-btn={conceptId}
                  onClick={() => enterFullscreenMode(false)}
                >
                  <Maximize2 size={14} strokeWidth={1.75} />
                  <span>全屏观看</span>
                </button>
              </>
            )}
            <a
              href={biliWatchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bili-action-btn is-ext-link"
              data-bili-cover-ext-btn={conceptId}
              onClick={handleExternalClick}
            >
              <ExternalLink size={14} strokeWidth={1.75} />
              <span>去B站看</span>
            </a>
          </div>

          <div className="bili-speed-tip" data-bili-speed-tip={conceptId}>
            <Gauge size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>
              {isWeChat && weChatFallbackVisible
                ? '微信内置浏览器受限时，请点上方「去B站看」直达当前分P与时间点。'
                : '倍速：点播放器右下角设置选择 0.5–2.0 倍；点「去B站看」可带时间点在 B 站 App 观看'}
            </span>
          </div>
        </div>
      ) : (
        <div
          className="bili-player-wrap"
          data-bili-player={conceptId}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="bili-player-frame">
            {!isFullscreen ? (
              <iframe
                key={`${video.bvid}-${video.p}-${reloadNonce}`}
                src={embedSrc}
                title={`${video.title} - B站讲解`}
                allow="autoplay; fullscreen; accelerometer; gyroscope; picture-in-picture"
                allowFullScreen
                webkitallowfullscreen="true"
                mozallowfullscreen="true"
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => {
                  if (isWeChat) setWeChatFallbackVisible(true);
                }}
              />
            ) : (
              <div className="bili-fs-placeholder">
                <Maximize2 size={18} strokeWidth={1.75} />
                <span>正在站内全屏播放中…</span>
                <button
                  type="button"
                  className="bili-action-btn"
                  onClick={exitFullscreenMode}
                >
                  返回卡内播放
                </button>
              </div>
            )}
          </div>

          <div className="bili-speed-tip is-player" data-bili-speed-tip={conceptId}>
            <Gauge size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>倍速：点播放器右下角设置选择 0.5–2.0 倍</span>
          </div>

          <div className="bili-player-bar">
            <div className="bili-progress-chip num-tab">
              <span>进度自动留存：{formatSec(watchedSec)} / {video.durationText}</span>
            </div>
            <div className="bili-player-controls">
              <button
                type="button"
                className="bili-action-btn is-fullscreen"
                data-bili-fullscreen-btn={conceptId}
                onClick={() => enterFullscreenMode(false)}
                title="站内横屏全屏播放"
              >
                <Maximize2 size={14} strokeWidth={1.75} />
                <span>全屏观看</span>
              </button>
              <a
                href={biliWatchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bili-action-btn is-ext-link"
                data-bili-ext-btn={conceptId}
                onClick={handleExternalClick}
                title="带当前分P与时间戳在B站打开"
              >
                <ExternalLink size={14} strokeWidth={1.75} />
                <span>去B站看</span>
              </a>
              <button
                type="button"
                className="bili-action-btn"
                onClick={() => handleJumpSec(watchedSec - 15)}
              >
                -15s
              </button>
              <button
                type="button"
                className="bili-action-btn"
                onClick={() => handleJumpSec(watchedSec + 30)}
              >
                +30s
              </button>
              <button
                type="button"
                className="bili-action-btn"
                onClick={() => handleJumpSec(video.startSec || 0)}
                title="回到本概念推荐起讲时间"
              >
                <RotateCcw size={14} strokeWidth={1.75} />
                <span>起点</span>
              </button>
              {isWeChat && (
                <button
                  type="button"
                  className="bili-action-btn"
                  data-bili-wx-trouble={conceptId}
                  onClick={() => setWeChatFallbackVisible(true)}
                >
                  <AlertTriangle size={14} strokeWidth={1.75} />
                  <span>播不了？</span>
                </button>
              )}
              <button
                type="button"
                className={`bili-action-btn ${watchDone ? 'is-done' : ''}`}
                data-bili-complete-btn={conceptId}
                onClick={emitVideoWatched}
                title="标记看完本节 B 站讲解并领取学习经验"
              >
                <span>{watchDone ? '已打卡' : '看完领经验'}</span>
              </button>
              <button
                type="button"
                className="bili-action-btn is-close"
                data-bili-close-btn={conceptId}
                onClick={handleClosePlayer}
              >
                <X size={14} strokeWidth={1.75} />
                <span>收起</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {fullscreenOverlay}
    </div>
  );
}
