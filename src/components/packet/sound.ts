// Packet's sounds, made in code with Web Audio: no audio files to download.
// The AudioContext is created on the first tap, because browsers only allow sound after a user gesture.

let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  if (typeof window === "undefined" || !("AudioContext" in window)) return null;
  ctx ??= new AudioContext();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

/** One soft note: a triangle wave with a fast attack and a short fade, so it never clicks. */
function note(ac: AudioContext, freq: number, start: number, length: number, volume = 0.12) {
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  osc.connect(gain).connect(ac.destination);
  osc.start(start);
  osc.stop(start + length + 0.02);
}

// A major pentatonic scale from A4: every step sounds pleasant, whatever the order.
const STEPS = [0, 2, 4, 7, 9, 12, 14];
const freq = (semitones: number) => 440 * 2 ** (semitones / 12);

/** Tap sound: one step higher for each level, so filling Packet climbs a little tune. */
export function blip(level: number) {
  const ac = audio();
  if (!ac) return;
  note(ac, freq(STEPS[Math.min(level, STEPS.length - 1)]), ac.currentTime, 0.09);
}

/** Delivered: a quick rising chord. */
export function chord() {
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime;
  [12, 16, 19, 24].forEach((s, i) => note(ac, freq(s), t + i * 0.06, 0.28, 0.1));
}
