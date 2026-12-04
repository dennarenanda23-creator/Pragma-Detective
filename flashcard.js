/* Pragma Detective - Flashcard Voice: jawaban dinilai dari ISI ucapan/ketikan.
 * Dimuat SETELAH script utama di index.html. */
(function () {
  // Kata yang dianggap benar untuk tiap unsur pragmatik
  const UNSUR = {
    urgensi:  ['urgensi', 'urgen', 'mendesak', 'desakan', 'batas waktu', 'deiksis waktu'],
    hedging:  ['hedging', 'heging', 'hejing', 'keraguan', 'ragu', 'tak langsung', 'tidak langsung'],
    deiksis:  ['deiksis', 'deixis', 'deiksi', 'diksis'],
    ancaman:  ['ancaman', 'mengancam', 'komisif'],
    perintah: ['direktif', 'perintah', 'permintaan', 'menyuruh', 'meminta'],
    maksim:   ['implikatur', 'maksim', 'kualitas', 'bohong', 'palsu'],
    praanggapan: ['praanggapan', 'pra anggapan', 'presuposisi', 'asumsi'],
    emosi:    ['ekspresif', 'memohon', 'permohonan', 'manipulasi emosi', 'emosional'],
    janji:    ['janji', 'komisif'],
    otoritas: ['otoritas', 'felicity', 'institusi', 'instansi', 'deklaratif']
  };

  // Kunci jawaban: [jenis kasus][nomor kartu]
  const KUNCI = [
    ['perintah praanggapan', 'deiksis otoritas praanggapan', 'urgensi ancaman', 'deiksis urgensi perintah', 'hedging urgensi perintah'],
    ['emosi perintah praanggapan', 'emosi urgensi perintah', 'ancaman urgensi otoritas', 'praanggapan maksim', 'hedging urgensi perintah'],
    ['deiksis praanggapan maksim', 'deiksis emosi perintah', 'otoritas emosi janji praanggapan', 'perintah janji praanggapan', 'hedging perintah'],
    ['maksim janji', 'perintah urgensi praanggapan', 'praanggapan ancaman perintah', 'otoritas maksim', 'urgensi ancaman'],
    ['deiksis otoritas perintah urgensi', 'perintah praanggapan', 'hedging perintah urgensi', 'ancaman otoritas deiksis', 'urgensi ancaman']
  ].map(tema => tema.map(k => k.split(' ')));

  const IDLE = '<span class="text-2xl">🎙️</span> TAHAN UNTUK BICARA';
  const RED = ['bg-red-900/30', 'border-red-500', 'text-red-400'];
  const AMBER = ['bg-[#1a1c23]', 'border-amber-500', 'text-amber-500'];
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const DETIK = 30;

  let rec = null, accepted = false;
  const el = id => document.getElementById(id);
  const modalOpen = () => !el('flashcard-modal').classList.contains('hidden');
  const btn = el('mic-btn');

  // Kolom jawaban ketik (cadangan jika suara tidak didukung)
  const form = document.createElement('form');
  form.className = 'relative z-10 mt-4 flex gap-2 justify-center';
  form.innerHTML = '<input id="flashcard-answer" type="text" autocomplete="off" placeholder="atau ketik jawaban..." ' +
    'class="w-56 bg-[#0a0c10] border border-slate-700 text-white p-2 rounded text-sm">' +
    '<button type="submit" class="bg-amber-900/50 border border-amber-500 text-amber-400 px-4 rounded text-sm font-bold">KIRIM</button>';
  btn.parentElement.appendChild(form);
  const input = el('flashcard-answer');

  function view(label, message, recording) {
    const status = el('mic-status');
    btn.innerHTML = label;
    RED.forEach(c => btn.classList.toggle(c, !!recording));
    AMBER.forEach(c => btn.classList.toggle(c, !recording));
    status.innerText = message || '';
    status.classList.remove('text-transparent', 'text-red-400', 'animate-pulse', 'h-5');
    status.classList.add('text-amber-400');
  }

  function timer() {
    clearInterval(flashcardTimerInt);
    startTimer('flashcard-timer', DETIK, closeFlashcard);
  }

  function stopRec() {
    if (!rec) return;
    const r = rec;
    rec = null;
    state.micActive = false;
    r.onresult = r.onend = r.onerror = null;
    try { r.abort(); } catch (e) {}
  }

  function judge(answer) {
    if (accepted || !modalOpen()) return;
    const text = ' ' + answer.toLowerCase().replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
    if (!text.trim()) return view(IDLE, 'Belum ada jawaban. Sebutkan unsur pragmatiknya.');
    const key = KUNCI[(state.activeCaseId - 1) % 5][state.flashcardIndex];
    const benar = key.some(u => UNSUR[u].some(w => text.includes(' ' + w + ' ')));
    if (!benar) {
      view(IDLE, 'Salah. Terbaca: "' + answer.slice(0, 80) + '". Coba lagi.');
      const sfx = el('sfx-wrong');
      if (sfx) { sfx.currentTime = 0; sfx.play().catch(() => {}); }
      return showNotification('Jawaban belum tepat', 'error');
    }
    accepted = true;
    input.value = '';
    view(IDLE, 'Benar!');
    finalizeFlashcard();
  }

  const _open = window.openFlashcard;
  window.openFlashcard = function () {
    _open.apply(this, arguments);
    if (!modalOpen()) return;
    accepted = false;
    input.value = '';
    view(IDLE, '');
    timer();
  };

  const _close = window.closeFlashcard;
  window.closeFlashcard = function () {
    stopRec();
    return _close.apply(this, arguments);
  };

  window.startMicRecording = function () {
    if (rec || accepted || !modalOpen()) return;
    if (!SR) return view(IDLE, 'Browser ini belum mendukung suara. Ketik jawabanmu.');
    const r = rec = new SR();
    let heard = '', error = '';
    r.lang = 'id-ID';
    r.continuous = true;
    r.interimResults = true;
    r.onresult = e => {
      heard = Array.from(e.results).map(x => x[0].transcript).join(' ');
      el('mic-status').innerText = 'Terdengar: ' + heard.slice(-60);
    };
    r.onerror = e => { error = e.error; };
    r.onend = () => {
      rec = null;
      state.micActive = false;
      if (heard.trim()) return judge(heard);
      view(IDLE, /not-allowed|service/.test(error) ? 'Suara tidak bisa dipakai. Izinkan mikrofon atau ketik jawaban.'
        : 'Tidak ada ucapan terdengar. Coba lagi.');
    };
    state.micActive = true;
    view('<span class="text-2xl animate-pulse">🔴</span> MENDENGARKAN...', 'Bicaralah sekarang', true);
    try { r.start(); } catch (e) { stopRec(); view(IDLE, 'Gagal memulai. Ketik jawabanmu.'); }
  };

  window.stopMicRecording = function () {
    if (!rec) return;
    view('<span class="text-2xl animate-spin">⏳</span> MEMPROSES...', el('mic-status').innerText);
    try { rec.stop(); } catch (e) {}
  };

  form.addEventListener('submit', e => { e.preventDefault(); stopRec(); judge(input.value); });

  // Ganti event lama agar satu sentuhan di HP tidak terbaca dua kali
  ['onmousedown', 'onmouseup', 'onmouseleave', 'ontouchstart', 'ontouchend'].forEach(a => btn.removeAttribute(a));
  btn.style.touchAction = 'none';
  btn.style.userSelect = btn.style.webkitUserSelect = 'none';
  btn.style.webkitTouchCallout = 'none';
  btn.addEventListener('contextmenu', e => e.preventDefault());
  btn.addEventListener('pointerdown', e => {
    e.preventDefault();
    btn.setPointerCapture(e.pointerId);
    startMicRecording();
  });
  ['pointerup', 'pointercancel'].forEach(ev => btn.addEventListener(ev, () => stopMicRecording()));

  // Kartu bisa digulir di layar HP yang pendek
  const modal = el('flashcard-modal');
  modal.style.overflowY = 'auto';
  modal.firstElementChild.style.margin = 'auto';
  modal.style.justifyContent = 'flex-start';
})();
