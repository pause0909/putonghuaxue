/**
 * B 站概念讲解观看进度与倍速偏好自动留存（localStorage）
 * 记录：最后观看的视频、每张概念卡看到第几秒、以及用户选择的倍速（0.5–2x），下次打开自动恢复
 */

const STORAGE_KEY = 'pt_bili_video_progress_v1';

export const BILI_PLAYBACK_RATES = [0.5, 0.75, 1, 1.25, 1.5, 2];

function normalizeRate(rate) {
  const n = Number(rate);
  if (BILI_PLAYBACK_RATES.includes(n)) return n;
  return 1;
}

function readStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { lastWatched: null, byConcept: {}, playbackRate: 1 };
    const parsed = JSON.parse(raw);
    return {
      lastWatched: parsed.lastWatched || null,
      byConcept: parsed.byConcept && typeof parsed.byConcept === 'object' ? parsed.byConcept : {},
      playbackRate: normalizeRate(parsed.playbackRate),
    };
  } catch {
    return { lastWatched: null, byConcept: {}, playbackRate: 1 };
  }
}

function writeStore(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore quota/private-mode errors
  }
}

export function formatSec(sec) {
  const safe = Math.max(0, Math.floor(Number(sec) || 0));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function getPlaybackRate() {
  return readStore().playbackRate;
}

export function savePlaybackRate(rate) {
  const valid = normalizeRate(rate);
  const store = readStore();
  store.playbackRate = valid;
  writeStore(store);
  try {
    window.dispatchEvent(new CustomEvent('bili:rate-change', { detail: valid }));
  } catch {
    // ignore SSR / old browsers
  }
  return valid;
}

export function getVideoProgress(conceptId) {
  if (!conceptId) return null;
  const store = readStore();
  return store.byConcept[conceptId] || null;
}

export function getLastWatchedVideo() {
  return readStore().lastWatched;
}

export function saveVideoProgress({ conceptId, bvid, p, title, sec, durationSec }) {
  if (!conceptId || !bvid) return;
  const clamped = Math.max(
    0,
    durationSec > 0 ? Math.min(Math.floor(sec), Math.max(0, durationSec - 5)) : Math.floor(sec)
  );
  const record = {
    conceptId,
    bvid,
    p: p || 1,
    title: title || '',
    sec: clamped,
    durationSec: durationSec || 0,
    updatedAt: Date.now(),
  };
  const store = readStore();
  store.byConcept[conceptId] = record;
  store.lastWatched = record;
  writeStore(store);
}

export function clearVideoProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
