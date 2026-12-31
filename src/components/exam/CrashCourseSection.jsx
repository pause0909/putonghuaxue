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
  RotateCw,
  Tv,
  X,
} from 'lucide-react';
import {
  claimActiveAnimation,
  releaseActiveAnimation,
  subscribeMediaState,
} from '../../utils/mediaCoordinator';
import { getVideoProgress, saveVideoProgress } from '../../utils/biliProgress';
import '../../styles/concept-card.css';

const CRASH_BVID = 'BV1tCK1zGE6j';
const CRASH_STORAGE_ID = 'crash_BV1tCK1zGE6j';

// 14 个分 P 数据全部直接取自 B 站公开接口 api.bilibili.com/x/player/pagelist?bvid=BV1tCK1zGE6j
export const CRASH_COURSE_PAGES = [
  { p: 1, cid: 30734943480, duration: '17:24', durationSec: 1044, chapter: '第 1 章 · 热力学', title: '课时 1 · 热力学概念及其第一定律（精）' },
  { p: 2, cid: 30734943677, duration: '19:18', durationSec: 1158, chapter: '第 1 章 · 热力学', title: '课时 2 · 热化学（精）' },
  { p: 3, cid: 30734943697, duration: '17:41', durationSec: 1061, chapter: '第 2 章 · 化学平衡', title: '课时 3 · 化学反应的自发性（精）' },
  { p: 4, cid: 30734943936, duration: '16:51', durationSec: 1011, chapter: '第 2 章 · 化学平衡', title: '课时 4 · 平衡常数及其计算（精）' },
  { p: 5, cid: 30734944058, duration: '13:40', durationSec: 820, chapter: '第 2 章 · 化学平衡', title: '课时 5 · 化学平衡的移动（精）' },
  { p: 6, cid: 30734944076, duration: '12:20', durationSec: 740, chapter: '第 3 章 · 酸碱缓冲', title: '课时 6 · 酸碱平衡基本理论（精）' },
  { p: 7, cid: 30734943904, duration: '18:45', durationSec: 1125, chapter: '第 3 章 · 酸碱缓冲', title: '课时 7 · 弱酸弱碱离解平衡的计算（精）' },
  { p: 8, cid: 30734944184, duration: '12:51', durationSec: 771, chapter: '第 3 章 · 酸碱缓冲', title: '课时 8 · 缓冲溶液（精）' },
  { p: 9, cid: 30734944290, duration: '12:40', durationSec: 760, chapter: '第 3 章 · 沉淀平衡', title: '课时 9 · 溶度积常数（精）', lowPriority: true },
  { p: 10, cid: 30734944965, duration: '17:11', durationSec: 1031, chapter: '第 3 章 · 沉淀平衡', title: '课时 10 · 溶度积规则（精）', lowPriority: true },
  { p: 11, cid: 30734944995, duration: '14:04', durationSec: 844, chapter: '第 4 章 · 电化学', title: '课时 11 · 基本概念及原电池（精）' },
  { p: 12, cid: 30734945027, duration: '11:35', durationSec: 695, chapter: '第 4 章 · 电化学', title: '课时 12 · 电极电势（精）' },
  { p: 13, cid: 30734945130, duration: '12:47', durationSec: 767, chapter: '第 4 章 · 电化学', title: '课时 13 · 氧化还原平衡的应用（精）' },
  { p: 14, cid: 30735007749, duration: '00:12', durationSec: 12, chapter: '尾声说明', title: '大学化学 · 后续课程' },
];

function isWeChatBrowser() {
  if (typeof navigator === 'undefined') return false;
  return /MicroMessenger/i.test(navigator.userAgent || '');
}

function isPortraitViewport() {
  if (typeof window === 'undefined') return false;
  return window.innerHeight > window.innerWidth;
}

