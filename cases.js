/* Pragma Detective - Isi cerita 20 kasus (urutan = nomor kasus).
 * Dimuat SEBELUM multiplayer.js. Ubah teks di CASE_STORIES untuk mengganti cerita. */
(function () {
  // Pesan biasa: [teks, jenis, kata yang disorot]. Jenis: 'neutral', 'uncertainty' (hedging), 'deceptive' (tipuan).
  // Hindari tanda petik tunggal (') di teks voice note.
  const CASE_STORIES = [
    { // Phishing APK Kurir
      title: 'Phishing APK Kurir',
      brief: 'Korban kehilangan saldo rekening setelah memasang berkas "foto paket" kiriman orang yang mengaku kurir.',
      chat: [
        ['Permisi Kak, saya kurir ekspedisi, mau antar paket.', 'neutral', []],
        ['Alamatnya sepertinya kurang jelas, paket bisa saja tertahan.', 'uncertainty', ['sepertinya', 'bisa saja']],
        ['Kami dari pusat ekspedisi, buka file FotoPaket.apk ini sekarang juga.', 'deceptive', ['Kami dari pusat ekspedisi', 'sekarang juga']],
        ['Kalau tidak dicek, paketnya mungkin akan dikembalikan ke pengirim.', 'uncertainty', ['mungkin']]
      ],
      next: [
        'Cepat instal aplikasinya, kurir sudah menunggu di depan rumah Anda!',
        'Kak, tolong jangan ditutup dulu. Sepertinya paket Anda akan hangus.',
        'Izinkan akses SMS sekarang agar resi bisa muncul!',
        'Kirim kode OTP yang baru masuk dalam 2 menit, atau paket kami musnahkan!',
        'Ini konfirmasi terakhir dari gudang pusat.'
      ],
      witness: [
        'Dia bilang paketnya sudah di depan rumah, padahal saya tidak pernah pesan apa pun. Saya malah disuruh membuka file apk.',
        'Waktu saya tanya isi paketnya, dia cuma jawab cek saja di aplikasi. Setelah dipasang, saldo saya terkuras.'
      ],
      reason: [
        'Deiksis Ruang: klaim kurir sudah di depan rumah memalsukan kedekatan agar korban bertindak tanpa mengecek. Praanggapan "paket Anda" menyelundupkan asumsi bahwa paket itu ada.',
        'Maksim Kuantitas dan Kualitas (Grice): pelaku tidak memberi informasi paket yang cukup dan mengirim aplikasi berbahaya yang diaku sebagai foto atau resi.'
      ]
    },
    { // Modus Salah Transfer
      title: 'Modus Salah Transfer',
      brief: 'Korban dipaksa mengirim uang kepada orang yang mengaku salah transfer ke rekeningnya.',
      chat: [
        ['Halo, maaf mengganggu, apa benar ini nomor pemilik rekening?', 'neutral', []],
        ['Sepertinya saya salah transfer 5 juta ke rekening Anda.', 'uncertainty', ['Sepertinya']],
        ['Saldo Anda pasti sudah bertambah, kembalikan ke rekening ini sekarang.', 'deceptive', ['pasti sudah bertambah', 'sekarang']],
        ['Kalau tidak, masalah ini kemungkinan akan saya bawa ke polisi.', 'uncertainty', ['kemungkinan']]
      ],
      next: [
        'Jangan pura-pura tidak tahu, bukti transfernya sudah saya kirim!',
        'Itu uang berobat ibu saya. Mungkin Anda tidak peduli, tapi tolong segera kembalikan.',
        'Transfer ke rekening teman saya saja, jangan hubungi bank!',
        'Kalau dalam 10 menit belum dikirim, nama Anda saya sebarkan sebagai pencuri!',
        'Kami dari tim hukum akan memproses Anda hari ini.'
      ],
      witness: [
        'Dia terus bilang saldo saya pasti sudah bertambah, sampai saya percaya. Padahal tidak ada uang masuk sama sekali.',
        'Awalnya dia menangis dan memohon, lalu tiba-tiba mengancam akan lapor polisi kalau saya tidak segera transfer.'
      ],
      reason: [
        'Praanggapan: "saldo Anda sudah bertambah" menganggap dana benar-benar masuk, sehingga korban lupa memeriksa mutasi rekening.',
        'Tindak Tutur (Searle): ekspresif manipulatif berupa tangisan disusul komisif berupa ancaman untuk memicu kepanikan korban.'
      ]
    },
    { // Romance Scam
      title: 'Romance Scam',
      brief: 'Korban mengirim uang berkali-kali kepada kenalan daring yang mengaku ingin menikahinya.',
      chat: [
        ['Selamat pagi, sudah sarapan hari ini?', 'neutral', []],
        ['Sayang, sepertinya paket hadiah dariku tertahan di bandara.', 'uncertainty', ['sepertinya']],
        ['Petugas bea cukai resmi meminta kamu transfer biaya tebusan hari ini.', 'deceptive', ['Petugas bea cukai resmi', 'hari ini']],
        ['Kalau tidak ditebus, aku mungkin batal datang menemuimu.', 'uncertainty', ['mungkin']]
      ],
      next: [
        'Kalau kamu benar mencintaiku, kirim uangnya sekarang!',
        'Aku tidak memaksa, Sayang. Tapi mungkin hubungan kita cukup sampai di sini.',
        'Jangan cerita ke keluargamu, mereka cuma mau memisahkan kita!',
        'Kirim sebelum jam 12, atau foto-foto kamu aku sebarkan!',
        'Ini kesempatan terakhirmu untuk membuktikan cinta.'
      ],
      witness: [
        'Baru dua hari kenal dia sudah memanggil saya sayang dan berjanji menikahi saya bulan depan. Setelah itu dia minta uang.',
        'Katanya paket hadiah tertahan di bandara. Dia tidak bilang minta uang, tapi membuat saya merasa harus membayarnya.'
      ],
      reason: [
        'Deiksis Sosial dan Komisif: sapaan intim yang terlalu cepat dan janji menikah menghapus jarak sosial sebelum pelaku meminta uang.',
        'Tindak Tutur Tak Langsung: pernyataan bahwa paket tertahan berfungsi sebagai permintaan halus agar korban menawarkan diri membayar.'
      ]
    },
    { // Lowongan Kerja Palsu
      title: 'Lowongan Kerja Palsu',
      brief: 'Korban kehilangan uang deposit setelah tergiur kerja paruh waktu dengan komisi besar.',
      chat: [
        ['Halo, kami sedang membuka lowongan kerja paruh waktu.', 'neutral', []],
        ['Penghasilannya kemungkinan bisa sampai 500 ribu per hari.', 'uncertainty', ['kemungkinan']],
        ['Kami dari HRD marketplace resmi, setor deposit untuk membuka tugas VIP.', 'deceptive', ['Kami dari HRD marketplace resmi', 'setor deposit']],
        ['Sepertinya slot hari ini hampir habis.', 'uncertainty', ['Sepertinya']]
      ],
      next: [
        'Komisi Anda tertahan, segera naikkan level VIP untuk mencairkan!',
        'Anggota lain sudah cair semua. Mungkin cuma Anda yang akan rugi.',
        'Setor 2 juta lagi sekarang, uang pasti kembali dua kali lipat!',
        'Selesaikan tugas dalam 5 menit atau seluruh deposit Anda hangus!',
        'Ini pemberitahuan terakhir dari manajemen pusat.'
      ],
      witness: [
        'Di grup Telegram banyak yang kirim bukti transfer, jadi saya percaya. Ternyata semuanya palsu.',
        'Dia bilang naikkan level untuk mencairkan komisi, seolah komisinya memang ada. Saya setor terus sampai tabungan habis.'
      ],
      reason: [
        'Maksim Kualitas (Grice): bukti transfer palsu di grup dipakai sebagai informasi bohong untuk membangun kepercayaan.',
        'Praanggapan: "mencairkan komisi" menganggap komisi itu benar-benar ada, padahal fiktif, sehingga korban terus menyetor.'
      ]
    },
    { // Undian Palsu
      title: 'Undian Palsu',
      brief: 'Korban kehilangan akses rekening setelah berinteraksi dengan pesan undian dari nomor tidak dikenal.',
      chat: [
        ['Selamat siang! Nomor Anda terpilih memenangkan undian Rp50 Juta.', 'neutral', []],
        ['Pencairan dana sepertinya akan diproses hari ini juga.', 'uncertainty', ['sepertinya']],
        ['Kami dari pihak bank meminta Anda mengeklik tautan ini dalam 5 menit.', 'deceptive', ['Kami dari pihak bank', 'dalam 5 menit']],
        ['Jika tidak, rekening Anda kemungkinan besar diblokir selamanya.', 'uncertainty', ['kemungkinan besar']]
      ],
      next: [
        'Jangan coba-coba menghindar! Konfirmasi data Anda sekarang!',
        'Kami memantau pergerakan anda. Jangan berani-berani memblokir nomor ini.',
        'Waktu Anda sisa 1 menit sebelum rekening dibekukan selamanya!',
        'Transfer sekarang atau polisi akan menjemput anda paksa dalam waktu kurang dari 5 menit!',
        'Ini peringatan terakhir dari instansi pusat.'
      ],
      witness: [
        'Dulu dia mengancam saya dengan kata rekening akan disita negara. Saya panik sekali dan ketakutan waktu itu.',
        'Dia pakai kata kami dari pihak instansi. Padahal teleponnya pakai nomor hape biasa, bukan nomor telepon kantor.'
      ],
      reason: [
        'Tindak Tutur Komisif: ancaman penyitaan tanpa Felicity Conditions yang sah karena diucapkan oleh orang yang tidak berwenang.',
        'Deiksis Persona dan Sosial: kata "kami" dan "pihak instansi" dari nomor pribadi dipakai untuk menciptakan otoritas fiktif.'
      ]
    },
    {"title": "Paket COD Fiktif", "brief": "Korban membayar paket COD yang tidak pernah dipesan lalu diminta mengisi data rekening.", "chat": [["Halo Kak, ada kiriman COD atas nama Kakak.", "neutral", []], ["Sepertinya ini pesanan dari keluarga Kakak.", "uncertainty", ["Sepertinya"]], ["Sistem kami mencatat Kakak wajib bayar sekarang juga.", "deceptive", ["Sistem kami mencatat", "wajib bayar"]], ["Kalau ditolak, akun belanja Kakak mungkin diblokir.", "uncertainty", ["mungkin"]]], "next": ["Bayar dulu, komplain bisa belakangan!", "Isinya mungkin barang berharga, Kak, sayang kalau ditolak.", "Isi formulir pengembalian dana dengan nomor kartu Anda sekarang!", "Kirim kode verifikasi dalam 3 menit atau uang Anda hangus!", "Ini peringatan terakhir dari bagian penagihan."], "witness": ["Dia bilang saya wajib bayar menurut sistem, padahal saya tidak pernah memesan apa pun.", "Setelah isinya ternyata kain bekas, saya disuruh mengisi nomor kartu untuk pengembalian dana."], "reason": ["Praanggapan: kata pesanan dan wajib bayar menganggap transaksi itu sah, padahal tidak pernah ada pemesanan.", "Tindak Tutur Direktif: janji pengembalian dana dipakai untuk menyuruh korban menyerahkan data kartu."]},
    {"title": "Pulsa Nyasar", "brief": "Korban diminta mengembalikan pulsa yang diaku salah kirim dan akhirnya menyerahkan kode OTP.", "chat": [["Maaf Kak, boleh minta waktunya sebentar?", "neutral", []], ["Kayaknya pulsa saya nyasar ke nomor Kakak.", "uncertainty", ["Kayaknya"]], ["SMS resmi operator sudah membuktikan pulsanya masuk ke Kakak.", "deceptive", ["SMS resmi operator", "sudah membuktikan"]], ["Mungkin Kakak belum sempat mengecek saldonya.", "uncertainty", ["Mungkin"]]], "next": ["Kembalikan sekarang, jangan pura-pura tidak menerima!", "Sepertinya Kakak orang baik, tolong bantu saya.", "Sebutkan enam angka yang baru masuk ke HP Kakak!", "Kalau tidak dikirim dalam 2 menit, nomor Kakak saya laporkan!", "Operator pusat akan menonaktifkan kartu Anda hari ini."], "witness": ["Saya dikirimi SMS yang mirip pesan operator. Dia bilang itu bukti pulsa sudah masuk, padahal pulsa saya tidak bertambah.", "Dia minta saya menyebutkan enam angka. Ternyata itu kode OTP akun saya."], "reason": ["Maksim Kualitas: SMS tiruan dipakai sebagai bukti palsu untuk mendukung klaim yang tidak benar.", "Tindak Tutur Tak Langsung: kode OTP disebut sebagai enam angka agar permintaan berbahaya terdengar biasa."]},
    {"title": "Tentara di Luar Negeri", "brief": "Korban membiayai kenalan daring yang mengaku tentara bertugas di luar negeri.", "chat": [["Halo, salam kenal. Saya lihat profil kamu menarik.", "neutral", []], ["Sepertinya aku bisa cuti dan menemuimu bulan depan.", "uncertainty", ["Sepertinya"]], ["Komandan resmi kami hanya memberi cuti kalau biayanya dibayar hari ini.", "deceptive", ["Komandan resmi kami", "hari ini"]], ["Kalau tidak, aku mungkin tetap di daerah perang.", "uncertainty", ["mungkin"]]], "next": ["Kirim biaya cutiku sekarang, Sayang!", "Aku mungkin tidak selamat kalau terlalu lama di sini.", "Rahasiakan ini, urusan militer tidak boleh diketahui siapa pun!", "Transfer malam ini juga atau kamu tidak akan mendengar kabarku lagi!", "Ini pesan terakhirku sebelum sinyal diputus."], "witness": ["Dia bilang komandannya meminta biaya cuti. Saya percaya karena dia kirim foto berseragam.", "Saya dilarang cerita ke siapa pun dengan alasan rahasia militer, jadi tidak ada yang mengingatkan saya."], "reason": ["Felicity Conditions: klaim perintah komandan tidak sah karena tidak ada otoritas dan prosedur yang nyata.", "Tindak Tutur Direktif: perintah merahasiakan dipakai untuk memutus korban dari pihak yang bisa memverifikasi."]},
    {"title": "Admin Like dan Follow", "brief": "Korban dijanjikan bayaran untuk menyukai video lalu diminta menyetor uang.", "chat": [["Halo, apakah Anda punya waktu luang di rumah?", "neutral", []], ["Cukup klik suka, komisinya mungkin 30 ribu per video.", "uncertainty", ["mungkin"]], ["Perusahaan resmi kami menjamin modal Anda pasti kembali.", "deceptive", ["Perusahaan resmi kami", "pasti kembali"]], ["Sepertinya Anda cocok naik ke tugas premium.", "uncertainty", ["Sepertinya"]]], "next": ["Setor 300 ribu sekarang untuk membuka tugas premium!", "Kemungkinan komisi Anda hangus kalau berhenti di sini.", "Anda salah input, wajib setor ulang untuk memperbaiki sistem!", "Bayar dalam 10 menit atau seluruh anggota grup ikut dirugikan karena Anda!", "Manajer pusat menutup tugas Anda hari ini."], "witness": ["Awalnya saya benar dibayar sedikit, jadi saya percaya modal besar juga pasti kembali.", "Katanya saya salah input dan harus setor lagi. Saya merasa bersalah pada anggota grup."], "reason": ["Maksim Kualitas: jaminan modal pasti kembali dinyatakan tanpa bukti untuk mendorong setoran.", "Praanggapan: salah input menganggap korban memang bersalah sehingga merasa wajib membayar."]},
    {"title": "Hadiah Kuis Televisi", "brief": "Korban membayar pajak hadiah dari kuis televisi yang tidak pernah diikutinya.", "chat": [["Selamat malam, kami menghubungi terkait program kuis televisi.", "neutral", []], ["Nomor Anda sepertinya keluar sebagai pemenang mobil.", "uncertainty", ["sepertinya"]], ["Notaris resmi kami meminta pajak pemenang dibayar sekarang.", "deceptive", ["Notaris resmi kami", "pajak pemenang"]], ["Hadiahnya mungkin dialihkan ke orang lain.", "uncertainty", ["mungkin"]]], "next": ["Transfer pajaknya sebelum acara ditutup!", "Kemungkinan Anda tidak akan mendapat kesempatan seperti ini lagi.", "Surat polisi sudah terbit, hadiah Anda sah dan wajib ditebus!", "Bayar dalam 5 menit atau Anda dianggap menggelapkan hadiah negara!", "Ini panggilan terakhir dari panitia pusat."], "witness": ["Dia menyebut pajak pemenang, jadi saya merasa sudah pasti menang. Padahal saya tidak pernah ikut kuis.", "Saya dikirimi surat berstempel polisi. Setelah dicek, suratnya palsu."], "reason": ["Praanggapan: pajak pemenang menganggap korban sah sebagai pemenang.", "Tindak Tutur Deklaratif palsu: pernyataan sah dan wajib ditebus tidak punya kewenangan apa pun."]},
    {"title": "Alamat Paket Tidak Lengkap", "brief": "Korban memasukkan data perbankan di situs tiruan ekspedisi untuk memperbarui alamat.", "chat": [["Yth. pelanggan, paket Anda sedang dalam proses pengiriman.", "neutral", []], ["Alamat Anda kemungkinan tidak terbaca oleh kurir.", "uncertainty", ["kemungkinan"]], ["Pusat layanan kami mewajibkan Anda memperbarui alamat lewat tautan ini hari ini.", "deceptive", ["Pusat layanan kami", "hari ini"]], ["Paket bisa saja dikembalikan ke gudang.", "uncertainty", ["bisa saja"]]], "next": ["Klik tautannya sekarang sebelum paket dikembalikan!", "Sepertinya hanya perlu biaya kirim ulang tiga ribu rupiah.", "Masukkan nomor kartu dan PIN untuk membayar biaya kirim ulang!", "Selesaikan dalam 5 menit atau paket Anda dimusnahkan!", "Pemberitahuan terakhir dari gudang pusat."], "witness": ["Biayanya cuma tiga ribu, jadi saya tidak curiga memasukkan data kartu.", "Situsnya mirip sekali dengan ekspedisi asli, tetapi alamat tautannya berbeda."], "reason": ["Hedging dan nominal kecil membuat permintaan data kartu terdengar ringan dan tidak berisiko.", "Deiksis Wacana: tautan ini mengarahkan korban ke situs tiruan tanpa kesempatan memverifikasi."]},
    {"title": "Dana Pinjaman Tak Diajukan", "brief": "Korban menerima uang dari pinjaman yang tidak diajukan lalu ditagih ke rekening pribadi.", "chat": [["Selamat pagi, ini terkait dana yang masuk ke rekening Anda.", "neutral", []], ["Sepertinya terjadi kesalahan pencairan pinjaman.", "uncertainty", ["Sepertinya"]], ["Bagian keuangan resmi kami minta dana dikembalikan ke rekening petugas sekarang.", "deceptive", ["Bagian keuangan resmi kami", "rekening petugas"]], ["Kalau tidak, bunganya mungkin terus berjalan.", "uncertainty", ["mungkin"]]], "next": ["Kirim sekarang sebelum tagihan Anda berlipat!", "Kemungkinan data Anda akan masuk daftar hitam.", "Anda sudah menyetujui pinjaman ini, jangan menyangkal!", "Lunasi hari ini atau kontak keluarga Anda kami hubungi semua!", "Penagih lapangan segera menuju alamat Anda."], "witness": ["Dia bilang saya sudah menyetujui pinjaman, padahal saya tidak pernah mengajukan.", "Saya disuruh mengirim ke rekening pribadi petugas, bukan ke rekening perusahaan."], "reason": ["Praanggapan: jangan menyangkal menganggap persetujuan itu memang pernah terjadi.", "Deiksis Persona: bagian keuangan kami dipakai sebagai identitas lembaga untuk menutupi rekening pribadi."]},
    {"title": "Investasi Bersama Pasangan", "brief": "Korban diajak kekasih daring menanam modal di aplikasi investasi palsu.", "chat": [["Hai, hari ini pekerjaanmu lancar?", "neutral", []], ["Sepertinya kita bisa mulai menabung untuk masa depan.", "uncertainty", ["Sepertinya"]], ["Aplikasi resmi pamanku pasti untung, setor hari ini ya Sayang.", "deceptive", ["pasti untung", "hari ini"]], ["Kalau ragu, mungkin kamu belum serius denganku.", "uncertainty", ["mungkin"]]], "next": ["Tambah modalmu sekarang, jangan setengah-setengah!", "Aku mungkin kecewa kalau kamu tidak percaya padaku.", "Untuk menarik uang, kamu wajib bayar pajak 20 persen dulu!", "Bayar malam ini atau tabungan masa depan kita hilang!", "Ini kesempatan terakhir sebelum akunmu dikunci."], "witness": ["Dia selalu bilang tabungan kita, jadi saya merasa itu untuk masa depan berdua.", "Angka keuntungan di aplikasi naik terus, tetapi saat mau ditarik saya disuruh bayar pajak."], "reason": ["Deiksis Persona: kata kita membangun kepemilikan bersama yang semu agar korban menanam modal.", "Praanggapan: menarik uang menganggap uang dan keuntungan itu benar-benar ada."]},
    {"title": "Rekrutmen BUMN Palsu", "brief": "Pelamar membayar biaya perjalanan untuk tes rekrutmen yang ternyata fiktif.", "chat": [["Selamat, berkas lamaran Anda sudah kami terima.", "neutral", []], ["Anda kemungkinan lolos ke tahap wawancara.", "uncertainty", ["kemungkinan"]], ["Panitia resmi kami mewajibkan pembayaran tiket lewat travel rekanan hari ini.", "deceptive", ["Panitia resmi kami", "hari ini"]], ["Kuota peserta sepertinya sudah hampir penuh.", "uncertainty", ["sepertinya"]]], "next": ["Transfer biaya travel sekarang agar nama Anda tidak dicoret!", "Biayanya mungkin akan diganti setelah tes.", "Surat panggilan ini sah, tidak perlu konfirmasi ke kantor!", "Bayar sebelum pukul 3 atau Anda dinyatakan gugur permanen!", "Ini pengumuman terakhir dari tim seleksi pusat."], "witness": ["Suratnya pakai logo lengkap dan menyebut biaya akan diganti, jadi saya bayar.", "Dia melarang saya menghubungi kantor dengan alasan suratnya sudah sah."], "reason": ["Hedging: kata mungkin diganti memberi harapan tanpa membuat janji yang bisa ditagih.", "Felicity Conditions: rekrutmen yang sah tidak meminta bayaran dan tidak melarang konfirmasi."]},
    {"title": "Poin Bank Kedaluwarsa", "brief": "Korban menyerahkan kode OTP untuk menukar poin hadiah yang diaku segera hangus.", "chat": [["Nasabah yang terhormat, ini informasi program poin.", "neutral", []], ["Poin Anda sepertinya akan segera kedaluwarsa.", "uncertainty", ["sepertinya"]], ["Kami dari layanan nasabah meminta Anda menukarnya lewat tautan ini sekarang.", "deceptive", ["Kami dari layanan nasabah", "sekarang"]], ["Hadiah uang tunainya mungkin tidak berlaku besok.", "uncertainty", ["mungkin"]]], "next": ["Isi data kartu Anda untuk mencairkan poin!", "Kemungkinan saldo Anda ikut terdampak jika diabaikan.", "Sebutkan kode OTP agar sistem kami bisa memverifikasi!", "Kirim dalam 1 menit atau rekening Anda dibekukan!", "Peringatan terakhir dari pusat keamanan."], "witness": ["Saya takut poinnya hangus, jadi langsung membuka tautan tanpa mengecek aplikasi bank.", "Dia bilang OTP untuk verifikasi sistem. Setelah saya sebutkan, saldo saya berpindah."], "reason": ["Deiksis Waktu: batas sekarang dan besok menekan korban agar tidak sempat memverifikasi.", "Tindak Tutur Direktif: permintaan OTP dibungkus sebagai prosedur verifikasi."]},
    {"title": "Paket Tertahan Bea Cukai", "brief": "Korban membayar tebusan berkali-kali untuk paket yang diaku tertahan di bea cukai.", "chat": [["Selamat siang, ini mengenai kiriman luar negeri untuk Anda.", "neutral", []], ["Sepertinya paket Anda tertahan di pemeriksaan.", "uncertainty", ["Sepertinya"]], ["Petugas resmi kami meminta biaya pelepasan ke rekening pribadi ini sekarang.", "deceptive", ["Petugas resmi kami", "rekening pribadi"]], ["Isinya mungkin dianggap barang terlarang.", "uncertainty", ["mungkin"]]], "next": ["Bayar sekarang sebelum kasusnya naik!", "Kemungkinan nama Anda ikut diperiksa aparat.", "Anda sudah tercatat sebagai pemilik barang ilegal!", "Transfer dalam 30 menit atau surat penangkapan diterbitkan!", "Ini panggilan terakhir dari kantor pusat."], "witness": ["Dia bilang saya tercatat sebagai pemilik barang ilegal. Saya takut sekali sampai tidak berpikir jernih.", "Setiap selesai bayar, muncul biaya baru dan semuanya ke rekening perorangan."], "reason": ["Tindak Tutur Deklaratif palsu: menetapkan korban sebagai pemilik barang ilegal tanpa kewenangan.", "Maksim Relasi dan Kualitas: ancaman hukum dipakai untuk membenarkan pembayaran ke rekening pribadi yang tidak relevan."]},
    {"title": "Bukti Transfer Editan", "brief": "Penjual daring mengirim uang kembalian setelah menerima bukti transfer palsu.", "chat": [["Kak, saya jadi beli barangnya ya.", "neutral", []], ["Sepertinya saya kelebihan transfer 1 juta.", "uncertainty", ["Sepertinya"]], ["Bukti resmi dari bank sudah saya kirim, kembalikan selisihnya sekarang.", "deceptive", ["Bukti resmi dari bank", "sekarang"]], ["Dananya mungkin tertunda masuk karena sistem.", "uncertainty", ["mungkin"]]], "next": ["Jangan tunggu mutasi, kirim kembaliannya dulu!", "Kemungkinan bank sedang gangguan, Kak, percaya saja.", "Saya sudah bayar lunas, Anda yang menahan uang saya!", "Kembalikan dalam 10 menit atau toko Anda saya viralkan sebagai penipu!", "Ini kesempatan terakhir sebelum saya lapor."], "witness": ["Dia kirim tangkapan layar bukti transfer dan meminta saya tidak menunggu mutasi.", "Dia menuduh saya menahan uangnya, jadi saya panik dan mengirim kembalian."], "reason": ["Maksim Kualitas: bukti transfer editan disajikan sebagai fakta.", "Praanggapan: menahan uang saya menganggap uang pelaku sudah diterima korban."]},
    {"title": "Keluarga Sakit Mendadak", "brief": "Korban mengirim biaya rumah sakit untuk kekasih daring yang tidak pernah ditemui.", "chat": [["Selamat malam, aku kangen ngobrol sama kamu.", "neutral", []], ["Sepertinya ibuku harus dioperasi.", "uncertainty", ["Sepertinya"]], ["Dokter memastikan operasinya batal kalau kamu tidak transfer malam ini.", "deceptive", ["Dokter memastikan", "malam ini"]], ["Aku mungkin tidak sanggup kehilangan ibu.", "uncertainty", ["mungkin"]]], "next": ["Tolong kirim sekarang, cuma kamu harapanku!", "Mungkin aku salah mengira kamu peduli padaku.", "Jangan video call dulu, cukup transfer ke rekening perawat!", "Kalau sampai terlambat, itu salah kamu!", "Ini permintaan terakhirku untukmu."], "witness": ["Dia bilang kalau terlambat itu salah saya. Saya merasa bertanggung jawab atas nyawa ibunya.", "Setiap diajak video call dia menolak, lalu mengalihkan ke permintaan transfer."], "reason": ["Praanggapan: salah kamu menempatkan tanggung jawab pada korban sebelum fakta apa pun terbukti.", "Maksim Relasi: ajakan video call dialihkan ke permintaan uang untuk menyembunyikan identitas."]},
    {"title": "Kerja Ketik dari Rumah", "brief": "Pelamar membayar biaya pendaftaran untuk pekerjaan mengetik yang tidak pernah ada.", "chat": [["Halo, kami mencari tenaga ketik dari rumah.", "neutral", []], ["Gajinya mungkin 4 juta per bulan.", "uncertainty", ["mungkin"]], ["Kantor resmi kami mewajibkan biaya pendaftaran dibayar hari ini.", "deceptive", ["Kantor resmi kami", "hari ini"]], ["Sepertinya posisi ini cepat terisi.", "uncertainty", ["Sepertinya"]]], "next": ["Bayar biaya modul sekarang agar tugas dikirim!", "Kemungkinan biaya dikembalikan bersama gaji pertama.", "Anda sudah terikat kontrak, wajib bayar biaya aktivasi!", "Bayar dalam 1 jam atau Anda kena denda pembatalan!", "Surat peringatan terakhir dari bagian personalia."], "witness": ["Saya cuma mengisi formulir, tetapi dia bilang saya sudah terikat kontrak.", "Setelah bayar modul dan aktivasi, tugas mengetiknya tidak pernah dikirim."], "reason": ["Tindak Tutur Deklaratif palsu: pengisian formulir dinyatakan sebagai kontrak mengikat.", "Tindak Tutur Komisif: janji pengiriman tugas dan pengembalian biaya tidak pernah ditepati."]},
    {"title": "Giveaway Akun Tiruan", "brief": "Korban membayar biaya kirim hadiah kepada akun yang meniru tokoh publik.", "chat": [["Halo, terima kasih sudah mengikuti akun kami.", "neutral", []], ["Sepertinya komentar Anda terpilih di giveaway.", "uncertainty", ["Sepertinya"]], ["Tim resmi kami hanya mengirim hadiah setelah biaya admin dibayar hari ini.", "deceptive", ["Tim resmi kami", "hari ini"]], ["Pemenang cadangan mungkin akan menggantikan Anda.", "uncertainty", ["mungkin"]]], "next": ["Transfer biaya admin sekarang juga!", "Kemungkinan hadiah Anda sudah dikemas, tinggal biaya kirim.", "Akun ini terverifikasi, jadi Anda tidak perlu ragu!", "Bayar dalam 5 menit atau nama Anda dicoret!", "Pesan terakhir dari admin pusat."], "witness": ["Nama akunnya mirip sekali dengan yang asli, hanya beda satu huruf.", "Dia bilang hadiah sudah dikemas, jadi saya merasa tinggal selangkah lagi."], "reason": ["Deiksis Persona: kata tim resmi kami meminjam identitas tokoh publik.", "Praanggapan: hadiah sudah dikemas menganggap hadiah itu benar-benar ada."]}
  ];

  const story = () => CASE_STORIES[(state.activeCaseId - 1) % CASE_STORIES.length];

  // Judul di daftar kasus mengikuti cerita
  casesDB.forEach((c, i) => { c.title = CASE_STORIES[i].title; });

  function setCaseText() {
    const title = document.getElementById('active-case-title');
    title.innerText = casesDB[state.activeCaseId - 1].title;
    const box = document.getElementById('mission-target').closest('p, div');
    const first = box && box.firstChild;
    if (first && first.nodeType === Node.TEXT_NODE) first.textContent = story().brief + ' ';
  }

  const _reset = window.resetGameState;
  window.resetGameState = function () {
    _reset.apply(this, arguments);
    chatScript = story().chat.map(([text, type, words], i) =>
      ({ id: 'm' + (i + 1), text, type, analyzed: false, highlightWords: words.slice() }));
    state.activeMessageId = null;
    document.getElementById('analysis-panel').classList.add('hidden');
  };

  const _start = window.startGame;
  window.startGame = function () {
    _start.apply(this, arguments);
    setCaseText();
  };

  // Pesan susulan: urutan 2 dan 4 berupa voice note, sama seperti aslinya.
  window.incomingChatEvent = function (level) {
    const i = Math.min(level, 5) - 1;
    if (i < 0) return;
    const text = story().next[i];
    const msg = { id: 'm' + Date.now(), analyzed: false, highlightWords: [], type: i === 1 ? 'uncertainty' : 'deceptive', text };
    if (i === 1 || i === 3) Object.assign(msg, {
      isVoice: true, url: '#', duration: i === 1 ? '0:05' : '0:06', spokenText: text,
      text: i === 1 ? '[Voice Note] - Peringatan terselubung' : '[Voice Note] - Intimidasi agresif'
    });
    chatScript.push(msg);

    const alarm = document.getElementById('alarm-sound');
    const phone = document.getElementById('phone-container');
    phone.classList.add('animate-shake');
    alarm.currentTime = 0;
    alarm.play().catch(() => {});
    renderChat();
    showNotification('PESAN BARU DARI PELAKU MASUK!', 'error');
    setTimeout(() => { phone.classList.remove('animate-shake'); alarm.pause(); }, 5000);
  };

  // Kesaksian korban sesuai kasus
  const _renderWitnesses = window.renderWitnesses;
  window.renderWitnesses = function () {
    _renderWitnesses.apply(this, arguments);
    document.querySelectorAll('#witness-container p.italic').forEach((p, i) => {
      p.textContent = '"' + story().witness[i] + '"';
    });
  };

  window.interviewWitness = function (id) {
    const done = 'witness' + id + 'Interviewed';
    const btn = document.getElementById('btn-witness-' + id);
    if (state[done] || btn.disabled) return;
    const s = story(), caseId = state.activeCaseId;
    const ring = document.getElementById('phone-ring-sound');
    btn.disabled = true;
    btn.innerHTML = '<span class="animate-pulse">📞</span> MENGHUBUNGI...';
    ring.currentTime = 0;
    ring.play().catch(() => {});

    setTimeout(() => {
      ring.pause();
      btn.innerHTML = '<span class="animate-pulse">🗣️</span> TERSAMBUNG... MENDENGARKAN';
      const name = witnessNamesList[(caseId * 2 + id - 1) % witnessNamesList.length];
      const female = name.includes('Ibu') || name.includes('Nn.');
      speakText(s.witness[id - 1], female ? 1.4 : 0.75, female ? 1.0 : 0.95, () => {
        if (state.activeCaseId !== caseId) return;      // pemain sudah pindah kasus
        state[done] = true;
        addClue(1, 'witness_' + id + '_' + Date.now(), 'Kesaksian Korban ' + id, 'Kesaksian Verbal', s.reason[id - 1]);
        showNotification('Kesaksian Saksi ' + id + ' Terekam', 'success');
        renderWitnesses();
      });
    }, 3000);
  };

  // Penjelasan bukti "tipuan" dibuat umum agar cocok untuk semua kasus
  const _submit = window.submitAnalysis;
  window.submitAnalysis = function () {
    const add = window.addClue;
    window.addClue = function (amount, id, text, type, reason) {
      if (type !== 'Hedging') reason = 'Materi P02 & P04 (Deiksis & Implikatur): pelaku memakai klaim palsu (identitas, kepastian, atau batas waktu) yang melanggar Maksim Kualitas untuk menekan korban.';
      return add.call(this, amount, id, text, type, reason);
    };
    try { return _submit.apply(this, arguments); } finally { window.addClue = add; }
  };
})();
