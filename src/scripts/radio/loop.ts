/* Loop maths for file stations, kept pure so it can be unit-tested.
   Delivery metadata gives loop points in frames at the SOURCE sample rate (e.g. 44.1 kHz), but decodeAudioData
   resamples to the AudioContext rate (often 48 kHz). So frames → seconds must use the metadata rate, never the
   decoded buffer's rate. Seconds are rate-independent and are what AudioBufferSourceNode wants. */

export interface LoopMeta { sampleRate?: number | null; loopStartFrame: number | null; loopEndFrame: number | null }
export interface LoopWindow { start: number; end: number; ok: boolean; reason?: string }

/** Loop window in seconds. Falls back to the whole buffer (ok: false + reason) if the metadata is missing or out of bounds. */
export function loopWindow(t: LoopMeta, bufferDuration: number): LoopWindow {
  const whole = (reason?: string): LoopWindow => ({ start: 0, end: bufferDuration, ok: !reason, reason });
  if (t.loopStartFrame == null || t.loopEndFrame == null) return whole();
  const rate = t.sampleRate;
  if (!rate || rate <= 0) return whole('missing sample rate for loop frames');
  const start = t.loopStartFrame / rate, end = t.loopEndFrame / rate;
  // Allow one source frame of rounding at the end (resampled buffers can be a frame shorter).
  if (!(start >= 0 && end > start && end <= bufferDuration + 1 / rate)) return whole(`loop [${start.toFixed(4)}s, ${end.toFixed(4)}s) outside 0–${bufferDuration.toFixed(4)}s`);
  return { start, end: Math.min(end, bufferDuration), ok: true };
}

/** Playback position (s) after `elapsed` seconds of a source started at `offset`, looping [start, end). */
export function loopPosition(elapsed: number, offset: number, w: { start: number; end: number }): number {
  const pos = offset + Math.max(0, elapsed);
  if (pos < w.end) return pos;
  const span = Math.max(1e-6, w.end - w.start);
  return w.start + ((pos - w.end) % span);
}
