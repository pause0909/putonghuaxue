export const THEME_STORAGE_KEY = 'pt_ui_theme_v1';

export const THEME_META = {
  dark: {
    id: 'dark',
    label: '深色渐变',
    shortLabel: '深色',
    desc: '原版深蓝黑玻璃拟态与靛紫渐变，夜晚沉浸刷题',
    themeColor: '#050816',
  },
  light: {
    id: 'light',
    label: '浅色暖纸',
    shortLabel: '浅色',
    desc: 'Claude 暖纸面与陶土橙，思源宋体标题，白天阅读护眼',
    themeColor: '#FAF8F3',
  },
};

export function normalizeTheme(value) {
  return value === 'light' ? 'light' : 'dark';
}

export function loadSavedTheme() {
  try {
    if (typeof document !== 'undefined') {
      const domTheme = document.documentElement.dataset.theme;
      if (domTheme === 'light' || domTheme === 'dark') {
        return domTheme;
      }
    }
    if (typeof localStorage !== 'undefined') {
      return normalizeTheme(localStorage.getItem(THEME_STORAGE_KEY));
    }
  } catch {
    // ignore storage errors
  }
  return 'dark';
}

let transitionTimer = null;

export function applyTheme(theme, { animate = false } = {}) {
  const next = normalizeTheme(theme);
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    }
  } catch {
    // ignore storage quota errors
  }

  if (typeof document === 'undefined') return next;
  const html = document.documentElement;
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (animate && !reduced) {
    html.classList.add('theme-transitioning');
    if (transitionTimer) window.clearTimeout(transitionTimer);
    transitionTimer = window.setTimeout(() => {
      html.classList.remove('theme-transitioning');
      transitionTimer = null;
    }, 280);
  }

  html.dataset.theme = next;
  html.style.colorScheme = next;

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', THEME_META[next].themeColor);
  }

  return next;
}
