import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * 3D 实验室通用全屏 Hook（电子云实验室 & 3D 分子实验室共用）
 * - 优先使用原生 Fullscreen API；微信/iOS/受限环境自动降级为 CSS 视口全屏，体验一致
 * - 退出全屏（按钮或 Esc）自动恢复进入前的页面滚动位置，且不卸载 3D 上下文
 * - 监听 fullscreenchange / resize / orientationchange，通知 3D 引擎自适应防拉伸
 */
export function useLabFullscreen(hostRef, onViewportChange) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const savedScrollYRef = useRef(0);
  const nativeActiveRef = useRef(false);
  const isFullscreenRef = useRef(false);
  const onViewportChangeRef = useRef(onViewportChange);
  onViewportChangeRef.current = onViewportChange;
  isFullscreenRef.current = isFullscreen;

  const notifyViewport = useCallback(() => {
    const fn = onViewportChangeRef.current;
    if (!fn) return;
    requestAnimationFrame(() => {
      fn();
      // 移动端横竖屏或全屏动画收尾后再校准一次，彻底避免首帧尺寸滞后
      setTimeout(() => fn(), 140);
    });
  }, []);

  const restoreScrollPosition = useCallback(() => {
    const y = savedScrollYRef.current;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        window.scrollTo({ top: y, behavior: 'auto' });
      });
    });
  }, []);

  const exitFullscreen = useCallback(async () => {
    if (!isFullscreenRef.current) return;
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsEl && (fsEl === hostRef.current || hostRef.current?.contains(fsEl))) {
      try {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        }
      } catch {
        // 忽略原生退出异常，仍继续清理伪全屏状态
      }
    }
    nativeActiveRef.current = false;
    setIsFullscreen(false);
    restoreScrollPosition();
    notifyViewport();
  }, [hostRef, notifyViewport, restoreScrollPosition]);

  const enterFullscreen = useCallback(async () => {
    if (isFullscreenRef.current) return;
    savedScrollYRef.current = window.scrollY || window.pageYOffset || 0;
    setIsFullscreen(true);

    const el = hostRef.current;
    if (el) {
      const req = el.requestFullscreen || el.webkitRequestFullscreen;
      if (typeof req === 'function') {
        try {
          const p = req.call(el);
          if (p && typeof p.then === 'function') {
            await p;
          }
          nativeActiveRef.current = true;
        } catch {
          // 微信/iOS/自动策略不允许原生全屏时，无缝保留 CSS 视口全屏
          nativeActiveRef.current = false;
        }
      }
    }
    notifyViewport();
  }, [hostRef, notifyViewport]);

  const toggleFullscreen = useCallback(() => {
    if (isFullscreenRef.current) {
      exitFullscreen();
    } else {
      enterFullscreen();
    }
  }, [enterFullscreen, exitFullscreen]);

  // 同步 body 锁定状态与全屏样式标记
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    if (isFullscreen) {
      document.body.classList.add('lab-fullscreen-open');
    } else {
      document.body.classList.remove('lab-fullscreen-open');
    }
    return () => {
      document.body.classList.remove('lab-fullscreen-open');
    };
  }, [isFullscreen]);

  // 监听原生全屏退出、Esc 键退出与横竖屏旋转
  useEffect(() => {
    const onFsChange = () => {
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      if (!fsEl && nativeActiveRef.current) {
        nativeActiveRef.current = false;
        setIsFullscreen(false);
        restoreScrollPosition();
      }
      notifyViewport();
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isFullscreenRef.current) {
        e.preventDefault();
        exitFullscreen();
      }
    };

    const onOrient = () => {
      if (isFullscreenRef.current) {
        notifyViewport();
      }
    };

    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('orientationchange', onOrient);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('orientationchange', onOrient);
    };
  }, [exitFullscreen, notifyViewport, restoreScrollPosition]);

  return {
    isFullscreen,
    enterFullscreen,
    exitFullscreen,
    toggleFullscreen,
  };
}
