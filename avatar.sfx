/* Pragma Detective - Suara khas tiap avatar (dibuat langsung oleh browser, tanpa file audio).
 * Dimuat SETELAH script utama di index.html. */
(function () {
  const VOLUME = 0.25;   // 0 = senyap, 1 = paling keras
  let ctx = null;

  // Satu nada: bentuk gelombang, frekuensi awal -> akhir, waktu mulai, lama (detik)
  function nada(type, from, to, start, dur, vol = 1, getar = 0) {
    const t = ctx.currentTime + start;
    const osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, t);
    osc.frequency.exponentialRampToValueAtTime(to, t + dur);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(VOLUME * vol, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain).connect(ctx.destination);
    if (getar) {                                  // efek bergetar
      const lfo = ctx.createOscillator(), depth = ctx.createGain();
      lfo.frequency.value = getar;
      depth.gain.value = from * 0.08;
      lfo.connect(depth).connect(osc.frequency);
      lfo.start(t); lfo.stop(t + dur);
    }
    osc.start(t); osc.stop(t + dur);
  }

  const SUARA = [
    // 🕵️ Detektif: nada misterius
    () => [196, 233, 277, 262].forEach((f, i) => nada('triangle', f, f, i * 0.16, i === 3 ? 0.5 : 0.18, 1.4)),
    // 🤖 Robot: bip-bip digital
    () => [880, 440, 1320, 660, 1760].forEach((f, i) => nada('square', f, f, i * 0.08, 0.06, 0.5)),
    // 👽 Alien: siulan UFO naik turun
    () => { nada('sine', 300, 1400, 0, 0.45, 1, 18); nada('sine', 1400, 400, 0.42, 0.45, 1, 18); },
    // 👁️ Mata: pemindai sonar
    () => [0, 0.28, 0.56].forEach((s, i) => nada('sine', 1500, 1480, s, 0.25, 1 / (i + 1))),
    // 👻 Hantu: lolongan "huuu"
    () => { nada('sine', 520, 330, 0, 1.1, 1.1, 6); nada('triangle', 262, 165, 0.1, 1.0, 0.5, 5); }
  ];

  function putar(idx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC || !SUARA[idx]) return;
    if (ctx) ctx.close().catch(() => {});          // hentikan suara avatar sebelumnya
    ctx = new AC();
    ctx.resume().catch(() => {});
    SUARA[idx]();
  }

  const _select = window.selectAvatar;
  window.selectAvatar = function (idx) {
    _select.apply(this, arguments);
    putar(idx);
  };
})();
