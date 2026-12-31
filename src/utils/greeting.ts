/**
 * Pure utility functions for the New Year 2027 greeting page.
 * Decoupled from UI so logic can be verified quickly with node:test.
 */

export interface AmbientPetal {
  id: number;
  leftPercent: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  swayPx: number;
  rotationDeg: number;
  opacity: number;
  tint: 'blush' | 'ivory' | 'rose';
}

export interface AmbientMote {
  id: number;
  leftPercent: number;
  topPercent: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
}

/** Formats audio seconds as m:ss (e.g. 0 -> "0:00", 85 -> "1:25"). */
export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '0:00';
  }
  const whole = Math.floor(seconds);
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

/** Wraps a slide index cleanly around [0, length - 1]. */
export function wrapSlideIndex(current: number, delta: number, length: number): number {
  if (length <= 0) {
    return 0;
  }
  return ((current + delta) % length + length) % length;
}

/** Computes safe playback progress percentage in [0, 100]. */
export function computeProgressPercent(currentTime: number, duration: number): number {
  if (!Number.isFinite(currentTime) || !Number.isFinite(duration) || duration <= 0) {
    return 0;
  }
  const ratio = (currentTime / duration) * 100;
  return Math.min(100, Math.max(0, ratio));
}

/**
 * Extracts a clean 11-character YouTube video ID from either a raw ID or full URL.
 * Returns empty string if input does not match a valid YouTube reference.
 */
export function extractYouTubeVideoId(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) {
    return '';
  }

  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  const patterns = [
    /(?:youtube\.com\/watch\?.*v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
  ];

  for (const pattern of patterns) {
    const match = trimmed.match(pattern);
    if (match?.[1]) {
      return match[1];
    }
  }

  return '';
}

/**
 * Builds a privacy-enhanced YouTube embed URL with optional start time (seconds).
 * Returns null if the video ID is invalid.
 */
export function buildYouTubeEmbedUrl(
  input: string,
  startSeconds = 0,
  autoplay = false,
): string | null {
  const videoId = extractYouTubeVideoId(input);
  if (!videoId) {
    return null;
  }

  const safeStart = Number.isFinite(startSeconds) && startSeconds > 0
    ? Math.floor(startSeconds)
    : 0;

  const params = new URLSearchParams({
    rel: '0',
    modestbranding: '1',
    playsinline: '1',
  });

  if (safeStart > 0) {
    params.set('start', String(safeStart));
  }
  if (autoplay) {
    params.set('autoplay', '1');
  }

  return `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`;
}

/** Generates deterministic ambient blush petals for the background layer. */
export function createAmbientPetals(count = 14): AmbientPetal[] {
  const safeCount = Math.max(0, Math.min(30, Math.floor(count)));
  const tints: Array<AmbientPetal['tint']> = ['blush', 'ivory', 'rose'];

  return Array.from({length: safeCount}, (_, idx) => {
    const seed = (idx * 37 + 13) % 100;
    const alt = (idx * 53 + 29) % 100;
    return {
      id: idx,
      leftPercent: 4 + (idx * 91) / Math.max(1, safeCount - 1) + ((seed % 7) - 3),
      sizePx: 9 + (seed % 9),
      durationSec: 13 + (alt % 9),
      delaySec: -((idx * 2.3) % 16),
      swayPx: (idx % 2 === 0 ? 1 : -1) * (18 + (seed % 26)),
      rotationDeg: (idx % 2 === 0 ? 1 : -1) * (110 + (alt % 130)),
      opacity: 0.36 + ((seed % 28) / 100),
      tint: tints[idx % tints.length],
    };
  });
}

/** Generates deterministic delicate soft light motes for the background layer. */
export function createAmbientMotes(count = 12): AmbientMote[] {
  const safeCount = Math.max(0, Math.min(24, Math.floor(count)));
  return Array.from({length: safeCount}, (_, idx) => {
    const seed = (idx * 41 + 17) % 100;
    const alt = (idx * 67 + 7) % 100;
    return {
      id: idx,
      leftPercent: 6 + (seed % 88),
      topPercent: 5 + (alt % 84),
      sizePx: 3 + (idx % 4),
      durationSec: 4.8 + (seed % 40) / 10,
      delaySec: -((idx * 1.1) % 5),
    };
  });
}
