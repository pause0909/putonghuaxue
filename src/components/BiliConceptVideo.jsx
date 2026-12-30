import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertTriangle,
  Clock,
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
  BILI_PLAYBACK_RATES,
  formatSec,
  getPlaybackRate,
  getVideoProgress,
  savePlaybackRate,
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
 * - 默认懒加载封面（零首屏 iframe 开销）
 * - 点击「卡内播放」在卡内展开 player.bilibili.com 外链播放器（开启 allowfullscreen）
 * - 点击「全屏观看」直接在站内进入横屏全屏播放（原生 Fullscreen + 横屏锁定 + 手机竖屏自动 90° 横置铺满），不跳出站外
 * - 手机端支持双指捏合手势放大、双击放大与横屏自动进入全屏
 * - 仅微信内置浏览器且实在播不了（加载失败或用户点击「播不了？」兜底）时，才显示「去B站看」按钮
 * - 自动留存观看至哪张卡、第几秒，下次打开自动续播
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
  // 微信内播放器实在无法加载/播不了时，才展开「去B站看」兜底入口
  const [weChatFallbackVisible, setWeChatFallbackVisible] = useState(false);

  // 倍速偏好（0.5 / 0.75 / 1 / 1.25 / 1.5 / 2）自动持久化留存
  const [playbackRate, setPlaybackRate] = useState(() => getPlaybackRate());
  const [rateNoticeVisible, setRateNoticeVisible] = useState(() => getPlaybackRate() !== 1);
  const rateRef = useRef(playbackRate);
  rateRef.current = playbackRate;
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
  const inlineIframeRef = useRef(null);
  const fsIframeRef = useRef(null);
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

  // 同步外部缓存进度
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
      // 手机竖屏点「全屏观看」默认直接旋转横屏铺满，确保站内横屏观感最大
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
                .then(() => setRotateLandscape(false))
                .catch(() => {});
            }
          })
          .catch(() => {
            // 浏览器拒绝原生全屏时，无缝使用站内全屏影院层 + 横屏旋转
          });
      }
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        exitFullscreenMode();
      }
    };

    const onNativeFsChange = () => {
      const inFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      if (inFs) {
        enteredNativeFsRef.current = true;
        return;
      }
      // 仅当确实进入过原生全屏后被用户按系统返回/ESC退出时，同步关闭影院层
      if (enteredNativeFsRef.current && !rotateLandscape) {
        enteredNativeFsRef.current = false;
        setIsFullscreen(false);
        setZoomScale(1);
        autoEnteredFsRef.current = false;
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
  }, [isFullscreen, rotateLandscape, exitFullscreenMode]);

  // 手机横屏自动全屏 & 视口方向同步
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const handleOrientation = () => {
      const portraitNow = isPortraitViewport();
      setIsPortrait(portraitNow);

      if (!isOpen || !isTouchDevice()) return;

      if (!portraitNow && window.innerHeight <= 600) {
        // 手机转为横屏，自动进入站内全屏播放
        setRotateLandscape(false);
        if (!isFullscreen) {
          enterFullscreenMode(true);
        }
      } else if (portraitNow && isFullscreen && autoEnteredFsRef.current) {
        // 自动进入的全屏，竖回手机后自动退回卡内播放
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

  // 接入全局媒体协调器：搜索打开或另一播放器/3D启动时，自动保存进度并收起当前播放器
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

  // 离屏自动释放内嵌 iframe：非全屏状态下滚出视口外较远距离，保存秒数并自动收起，防止后台耗电与卡顿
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

  // 跨概念卡同步倍速偏好
  useEffect(() => {
    const onRateChange = (e) => {
      const next = Number(e?.detail);
      if (BILI_PLAYBACK_RATES.includes(next)) {
        setPlaybackRate(next);
        setRateNoticeVisible(next !== 1);
      }
    };
    window.addEventListener('bili:rate-change', onRateChange);
    return () => window.removeEventListener('bili:rate-change', onRateChange);
  }, []);

  // 播放期间每 2 秒按当前倍速估算进度并写入 localStorage（跨域 iframe 无法直读内部 currentTime）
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
      const step = Math.max(1, Math.round(2 * (rateRef.current || 1)));
      const next =
        video.durationSec > 0
          ? Math.min(secRef.current + step, Math.max(0, video.durationSec - 3))
          : secRef.current + step;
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

  const biliWatchUrl = `https://www.bilibili.com/video/${video.bvid}/?p=${video.p}&t=${Math.floor(watchedSec)}`;
  const cidParam = video.cid ? `&cid=${encodeURIComponent(video.cid)}` : '';
  const aidParam = video.aid ? `&aid=${encodeURIComponent(video.aid)}` : '';
  const embedSrc = `https://player.bilibili.com/player.html?isOutside=true${aidParam}&bvid=${encodeURIComponent(video.bvid)}${cidParam}&p=${video.p}&page=${video.p}&t=${Math.floor(embedStartSec)}&as_wide=1&high_quality=1&danmaku=0&autoplay=1&playbackRate=${playbackRate}`;

  const dispatchPostMessageRate = useCallback((rate) => {
    const targets = [inlineIframeRef.current, fsIframeRef.current].filter(Boolean);
    targets.forEach((frame) => {
      try {
        frame.contentWindow?.postMessage({ type: 'setPlaybackRate', rate, value: rate }, '*');
        frame.contentWindow?.postMessage({ cmd: 'playbackRate', playbackRate: rate }, '*');
      } catch {
        // B站外链 iframe 跨域受限，静默兜底
      }
    });
  }, []);

  const handleSelectRate = useCallback(
    (nextRate) => {
      const savedRate = savePlaybackRate(nextRate);
      setPlaybackRate(savedRate);
      setRateNoticeVisible(savedRate !== 1);
      dispatchPostMessageRate(savedRate);
      persistProgress();
    },
    [dispatchPostMessageRate, persistProgress]
  );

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

  // 双指捏合放大 & 双击缩放手势（用于手机全屏舞台及边缘手势条）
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

  // 站内全屏影院 Portal 层（脱离 .pt-shell，保证最高层级且支持横屏全屏与手势放大，绝不跳出站外）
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
                  <span className="bili-fs-meta">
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
                      <ZoomOut size={14} strokeWidth={2.2} />
                    </button>
                    <button
                      type="button"
                      className="bili-fs-btn is-zoom-val"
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
                      <ZoomIn size={14} strokeWidth={2.2} />
                    </button>
                  </div>

                  {isPortrait && (
                    <button
                      type="button"
                      className="bili-fs-btn"
                      onClick={() => setRotateLandscape((v) => !v)}
                      title={rotateLandscape ? '切换竖屏铺满' : '旋转为横屏全屏'}
                    >
                      <RotateCw size={14} strokeWidth={2.2} />
                      <span>{rotateLandscape ? '竖屏' : '横屏'}</span>
                    </button>
                  )}

                  {isWeChat && weChatFallbackVisible && (
                    <a
                      href={biliWatchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bili-fs-btn"
                      onClick={handleExternalClick}
                    >
                      <ExternalLink size={14} strokeWidth={2.2} />
                      <span>去B站看</span>
                    </a>
                  )}

                  <button
                    type="button"
                    className="bili-fs-btn is-exit"
                    data-bili-fs-exit={conceptId}
                    onClick={exitFullscreenMode}
                  >
                    <Minimize2 size={14} strokeWidth={2.3} />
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
                    ref={fsIframeRef}
                    key={`fs-${video.bvid}-${video.p}-${reloadNonce}`}
                    src={embedSrc}
                    title={`${video.title} - B站站内全屏讲解`}
                    allow="autoplay; fullscreen; accelerometer; gyroscope; picture-in-picture"
                    allowFullScreen
                    webkitallowfullscreen="true"
                    mozallowfullscreen="true"
                    referrerPolicy="no-referrer"
                    onLoad={() => dispatchPostMessageRate(rateRef.current)}
                    onError={() => {
                      if (isWeChat) setWeChatFallbackVisible(true);
                    }}
                  />
                </div>
              </div>

              <div className="bili-fs-rate-bar" data-bili-fs-rate-bar={conceptId}>
                <div className="bili-rate-group" role="group" aria-label="全屏倍速控制">
                  <span className="bili-rate-label">
                    <Gauge size={12} strokeWidth={2.2} />
                    <span>倍速</span>
                  </span>
                  {BILI_PLAYBACK_RATES.map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      data-bili-fs-rate={rate}
                      className={`bili-rate-btn ${playbackRate === rate ? 'is-active' : ''}`}
                      onClick={() => handleSelectRate(rate)}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>
                {playbackRate !== 1 ? (
                  <span className="bili-fs-foot-note" data-bili-fs-rate-status={conceptId}>
                    已记住 <strong>{playbackRate}x</strong> · 站内播放器右下角「倍速」可直接切换 ·{' '}
                    {isTouch ? '点右上角退出全屏' : 'ESC 退出全屏'}
                  </span>
                ) : (
                  <span className="bili-fs-foot-note">
                    站内横屏全屏播放 · 可在播放器右下角切换倍速 ·{' '}
                    {isTouch ? '点右上角退出全屏' : 'ESC 退出全屏'}
                  </span>
                )}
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
            <Tv size={12} strokeWidth={2.3} />
            <span>B站讲解</span>
          </span>
          {(video.subCode || secCode) && (
            <span className="bili-meta-pill">
              {video.subCode
                ? `${video.subCode}${video.subTitle ? ` ${video.subTitle}` : ''}`
                : `${secCode} 小节`}
            </span>
          )}
          <span className="bili-meta-pill">
            {video.bvid}
            {video.p > 1 ? ` · P${video.p}` : ''}
          </span>
          {video.year && <span className="bili-meta-pill">{video.year}年</span>}
          <span className="bili-meta-pill">
            <Clock size={11} strokeWidth={2.2} />
            <span>{video.durationText}</span>
          </span>
          <span className="bili-meta-pill is-ts">
            {hasSavedResume
              ? `上次看到 ${formatSec(watchedSec)}`
              : `从 ${video.startText} 起讲`}
          </span>
        </div>
      </div>

      {!isOpen ? (
        <div className="bili-cover-surface">
          <div className="bili-cover-main">
            <div className="bili-cover-course">{video.course}</div>
            <div className="bili-cover-title">{video.title}</div>
            <div className="bili-cover-up">
              <User size={12} strokeWidth={2.1} />
              <span>{video.up}</span>
              {video.views && <span className="bili-views-dot">· {video.views} 播放</span>}
            </div>
            {video.note && <div className="bili-cover-note">定位：{video.note}</div>}
          </div>

          <div className="bili-cover-actions">
            <button
              type="button"
              className="bili-play-cta"
              data-bili-play-btn={conceptId}
              onClick={handleOpenPlayer}
            >
              <Play size={14} strokeWidth={2.4} fill="currentColor" />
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
              <Maximize2 size={12} strokeWidth={2.3} />
              <span>全屏观看</span>
            </button>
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
                ref={inlineIframeRef}
                key={`${video.bvid}-${video.p}-${reloadNonce}`}
                src={embedSrc}
                title={`${video.title} - B站讲解`}
                allow="autoplay; fullscreen; accelerometer; gyroscope; picture-in-picture"
                allowFullScreen
                webkitallowfullscreen="true"
                mozallowfullscreen="true"
                loading="lazy"
                referrerPolicy="no-referrer"
                onLoad={() => dispatchPostMessageRate(rateRef.current)}
                onError={() => {
                  if (isWeChat) setWeChatFallbackVisible(true);
                }}
              />
            ) : (
              <div className="bili-fs-placeholder">
                <Maximize2 size={18} strokeWidth={2.1} />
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

          <div className="bili-player-bar">
            <div className="bili-progress-chip">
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
                <Maximize2 size={12} strokeWidth={2.3} />
                <span>全屏观看</span>
              </button>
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
                <RotateCcw size={12} strokeWidth={2.2} />
                <span>起点</span>
              </button>
              {isWeChat && !weChatFallbackVisible && (
                <button
                  type="button"
                  className="bili-action-btn"
                  data-bili-wx-trouble={conceptId}
                  onClick={() => setWeChatFallbackVisible(true)}
                >
                  <AlertTriangle size={12} strokeWidth={2.2} />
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
                <X size={13} strokeWidth={2.4} />
                <span>收起</span>
              </button>
            </div>
          </div>

          {/* 站内倍速控制条（全站持久化偏好 + 纯站内提示，不跳出站外；仅微信受限时提供兜底） */}
          <div className="bili-rate-bar" data-bili-rate-bar={conceptId}>
            <div className="bili-rate-group" role="group" aria-label="视频播放倍速选择">
              <span className="bili-rate-label">
                <Gauge size={12} strokeWidth={2.2} />
                <span>倍速（已存 {playbackRate}x）</span>
              </span>
              {BILI_PLAYBACK_RATES.map((rate) => (
                <button
                  key={rate}
                  type="button"
                  data-bili-rate={rate}
                  className={`bili-rate-btn ${playbackRate === rate ? 'is-active' : ''}`}
                  onClick={() => handleSelectRate(rate)}
                >
                  {rate}x
                </button>
              ))}
            </div>
            {playbackRate !== 1 && rateNoticeVisible && (
              <div className="bili-rate-notice" data-bili-rate-notice={conceptId}>
                <span className="bili-rate-notice-text">
                  已记住 <strong>{playbackRate}x</strong> 偏好（已向播放器同步）。若跨域 iframe 限制未自动变速，直接在当前站内视频右下角「倍速」点选 <strong>{playbackRate}x</strong> 即可，无需跳出本站。
                </span>
                <div className="bili-rate-notice-actions">
                  {isWeChat && (
                    <a
                      href={biliWatchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bili-rate-jump-btn"
                      data-bili-rate-jump={conceptId}
                      onClick={handleExternalClick}
                    >
                      <ExternalLink size={12} strokeWidth={2.3} />
                      <span>微信兜底去B站</span>
                    </a>
                  )}
                  <button
                    type="button"
                    className="bili-rate-dismiss-btn"
                    aria-label="收起倍速提示"
                    onClick={() => setRateNoticeVisible(false)}
                  >
                    <X size={12} />
                  </button>
                </div>
              </div>
            )}
          </div>

          {isWeChat && weChatFallbackVisible && (
            <div className="bili-wechat-fallback" data-bili-wx-fallback={conceptId}>
              <span>微信内置浏览器若受限无法加载视频，可点右侧去 B 站观看：</span>
              <a
                href={biliWatchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bili-action-btn is-fullscreen"
                onClick={handleExternalClick}
              >
                <ExternalLink size={12} strokeWidth={2.3} />
                <span>去B站看</span>
              </a>
            </div>
          )}
        </div>
      )}

      {fullscreenOverlay}
    </div>
  );
}