export default function CrashCourseSection() {
  const isWeChat = useMemo(() => isWeChatBrowser(), []);
  const saved = useMemo(() => getVideoProgress(CRASH_STORAGE_ID), []);
  const [activeP, setActiveP] = useState(() =>
    saved?.p >= 1 && saved.p <= CRASH_COURSE_PAGES.length ? saved.p : 1
  );
  // 严格懒加载：默认只渲染封面，点播放或点分 P 后才挂载 iframe
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [rotateLandscape, setRotateLandscape] = useState(false);
  const [isPortrait, setIsPortrait] = useState(() => isPortraitViewport());
  const [weChatFallback, setWeChatFallback] = useState(false);

  const fsOverlayRef = useRef(null);
  const enteredNativeFsRef = useRef(false);

  const currentItem =
    CRASH_COURSE_PAGES.find((it) => it.p === activeP) || CRASH_COURSE_PAGES[0];

  const embedSrc = `https://player.bilibili.com/player.html?isOutside=true&bvid=${CRASH_BVID}&cid=${currentItem.cid}&p=${currentItem.p}&page=${currentItem.p}&as_wide=1&high_quality=1&danmaku=0&autoplay=1`;
  const biliWatchUrl = `https://www.bilibili.com/video/${CRASH_BVID}/?p=${currentItem.p}`;

  const saveSelectedPart = useCallback((item) => {
    saveVideoProgress({
      conceptId: CRASH_STORAGE_ID,
      bvid: CRASH_BVID,
      p: item.p,
      title: item.title,
      sec: 0,
      durationSec: item.durationSec,
    });
  }, []);

  const exitFullscreen = useCallback(() => {
    enteredNativeFsRef.current = false;
    setIsFullscreen(false);
    setRotateLandscape(false);
    try {
      if (document.fullscreenElement || document.webkitFullscreenElement) {
        (document.exitFullscreen || document.webkitExitFullscreen)?.call(document)?.catch?.(() => {});
      }
      window.screen?.orientation?.unlock?.();
    } catch {
      // ignore
    }
  }, []);

  const enterFullscreen = useCallback(() => {
    const portraitNow = isPortraitViewport();
    setIsPortrait(portraitNow);
    setRotateLandscape(portraitNow && window.innerWidth <= 900);
    setIsPlaying(true);
    setIsFullscreen(true);
    saveSelectedPart(currentItem);
  }, [currentItem, saveSelectedPart]);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const mediaId = 'bili:crash-course';
    claimActiveAnimation(mediaId);
    const unsub = subscribeMediaState((m) => {
      if (m.searchPaused || (m.activeAnimId && m.activeAnimId !== mediaId)) {
        exitFullscreen();
        setIsPlaying(false);
      }
    });
    return () => {
      unsub();
      releaseActiveAnimation(mediaId);
    };
  }, [isPlaying, exitFullscreen]);

  useEffect(() => {
    if (!isFullscreen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const el = fsOverlayRef.current;
    if (el) {
      const reqFs = el.requestFullscreen || el.webkitRequestFullscreen;
      if (typeof reqFs === 'function') {
        Promise.resolve(reqFs.call(el))
          .then(() => {
            enteredNativeFsRef.current = true;
            window.screen?.orientation?.lock?.('landscape')?.then?.(() => {
              setRotateLandscape(false);
              setIsPortrait(false);
            })?.catch?.(() => {});
          })
          .catch(() => {});
      }
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        exitFullscreen();
      }
    };
    const onFsChange = () => {
      if (enteredNativeFsRef.current && !document.fullscreenElement && !document.webkitFullscreenElement) {
        exitFullscreen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
    };
  }, [isFullscreen, exitFullscreen]);

  const handleSelectPart = (item) => {
    setActiveP(item.p);
    saveSelectedPart(item);
    setWeChatFallback(false);
    setIsPlaying(true);
  };

  const fullscreenOverlay =
    isFullscreen && typeof document !== 'undefined'
      ? createPortal(
          <div
            ref={fsOverlayRef}
            className={`bili-fs-overlay${rotateLandscape ? ' is-rotated-landscape' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-label={`3小时期末速成 ${currentItem.title} 站内全屏播放`}
            data-crash-fs-overlay="1"
          >
            <div className="bili-fs-shell">
              <div className="bili-fs-topbar">
                <div className="bili-fs-title-wrap">
                  <span className="bili-badge">3小时速成 · P{currentItem.p}</span>
                  <span className="bili-fs-title">{currentItem.title}</span>
                </div>
                <div className="bili-fs-actions">
                  {isPortrait && (
                    <button
                      type="button"
                      className="bili-fs-btn"
                      onClick={() => setRotateLandscape((v) => !v)}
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
                  >
                    <ExternalLink size={14} strokeWidth={1.75} />
                    <span>去B站看</span>
                  </a>
                  <button
                    type="button"
                    className="bili-fs-btn is-exit"
                    data-crash-fs-exit="1"
                    onClick={exitFullscreen}
                  >
                    <Minimize2 size={14} strokeWidth={1.75} />
                    <span>退出全屏</span>
                  </button>
                </div>
              </div>

              <div className="bili-fs-stage">
                <div className="bili-fs-video-box">
                  <iframe
                    key={`crash-fs-${currentItem.p}`}
                    src={embedSrc}
                    title={`大学化学3小时速成 - ${currentItem.title}`}
                    allow="autoplay; fullscreen; accelerometer; gyroscope; picture-in-picture"
                    allowFullScreen
                    webkitallowfullscreen="true"
                    mozallowfullscreen="true"
                    referrerPolicy="no-referrer"
                    onError={() => {
                      if (isWeChat) setWeChatFallback(true);
                    }}
                  />
                </div>
              </div>

              <div className="bili-fs-foot-bar">
                <span className="bili-fs-speed-text">
                  <Gauge size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>倍速：点播放器右下角设置选择 0.5–2.0 倍</span>
                </span>
                <span className="bili-fs-foot-note">按 Esc 或点右上角退出全屏</span>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <section className="u-card eg-crash-section" id="crashCourseSection">
      <div className="eg-crash-head">
        <div>
          <div className="eg-crash-badges">
            <span className="bili-badge">
              <Tv size={14} strokeWidth={1.75} />
              <span>B站考前串讲</span>
            </span>
            <span className="u-pill-badge num-tab">BV1tCK1zGE6j · 14P（约 3.3h）</span>
          </div>
          <h2 className="t-h2" style={{ marginTop: 8 }}>
            大学化学 3 小时期末速成（按分 P 目录点播）
          </h2>
          <p className="t-body-sm">
            覆盖热力学、化学平衡、酸碱与缓冲溶液、溶度积、原电池与电极电势；封面懒加载，点播放或点下方分 P 目录才加载播放器。
          </p>
        </div>
      </div>

      {/* 封面占位 / 站内播放器 */}
      {!isPlaying || (isWeChat && weChatFallback) ? (
        <div className="bili-cover-surface eg-crash-cover" data-crash-cover="1">
          <div className="bili-cover-main">
            <div className="bili-cover-course">
              当前选中：P{currentItem.p} · {currentItem.chapter} · {currentItem.duration}
            </div>
            <div className="bili-cover-title">{currentItem.title}</div>
            <div className="bili-cover-note">
              点击开始播放后才加载 B 站播放器；下方目录点哪讲直接切哪讲。
            </div>
          </div>

          <div className="bili-cover-actions">
            {!(isWeChat && weChatFallback) && (
              <>
                <button
                  type="button"
                  id="crashPlayBtn"
                  className="bili-play-cta"
                  onClick={() => {
                    saveSelectedPart(currentItem);
                    setIsPlaying(true);
                  }}
                >
                  <Play size={14} strokeWidth={1.75} fill="currentColor" />
                  <span>站内播放 P{currentItem.p}</span>
                </button>
                <button
                  type="button"
                  id="crashFsBtn"
                  className="bili-action-btn is-fullscreen"
                  onClick={enterFullscreen}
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
              id="crashExtLink"
              className="bili-action-btn is-ext-link"
            >
              <ExternalLink size={14} strokeWidth={1.75} />
              <span>去B站看 P{currentItem.p}</span>
            </a>
          </div>

          <div className="bili-speed-tip">
            <Gauge size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>
              {isWeChat && weChatFallback
                ? '微信内置浏览器受限时，请点上方「去B站看」直达该分 P。'
                : '倍速：点播放器右下角设置选择 0.5–2.0 倍；点「去B站看」可在 B 站 App 观看'}
            </span>
          </div>
        </div>
      ) : (
        <div className="bili-player-wrap" data-crash-player="1">
          <div className="bili-player-frame">
            {!isFullscreen ? (
              <iframe
                key={`crash-inline-${currentItem.p}`}
                src={embedSrc}
                title={`大学化学3小时速成 - ${currentItem.title}`}
                allow="autoplay; fullscreen; accelerometer; gyroscope; picture-in-picture"
                allowFullScreen
                webkitallowfullscreen="true"
                mozallowfullscreen="true"
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => {
                  if (isWeChat) setWeChatFallback(true);
                }}
              />
            ) : (
              <div className="bili-fs-placeholder">
                <Maximize2 size={18} strokeWidth={1.75} />
                <span>正在站内全屏播放 P{currentItem.p}…</span>
                <button type="button" className="bili-action-btn" onClick={exitFullscreen}>
                  返回页内播放
                </button>
              </div>
            )}
          </div>

          <div className="bili-speed-tip is-player">
            <Gauge size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>倍速：点播放器右下角设置选择 0.5–2.0 倍</span>
          </div>

          <div className="bili-player-bar">
            <div className="bili-progress-chip num-tab">
              <span>
                正在看：P{currentItem.p} {currentItem.title}（{currentItem.duration}）
              </span>
            </div>
            <div className="bili-player-controls">
              <button
                type="button"
                id="crashPlayerFsBtn"
                className="bili-action-btn is-fullscreen"
                onClick={enterFullscreen}
              >
                <Maximize2 size={14} strokeWidth={1.75} />
                <span>全屏观看</span>
              </button>
              <a
                href={biliWatchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bili-action-btn is-ext-link"
              >
                <ExternalLink size={14} strokeWidth={1.75} />
                <span>去B站看</span>
              </a>
              {isWeChat && (
                <button
                  type="button"
                  className="bili-action-btn"
                  onClick={() => setWeChatFallback(true)}
                >
                  <AlertTriangle size={14} strokeWidth={1.75} />
                  <span>播不了？</span>
                </button>
              )}
              <button
                type="button"
                className="bili-action-btn is-close"
                onClick={() => {
                  exitFullscreen();
                  setIsPlaying(false);
                }}
              >
                <X size={14} strokeWidth={1.75} />
                <span>收起</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 按分 P 章节目录 */}
      <div className="eg-crash-toc">
        <div className="eg-crash-toc-head">
          <h3 className="t-h3">分 P 章节目录（点哪讲跳哪讲）</h3>
          <span className="t-caption">注：P9–P10 沉淀平衡按课堂范围标为选看</span>
        </div>
        <div className="eg-crash-grid" role="list">
          {CRASH_COURSE_PAGES.map((item) => {
            const isActive = item.p === currentItem.p;
            return (
              <button
                key={item.p}
                type="button"
                role="listitem"
                data-crash-part={item.p}
                className={`eg-crash-item ${isActive ? 'is-active' : ''}`}
                onClick={() => handleSelectPart(item)}
              >
                <div className="eg-crash-item-top">
                  <span className="eg-crash-p num-tab">P{item.p}</span>
                  <span className="eg-crash-ch">{item.chapter}</span>
                  {item.lowPriority && <span className="eg-crash-opt">选看</span>}
                  <span className="eg-crash-dur num-tab">
                    <Clock size={12} strokeWidth={1.75} aria-hidden="true" />
                    {item.duration}
                  </span>
                </div>
                <div className="eg-crash-item-title">{item.title}</div>
              </button>
            );
          })}
        </div>
      </div>

      {fullscreenOverlay}
    </section>
  );
}
