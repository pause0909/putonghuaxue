/**
 * 全局动画与 3D 媒体协调器：
 * 1. 搜索打开时全局暂停所有 CSS 装饰动画、GSAP 动画与 Three.js 渲染（保证输入响应 < 100ms）
 * 2. 同屏最多只允许 1 个活跃动画（概念演示 / 3D 分子 / 3D 曲面），新动画启动自动让旧动画暂停
 */

const listeners = new Set();

const state = {
  searchPaused: false,
  activeAnimId: null,
};

function notify() {
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.searchActive = state.searchPaused ? '1' : '0';
  }
  listeners.forEach((fn) => {
    try {
      fn({ ...state });
    } catch {
      // ignore subscriber errors
    }
  });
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
