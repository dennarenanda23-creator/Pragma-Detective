/* Modal bisa di-scroll di layar pendek (HP) */
#profile-modal-screen, #mode-selection-screen, #room-modal, #witness-modal,
#evidence-detail-modal, #duel-modal, #flashcard-modal, #tutorial-modal,
#decrypt-modal, #visual-modal, #exit-modal, #win-modal, #map-modal {
  overflow-y: auto;
  align-items: flex-start !important;
  justify-content: flex-start !important;   /* bagian atas tidak boleh terpotong */
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
}
#profile-modal-screen > div, #mode-selection-screen > div, #room-modal > div,
#witness-modal > div, #evidence-detail-modal > div, #duel-modal > div,
#flashcard-modal > div, #tutorial-modal > div, #decrypt-modal > div,
#visual-modal > div, #exit-modal > div, #win-modal > div, #map-modal > div {
  margin: auto;      /* tetap di tengah jika muat, mulai dari atas jika tinggi */
  flex-shrink: 0;    /* jangan dipipihkan, supaya isinya bisa digulir */
}

/* Gembok bypass disembunyikan di layar pendek agar tidak menambah tinggi */
@media (max-height: 760px) { #bypass-lock { display: none; } }

/* Papan bukti: gabus berbingkai kayu */
#evidence-modal .carbon-grid {
  background: #8a623c url("papan-bukti.jpg") center / cover;
  border: 12px solid #4a2f1b;
  box-shadow: inset 0 0 25px rgba(0, 0, 0, 0.6);
}
/* Tulisan "belum ada bukti" tetap terbaca di atas papan */
#evidence-grid > div.col-span-2 {
  background: rgba(10, 12, 16, 0.8);
  border-color: #d6b58a;
  color: #f1e4d0;
}
@media (max-width: 640px) {
  #evidence-modal .carbon-grid { padding: 16px; border-width: 8px; }
  #evidence-grid { gap: 16px; }
}

/* Background menu utama */
#main-menu-screen {
  background: #05070d url("bg-menu.jpg") center bottom / cover;
}
/* Background isi Jurnal Materi */
#jurnal-modal > div > div.overflow-y-auto {
  background: #0b1020 url("bg-jurnal.jpg") center / cover;
}
