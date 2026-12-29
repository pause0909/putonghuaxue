/**
 * Web Audio API 轻量合成音效引擎（零外部音频文件，0 KB 网络开销）
 * - 默认开启，支持一键静音并持久化到 localStorage
 * - 严格容错浏览器 Autoplay 限制，绝不阻塞主线程
 */

export const SOUND_MUTE_KEY = 'pt_sound_muted_v1';

let audioCtx = null;

export function loadSoundMuted() {
  try {
    return localStorage.getItem(SOUND_MUTE_KEY) === '1';
  } catch {
    return false;
  }
}

export function saveSoundMuted(muted) {
  try {
    localStorage.setItem(SOUND_MUTE_KEY, muted ? '1' : '0');
  } catch {
    // ignore
  }
}

function getCtx() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    try {
      audioCtx = new Ctx();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(ctx, freq, startOffset, duration, type = 'sine', peakGain = 0.08) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playGameSound(kind, muted = false) {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;

  try {
    if (kind === 'correct') {
      playTone(ctx, 587.33, 0, 0.11, 'triangle', 0.075); // D5
      playTone(ctx, 880.0, 0.07, 0.16, 'triangle', 0.085); // A5
    } else if (kind === 'combo5') {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
        playTone(ctx, f, i * 0.055, 0.18, 'triangle', 0.08)
      );
    } else if (kind === 'combo10' || kind === 'achievement') {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) =>
        playTone(ctx, f, i * 0.06, 0.24, 'sine', 0.085)
      );
    } else if (kind === 'revenge') {
      playTone(ctx, 659.25, 0, 0.12, 'triangle', 0.08);
      playTone(ctx, 987.77, 0.08, 0.14, 'triangle', 0.085);
      playTone(ctx, 1318.5, 0.16, 0.22, 'sine', 0.09);
    } else if (kind === 'wrong') {
      // 柔和不刺耳的低音双音轻提示
      playTone(ctx, 293.66, 0, 0.12, 'sine', 0.055);
      playTone(ctx, 246.94, 0.09, 0.16, 'sine', 0.05);
    } else if (kind === 'examPass') {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
        playTone(ctx, f, i * 0.08, 0.28, 'triangle', 0.08)
      );
    } else if (kind === 'examAce') {
      [523.25, 659.25, 783.99, 1046.5, 1174.66, 1567.98].forEach((f, i) =>
        playTone(ctx, f, i * 0.075, 0.3, 'triangle', 0.09)
      );
    }
  } catch {
    // ignore Web Audio failure on restricted webviews
  }
}
