/* Pragma Detective - Suara pelaku & saksi yang lebih andal di HP.
 * Dimuat SETELAH script utama di index.html. */
(function () {
  let aktif = null;      // disimpan agar tidak dibuang browser sebelum selesai bicara
  let urutan = 0;

  window.speakText = function (text, pitch = 1, rate = 1, callback = null) {
    const nomor = ++urutan;
    let selesai = false, cadangan = null;
    const akhiri = () => {
      if (selesai) return;
      selesai = true;
      clearTimeout(cadangan);
      if (callback && nomor === urutan) callback();
    };
    const gagal = alasan => {
      showNotification('Suara tidak bisa diputar (' + alasan + '). Baca teksnya: "' + text + '"', 'warning');
      setTimeout(akhiri, Math.max(3000, text.length * 60));   // permainan tetap lanjut
    };

    if (!('speechSynthesis' in window)) return gagal('browser tidak mendukung');
    const synth = window.speechSynthesis;
    synth.cancel();

    function coba(pakaiPilihanSuara) {
      if (nomor !== urutan) return;
      const u = aktif = new SpeechSynthesisUtterance(text);
      u.lang = 'id-ID';
      u.volume = 1;
      u.pitch = Math.min(2, Math.max(0.6, pitch));     // nada terlalu rendah bisa senyap di HP
      u.rate = Math.min(1.5, Math.max(0.7, rate));
      if (pakaiPilihanSuara) {
        const v = synth.getVoices().find(v => /^id[-_]/i.test(v.lang) && v.localService);
        if (v) u.voice = v;
      }
      let mulai = false;
      const ulang = alasan => {
        if (nomor !== urutan || selesai) return;
        clearTimeout(cadangan);
        u.onstart = u.onend = u.onerror = null;
        synth.cancel();
        if (pakaiPilihanSuara) setTimeout(() => coba(false), 150);
        else gagal(alasan);
      };
      u.onstart = () => {
        mulai = true;
        clearTimeout(cadangan);
        cadangan = setTimeout(akhiri, 4000 + text.length * 150);   // jaga-jaga jika onend tidak muncul
      };
      u.onend = akhiri;
      u.onerror = e => ulang(e.error || 'error');
      cadangan = setTimeout(() => { if (!mulai) ulang('mesin suara HP tidak merespons'); }, 3000);
      synth.resume();
      synth.speak(u);
    }
    setTimeout(() => coba(true), 150);   // beri jeda setelah cancel (masalah di Android)
  };
  if ('speechSynthesis' in window) window.speechSynthesis.getVoices();   // muat daftar suara lebih awal
})();
