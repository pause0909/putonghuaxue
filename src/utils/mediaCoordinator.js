/**
 * 全局动画与 3D 媒体协调器：
 * 1. 搜索打开时全局暂停所有 CSS 装饰动画、GSAP 动画与 Three.js 渲染（保证输入响应 < 100ms）
 * 2. 页面切后台或滚动时自动暂停非必需装饰动画，滚动结束后自动恢复，保证手机/电脑 60fps 流畅
 * 3. 同屏最多只允许 1 个活跃动画（3D 分子 / 3D 曲面 / B 站播放器），新媒体启动自动让旧媒体暂停
 */

const listeners = new Set();

const state = {
  searchPaused: false,
  pageHidden: typeof document !== 'undefined' ? Boolean(document.hidden) : false,
  scrolling: false,
  activeAnimId: null,
};

function notify() {
  if (typeof document !== 'undefined') {
    const root = document.documentElement;
    root.dataset.searchActive = state.searchPaused ? '1' : '0';
    root.dataset.pageHidden = state.pageHidden ? '1' : '0';
    root.dataset.scrolling = state.scrolling ? '1' : '0';
  }
  listeners.forEach((fn) => {
    try {
      fn({ ...state });
    } catch {
      // ignore subscriber errors
    }
  });
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    const nextHidden = Boolean(document.hidden);
    if (state.pageHidden !== nextHidden) {
      state.pageHidden = nextHidden;
      notify();
    }
  });

  let scrollIdleTimer = null;
  window.addEventListener(
    'scroll',
    () => {
      if (!state.scrolling) {
        state.scrolling = true;
        document.documentElement.dataset.scrolling = '1';
      }
      if (scrollIdleTimer) window.clearTimeout(scrollIdleTimer);
      scrollIdleTimer = window.setTimeout(() => {
        state.scrolling = false;
        document.documentElement.dataset.scrolling = '0';
      }, 180);
    },
    { passive: true }
  );
}

export function getMediaState() {
  return { ...state };
}

export function subscribeMediaState(fn) {
  listeners.add(fn);
  fn({ ...state });
  return () => listeners.delete(fn);
}

export function setSearchPaused(paused) {
  const next = Boolean(paused);
  if (state.searchPaused === next) return;
  state.searchPaused = next;
  notify();
}

export function claimActiveAnimation(id) {
  if (!id || state.activeAnimId === id) return;
  state.activeAnimId = id;
  notify();
}

export function releaseActiveAnimation(id) {
  if (!id || state.activeAnimId !== id) return;
  state.activeAnimId = null;
  notify();
}
