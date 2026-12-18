// Lantern Card Duel — tiny WebAudio chimes, synthesized live, no audio files.
let ctx = null;
function ensure() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; } }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}
export function chime(kind = "play") {
  const ac = ensure(); if (!ac) return;
  const notes = { play: [660, 880], hit: [220, 160], guard: [440, 554], win: [523, 659, 784, 1046], lose: [392, 330, 262] }[kind] || [660];
  notes.forEach((freq, i) => {
    const osc = ac.createOscillator(), gain = ac.createGain();
    osc.type = kind === "hit" ? "triangle" : "sine"; osc.frequency.value = freq;
    const t = ac.currentTime + i * 0.09;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.12, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    osc.connect(gain).connect(ac.destination); osc.start(t); osc.stop(t + 0.36);
  });
}
