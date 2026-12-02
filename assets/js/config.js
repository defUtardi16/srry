/* ==========================================================================
   ✏️  EDIT DI SINI SAJA — semua teks, foto, lagu, dan pengaturan
   --------------------------------------------------------------------------
   Tanda khusus di dalam teks (biar ada coretan tangan otomatis):
     ==teks==   → distabilo (highlighter kuning)
     ++teks++   → distabilo pink
     ((teks))   → dilingkari pakai spidol
     __teks__   → digaris bawahi coretan tangan
     ~~teks~~   → dicoret
   ========================================================================== */
window.CONFIG = {
  untuk: "Kamu",                 // nama panggilan dia
  dari: "Aku",                   // nama kamu
  sejak: "2024-01-01",           // tanggal kalian kenal (YYYY-MM-DD). Kosongkan "" kalau nggak mau ada penghitung hari

  lagu: {
    file: "assets/musik/lagu.mp3",  // upload lagumu ke folder assets/musik dengan nama lagu.mp3
    judul: "judul lagu",
    penyanyi: "penyanyi",
    volume: 0.6,
  },

  // Jawaban "iya" disimpan sebagai file di folder /jawaban repo GitHub kamu
  github: { user: "", repo: "" },   // contoh: { user: "budi123", repo: "maaf" }
  whatsapp: "",                     // opsional, nomor WA kamu: "6281234567890" → muncul tombol balas via WhatsApp
  simpanJugaKalauTidak: false,

  /* ---------- HERO ---------- */
  hero: {
    kicker: "surat terbuka · no. 01",
    atas: "aku minta",
    kata: "maaf",                   // kata yang digaris bawahi coretan
    bawah: ", ya.",
    lede: "Ini bukan cuma permintaan maaf biasa. Ini surat kecil yang aku susun pelan-pelan, sambil mikirin kamu.",
    catatan: "beneran dari hati",
    tempel: "yang paling aku kangenin",   // catatan tangan di dekat foto
  },

  /* ---------- FOTO (taruh di assets/foto) ---------- */
  // pos = titik fokus foto (object-position), misal "50% 30%"
  foto: [
    { src: "assets/foto/foto-1.jpg", caption: "ekspresi andalan", tanggal: "favorit no. 1", pos: "50% 35%" },
    { src: "assets/foto/foto-2.jpg", caption: "jangan lupa minum ya", tanggal: "candid", pos: "50% 30%" },
    { src: "assets/foto/foto-3.jpg", caption: "kamu & orang-orang kesayangan", tanggal: "rame-rame", pos: "48% 40%" },
    { src: "assets/foto/foto-4.jpg", caption: "blur pun tetep cantik", tanggal: "random", pos: "50% 40%" },
  ],
  galeriPenutup: "dan masih banyak lagi yang pengen aku bikin bareng kamu.",

  /* ---------- 01 · PENGAKUAN ---------- */
  pengakuan: {
    judul: "hal-hal yang aku sesali",
    bisik: "(dan aku nggak bangga sama ini)",
    baris: [
      "Aku ((salah)). Titik, tanpa tapi.",
      "Aku sempat ~~cari alasan~~ — padahal yang kamu butuhin cuma ==didengerin==.",
      "Aku bikin kamu ++kecewa++, dan itu hal terakhir yang pengen aku lakuin.",
      "Kamu nggak pantes digituin. __Sama sekali nggak.__",
    ],
  },

  /* ---------- SELINGAN (teks besar saat discroll) ---------- */
  selingan: "maafin aku ya",

  /* ---------- 03 · ALASAN (kartu bisa dibalik) ---------- */
  alasan: {
    judul: "kenapa aku nggak mau kehilangan kamu",
    bisik: "ketuk kartunya ↺",
    kartu: [
      { depan: "senyummu",     belakang: "yang bisa bikin hari paling jelek pun jadi mendingan." },
      { depan: "sabarmu",      belakang: "yang sering banget aku anggap biasa. maaf ya." },
      { depan: "cerewetmu",    belakang: "karena itu tandanya kamu peduli." },
      { depan: "caramu dengerin", belakang: "kamu selalu ada, bahkan pas aku lagi nyebelin." },
      { depan: "ketawamu",     belakang: "suara favoritku. serius." },
      { depan: "kamu ya kamu", belakang: "nggak ada versi lain yang aku mau." },
    ],
  },

  /* ---------- 04 · JANJI ---------- */
  janji: {
    judul: "yang bakal aku lakuin mulai sekarang",
    bisik: "bukan janji manis, tapi daftar tugas",
    daftar: [
      "Lebih banyak ==dengerin==, lebih sedikit ngeles.",
      "Ngomong baik-baik, bukan pas lagi emosi.",
      "Nggak bikin kamu nebak-nebak perasaanku.",
      "Nepatin omongan — yang kecil-kecil juga.",
      "Ngehargain kamu ((tiap hari)), bukan pas lagi salah aja.",
    ],
  },

  /* ---------- 05 · SURAT ---------- */
  surat: {
    pembuka: "untuk kamu,",
    isi: [
      "Aku tau kemarin aku udah bikin kamu kecewa. Aku nggak mau nyari pembenaran, karena memang aku yang salah.",
      "Aku udah mikirin semuanya pelan-pelan, dan aku sadar betapa aku nggak mau kehilangan kamu cuma karena kebodohanku sendiri.",
      "Kamu nggak harus langsung maafin aku. Aku cuma pengen kamu tau: aku nyesel, aku sayang kamu, dan aku mau berubah.",
    ],
    ps: "P.S. lagunya jangan di-skip ya :)",
  },

  /* ---------- 06 · PERTANYAAN ---------- */
  tanya: {
    judul: "jadi... kamu mau maafin aku?",
    bisik: "(dua-duanya boleh dipilih kok)",
    ya: "iya, aku maafin",
    tidak: "belum bisa",
  },
  hasilYa:    { judul: "makasih ya", teks: "Makasih udah mau maafin aku. Aku bakal buktiin kalau aku bisa jadi lebih baik, buat kamu." },
  hasilTidak: { judul: "nggak apa-apa", teks: "Aku ngerti kamu masih butuh waktu. Aku tetap di sini, dan aku bakal buktiin lewat tindakan, bukan cuma kata-kata." },

  penutup: "dibuat pelan-pelan, sambil nyesel, oleh",
};
