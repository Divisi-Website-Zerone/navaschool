export type MenuItem = { slug: string; title: string; lead: string; paras: string[]; chips: string[]; img: string; alt: string };

export const siteName = "Nava Cendekia School";
export const siteTitle = "Nava Cendekia School — Cara Baru untuk Belajar";

// Data halaman Learning & Admissions — verbatim dari data GROUPS di preview.
export const menuGroups: Record<"learning" | "admissions", { label: string; items: MenuItem[] }> = {
  "learning": {
    "label": "Learning",
    "items": [
      {
        "slug": "kindergarten",
        "title": "Kindergarten",
        "lead": "Awal belajar yang menyenangkan untuk anak yang baru mulai sekolah.",
        "paras": [
          "Di Kindergarten, anak belajar sambil bermain. Guru-guru yang sabar mendampingi anak mengenal huruf, angka, dan teman-teman barunya dengan cara yang seru.",
          "Kebiasaan baik, keberanian bertanya, dan rasa ingin tahu ditumbuhkan sejak dini, supaya anak siap melangkah ke Primary School dengan percaya diri."
        ],
        "chips": [
          "Bermain sambil belajar",
          "Bahasa & motorik",
          "Karakter sejak dini",
          "Siap ke Primary School"
        ],
        "img": "/assets/life-siswi-1.jpg",
        "alt": "Siswi Nava Cendekia School tersenyum"
      },
      {
        "slug": "primary-school",
        "title": "Primary School",
        "lead": "Fondasi kuat sejak dini, dibangun dengan cara belajar yang seru.",
        "paras": [
          "Di Primary School, siswa menguatkan dasar membaca, menulis, dan berhitung, sambil mulai menemukan minatnya — dari sains, bahasa, sampai seni.",
          "Materi disampaikan lewat kegiatan yang aktif: bertanya, mencoba, dan berkarya. Nilai dan kehadiran terpantau rapi, sehingga orang tua ikut tahu kemajuan anaknya."
        ],
        "chips": [
          "Literasi & numerasi",
          "Sains & bahasa",
          "Seni & olahraga",
          "Belajar sesuai minat"
        ],
        "img": "/assets/life-kelas.jpg",
        "alt": "Siswi Nava Cendekia School tersenyum dan memberi tanda damai di kelas"
      },
      {
        "slug": "junior-high-school",
        "title": "Junior High School",
        "lead": "Kelas 7–9 di Cendekia: belajar, tumbuh, dan berprestasi.",
        "paras": [
          "Di Junior High School, siswa dibimbing guru berpengalaman sampai siap melangkah ke jenjang berikutnya dan masuk SMA/SMK favorit.",
          "Belasan klub dan ekskul, program olahraga dan seni, serta bimbingan karier sejak kelas 8 membantu siswa menemukan minat, bakat, dan jurusan yang sesuai."
        ],
        "chips": [
          "Kelas 7–9",
          "Klub & ekskul",
          "Bimbingan karier",
          "Siap SMA/SMK favorit"
        ],
        "img": "/assets/kelas-grup.jpg",
        "alt": "Siswa-siswi Nava Cendekia School berfoto bersama guru di halaman sekolah"
      },
      {
        "slug": "service-learning",
        "title": "Service Learning",
        "lead": "Belajar sambil berbagi, karena pelajaran tidak berhenti di gerbang sekolah.",
        "paras": [
          "Lewat service learning, siswa terlibat dalam bakti sosial dan kegiatan bersama warga sekitar. Apa yang dipelajari di kelas dipakai untuk membantu orang lain.",
          "Kegiatan ini menumbuhkan kepedulian, tanggung jawab, dan kebersamaan — karakter yang jadi pegangan siswa di dalam dan di luar sekolah."
        ],
        "chips": [
          "Bakti sosial",
          "Lingkungan",
          "Relawan",
          "Kepedulian"
        ],
        "img": "/assets/life-pramuka.jpg",
        "alt": "Siswa Nava Cendekia School berkegiatan pramuka di luar ruangan"
      }
    ]
  },
  "admissions": {
    "label": "Admissions",
    "items": [
      {
        "slug": "enquire",
        "title": "Enquire",
        "lead": "Tanya-tanya dulu, boleh. Tim kami siap membantu menjawab.",
        "paras": [
          "Masih ragu memilih jenjang, atau ingin tahu soal program, biaya, dan jadwal kunjungan sekolah? Tanyakan saja dulu, tidak harus langsung mendaftar.",
          "Tim kami akan membantu menjawab dan mendampingi prosesnya dari awal sampai selesai."
        ],
        "chips": [
          "Program sekolah",
          "Biaya pendidikan",
          "Jadwal kunjungan",
          "SPMB"
        ],
        "img": "/assets/guru-kelas.jpg",
        "alt": "Guru Nava Cendekia School tersenyum di depan kelas saat mengajar"
      },
      {
        "slug": "visit",
        "title": "Visit",
        "lead": "Lihat sekolahnya langsung, kenalan dengan guru dan suasananya.",
        "paras": [
          "Cara terbaik mengenal Nava Cendekia School adalah mampir dan melihat sendiri serunya belajar di sini: ruang kelas, kegiatan siswa, dan guru-gurunya.",
          "Hubungi tim kami untuk mengatur jadwal kunjungan yang pas untuk keluarga Anda."
        ],
        "chips": [
          "Lihat ruang kelas",
          "Kenalan dengan guru",
          "Tanya program",
          "Atur jadwal kunjungan"
        ],
        "img": "/assets/kelas-grup.jpg",
        "alt": "Siswa-siswi Nava Cendekia School berfoto bersama guru di halaman sekolah"
      },
      {
        "slug": "apply",
        "title": "Apply",
        "lead": "Daftar jadi siswa baru lewat SPMB 2026/2027 yang sudah dibuka.",
        "paras": [
          "Pendaftaran siswa baru untuk tahun ajaran baru sudah dibuka, dari Kindergarten sampai Junior High School.",
          "Tim SPMB siap mendampingi proses pendaftarannya dari awal sampai selesai. Hubungi kami untuk mulai mendaftar."
        ],
        "chips": [
          "SPMB 2026/2027 dibuka",
          "Kindergarten–Junior High",
          "Didampingi tim SPMB"
        ],
        "img": "/assets/life-digital.jpg",
        "alt": "Siswa Nava Cendekia School belajar di kelas digital dengan laptop"
      },
      {
        "slug": "school-fees",
        "title": "School Fees",
        "lead": "Info biaya pendidikan di Nava Cendekia School.",
        "paras": [
          "Biaya pendidikan berbeda untuk tiap jenjang, dari Kindergarten sampai Junior High School.",
          "Untuk rincian biaya jenjang yang Anda tuju, silakan tanya langsung ke tim SPMB — kami akan menjelaskan semuanya dengan terbuka sebelum Anda mendaftar."
        ],
        "chips": [
          "Biaya tiap jenjang",
          "Tanya tim SPMB",
          "Dijelaskan terbuka"
        ],
        "img": "/assets/siswi-portrait.jpg",
        "alt": "Siswi Nava Cendekia School tersenyum sambil memberi dua jempol"
      },
      {
        "slug": "school-calendars",
        "title": "School Calendars",
        "lead": "Jadwal kegiatan sekolah sepanjang tahun ajaran.",
        "paras": [
          "Kegiatan siswa berjalan mengikuti kalender sekolah: pembelajaran di kelas, klub dan ekskul, lomba, serta acara sekolah setiap semester.",
          "Karya dan penampilan siswa juga dipentaskan di acara sekolah setiap semester. Untuk jadwal kegiatan terbaru, silakan tanya ke tim kami."
        ],
        "chips": [
          "Kegiatan semester",
          "Klub & ekskul",
          "Lomba & penampilan",
          "Acara sekolah"
        ],
        "img": "/assets/life-sains.jpg",
        "alt": "Siswa Nava Cendekia School melakukan percobaan di laboratorium sains"
      },
      {
        "slug": "parent-information",
        "title": "Parent Information",
        "lead": "Info khusus orang tua, supaya ikut tahu kemajuan anaknya.",
        "paras": [
          "Di Cendekia, nilai dan kehadiran siswa terpantau rapi. Orang tua ikut tahu perkembangan anaknya dari waktu ke waktu dan bisa mendampingi dari rumah.",
          "Ada pertanyaan soal anak Anda di sekolah? Tim kami siap membantu menjawabnya."
        ],
        "chips": [
          "Nilai terpantau",
          "Kehadiran terpantau",
          "Kemajuan anak",
          "Didampingi dari rumah"
        ],
        "img": "/assets/siswa-tertawa.jpg",
        "alt": "Dua siswa Nava Cendekia School tertawa bersama di koridor sekolah"
      }
    ]
  }
};

