/** Ambiente opcional sintetizado con Web Audio: un piano lejano y muy espaciado, sin archivos ni bucles. */
let ctx: AudioContext | null = null, out: GainNode, wet: ConvolverNode, timer = 0, on = false;
const CHORDS = [[53, 60, 64, 67, 72], [50, 57, 60, 65, 69], [55, 59, 65, 69, 74], [48, 55, 59, 64, 71]];
function impulse(c: AudioContext) {
  const n = c.sampleRate * 3.2, b = c.createBuffer(2, n, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.4); }
  return b;
}
function note(midi: number, at: number, vel: number) {
  const c = ctx!, f = 440 * 2 ** ((midi - 69) / 12), g = c.createGain(), lp = c.createBiquadFilter();
  lp.type = "lowpass"; lp.frequency.value = 1500; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vel, at + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, at + 4.6);
  [[1, 1], [2.001, 0.32], [3.003, 0.1]].forEach(([m, a]) => { const o = c.createOscillator(), og = c.createGain(); o.frequency.value = f * m; og.gain.value = a; o.connect(og).connect(lp); o.start(at); o.stop(at + 4.8); });
  lp.connect(g); g.connect(out); g.connect(wet);
}
let bar = 0;
function phrase() {
  if (!on || !ctx) return;
  const t = ctx.currentTime + 0.1, ch = CHORDS[bar++ % CHORDS.length];
  note(ch[0] - 12, t, 0.09);
  [1, 2, 3, 4].forEach((k) => { if (Math.random() > 0.25) note(ch[k], t + k * 0.62 + Math.random() * 0.07, 0.045 + Math.random() * 0.03); });
  timer = window.setTimeout(phrase, 5200 + Math.random() * 1200);
}
export async function setSound(v: boolean) {
  on = v;
  if (v) {
    if (!ctx) { ctx = new AudioContext(); out = ctx.createGain(); out.gain.value = 0; wet = ctx.createConvolver(); wet.buffer = impulse(ctx); const w = ctx.createGain(); w.gain.value = 0.5; wet.connect(w).connect(out); out.connect(ctx.destination); }
    await ctx.resume(); out.gain.setTargetAtTime(0.8, ctx.currentTime, 0.8); clearTimeout(timer); phrase();
  } else if (ctx) { clearTimeout(timer); out.gain.setTargetAtTime(0, ctx.currentTime, 0.25); setTimeout(() => { if (!on) ctx?.suspend(); }, 1200); }
}
/** Campanilla del ascensor: solo suena si el visitante activó el sonido. */
export function chime() { if (on && ctx) { note(84, ctx.currentTime, 0.05); note(79, ctx.currentTime + 0.16, 0.04); } }
document.addEventListener("visibilitychange", () => { if (!ctx) return; if (document.hidden) ctx.suspend(); else if (on) ctx.resume(); });
