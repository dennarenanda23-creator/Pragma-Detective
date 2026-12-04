/* Pragma Detective - Flashcard Voice: bukti hanya diterima jika benar-benar ada suara.
 * Dimuat SETELAH script utama di index.html. */
(function () {
  const MIN_VOICE_MS = 800;   // lama suara minimal
  const THRESHOLD = 0.03;     // makin kecil = makin peka (suara pelan ikut dihitung)
  const IDLE = '<span class="text-2xl">🎙️</span> TAHAN UNTUK BICARA';
  const RED = ['bg-red-900/30', 'border-red-500', 'text-red-400'];
  const AMBER = ['bg-[#1a1c23]', 'border-amber-500', 'text-amber-500'];

  let rec = null;      // sesi rekaman aktif
  let busy = false;    // sedang memproses

  const el = id => document.getElementById(id);
  const modalOpen = () => !el('flashcard-modal').classList.contains('hidden');

  function view(label, message, recording) {
    const btn = el('mic-btn'), status = el('mic-status');
    btn.innerHTML = label;
    RED.forEach(c => btn.classList.toggle(c, !!recording));
    AMBER.forEach(c => btn.classList.toggle(c, !recording));
    status.innerText = message || '';
    status.classList.remove('text-transparent', 'text-red-400', 'animate-pulse');
    status.classList.add('text-amber-400');
  }

  function release(r) {
    clearInterval(r.meter);
    if (r.stream) r.stream.getTracks().forEach(t => t.stop());
    if (r.ctx) r.ctx.close().catch(() => {});
  }

  function retry(message) {
    busy = false;
    view(IDLE, message);
    showNotification(message, 'error');
    if (modalOpen()) startTimer('flashcard-timer', 10, closeFlashcard);
  }

  window.startMicRecording = async function () {
    if (rec || busy || !modalOpen()) return;
    const r = rec = { voiced: 0, chunks: [] };
    state.micActive = true;
    clearInterval(flashcardTimerInt);              // waktu berhenti selama bicara
    view('<span class="text-2xl animate-pulse">🔴</span> MEREKAM...', 'Merekam... Bicaralah sekarang', true);
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      r.ctx = new AC();
      r.ctx.resume().catch(() => {});
      r.stream = await navigator.mediaDevices.getUserMedia({ audio: { noiseSuppression: true, echoCancellation: true } });
      if (rec !== r) return release(r);            // tombol sudah dilepas
      const analyser = r.ctx.createAnalyser();
      analyser.fftSize = 2048;
      r.ctx.createMediaStreamSource(r.stream).connect(analyser);
      const data = new Float32Array(analyser.fftSize);
      let last = performance.now();
      r.meter = setInterval(() => {
        analyser.getFloatTimeDomainData(data);
        const rms = Math.sqrt(data.reduce((s, v) => s + v * v, 0) / data.length);
        const now = performance.now();
        if (rms > THRESHOLD) {
          r.voiced += Math.min(now - last, 100);
          el('mic-status').innerText = 'Suara terdeteksi...';
        }
        last = now;
      }, 50);
      r.recorder = new MediaRecorder(r.stream);
      r.recorder.ondataavailable = e => r.chunks.push(e.data);
      r.recorder.start();
    } catch (e) {
      console.warn(e);
      if (rec !== r) return;
      rec = null;
      state.micActive = false;
      release(r);
      retry('Mikrofon tidak bisa dipakai. Izinkan mikrofon di browser.');
    }
  };

  window.stopMicRecording = function () {
    const r = rec;
    if (!r) return;
    rec = null;
    state.micActive = false;
    if (!r.recorder) { release(r); return retry('Tahan tombol sampai selesai bicara.'); }
    busy = true;
    r.recorder.onstop = () => {
      release(r);
      if (!modalOpen()) { busy = false; return view(IDLE); }
      if (r.voiced < MIN_VOICE_MS) return retry('Suara belum terdengar. Bicara lebih jelas, ya.');
      view('<span class="text-2xl animate-spin">⏳</span> MEMPROSES...', 'Memutar ulang rekaman Anda...');
      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        if (!modalOpen()) { busy = false; return view(IDLE); }   // flashcard ditutup
        finalizeFlashcard();
        setTimeout(() => { busy = false; }, 2100);
      };
      audioPlayback = new Audio(URL.createObjectURL(new Blob(r.chunks, { type: r.recorder.mimeType })));
      audioPlayback.onended = audioPlayback.onerror = finish;
      audioPlayback.play().catch(finish);
    };
    r.recorder.stop();
  };

  // Ganti event lama agar satu sentuhan di HP tidak terbaca dua kali
  const btn = el('mic-btn');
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
})();