export type LifeProgram = { slug: string; title: string; statement: string; chips: string[]; img: string; alt: string; tint: string };
// Data kartu Life at — diambil dari kartu carousel di preview (judul,
// pernyataan, sub-aktivitas, foto, dan warna tint tiap kartu).
export const lifePrograms: LifeProgram[] = [
  {
    "slug": "extracurricular",
    "title": "Extracurricular Activities",
    "statement": "Belasan klub dan ekskul untuk menyalurkan minat di luar jam pelajaran — dari pramuka, robotik, dan jurnalistik sampai klub sains dan bahasa.",
    "chips": [
      "Pramuka",
      "Robotik",
      "Jurnalistik",
      "Klub Sains"
    ],
    "img": "/assets/life-pramuka.jpg",
    "alt": "Siswa Nava Cendekia School berkegiatan pramuka di luar ruangan",
    "tint": "#8cb573"
  },
  {
    "slug": "sports-programme",
    "title": "Sport Programme",
    "statement": "Pembinaan olahraga terjadwal dengan pelatih khusus. Tim sekolah rutin bertanding dan berlomba mewakili Cendekia di tingkat kota dan provinsi.",
    "chips": [
      "Futsal",
      "Basket",
      "Renang",
      "Atletik"
    ],
    "img": "/assets/life-olahraga.jpg",
    "alt": "Siswa Nava Cendekia School berolahraga di lapangan sekolah",
    "tint": "#6d4ce3"
  },
  {
    "slug": "arts-programme",
    "title": "Arts Programme",
    "statement": "Ruang berekspresi lewat musik, tari, teater, dan seni rupa. Karya dan penampilan siswa dipentaskan di acara sekolah setiap semester.",
    "chips": [
      "Musik",
      "Tari",
      "Teater",
      "Seni Rupa"
    ],
    "img": "/assets/life-musik.jpg",
    "alt": "Siswa Nava Cendekia School bermain musik bersama di sekolah",
    "tint": "#fad65e"
  },
  {
    "slug": "house-system",
    "title": "House System (Dormitory)",
    "statement": "Siswa asrama tinggal dalam kelompok house kecil bersama kakak pendamping. Sistem ini melatih kemandirian, tanggung jawab, dan kebersamaan sehari-hari.",
    "chips": [
      "Asrama",
      "Pendamping House",
      "Kemandirian"
    ],
    "img": "/assets/kelas-grup.jpg",
    "alt": "Siswa-siswi Nava Cendekia School berfoto bersama di halaman sekolah",
    "tint": "#b5e0f4"
  },
  {
    "slug": "alumni",
    "title": "Alumni",
    "statement": "Jaringan alumni Cendekia tetap terhubung setelah lulus — berbagi pengalaman SMA/SMK, info lomba, beasiswa, dan mentoring untuk adik kelas.",
    "chips": [
      "Mentoring",
      "Info Beasiswa",
      "Reuni"
    ],
    "img": "/assets/life-siswa-1.jpg",
    "alt": "Alumni Nava Cendekia School tersenyum di lingkungan sekolah",
    "tint": "#ddd1fb"
  },
  {
    "slug": "community",
    "title": "Community",
    "statement": "Belajar tidak berhenti di gerbang sekolah. Siswa terlibat dalam bakti sosial dan kegiatan bersama warga sekitar untuk menumbuhkan kepedulian.",
    "chips": [
      "Bakti Sosial",
      "Lingkungan",
      "Relawan"
    ],
    "img": "/assets/life-siswi-1.jpg",
    "alt": "Siswi Nava Cendekia School mengikuti kegiatan bersama komunitas sekolah",
    "tint": "#6d4ce3"
  },
  {
    "slug": "careers",
    "title": "Careers",
    "statement": "Bimbingan karier sejak kelas 8: pengenalan minat dan bakat, kunjungan industri, dan arahan memilih jurusan SMA/SMK yang sesuai.",
    "chips": [
      "Bimbingan Karier",
      "Kunjungan Industri",
      "Tes Minat Bakat"
    ],
    "img": "/assets/life-digital.jpg",
    "alt": "Siswa Nava Cendekia School belajar di kelas digital dengan laptop",
    "tint": "#fad65e"
  }
];

export const navMenu = {
  tentang: ["profil-sekolah", "visi-misi", "sejarah", "guru-staf"],
  life: ["extracurricular", "sports-programme", "arts-programme", "house-system", "alumni", "community", "careers"],
  learning: ["kindergarten", "primary-school", "junior-high-school", "service-learning"],
  admissions: ["enquire", "visit", "apply", "school-fees", "school-calendars", "parent-information"],
};

// Kontak umum — contoh di preview, ganti dengan data asli sekolah.
export const contact = {
  phoneLabel: "(021) 5550 1234",
  phoneHref: "tel:+622155501234",
  whatsappLabel: "0812-5550-1234",
  whatsappHref: "https://wa.me/6281255501234",
  email: "halo@navacendekia.sch.id",
  address: "Jl. Cendekia Raya No. 12, Jakarta Selatan, Indonesia",
  hours: "Senin–Jumat, 07.00–16.00 WIB",
};
