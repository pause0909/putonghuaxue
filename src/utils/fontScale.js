export const FONT_SCALE_STORAGE_KEY = 'pt_font_scale_v1';

export const FONT_SCALE_OPTIONS = [
  { id: 'sm', label: '小', scale: 0.92, hint: '更紧凑，同屏显示更多内容' },
  { id: 'md', label: '标准', scale: 1.0, hint: '默认推荐：手机 16px · 电脑 19px' },
  { id: 'lg', label: '大', scale: 1.12, hint: '大字护眼，长时复习更轻松' },
  { id: 'xl', label: '特大', scale: 1.24, hint: '超大清晰字号与公式' },
];

const SCALE_MAP = Object.fromEntries(FONT_SCALE_OPTIONS.map((o) => [o.id, o.scale]));

export function normalizeFontScale(value) {
  return Object.prototype.hasOwnProperty.call(SCALE_MAP, value) ? value : 'md';
}

export function loadSavedFontScale() {
  try {
    if (typeof document !== 'undefined') {
      const domVal = document.documentElement.dataset.fontScale;
      if (domVal && Object.prototype.hasOwnProperty.call(SCALE_MAP, domVal)) {
        return domVal;
      }
    }
    if (typeof localStorage !== 'undefined') {
      return normalizeFontScale(localStorage.getItem(FONT_SCALE_STORAGE_KEY));
    }
  } catch {
    // ignore storage errors
  }
  return 'md';
}

export function applyFontScale(id) {
  const next = normalizeFontScale(id);
  const scale = SCALE_MAP[next] || 1.0;
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(FONT_SCALE_STORAGE_KEY, next);
    }
  } catch {
    // ignore storage errors
  }
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.fontScale = next;
    document.documentElement.style.setProperty('--font-scale', String(scale));
  }
  return next;
}
