/* Pragma Detective - Tiap avatar berbicara saat dipilih (suara bawaan HP / browser).
 * Dimuat SETELAH script utama di index.html. Kalimat boleh diubah sesuka hati. */
(function () {
  // pitch: 0.1 (berat) - 2 (cempreng) | rate: 0.5 (lambat) - 2 (cepat)
  const AVATAR = [
    { teks: 'Detektif siap. Mari kita cari buktinya.', pitch: 0.8, rate: 0.95 },        // 🕵️
    { teks: 'Bip bip. Sistem robot aktif. Memulai analisis.', pitch: 0.2, rate: 0.85 }, // 🤖
    { teks: 'Halo, makhluk bumi! Aku datang membantu.', pitch: 1.9, rate: 1.25 },       // 👽
    { teks: 'Aku melihat semuanya. Tidak ada yang bisa bersembunyi.', pitch: 1.1, rate: 0.7 }, // 👁️
    { teks: 'Huuu. Penipu, aku akan menghantuimu.', pitch: 1.5, rate: 0.6 }             // 👻
  ];

  const _select = window.selectAvatar;
  window.selectAvatar = function (idx) {
    _select.apply(this, arguments);
    const a = AVATAR[idx];
    if (!a) return;
    if (!('speechSynthesis' in window)) return showNotification('Browser ini tidak mendukung suara bicara.', 'warning');
    speakText(a.teks, a.pitch, a.rate);
  };
})();
