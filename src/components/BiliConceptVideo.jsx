import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Clock,
  ExternalLink,
  Play,
  RotateCcw,
  Tv,
  User,
  X,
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

/**
 * 概念卡内嵌 B 站讲解组件：
 * - 默认懒加载封面（零首屏 iframe 开销）
 * - 点击封面在卡内展开 player.bilibili.com 外链播放器（带 BV 号、分 P 与续播秒数）
 * - 微信内置浏览器自动降级为封面 +「去 B 站看」直链按钮
 * - 自动留存观看至哪张卡、第几秒，下次打开自动续播
 */
export default function BiliConceptVideo({ conceptId, video, isOpen, onOpen, onClose }) {
  const isWeChat = useMemo(() => isWeChatBrowser(), []);
  const saved = useMemo(() => getVideoProgress(conceptId), [conceptId, isOpen]);

  const initialSec =
    saved && saved.bvid === video.bvid && saved.p === video.p
      ? saved.sec
      : video.startSec || 0;

  const [watchedSec, setWatchedSec] = useState(initialSec);
  const [embedStartSec, setEmbedStartSec] = useState(initialSec);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [forceEmbedInWeChat, setForceEmbedInWeChat] = useState(false);

  const secRef = useRef(watchedSec);
  secRef.current = watchedSec;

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
  }, [conceptId, video.bvid, video.p, video.startSec]);

  // 接入全局媒体协调器：搜索打开或另一播放器/3D启动时，自动保存进度并收起当前播放器
  useEffect(() => {
    if (!isOpen) return undefined;
    claimActiveAnimation(mediaId);
    const unsub = subscribeMediaState((m) => {
      if (m.searchPaused || (m.activeAnimId && m.activeAnimId !== mediaId)) {
        saveVideoProgress({
          conceptId,
          bvid: video.bvid,
          p: video.p,
          title: video.title,
          sec: secRef.current,
          durationSec: video.durationSec,
        });
        onClose?.();
      }
    });
    return () => {
      unsub();
      releaseActiveAnimation(mediaId);
    };
  }, [isOpen, mediaId, conceptId, video.bvid, video.p, video.title, video.durationSec, onClose]);

  // 播放期间每 2 秒自动更新估算秒数并写入 localStorage（跨域 iframe 无法直读内部 currentTime）
  useEffect(() => {
    if (!isOpen) return undefined;
    saveVideoProgress({
      conceptId,
      bvid: video.bvid,
      p: video.p,
      title: video.title,
      sec: secRef.current,
      durationSec: video.durationSec,
    });
    const timer = window.setInterval(() => {
      if (document.hidden) return;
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
      saveVideoProgress({
        conceptId,
        bvid: video.bvid,
        p: video.p,
        title: video.title,
        sec: secRef.current,
        durationSec: video.durationSec,
      });
    };
  }, [isOpen, conceptId, video.bvid, video.p, video.title, video.durationSec]);

  const hasSavedResume = Boolean(
    saved &&
      saved.bvid === video.bvid &&
      saved.p === video.p &&
      saved.sec > (video.startSec || 0) + 4
  );

  const biliWatchUrl = `https://www.bilibili.com/video/${video.bvid}?p=${video.p}&t=${Math.floor(watchedSec)}`;
  const embedSrc = `https://player.bilibili.com/player.html?bvid=${encodeURIComponent(video.bvid)}&page=${video.p}&t=${Math.floor(embedStartSec)}&as_wide=1&high_quality=1&danmaku=0&autoplay=1`;

  const handleOpenPlayer = () => {
    const startAt = secRef.current;
    setEmbedStartSec(startAt);
    saveVideoProgress({
      conceptId,
      bvid: video.bvid,
      p: video.p,
      title: video.title,
      sec: startAt,
      durationSec: video.durationSec,
    });
    onOpen?.(conceptId);
  };

  const handleClosePlayer = () => {
    saveVideoProgress({
      conceptId,
      bvid: video.bvid,
      p: video.p,
      title: video.title,
      sec: secRef.current,
      durationSec: video.durationSec,
    });
    setForceEmbedInWeChat(false);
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
    saveVideoProgress({
      conceptId,
      bvid: video.bvid,
      p: video.p,
      title: video.title,
      sec: secRef.current,
      durationSec: video.durationSec,
    });
  };

  const showIframe = isOpen && (!isWeChat || forceEmbedInWeChat);

  return (
    <div className="bili-card-box" data-bili-concept={conceptId} data-bvid={video.bvid}>
      <div className="bili-card-header">
        <div className="bili-badge-group">
          <span className="bili-badge">
            <Tv size={12} strokeWidth={2.3} />
            <span>B站讲解</span>
          </span>
          <span className="bili-meta-pill">
            {video.bvid}{video.p > 1 ? ` · P${video.p}` : ''}
          </span>
          {video.year && (
            <span className="bili-meta-pill">{video.year}年</span>
          )}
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

      {!showIframe ? (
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
            {isWeChat ? (
              <>
                <a
                  href={biliWatchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bili-play-cta"
                  data-bili-play-btn={conceptId}
                  onClick={handleExternalClick}
                >
                  <ExternalLink size={14} strokeWidth={2.3} />
                  <span>
                    {hasSavedResume
                      ? `去 B 站续看（${formatSec(watchedSec)}）`
                      : `去 B 站看（P${video.p} · ${video.startText}）`}
                  </span>
                </a>
                <button
                  type="button"
                  className="bili-action-btn"
                  onClick={() => {
                    setForceEmbedInWeChat(true);
                    handleOpenPlayer();
                  }}
                >
                  <Play size={12} strokeWidth={2.3} />
                  <span>尝试卡内播放</span>
                </button>
              </>
            ) : (
              <>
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
                <a
                  href={biliWatchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bili-action-btn"
                  onClick={handleExternalClick}
                >
                  <ExternalLink size={12} strokeWidth={2.2} />
                  <span>去 B 站看</span>
                </a>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="bili-player-wrap" data-bili-player={conceptId}>
          <div className="bili-player-frame">
            <iframe
              key={`${video.bvid}-${video.p}-${reloadNonce}`}
              src={embedSrc}
              title={`${video.title} - B站讲解`}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer"
              sandbox="allow-top-navigation-by-user-activation allow-same-origin allow-forms allow-scripts allow-popups"
            />
          </div>

          <div className="bili-player-bar">
            <div className="bili-progress-chip">
              <span>进度自动留存：{formatSec(watchedSec)} / {video.durationText}</span>
            </div>
            <div className="bili-player-controls">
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
              <a
                href={biliWatchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bili-action-btn"
                onClick={handleExternalClick}
              >
                <ExternalLink size={12} strokeWidth={2.2} />
                <span>去 B 站</span>
              </a>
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
        </div>
      )}
    </div>
  );
}
