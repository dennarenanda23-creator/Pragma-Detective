/* Pragma Detective - Voice Call Grup (WebRTC, signaling lewat Firebase)
 * Dimuat SETELAH multiplayer.js. Hanya aktif di mode TOGETHER. */
(function () {
  const ICE = {
    iceServers: [
      { urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }
      // Jika call gagal di data seluler, tambahkan server TURN di sini:
      // , { urls: 'turn:ALAMAT_SERVER:3478', username: 'USER', credential: 'PASSWORD' }
    ]
  };

  let call = null;       // sesi call yang sedang aktif
  let joining = null;    // penanda proses sambung (bisa dibatalkan)

  const inRoom = () => state.gameMode === 'together' && !!(window.pdRoom && window.pdRoom.ref);

  function setButton(mode) {
    const btn = document.getElementById('btn-team-call');
    if (!btn) return;
    const on = mode !== 'off';
    ['bg-slate-800', 'border-slate-600', 'hover:bg-slate-700', 'text-white'].forEach(c => btn.classList.toggle(c, !on));
    ['bg-green-900/50', 'border-green-500', 'text-green-400', 'hover:bg-green-800'].forEach(c => btn.classList.toggle(c, on));
    if (mode === 'off') btn.innerHTML = '<span>📞</span> JOIN CALL';
    else if (mode === 'wait') btn.innerHTML = '<span class="animate-pulse">⏳</span> MENYAMBUNG...';
    else {
      const linked = Object.values(call.peers).filter(p => p.pc.connectionState === 'connected').length;
      btn.innerHTML = '<span class="animate-pulse">🎙️</span> AKHIRI (' + (linked + 1) + ')';
    }
  }

  function applySpeaker() {
    if (!call) return;
    Object.values(call.peers).forEach(p => {
      p.audio.muted = !state.speakerActive;
      if (p.audio.srcObject) p.audio.play().catch(() => {});
    });
  }

  function send(c, to, toSid, type, data) {
    c.ref.child('signals/' + to).push({ from: c.uid, sid: c.sid, toSid, type, data: JSON.stringify(data) })
      .catch(e => console.error('Signal gagal:', e));
  }

  function closePeer(c, id) {
    const p = c.peers[id];
    if (!p) return;
    delete c.peers[id];
    p.pc.onicecandidate = p.pc.ontrack = p.pc.onconnectionstatechange = null;
    p.pc.close();
    p.audio.srcObject = null;
    p.audio.remove();
  }

  async function makeOffer(c, id, p, restart) {
    try {
      await p.pc.setLocalDescription(await p.pc.createOffer({ iceRestart: !!restart }));
      send(c, id, p.sid, 'offer', p.pc.localDescription);
    } catch (e) { console.error(e); }
  }

  // Satu koneksi untuk tiap teman. uid yang lebih kecil bertugas mengirim offer.
  function getPeer(c, id, sid) {
    if (c.peers[id] && c.peers[id].sid === sid) return c.peers[id];
    closePeer(c, id);
    const pc = new RTCPeerConnection(ICE);
    const audio = document.createElement('audio');
    audio.autoplay = true;
    audio.setAttribute('playsinline', '');
    audio.muted = !state.speakerActive;
    document.body.appendChild(audio);
    const p = c.peers[id] = { pc, audio, sid, pending: [], retries: 0 };
    c.stream.getTracks().forEach(t => pc.addTrack(t, c.stream));
    pc.onicecandidate = e => { if (e.candidate) send(c, id, sid, 'ice', e.candidate); };
    pc.ontrack = e => { audio.srcObject = e.streams[0]; audio.play().catch(() => {}); };
    pc.onconnectionstatechange = () => {
      if (call !== c) return;
      setButton('on');
      if (pc.connectionState === 'failed') {
        if (c.uid < id && p.retries < 2) { p.retries++; makeOffer(c, id, p, true); }
        else showNotification('Suara ke teman gagal tersambung. Coba jaringan lain.', 'error');
      }
    };
    if (c.uid < id) makeOffer(c, id, p);
    return p;
  }

  async function onSignal(c, m) {
    if (call !== c || !m || m.toSid !== c.sid) return;   // abaikan sinyal dari sesi lama
    const data = JSON.parse(m.data);
    const p = m.type === 'offer' ? getPeer(c, m.from, m.sid) : c.peers[m.from];
    if (!p || p.sid !== m.sid) return;
    if (m.type === 'ice') {
      if (p.pc.remoteDescription) await p.pc.addIceCandidate(data);
      else p.pending.push(data);
      return;
    }
    await p.pc.setRemoteDescription(data);
    for (const cand of p.pending.splice(0)) await p.pc.addIceCandidate(cand);
    if (m.type === 'offer') {
      await p.pc.setLocalDescription(await p.pc.createAnswer());
      send(c, m.from, m.sid, 'answer', p.pc.localDescription);
    }
  }

  async function joinCall() {
    if (!navigator.mediaDevices || !window.RTCPeerConnection)
      return showNotification('Browser ini tidak mendukung call. Pakai Chrome atau Safari.', 'error');
    const token = joining = {};
    const roomRef = window.pdRoom.ref, uid = window.pdRoom.uid;
    setButton('wait');
    let stream = null, c = null;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
      });
      if (joining !== token) return stream.getTracks().forEach(t => t.stop());
      const ref = roomRef.child('call');
      c = { ref, uid, sid: Math.random().toString(36).slice(2, 10), stream, peers: {}, offs: [], queue: Promise.resolve() };
      const me = ref.child('members/' + uid), inbox = ref.child('signals/' + uid);
      await inbox.remove();
      await me.onDisconnect().remove();
      await inbox.onDisconnect().remove();
      await me.set({ sid: c.sid });
      if (joining !== token) {                           // dibatalkan saat menyambung
        stream.getTracks().forEach(t => t.stop());
        return me.remove().catch(() => {});
      }
      joining = null;
      call = c;
      state.teamCallActive = true;

      const listen = (r, ev, fn) => {
        r.on(ev, fn, e => console.error('Listener call error:', e));
        c.offs.push(() => r.off(ev, fn));
      };
      listen(inbox, 'child_added', snap => {
        const m = snap.val();
        snap.ref.remove().catch(() => {});
        c.queue = c.queue.then(() => onSignal(c, m)).catch(e => console.error(e));
      });
      listen(ref.child('members'), 'value', snap => {
        if (call !== c) return;
        const members = snap.val() || {};
        Object.keys(c.peers).forEach(id => {
          if (!members[id] || members[id].sid !== c.peers[id].sid) closePeer(c, id);
        });
        Object.keys(members).forEach(id => { if (id !== uid) getPeer(c, id, members[id].sid); });
        setButton('on');
      });
      setButton('on');
      showNotification('Terhubung ke Saluran Suara Tim', 'success');
    } catch (e) {
      console.error(e);
      if (stream) stream.getTracks().forEach(t => t.stop());
      if (joining !== token) return;
      joining = null;
      setButton('off');
      const n = (e && (e.name + ' ' + e.code + ' ' + e.message)) || '';
      showNotification(/NotAllowed/i.test(n) ? 'Izin mikrofon ditolak. Izinkan mikrofon di pengaturan browser.'
        : /NotFound/i.test(n) ? 'Mikrofon tidak ditemukan.'
        : /permission/i.test(n) ? 'Akses ditolak database. Cek Rules Firebase untuk "call".'
        : 'Gagal memulai call.', 'error');
    }
  }

  function endCall(notify) {
    const wasActive = !!(call || joining);
    joining = null;
    const c = call;
    call = null;
    if (c) {
      c.offs.forEach(f => f());
      Object.keys(c.peers).forEach(id => closePeer(c, id));
      c.stream.getTracks().forEach(t => t.stop());        // matikan mikrofon
      c.ref.child('members/' + c.uid).remove().catch(() => {});
      c.ref.child('signals/' + c.uid).remove().catch(() => {});
    }
    if (!wasActive) return;
    state.teamCallActive = false;
    setButton('off');
    if (notify) showNotification('Saluran Suara Tim Diakhiri', 'warning');
  }

  const _toggleCall = window.toggleTeamCall;
  window.toggleTeamCall = function () {
    if (call || joining) return endCall(true);
    if (!inRoom()) return _toggleCall.apply(this, arguments);
    joinCall();
  };

  const _toggleSpeaker = window.toggleSpeaker;
  window.toggleSpeaker = function () {
    _toggleSpeaker.apply(this, arguments);
    if (call) { stopWalkieTalkieSounds(); applySpeaker(); }
  };

  // Keluar dari kasus/room = call ikut berakhir
  ['executeExit', 'returnToMenu'].forEach(name => {
    const orig = window[name];
    window[name] = function () { endCall(false); return orig.apply(this, arguments); };
  });
  window.addEventListener('pagehide', () => endCall(false));
})();
