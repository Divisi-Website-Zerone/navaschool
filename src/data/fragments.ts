// Markup VERBATIM dari preview web-sekolah-smp (index.html versi live terbaru).
// Diambil apa adanya; hanya href hash -> rute Next.js dan assets/ -> /assets/.
// Jangan edit isi string ini dengan tangan untuk mengubah desain — ubah
// lewat artifact preview lalu port ulang.

export const intro = `<div class="intro" id="intro" aria-hidden="true">
      <div class="intro-media" id="introMedia">
        <img src="/assets/siswi-portrait.jpg" alt="" fetchpriority="high" />
        <div class="intro-tint"></div>
        <div class="intro-name" id="introName">
          <span class="intro-name-kicker">Kindergarten to Junior High School</span>
          <span class="intro-name-main"><span class="w">Nava</span> <span class="w">Cendekia</span> <span class="w">School</span></span>
          <span class="intro-name-line"></span>
        </div>
      </div>
    </div>`;

export const clipSvg = `<svg width="0" height="0" style="position: absolute" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="lifePhotoClip" clipPathUnits="objectBoundingBox">
          <path d="M 0.335 0 L 0.92 0 Q 1 0 1 0.078 L 1 0.922 Q 1 1 0.92 1 L 0.075 1 Q 0.005 1 0.012 0.93 L 0.251 0.07 Q 0.262 0.005 0.335 0 Z" />
        </clipPath>
        <clipPath id="lifePhotoClipM" clipPathUnits="objectBoundingBox">
          <path d="M 0.06 0 L 0.94 0 Q 1 0 1 0.08 L 1 0.92 Q 1 1 0.94 1 L 0.06 0.905 Q 0 0.9 0 0.83 L 0 0.08 Q 0 0 0.06 0 Z" />
        </clipPath>
      </defs>
    </svg>`;

export const staticHeader = `<header class="site-header nav-static" id="siteHeader">
        <a class="logo" href="/" aria-label="Nava Cendekia School — beranda">
          <span class="logo-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="#fad65e" aria-hidden="true"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg>
          </span>
          <span class="logo-text">Nava Cendekia.<small>School</small></span>
        </a>
        <nav class="main" id="mainNav" aria-label="Navigasi utama">
          <div class="nav-item">
            <button class="nav-drop-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="mainTentangMenu">Tentang
              <svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
            </button>
            <div class="dropdown" id="mainTentangMenu">
              <div class="dropdown-panel">
                <a href="/tentang/profil-sekolah">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V9.5L12 4l7 5.5V21"/><path d="M10 21v-4.5a2 2 0 0 1 4 0V21"/><path d="M12 9h.01"/></svg></span>
                  <span class="dd-text"><b>Profil Sekolah</b><small>Kenalan dengan Nava Cendekia School</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/tentang/visi-misi">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/></svg></span>
                  <span class="dd-text"><b>Visi Misi</b><small>Arah dan tujuan kami</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/tentang/sejarah">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 12a8.5 8.5 0 1 0 2.5-6.2L3.5 8.3"/><path d="M3.5 3.5v4.8h4.8"/><path d="M12 7.5V12l3 2"/></svg></span>
                  <span class="dd-text"><b>Sejarah</b><small>Perjalanan sekolah sejak awal</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/tentang/guru-staff">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M3.5 20c.6-3.2 2.7-5 5.5-5s4.9 1.8 5.5 5"/><circle cx="17" cy="9" r="2.6"/><path d="M16.6 15.2c2 .3 3.4 1.9 3.9 4.3"/></svg></span>
                  <span class="dd-text"><b>Guru &amp; Staff</b><small>Orang-orang di balik kelas</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
              </div>
            </div>
          </div>
          <div class="nav-item">
            <button class="nav-drop-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="mainLifeMenu">Life at
              <svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
            </button>
            <div class="dropdown" id="mainLifeMenu">
              <div class="dropdown-panel">
                <a href="/life/extracurricular">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4l1.6 4.4L17 10l-4.4 1.6L11 16l-1.6-4.4L5 10l4.4-1.6z"/><path d="M18.5 14.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z"/></svg></span>
                  <span class="dd-text"><b>Extracurricular</b><small>Klub dan kegiatan pilihan siswa</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/life/sports-programme">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8M12 17.5V21"/><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4.5a2.5 2.5 0 0 0 2.6 4.4M17 6h2.5a2.5 2.5 0 0 1-2.6 4.4"/></svg></span>
                  <span class="dd-text"><b>Sports Programme</b><small>Olahraga dan tim sekolah</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/life/arts-programme">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="8.3" cy="10" r="1.1" fill="currentColor" stroke="none"/><circle cx="12" cy="7.3" r="1.1" fill="currentColor" stroke="none"/><circle cx="15.7" cy="10" r="1.1" fill="currentColor" stroke="none"/><path d="M12 21c-1.2 0-2-.9-2-2 0-1.4 1.2-2 2.7-2H15a6 6 0 0 0 6-6"/></svg></span>
                  <span class="dd-text"><b>Arts Programme</b><small>Musik, tari, dan seni rupa</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/life/house-system">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11l8-7 8 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/></svg></span>
                  <span class="dd-text"><b>House System</b><small>Rumah-rumah kebanggaan siswa</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/life/alumni">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 9L12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11.3V16c0 1.6 2.5 3 5.5 3s5.5-1.4 5.5-3v-4.7"/><path d="M21.5 9v5"/></svg></span>
                  <span class="dd-text"><b>Alumni</b><small>Cerita lulusan Cendekia</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/life/community">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5S4 15.6 4 9.9A4.6 4.6 0 0 1 12 7.1a4.6 4.6 0 0 1 8 2.8c0 5.7-8 10.6-8 10.6z"/></svg></span>
                  <span class="dd-text"><b>Community</b><small>Kegiatan bersama warga sekitar</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/life/careers">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7.5" width="18" height="12.5" rx="2.5"/><path d="M9 7.5V6a3 3 0 0 1 3-3 3 3 0 0 1 3 3v1.5"/><path d="M3 13h18"/></svg></span>
                  <span class="dd-text"><b>Careers</b><small>Karier di Nava Cendekia School</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
              </div>
            </div>
          </div>
          <div class="nav-item">
            <button class="nav-drop-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="mainLearningMenu">Learning
              <svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
            </button>
            <div class="dropdown" id="mainLearningMenu">
              <div class="dropdown-panel">
                <a href="/learning/kindergarten">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="13" width="8" height="7.5" rx="1.5"/><rect x="12.5" y="13" width="8" height="7.5" rx="1.5"/><path d="M12 3.8l4.6 7.2H7.4z"/></svg></span>
                  <span class="dd-text"><b>Kindergarten</b><small>Awal belajar yang menyenangkan</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/learning/primary-school">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.2C10.2 4.8 7.8 4.2 4 4.2v13.6c3.8 0 6.2.6 8 2 1.8-1.4 4.2-2 8-2V4.2c-3.8 0-6.2.6-8 2z"/><path d="M12 6.2v13.6"/></svg></span>
                  <span class="dd-text"><b>Primary School</b><small>Fondasi kuat sejak dini</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/learning/junior-high-school">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 20.5v-9a6 6 0 0 1 12 0v9z"/><path d="M9 20.5v-4a3 3 0 0 1 6 0v4"/><path d="M9.6 6.6A2.6 2.6 0 0 1 12 4a2.6 2.6 0 0 1 2.4 2.6"/></svg></span>
                  <span class="dd-text"><b>Junior High School</b><small>Kelas 7–9 di Cendekia</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/learning/service-learning">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21v-7.5"/><path d="M12 13.5c0-3.6-2.6-6.2-7-6.2 0 4.6 2.6 7 7 6.2z"/><path d="M12 10.5c0-3.1 2.1-5.7 6-5.7 0 4.1-2.1 6.6-6 5.7z"/></svg></span>
                  <span class="dd-text"><b>Service Learning</b><small>Belajar sambil berbagi</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
              </div>
            </div>
          </div>
          <div class="nav-item">
            <button class="nav-drop-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="mainAdmissionsMenu">Admissions
              <svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
            </button>
            <div class="dropdown" id="mainAdmissionsMenu">
              <div class="dropdown-panel">
                <a href="/admissions/enquire">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l2.4-3A8.5 8.5 0 1 1 21 11.5z"/><path d="M8.5 11h.01M12.5 11h.01M16.5 11h.01"/></svg></span>
                  <span class="dd-text"><b>Enquire</b><small>Tanya-tanya dulu, boleh</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/admissions/visit">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21.5S5 15.8 5 10a7 7 0 0 1 14 0c0 5.8-7 11.5-7 11.5z"/><circle cx="12" cy="10" r="2.8"/></svg></span>
                  <span class="dd-text"><b>Visit</b><small>Lihat sekolahnya langsung</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/admissions/apply">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="5.5" y="4.5" width="13" height="17" rx="2"/><path d="M9.5 4.5a2.5 2.5 0 0 1 5 0"/><path d="m9.3 14.3 2 2 3.6-4"/></svg></span>
                  <span class="dd-text"><b>Apply</b><small>Daftar jadi siswa baru</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/admissions/school-fees">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10.2h18"/><path d="M6.5 15.5h4"/></svg></span>
                  <span class="dd-text"><b>School Fees</b><small>Info biaya pendidikan</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/admissions/school-calendars">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M7.5 14h.01M12 14h.01M16.5 14h.01M7.5 17.5h.01M12 17.5h.01"/></svg></span>
                  <span class="dd-text"><b>School Calendars</b><small>Jadwal kegiatan sekolah</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/admissions/parent-information">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.8h.01"/></svg></span>
                  <span class="dd-text"><b>Parent Information</b><small>Info khusus orang tua</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
              </div>
            </div>
          </div>
          <a class="nav-contact-link" href="/contact">Contact</a>
        </nav>
        <a class="btn btn-nav" href="/contact">Contact
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
        </a>
        <button class="nav-burger" id="navBurger" type="button" aria-label="Buka menu navigasi" aria-expanded="false" aria-controls="mainNav">
          <svg class="ic-open" viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h10M4 17h16" /></svg>
          <svg class="ic-close" viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </header>`;

export const floatingHeader = `<div class="site-header nav-floating" id="floatingHeader" aria-hidden="true">
        <a class="logo" href="/" aria-label="Nava Cendekia School — beranda">
          <span class="logo-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="#fad65e" aria-hidden="true"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg>
          </span>
          <span class="logo-text">Nava Cendekia.<small>School</small></span>
        </a>
        <nav class="main" id="floatingNav" aria-label="Navigasi melayang">
          <div class="nav-item">
            <button class="nav-drop-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="floatingTentangMenu">Tentang
              <svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
            </button>
            <div class="dropdown" id="floatingTentangMenu">
              <div class="dropdown-panel">
                <a href="/tentang/profil-sekolah">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V9.5L12 4l7 5.5V21"/><path d="M10 21v-4.5a2 2 0 0 1 4 0V21"/><path d="M12 9h.01"/></svg></span>
                  <span class="dd-text"><b>Profil Sekolah</b><small>Kenalan dengan Nava Cendekia School</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/tentang/visi-misi">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/></svg></span>
                  <span class="dd-text"><b>Visi Misi</b><small>Arah dan tujuan kami</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/tentang/sejarah">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 12a8.5 8.5 0 1 0 2.5-6.2L3.5 8.3"/><path d="M3.5 3.5v4.8h4.8"/><path d="M12 7.5V12l3 2"/></svg></span>
                  <span class="dd-text"><b>Sejarah</b><small>Perjalanan sekolah sejak awal</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/tentang/guru-staff">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M3.5 20c.6-3.2 2.7-5 5.5-5s4.9 1.8 5.5 5"/><circle cx="17" cy="9" r="2.6"/><path d="M16.6 15.2c2 .3 3.4 1.9 3.9 4.3"/></svg></span>
                  <span class="dd-text"><b>Guru &amp; Staff</b><small>Orang-orang di balik kelas</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
              </div>
            </div>
          </div>
          <div class="nav-item">
            <button class="nav-drop-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="floatingLifeMenu">Life at
              <svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
            </button>
            <div class="dropdown" id="floatingLifeMenu">
              <div class="dropdown-panel">
                <a href="/life/extracurricular">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4l1.6 4.4L17 10l-4.4 1.6L11 16l-1.6-4.4L5 10l4.4-1.6z"/><path d="M18.5 14.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z"/></svg></span>
                  <span class="dd-text"><b>Extracurricular</b><small>Klub dan kegiatan pilihan siswa</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/life/sports-programme">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8M12 17.5V21"/><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4.5a2.5 2.5 0 0 0 2.6 4.4M17 6h2.5a2.5 2.5 0 0 1-2.6 4.4"/></svg></span>
                  <span class="dd-text"><b>Sports Programme</b><small>Olahraga dan tim sekolah</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/life/arts-programme">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="8.3" cy="10" r="1.1" fill="currentColor" stroke="none"/><circle cx="12" cy="7.3" r="1.1" fill="currentColor" stroke="none"/><circle cx="15.7" cy="10" r="1.1" fill="currentColor" stroke="none"/><path d="M12 21c-1.2 0-2-.9-2-2 0-1.4 1.2-2 2.7-2H15a6 6 0 0 0 6-6"/></svg></span>
                  <span class="dd-text"><b>Arts Programme</b><small>Musik, tari, dan seni rupa</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/life/house-system">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11l8-7 8 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/></svg></span>
                  <span class="dd-text"><b>House System</b><small>Rumah-rumah kebanggaan siswa</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/life/alumni">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 9L12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11.3V16c0 1.6 2.5 3 5.5 3s5.5-1.4 5.5-3v-4.7"/><path d="M21.5 9v5"/></svg></span>
                  <span class="dd-text"><b>Alumni</b><small>Cerita lulusan Cendekia</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/life/community">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5S4 15.6 4 9.9A4.6 4.6 0 0 1 12 7.1a4.6 4.6 0 0 1 8 2.8c0 5.7-8 10.6-8 10.6z"/></svg></span>
                  <span class="dd-text"><b>Community</b><small>Kegiatan bersama warga sekitar</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/life/careers">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7.5" width="18" height="12.5" rx="2.5"/><path d="M9 7.5V6a3 3 0 0 1 3-3 3 3 0 0 1 3 3v1.5"/><path d="M3 13h18"/></svg></span>
                  <span class="dd-text"><b>Careers</b><small>Karier di Nava Cendekia School</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
              </div>
            </div>
          </div>
          <div class="nav-item">
            <button class="nav-drop-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="floatingLearningMenu">Learning
              <svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
            </button>
            <div class="dropdown" id="floatingLearningMenu">
              <div class="dropdown-panel">
                <a href="/learning/kindergarten">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="13" width="8" height="7.5" rx="1.5"/><rect x="12.5" y="13" width="8" height="7.5" rx="1.5"/><path d="M12 3.8l4.6 7.2H7.4z"/></svg></span>
                  <span class="dd-text"><b>Kindergarten</b><small>Awal belajar yang menyenangkan</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/learning/primary-school">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.2C10.2 4.8 7.8 4.2 4 4.2v13.6c3.8 0 6.2.6 8 2 1.8-1.4 4.2-2 8-2V4.2c-3.8 0-6.2.6-8 2z"/><path d="M12 6.2v13.6"/></svg></span>
                  <span class="dd-text"><b>Primary School</b><small>Fondasi kuat sejak dini</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/learning/junior-high-school">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 20.5v-9a6 6 0 0 1 12 0v9z"/><path d="M9 20.5v-4a3 3 0 0 1 6 0v4"/><path d="M9.6 6.6A2.6 2.6 0 0 1 12 4a2.6 2.6 0 0 1 2.4 2.6"/></svg></span>
                  <span class="dd-text"><b>Junior High School</b><small>Kelas 7–9 di Cendekia</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/learning/service-learning">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21v-7.5"/><path d="M12 13.5c0-3.6-2.6-6.2-7-6.2 0 4.6 2.6 7 7 6.2z"/><path d="M12 10.5c0-3.1 2.1-5.7 6-5.7 0 4.1-2.1 6.6-6 5.7z"/></svg></span>
                  <span class="dd-text"><b>Service Learning</b><small>Belajar sambil berbagi</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
              </div>
            </div>
          </div>
          <div class="nav-item">
            <button class="nav-drop-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="floatingAdmissionsMenu">Admissions
              <svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
            </button>
            <div class="dropdown" id="floatingAdmissionsMenu">
              <div class="dropdown-panel">
                <a href="/admissions/enquire">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l2.4-3A8.5 8.5 0 1 1 21 11.5z"/><path d="M8.5 11h.01M12.5 11h.01M16.5 11h.01"/></svg></span>
                  <span class="dd-text"><b>Enquire</b><small>Tanya-tanya dulu, boleh</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/admissions/visit">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21.5S5 15.8 5 10a7 7 0 0 1 14 0c0 5.8-7 11.5-7 11.5z"/><circle cx="12" cy="10" r="2.8"/></svg></span>
                  <span class="dd-text"><b>Visit</b><small>Lihat sekolahnya langsung</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/admissions/apply">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="5.5" y="4.5" width="13" height="17" rx="2"/><path d="M9.5 4.5a2.5 2.5 0 0 1 5 0"/><path d="m9.3 14.3 2 2 3.6-4"/></svg></span>
                  <span class="dd-text"><b>Apply</b><small>Daftar jadi siswa baru</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/admissions/school-fees">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10.2h18"/><path d="M6.5 15.5h4"/></svg></span>
                  <span class="dd-text"><b>School Fees</b><small>Info biaya pendidikan</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/admissions/school-calendars">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M7.5 14h.01M12 14h.01M16.5 14h.01M7.5 17.5h.01M12 17.5h.01"/></svg></span>
                  <span class="dd-text"><b>School Calendars</b><small>Jadwal kegiatan sekolah</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/admissions/parent-information">
                  <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.8h.01"/></svg></span>
                  <span class="dd-text"><b>Parent Information</b><small>Info khusus orang tua</small></span>
                  <svg class="dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
              </div>
            </div>
          </div>
          <a class="nav-contact-link" href="/contact">Contact</a>
        </nav>
        <a class="btn btn-nav" href="/contact">Contact
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
        </a>
        <button class="nav-burger" id="floatingBurger" type="button" aria-label="Buka menu navigasi" aria-expanded="false" aria-controls="floatingNav">
          <svg class="ic-open" viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h10M4 17h16" /></svg>
          <svg class="ic-close" viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>`;

export const hero = `<div class="hero-screen" id="beranda">

      <main>
        <section class="hero-copy">
          <a class="hero-badge rise rise-1" href="/#kontak">
            <span class="pulse-dot" aria-hidden="true"></span>
            SPMB 2026/2027 sudah dibuka
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>
          <h1 class="rise rise-1">Cara baru untuk <span class="hl">belajar</span> &amp; menimba <span class="script-word">ilmu</span></h1>
          <p class="rise rise-2">
            Nava Cendekia School mendampingi setiap siswa dengan pembelajaran yang seru,
            guru-guru berpengalaman, dan kegiatan yang menumbuhkan rasa ingin tahu.
          </p>
          <div class="cta-row rise rise-2">
            <a class="btn btn-primary" href="/admissions/apply">Daftar SPMB
              <span class="btn-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8" /></svg>
              </span>
            </a>
            <a class="btn btn-ghost" href="/#tentang">Pelajari Dulu</a>
          </div>
          <div class="stats rise rise-3">
            <div class="stat">
              <b data-count="1.2" data-format="k">1,2K</b>
              <small>Siswa aktif</small>
            </div>
            <div class="stat">
              <b data-count="85">85</b>
              <small>Guru &amp; staf</small>
            </div>
            <div class="stat">
              <b aria-hidden="true">
                <svg class="rings-icon" viewBox="0 0 48 24" fill="none" stroke="#191922" stroke-width="2.4">
                  <circle cx="15" cy="12" r="9" />
                  <circle cx="33" cy="12" r="9" />
                </svg>
              </b>
              <small>Sumber belajar</small>
            </div>
          </div>
          <svg class="hero-squiggle" viewBox="0 0 120 60" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true">
            <path d="M4 8 C 40 52, 78 52, 108 22" />
            <path d="M96 20 L109 20 L104 33" stroke-dasharray="none" />
          </svg>
        </section>

        <section class="collage rise rise-2" id="heroCollage" aria-label="Foto siswa Nava Cendekia School">
          <span class="orn-dots" aria-hidden="true">
            <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
          </span>
          <div class="card card-a">
            <img src="/assets/siswi-portrait.jpg" alt="Siswi Nava Cendekia School tersenyum sambil memberi dua jempol" />
          </div>
          <div class="card card-b">
            <img src="/assets/siswa-tertawa.jpg" alt="Dua siswa Nava Cendekia School tertawa bersama di koridor sekolah" />
          </div>
          <div class="card card-c">
            <img src="/assets/kelas-grup.jpg" alt="Siswa-siswi Nava Cendekia School berfoto bersama guru di halaman sekolah" />
          </div>

          <button class="chip chip-1" type="button" data-burst aria-label="Semangat belajar — klik untuk kejutan">
            <span class="chip-ic chip-ic-lav" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>
            </span>
            Semangat belajar
          </button>
          <button class="chip chip-2" type="button" data-burst aria-label="Ketawa bareng teman — klik untuk kejutan">
            <span class="chip-ic chip-ic-sky" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5c.9 1.2 2.1 1.8 3.5 1.8s2.6-.6 3.5-1.8M9 9.5h.01M15 9.5h.01"/></svg>
            </span>
            Ketawa bareng
          </button>
          <button class="chip chip-3" type="button" data-burst aria-label="Kompak sekelas — klik untuk kejutan">
            <span class="chip-ic chip-ic-sage" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
            </span>
            Kompak sekelas
          </button>

          <a class="badge-arrow" href="/#tentang" data-burst aria-label="Lihat section Tentang Nava Cendekia School">
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M19 5L5 19M11 19H5V13" />
            </svg>
          </a>
          <button class="pill-rings" id="pillRings" type="button" aria-label="Ganti warna ornamen lingkaran">
            <svg viewBox="0 0 96 32" fill="none" stroke="#fff" stroke-width="2.4" aria-hidden="true">
              <circle cx="20" cy="16" r="12" />
              <circle cx="48" cy="16" r="12" />
              <circle cx="76" cy="16" r="12" />
            </svg>
          </button>
          <button class="dot dot-lav" type="button" data-cycle aria-label="Ganti warna titik ungu"></button>
          <button class="dot dot-sky" type="button" data-cycle aria-label="Ganti warna titik biru"></button>
          <button class="spark spark-1" type="button" data-burst aria-label="Bintang hijau — klik untuk kejutan">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg>
          </button>
          <button class="spark spark-2" type="button" data-burst aria-label="Bintang hijau kecil — klik untuk kejutan">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg>
          </button>
          <button class="orn-ring" type="button" data-cycle aria-label="Ganti warna lingkaran hias"></button>
          <button class="orn-plus" type="button" data-burst aria-label="Tanda tambah hias — klik untuk kejutan">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18M3 12h18" /></svg>
          </button>
        </section>
      </main>
      <a class="scroll-hint" href="/#tentang" aria-label="Gulir ke section Tentang">
        Gulir ke bawah
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      </a>
      </div>`;

export const tentang = `<section class="about" id="tentang" aria-label="Tentang Nava Cendekia School">
        <span class="about-spark about-spark-1" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg>
        </span>
        <span class="about-spark about-spark-2" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg>
        </span>
        <h2>Belajar Tumbuh <span class="accent">Berprestasi</span></h2>
        <p class="about-sub">
          Nava Cendekia School mendampingi siswa dari Kindergarten sampai
          Junior High School belajar dengan cara yang seru,
          dibimbing guru berpengalaman, sampai siap melangkah ke jenjang berikutnya.
        </p>

        <div class="about-stage">
          <aside class="quote-card">
            <span class="quote-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 9L12 4 2 9l10 5 10-5z" />
                <path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5" />
                <path d="M22 9v5" />
              </svg>
            </span>
            <span class="quote-stars" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>
            </span>
            <blockquote>
              “Di Cendekia, guru-gurunya sabar dan cara belajarnya seru. Aku jadi
              berani bertanya dan ikut lomba.”
            </blockquote>
            <p class="quote-name">— Nadia, Kelas 8</p>
            <a class="explore" href="/#alumni">
              Cerita siswa lain
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </aside>

          <figure class="class-frame">
            <div class="profile-video" id="profileVideo" role="region" aria-label="Video profil Nava Cendekia School">
              <figure class="pv-slide is-active" data-title="Belajar bareng guru berpengalaman" data-sub="Didampingi guru yang sabar di setiap kelas">
                <img src="/assets/guru-kelas.jpg" alt="Guru Nava Cendekia School tersenyum di depan kelas saat mengajar" />
              </figure>
              <figure class="pv-slide" data-title="Kompak bareng teman sekelas" data-sub="Belajar dan bertumbuh bersama-sama">
                <img src="/assets/kelas-grup.jpg" alt="Siswa-siswi Nava Cendekia School berfoto bersama guru di halaman sekolah" loading="lazy" />
              </figure>
              <figure class="pv-slide" data-title="Berani tampil dan bertanya" data-sub="Percaya diri sejak di bangku kelas">
                <img src="/assets/life-kelas.jpg" alt="Siswi Nava Cendekia School tersenyum dan memberi tanda damai di kelas" loading="lazy" />
              </figure>
              <figure class="pv-slide" data-title="Seru bereksperimen di lab sains" data-sub="Rasa ingin tahu yang terus diasah">
                <img src="/assets/life-sains.jpg" alt="Siswa Nava Cendekia School melakukan percobaan di laboratorium sains" loading="lazy" />
              </figure>

              <span class="pv-chip" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                Video Profil Sekolah
              </span>

              <div class="pv-caption" id="pvCaption" aria-hidden="true">
                <b id="pvCapTitle">Belajar bareng guru berpengalaman</b>
                <span id="pvCapSub">Didampingi guru yang sabar di setiap kelas</span>
              </div>

              <button class="pv-play" id="pvPlay" type="button" aria-label="Putar video profil sekolah">
                <span class="pv-play-circle" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                </span>
                <span class="pv-play-label">Putar Video Profil</span>
              </button>

              <div class="pv-bar">
                <button class="pv-toggle" id="pvToggle" type="button" aria-label="Putar video profil sekolah" aria-pressed="false">
                  <svg class="ic-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
                  <svg class="ic-pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" /></svg>
                </button>
                <div class="pv-segs" role="group" aria-label="Bagian video profil">
                  <button class="pv-seg" type="button" aria-label="Bagian 1: Belajar bareng guru berpengalaman"><span class="pv-seg-track"><span class="pv-seg-fill"></span></span></button>
                  <button class="pv-seg" type="button" aria-label="Bagian 2: Kompak bareng teman sekelas"><span class="pv-seg-track"><span class="pv-seg-fill"></span></span></button>
                  <button class="pv-seg" type="button" aria-label="Bagian 3: Berani tampil dan bertanya"><span class="pv-seg-track"><span class="pv-seg-fill"></span></span></button>
                  <button class="pv-seg" type="button" aria-label="Bagian 4: Seru bereksperimen di lab sains"><span class="pv-seg-track"><span class="pv-seg-fill"></span></span></button>
                </div>
                <span class="pv-time" id="pvTime" aria-hidden="true">0:00 / 0:14</span>
              </div>
            </div>
          </figure>

          <aside class="side-stat">
            <div class="avatars" aria-hidden="true">
              <img src="/assets/avatar-2.jpg" alt="" />
              <img src="/assets/avatar-5.jpg" alt="" />
              <img src="/assets/avatar-3.jpg" alt="" />
            </div>
            <p class="side-stat-num" data-count-view="1.2">1,2K+</p>
            <p class="side-stat-label">Siswa aktif</p>
            <p class="side-stat-note">Dipercaya keluarga dari berbagai daerah</p>
          </aside>
        </div>

        <h3 class="why-title">
          Kenapa siswa betah di Cendekia
          <svg viewBox="0 0 24 24" fill="#a78eef" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
        </h3>
        <ul class="features">
          <li>
            <svg class="feat-orn" viewBox="0 0 120 120" fill="none" stroke="#6d4ce3" stroke-width="7" aria-hidden="true">
              <circle cx="112" cy="14" r="16" />
              <circle cx="112" cy="14" r="30" opacity="0.75" />
              <circle cx="112" cy="14" r="44" opacity="0.45" />
            </svg>
            <span class="feat-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>
            </span>
            <h4>Pilih <span class="feat-script">Minatmu</span></h4>
            <p>Dari sains, bahasa, sampai seni — jalur belajar disesuaikan dengan minat tiap siswa.</p>
          </li>
          <li>
            <svg class="feat-orn feat-orn-wave" viewBox="0 0 140 100" fill="#c9b8ff" aria-hidden="true">
              <path d="M52 0h88v44c-9 14-27 12-33-2-5-11-19-13-26-4-8 10-23 9-29-1z" />
            </svg>
            <span class="feat-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.7.5 1.5 1.6 1.5 2.6V17h4v-.5c0-1 .8-2.1 1.5-2.6A6 6 0 0 0 12 3z"/></svg>
            </span>
            <h4>Belajar dengan <span class="feat-script">Ritmemu</span></h4>
            <p>Materi bisa diulang kapan saja lewat rekaman kelas dan latihan tambahan.</p>
          </li>
          <li>
            <svg class="feat-orn feat-orn-dots" viewBox="0 0 100 100" fill="#fff" aria-hidden="true">
              <circle cx="14" cy="14" r="5" /><circle cx="38" cy="14" r="5" /><circle cx="62" cy="14" r="5" /><circle cx="86" cy="14" r="5" />
              <circle cx="14" cy="38" r="5" /><circle cx="38" cy="38" r="5" /><circle cx="62" cy="38" r="5" /><circle cx="86" cy="38" r="5" />
              <circle cx="14" cy="62" r="5" /><circle cx="38" cy="62" r="5" /><circle cx="62" cy="62" r="5" /><circle cx="86" cy="62" r="5" />
            </svg>
            <span class="feat-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/></svg>
            </span>
            <h4>Pantau <span class="feat-script">Perkembangan</span></h4>
            <p>Nilai dan kehadiran terpantau rapi, orang tua ikut tahu kemajuan anaknya.</p>
          </li>
          <li>
            <svg class="feat-orn" viewBox="0 0 120 120" fill="none" stroke="#fff" stroke-width="7" aria-hidden="true">
              <circle cx="112" cy="14" r="16" />
              <circle cx="112" cy="14" r="30" opacity="0.7" />
              <circle cx="112" cy="14" r="44" opacity="0.4" />
            </svg>
            <span class="feat-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="5.5"/><path d="M8.8 13.5L7 21l5-2.6L17 21l-1.8-7.5"/></svg>
            </span>
            <h4>Raih <span class="feat-script">Sertifikat</span></h4>
            <p>Setiap jenjang tuntas dengan sertifikat dan rapor yang diakui.</p>
          </li>
          <li>
            <svg class="feat-orn feat-orn-wave" viewBox="0 0 140 100" fill="#fff" opacity="0.6" aria-hidden="true">
              <path d="M52 0h88v44c-9 14-27 12-33-2-5-11-19-13-26-4-8 10-23 9-29-1z" />
            </svg>
            <span class="feat-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="#191922"/></svg>
            </span>
            <h4>Capai <span class="feat-script">Tujuanmu</span></h4>
            <p>Dibimbing sampai siap masuk SMA/SMK favorit dan meraih prestasi.</p>
          </li>
        </ul>
      </section>`;

export const kehidupan = `<section class="life" id="kehidupan" aria-label="Kehidupan siswa di Nava Cendekia School">
        <div class="life-top">
          <div>
            <p class="life-kicker">Life at Cendekia</p>
            <h2>Life at Nava Cendekia School</h2>
            <p class="life-drag-hint">Tarik untuk menggeser, klik kartu untuk melihat programnya.</p>
          </div>
          <div class="life-nav">
            <button class="nav-arrow" id="lifePrev" type="button" aria-label="Program sebelumnya" disabled>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M19 12H5M11 18l-6-6 6-6" />
              </svg>
              Sebelumnya
            </button>
            <button class="nav-arrow" id="lifeNext" type="button" aria-label="Program berikutnya">
              Berikutnya
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>

        <div class="life-track" id="lifeTrack" aria-label="Program kehidupan siswa, geser untuk melihat lainnya">
          <article class="life-card" id="life-extracurricular">
            <div class="life-card-text">
              <p class="life-statement">
                Belasan klub dan ekskul untuk menyalurkan minat di luar jam
                pelajaran — dari pramuka, robotik, dan jurnalistik sampai klub
                sains dan bahasa.
              </p>
              <div class="life-card-foot">
                <h3>Extracurricular Activities</h3>
                <p class="life-card-sub">Pramuka · Robotik · Jurnalistik · Klub Sains</p>
              </div>
            </div>
            <div class="life-card-photo">
              <img src="/assets/life-pramuka.jpg" alt="Siswa Nava Cendekia School berkegiatan pramuka di luar ruangan" />
            </div>
            <a class="life-card-link" href="/life/extracurricular" aria-label="Lihat Extracurricular Activities"><span class="life-bubble">Lihat Extracurricular Activities <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg></span></a>
          </article>

          <article class="life-card" id="life-sports-programme">
            <div class="life-card-text">
              <p class="life-statement">
                Pembinaan olahraga terjadwal dengan pelatih khusus. Tim sekolah
                rutin bertanding dan berlomba mewakili Cendekia di tingkat kota
                dan provinsi.
              </p>
              <div class="life-card-foot">
                <h3>Sport Programme</h3>
                <p class="life-card-sub">Futsal · Basket · Renang · Atletik</p>
              </div>
            </div>
            <div class="life-card-photo">
              <img src="/assets/life-olahraga.jpg" alt="Siswa Nava Cendekia School berolahraga di lapangan sekolah" />
            </div>
            <a class="life-card-link" href="/life/sports-programme" aria-label="Lihat Sport Programme"><span class="life-bubble">Lihat Sport Programme <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg></span></a>
          </article>

          <article class="life-card" id="life-arts-programme">
            <div class="life-card-text">
              <p class="life-statement">
                Ruang berekspresi lewat musik, tari, teater, dan seni rupa.
                Karya dan penampilan siswa dipentaskan di acara sekolah setiap
                semester.
              </p>
              <div class="life-card-foot">
                <h3>Arts Programme</h3>
                <p class="life-card-sub">Musik · Tari · Teater · Seni Rupa</p>
              </div>
            </div>
            <div class="life-card-photo">
              <img src="/assets/life-musik.jpg" alt="Siswa Nava Cendekia School bermain musik bersama di sekolah" />
            </div>
            <a class="life-card-link" href="/life/arts-programme" aria-label="Lihat Arts Programme"><span class="life-bubble">Lihat Arts Programme <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg></span></a>
          </article>

          <article class="life-card" id="life-house-system">
            <div class="life-card-text">
              <p class="life-statement">
                Siswa asrama tinggal dalam kelompok house kecil bersama kakak
                pendamping. Sistem ini melatih kemandirian, tanggung jawab, dan
                kebersamaan sehari-hari.
              </p>
              <div class="life-card-foot">
                <h3>House System (Dormitory)</h3>
                <p class="life-card-sub">Asrama · Pendamping House · Kemandirian</p>
              </div>
            </div>
            <div class="life-card-photo">
              <img src="/assets/kelas-grup.jpg" alt="Siswa-siswi Nava Cendekia School berfoto bersama di halaman sekolah" />
            </div>
            <a class="life-card-link" href="/life/house-system" aria-label="Lihat House System (Dormitory)"><span class="life-bubble">Lihat House System (Dormitory) <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg></span></a>
          </article>

          <article class="life-card" id="life-alumni">
            <div class="life-card-text">
              <p class="life-statement">
                Jaringan alumni Cendekia tetap terhubung setelah lulus —
                berbagi pengalaman SMA/SMK, info lomba, beasiswa, dan mentoring
                untuk adik kelas.
              </p>
              <div class="life-card-foot">
                <h3>Alumni</h3>
                <p class="life-card-sub">Mentoring · Info Beasiswa · Reuni</p>
              </div>
            </div>
            <div class="life-card-photo">
              <img src="/assets/life-siswa-1.jpg" alt="Alumni Nava Cendekia School tersenyum di lingkungan sekolah" />
            </div>
            <a class="life-card-link" href="/life/alumni" aria-label="Lihat Alumni"><span class="life-bubble">Lihat Alumni <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg></span></a>
          </article>

          <article class="life-card" id="life-community">
            <div class="life-card-text">
              <p class="life-statement">
                Belajar tidak berhenti di gerbang sekolah. Siswa terlibat dalam
                bakti sosial dan kegiatan bersama warga sekitar untuk menumbuhkan
                kepedulian.
              </p>
              <div class="life-card-foot">
                <h3>Community</h3>
                <p class="life-card-sub">Bakti Sosial · Lingkungan · Relawan</p>
              </div>
            </div>
            <div class="life-card-photo">
              <img src="/assets/life-siswi-1.jpg" alt="Siswi Nava Cendekia School mengikuti kegiatan bersama komunitas sekolah" />
            </div>
            <a class="life-card-link" href="/life/community" aria-label="Lihat Community"><span class="life-bubble">Lihat Community <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg></span></a>
          </article>

          <article class="life-card" id="life-careers">
            <div class="life-card-text">
              <p class="life-statement">
                Bimbingan karier sejak kelas 8: pengenalan minat dan bakat,
                kunjungan industri, dan arahan memilih jurusan SMA/SMK yang
                sesuai.
              </p>
              <div class="life-card-foot">
                <h3>Careers</h3>
                <p class="life-card-sub">Bimbingan Karier · Kunjungan Industri · Tes Minat Bakat</p>
              </div>
            </div>
            <div class="life-card-photo">
              <img src="/assets/life-digital.jpg" alt="Siswa Nava Cendekia School belajar di kelas digital dengan laptop" />
            </div>
            <a class="life-card-link" href="/life/careers" aria-label="Lihat Careers"><span class="life-bubble">Lihat Careers <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg></span></a>
          </article>
        </div>
      </section>`;

export const lifeDetail = `<div class="life-detail" id="lifeDetail" hidden aria-labelledby="lifeDetailTitle">
        <div class="life-detail-inner">
          <div class="life-detail-grid">
            <div class="life-detail-copy">
              <p class="life-detail-kicker">Life at Nava Cendekia School</p>
              <h2 id="lifeDetailTitle" tabindex="-1"></h2>
              <p class="life-detail-desc" id="lifeDetailDesc"></p>
              <ul class="life-detail-chips" id="lifeDetailChips"></ul>
              <a class="life-detail-next" id="lifeDetailNext" href="/#kehidupan">
                <span>
                  <small>Program berikutnya</small>
                  <b id="lifeDetailNextTitle"></b>
                </span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </a>
            </div>
            <figure class="life-detail-photo">
              <img id="lifeDetailImg" src="/assets/life-pramuka.jpg" alt="" />
            </figure>
          </div>

          <div class="life-program-cards" id="lifeProgramCards" hidden>
            <div class="life-program-group" data-program="extracurricular" hidden>
              <div class="life-program-head">
                <h3><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg> Ekstrakurikuler yang bisa dipilih</h3>
                <p>Pilih kegiatan sesuai minat, lalu tekuni bersama teman dan pembina setiap minggunya.</p>
              </div>
              <div class="life-program-grid">
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4L2.8 20h18.4z"/><path d="M12 12.5L8.6 20h6.8z"/></svg></span>
                  <h4>Pramuka</h4>
                  <p>Latihan baris-berbaris, tali-temali, dan kegiatan alam untuk melatih kemandirian serta kerja sama regu.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3"/><circle cx="12" cy="3" r="1" fill="#191922"/><rect x="5" y="7" width="14" height="11" rx="2.5"/><circle cx="9.2" cy="12" r="1" fill="#191922"/><circle cx="14.8" cy="12" r="1" fill="#191922"/><path d="M9.5 15.5h5M3 12v3M21 12v3"/></svg></span>
                  <h4>Robotik</h4>
                  <p>Merakit dan memprogram robot sederhana, lalu mengujinya lewat tantangan dan lomba antarsekolah.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h13v14H6a2 2 0 0 1-2-2z"/><path d="M17 8h2.5A1.5 1.5 0 0 1 21 9.5V17a2 2 0 0 1-2 2"/><path d="M7 9h7M7 12.5h7M7 16h4.5"/></svg></span>
                  <h4>Jurnalistik</h4>
                  <p>Belajar menulis berita, mewawancarai narasumber, dan menerbitkan majalah serta konten sekolah.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3h4M10.5 3v5.2L5.8 18a2 2 0 0 0 1.8 3h8.8a2 2 0 0 0 1.8-3l-4.7-9.8V3"/><path d="M8 15h8"/></svg></span>
                  <h4>Klub Sains</h4>
                  <p>Eksperimen seru dan proyek penelitian kecil untuk siswa yang suka bertanya kenapa dan bagaimana.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 7L4 12l4.5 5M15.5 7L20 12l-4.5 5M13.5 4.5l-3 15"/></svg></span>
                  <h4>Coding</h4>
                  <p>Membuat game, animasi, dan aplikasi sederhana sambil belajar berpikir runtut memecahkan masalah.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-8 8H4l2.2-2.9A8 8 0 1 1 21 12z"/><path d="M8.5 10.5h7M8.5 14h4.5"/></svg></span>
                  <h4>English Club</h4>
                  <p>Latihan berbicara, debat, dan storytelling bahasa Inggris dengan suasana santai dan percaya diri.</p>
                </article>
              </div>
            </div>

            <div class="life-program-group" data-program="arts-programme" hidden>
              <div class="life-program-head">
                <h3><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg> Program seni yang bisa dipilih</h3>
                <p>Asah bakat seni dan tampilkan karya serta penampilanmu di acara sekolah setiap semester.</p>
              </div>
              <div class="life-program-grid">
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg></span>
                  <h4>Paduan Suara</h4>
                  <p>Berlatih vokal dan harmoni bersama, lalu tampil membawakan lagu di upacara dan pentas sekolah.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="9" rx="8" ry="3"/><path d="M4 9v7c0 1.7 3.6 3 8 3s8-1.3 8-3V9"/><path d="M6 3.5L10 7M18 3.5L14 7"/></svg></span>
                  <h4>Band</h4>
                  <p>Bermain gitar, drum, keyboard, dan alat musik lain dalam satu band yang kompak dan seru.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 1.6-2.2-.3-1 .5-1.8 1.7-1.8H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10z"/><circle cx="7.5" cy="10" r="1.1" fill="#191922"/><circle cx="12" cy="7.5" r="1.1" fill="#191922"/><circle cx="16.5" cy="10" r="1.1" fill="#191922"/></svg></span>
                  <h4>Lukis</h4>
                  <p>Belajar menggambar dan melukis di kanvas dengan cat air, akrilik, dan berbagai teknik warna.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="4.5" r="1.8"/><path d="M13 8l-3.5 3L6 9.5M13 8l2.5 3 3.5 1M9.5 11L8 16l-3 4M9.5 11l3.5 3.5 1 5.5"/></svg></span>
                  <h4>Tari</h4>
                  <p>Menari tari tradisional dan modern, melatih kelenturan, ritme, dan keberanian tampil di panggung.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v3H4z"/><path d="M5 8l1.5 12h11L19 8"/><path d="M8 5l2.5 3M13 5l2.5 3M18 5l-1 3"/></svg></span>
                  <h4>Teater</h4>
                  <p>Berlatih akting, olah vokal, dan pementasan drama dari naskah pendek sampai pertunjukan sekolah.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="4.5"/><path d="M13 20l4.5-8L22 20z"/><rect x="3" y="15.5" width="7" height="5.5" rx="1"/></svg></span>
                  <h4>Seni Rupa</h4>
                  <p>Berkarya lewat kriya, kolase, dan kerajinan tangan yang dipamerkan di galeri karya siswa.</p>
                </article>
              </div>
            </div>

            <div class="life-program-group" data-program="sports-programme" hidden>
              <div class="life-program-head">
                <h3><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg> Cabang olahraga yang bisa dipilih</h3>
                <p>Latihan terjadwal bersama pelatih, dari pemula sampai siap membela tim sekolah di pertandingan.</p>
              </div>
              <div class="life-program-grid">
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3c3 3 3 15 0 18M3.5 8.5c5 2.5 12 2.5 17 0M5 18c4.5-3.5 9.5-3.5 14 0"/></svg></span>
                  <h4>Voli</h4>
                  <p>Latihan servis, passing, dan smash sambil belajar membaca permainan dan kompak satu tim.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8l3.2 2.3-1.2 3.7h-4L8.8 10.3z"/><path d="M12 3v5M20.5 8l-5.3 2.3M17.5 19.5L14 14M6.5 19.5L10 14M3.5 8l5.3 2.3"/></svg></span>
                  <h4>Sepak Bola</h4>
                  <p>Pembinaan teknik dasar, strategi, dan pertandingan persahabatan di lapangan sekolah.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M4 9c5 2 11 2 16 0M4 15c5-2 11-2 16 0M12 3v18"/></svg></span>
                  <h4>Futsal</h4>
                  <p>Permainan cepat di lapangan indoor untuk melatih kontrol bola, kelincahan, dan kerja sama.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.5 5c3.5 3.5 3.5 10.5 0 14M18.5 5c-3.5 3.5-3.5 10.5 0 14"/></svg></span>
                  <h4>Basket</h4>
                  <p>Latihan dribel, shooting, dan defense bersama pelatih untuk tim putra dan putri sekolah.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="16.5" cy="6" r="2.2"/><path d="M3 13.5c3.5-3.5 8-4 12-1.5l4-2.5"/><path d="M2.5 18c2.5-2 5-2 7.5 0s5 2 7.5 0 5-2 7.5 0"/></svg></span>
                  <h4>Renang</h4>
                  <p>Belajar gaya bebas, dada, dan punggung dengan pendampingan pelatih di kolam renang.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="15" cy="4.5" r="1.8"/><path d="M13.5 8L10 11l-4 .5M13.5 8l3 2.5 3.5.5M10 11l1.5 4.5L8 20M11.5 15.5l4 2 1 4"/></svg></span>
                  <h4>Atletik</h4>
                  <p>Lari, lompat jauh, dan lempar untuk membangun kecepatan, kekuatan, dan daya tahan tubuh.</p>
                </article>
              </div>
            </div>
          </div>
        </div>
      </div>`;

export const pageProfil = `<section class="about-page" id="pageProfil" data-about-page="profil-sekolah" data-about-title="Profil Sekolah" hidden aria-labelledby="apTitleProfil">
        <div class="ap-inner">
        <div class="ap-profile-grid ap-rise" style="--d:.06s">
          <div>
            <div class="ap-head">
              <p class="ap-kicker">Tentang · Nava Cendekia School</p>
              <h2 class="ap-title" id="apTitleProfil" tabindex="-1">Kenalan dengan <span class="accent">Nava Cendekia</span> <span class="ap-script">School</span></h2>
            </div>
            <div class="ap-profile-copy">
              <p><b>Nava Cendekia School</b> mendampingi setiap siswa dengan pembelajaran yang menumbuhkan rasa ingin tahu. Materi disampaikan lewat kegiatan yang aktif — bertanya, mencoba, dan berkarya — bukan sekadar menghafal.</p>
              <p>Jalur belajar disesuaikan dengan minat tiap siswa, dari sains, bahasa, sampai seni. Nilai dan kehadiran terpantau rapi, sehingga orang tua ikut tahu perkembangan anaknya dari waktu ke waktu.</p>
              <p>Di luar kelas, belasan klub, program olahraga dan seni, sampai kegiatan bersama komunitas membuat siswa betah belajar, tumbuh, dan berprestasi di sini.</p>
              <ul class="ap-chips">
                <li>Kindergarten–Junior High</li>
                <li>Belajar sesuai minat</li>
                <li>Guru berpengalaman</li>
                <li>House System</li>
              </ul>
            </div>
          </div>
          <div class="ap-photo-stack">
            <figure class="ap-photo-main">
              <img src="/assets/kelas-grup.jpg" alt="Siswa-siswi Nava Cendekia School berfoto bersama guru di halaman sekolah" />
            </figure>
            <figure class="ap-photo-small">
              <img src="/assets/guru-kelas.jpg" alt="Guru Nava Cendekia School tersenyum di depan kelas saat mengajar" loading="lazy" />
            </figure>
          </div>
        </div>

        <div class="ap-stats ap-rise" style="--d:.16s">
          <div class="ap-stat"><b>1,2K+</b><small>Siswa aktif</small></div>
          <div class="ap-stat"><b>85</b><small>Guru &amp; staf</small></div>
          <div class="ap-stat"><b>3</b><small>Jenjang pendidikan</small></div>
          <div class="ap-stat"><b>7</b><small>Program Life at Nava</small></div>
        </div>

        <h3 class="ap-h3"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg> Jenjang di Cendekia</h3>
        <div class="ap-cards-3">
          <article class="ap-jenjang">
            <span class="ap-jenjang-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="13" width="8" height="7.5" rx="1.5"/><rect x="12.5" y="13" width="8" height="7.5" rx="1.5"/><path d="M12 3.8l4.6 7.2H7.4z"/></svg></span>
            <h4>Kindergarten</h4>
            <p>Awal belajar yang menyenangkan. Anak bermain, bercerita, dan berani mencoba hal baru sambil membangun kebiasaan baik.</p>
          </article>
          <article class="ap-jenjang">
            <span class="ap-jenjang-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.2C10.2 4.8 7.8 4.2 4 4.2v13.6c3.8 0 6.2.6 8 2 1.8-1.4 4.2-2 8-2V4.2c-3.8 0-6.2.6-8 2z"/><path d="M12 6.2v13.6"/></svg></span>
            <h4>Primary School</h4>
            <p>Fondasi kuat sejak dini: literasi, numerasi, dan rasa ingin tahu diasah lewat proyek dan kegiatan yang seru.</p>
          </article>
          <article class="ap-jenjang">
            <span class="ap-jenjang-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 9L12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11.3V16c0 1.6 2.5 3 5.5 3s5.5-1.4 5.5-3v-4.7"/><path d="M21.5 9v5"/></svg></span>
            <h4>Junior High School</h4>
            <p>Kelas 7–9 yang menyiapkan siswa masuk SMA/SMK favorit, lengkap dengan bimbingan karier sejak kelas 8.</p>
          </article>
        </div>

        <h3 class="ap-h3"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg> Ruang belajar kami</h3>
        <div class="ap-fasilitas">
          <figure>
            <img src="/assets/life-sains.jpg" alt="Siswa Nava Cendekia School melakukan percobaan di laboratorium sains" loading="lazy" />
            <figcaption><b>Laboratorium Sains</b><span>Tempat bereksperimen dan mengasah rasa ingin tahu.</span></figcaption>
          </figure>
          <figure>
            <img src="/assets/life-digital.jpg" alt="Siswa Nava Cendekia School belajar di kelas digital dengan laptop" loading="lazy" />
            <figcaption><b>Kelas Digital</b><span>Belajar dengan teknologi, materi bisa diulang kapan saja.</span></figcaption>
          </figure>
          <figure>
            <img src="/assets/life-olahraga.jpg" alt="Siswa Nava Cendekia School berolahraga di lapangan sekolah" loading="lazy" />
            <figcaption><b>Lapangan Olahraga</b><span>Pembinaan futsal, basket, renang, dan atletik.</span></figcaption>
          </figure>
          <figure>
            <img src="/assets/life-musik.jpg" alt="Siswa Nava Cendekia School bermain musik bersama di sekolah" loading="lazy" />
            <figcaption><b>Ruang Seni &amp; Musik</b><span>Ruang berekspresi lewat musik, tari, teater, dan seni rupa.</span></figcaption>
          </figure>
        </div>

        <div class="ap-cta">
          <div>
            <h3>SPMB 2026/2027 sudah dibuka</h3>
            <p>Tanya soal program, biaya, atau jadwal kunjungan sekolah — tim kami siap membantu dari awal sampai selesai.</p>
          </div>
          <a class="ap-cta-btn" href="/admissions/enquire">Hubungi Tim SPMB <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg></a>
        </div>
        <a class="ap-next" href="/tentang/visi-misi">
          <span><small>Halaman berikutnya</small><b>Visi Misi</b></span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </a>
        </div>
      </section>`;

export const pageVisi = `<section class="about-page" id="pageVisi" data-about-page="visi-misi" data-about-title="Visi Misi" hidden aria-labelledby="apTitleVisi">
        <div class="ap-inner">
        <div class="ap-head ap-rise" style="--d:.06s">
          <p class="ap-kicker">Tentang · Visi Misi</p>
          <h2 class="ap-title" id="apTitleVisi" tabindex="-1">Arah dan <span class="accent">tujuan</span> <span class="ap-script">kami</span></h2>
          <p class="ap-lead">Visi dan misi yang jadi pegangan guru, siswa, dan orang tua dalam setiap kegiatan belajar di Nava Cendekia School.</p>
        </div>
        <div class="ap-visi ap-rise" style="--d:.12s">
          <span class="ap-visi-spark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg></span>
          <p class="ap-visi-label">Visi Kami</p>
          <blockquote>Menjadi sekolah tempat setiap anak berani <span class="ap-script">penasaran</span>, tumbuh percaya diri, dan berprestasi dengan karakternya sendiri.</blockquote>
        </div>

        <h3 class="ap-h3"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg> Misi kami</h3>
        <div class="ap-misi">
          <article class="ap-misi-card"><span class="ap-misi-num" aria-hidden="true">1</span><div><h4>Belajar sesuai minat</h4><p>Jalur belajar disesuaikan dengan minat tiap siswa — dari sains, bahasa, sampai seni — supaya anak semangat mendalami yang ia suka.</p></div></article><article class="ap-misi-card"><span class="ap-misi-num" aria-hidden="true">2</span><div><h4>Didampingi guru yang sabar</h4><p>Guru berpengalaman mendampingi di setiap kelas, membuat siswa berani bertanya, mencoba, dan ikut lomba.</p></div></article><article class="ap-misi-card"><span class="ap-misi-num" aria-hidden="true">3</span><div><h4>Perkembangan terpantau</h4><p>Nilai dan kehadiran terpantau rapi. Orang tua ikut tahu kemajuan anaknya dan bisa mendampingi dari rumah.</p></div></article><article class="ap-misi-card"><span class="ap-misi-num" aria-hidden="true">4</span><div><h4>Karakter dan kepedulian</h4><p>Lewat service learning, bakti sosial, dan kegiatan komunitas, siswa belajar peduli pada lingkungan dan sesama.</p></div></article><article class="ap-misi-card"><span class="ap-misi-num" aria-hidden="true">5</span><div><h4>Siap ke jenjang berikutnya</h4><p>Bimbingan karier, pengenalan minat bakat, dan arahan memilih jurusan membuat siswa siap masuk SMA/SMK favorit dan meraih prestasi.</p></div></article>
        </div>

        <h3 class="ap-h3"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg> Nilai yang kami pegang</h3>
        <div class="ap-nilai">
          <article class="ap-nilai-card">
            <span class="ap-script">Belajar</span>
            <p>Rasa ingin tahu dijaga tetap menyala. Bertanya dan mencoba adalah bagian dari belajar, bukan kesalahan.</p>
          </article>
          <article class="ap-nilai-card">
            <span class="ap-script">Tumbuh</span>
            <p>Setiap anak bertumbuh dengan ritmenya sendiri, didampingi guru dan orang tua yang saling terhubung.</p>
          </article>
          <article class="ap-nilai-card">
            <span class="ap-script">Berprestasi</span>
            <p>Prestasi diraih dengan karakter: jujur, peduli, dan berani tampil membawa nama baik sekolah.</p>
          </article>
        </div>
        <a class="ap-next" href="/tentang/sejarah">
          <span><small>Halaman berikutnya</small><b>Sejarah</b></span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </a>
        </div>
      </section>`;

export const pageSejarah = `<section class="about-page" id="pageSejarah" data-about-page="sejarah" data-about-title="Sejarah" hidden aria-labelledby="apTitleSejarah">
        <div class="ap-inner">
        <div class="ap-head ap-rise" style="--d:.06s">
          <p class="ap-kicker">Tentang · Sejarah</p>
          <h2 class="ap-title" id="apTitleSejarah" tabindex="-1">Perjalanan <span class="accent">Cendekia</span> sejak <span class="ap-script">awal</span></h2>
          <p class="ap-lead">Dari kelas kecil yang penuh rasa penasaran sampai sekolah Kindergarten–Junior High School seperti hari ini.</p>
        </div>
        <div class="ap-timeline ap-rise" style="--d:.12s">
          <div class="ap-tl-item"><span class="ap-tl-dot" aria-hidden="true"></span>
            <article class="ap-tl-card">
              <span class="ap-tl-year">2012</span>
              <h4>Langkah pertama</h4>
              <p>Nava Cendekia School berdiri dengan kelas Kindergarten dan Primary School, berangkat dari keyakinan sederhana: anak belajar paling baik saat ia penasaran dan merasa senang.</p>
              <figure><img src="/assets/siswa-tertawa.jpg" alt="Dua siswa Nava Cendekia School tertawa bersama di koridor sekolah" loading="lazy" /></figure>
            </article>
          </div><div class="ap-tl-item"><span class="ap-tl-dot" aria-hidden="true"></span>
            <article class="ap-tl-card">
              <span class="ap-tl-year">2015</span>
              <h4>Junior High School dibuka</h4>
              <p>Jenjang kelas 7–9 resmi dibuka supaya siswa bisa bertumbuh dalam satu lingkungan yang sama, dari awal masuk sampai siap ke SMA/SMK.</p>
              <figure><img src="/assets/life-kelas.jpg" alt="Siswi Nava Cendekia School tersenyum dan memberi tanda damai di kelas" loading="lazy" /></figure>
            </article>
          </div><div class="ap-tl-item"><span class="ap-tl-dot" aria-hidden="true"></span>
            <article class="ap-tl-card">
              <span class="ap-tl-year">2018</span>
              <h4>Lab sains &amp; kelas digital</h4>
              <p>Laboratorium sains dan kelas digital hadir. Siswa mulai bereksperimen langsung dan mengulang materi lewat rekaman kelas.</p>
              <figure><img src="/assets/life-sains.jpg" alt="Siswa Nava Cendekia School melakukan percobaan di laboratorium sains" loading="lazy" /></figure>
            </article>
          </div><div class="ap-tl-item"><span class="ap-tl-dot" aria-hidden="true"></span>
            <article class="ap-tl-card">
              <span class="ap-tl-year">2022</span>
              <h4>House System &amp; komunitas</h4>
              <p>Sistem house untuk siswa asrama dan program kegiatan bersama warga sekitar memperkuat kemandirian, tanggung jawab, dan kepedulian.</p>
              <figure><img src="/assets/kelas-grup.jpg" alt="Siswa-siswi Nava Cendekia School berfoto bersama guru di halaman sekolah" loading="lazy" /></figure>
            </article>
          </div><div class="ap-tl-item"><span class="ap-tl-dot" aria-hidden="true"></span>
            <article class="ap-tl-card">
              <span class="ap-tl-year">2026</span>
              <h4>Hari ini di Cendekia</h4>
              <p>Kini 1,2K+ siswa aktif belajar bersama 85 guru dan staf. SPMB 2026/2027 dibuka untuk keluarga baru yang ingin bergabung.</p>
              <figure><img src="/assets/siswi-portrait.jpg" alt="Siswi Nava Cendekia School tersenyum sambil memberi dua jempol" loading="lazy" /></figure>
            </article>
          </div>
        </div>
        <a class="ap-next" href="/tentang/guru-staff">
          <span><small>Halaman berikutnya</small><b>Guru &amp; Staff</b></span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </a>
        </div>
      </section>`;

export const pageGuru = `<section class="about-page" id="pageGuru" data-about-page="guru-staff" data-about-title="Guru &amp; Staff" hidden aria-labelledby="apTitleGuru">
        <div class="ap-inner">
        <div class="ap-head ap-rise" style="--d:.06s">
          <p class="ap-kicker">Tentang · Guru &amp; Staff</p>
          <h2 class="ap-title" id="apTitleGuru" tabindex="-1">Orang-orang di balik <span class="accent">kelas</span> <span class="ap-script">kita</span></h2>
          <p class="ap-lead">85 guru dan staf mendampingi siswa belajar, tumbuh, dan berprestasi — dengan sabar, seru, dan penuh perhatian.</p>
        </div>
        <div class="ap-principal ap-rise" style="--d:.12s">
          <figure>
            <img src="/assets/guru-kelas.jpg" alt="Kepala Sekolah Nava Cendekia School tersenyum di depan kelas" />
          </figure>
          <div>
            <p class="ap-principal-role">Kepala Sekolah</p>
            <h3>Ratna Wijayanti, M.Pd.</h3>
            <blockquote>“Setiap anak datang dengan rasa penasarannya sendiri. Tugas kami menjaga rasa penasaran itu tetap menyala, sambil mendampingi mereka tumbuh jadi pribadi yang percaya diri dan berkarakter.”</blockquote>
            <span class="ap-principal-sign">— Ratna Wijayanti</span>
          </div>
        </div>

        <div class="ap-filter" role="group" aria-label="Saring guru dan staff">
          <button type="button" data-filter="semua" aria-pressed="true">Semua</button>
          <button type="button" data-filter="guru" aria-pressed="false">Guru</button>
          <button type="button" data-filter="staff" aria-pressed="false">Staff</button>
        </div>

        <div class="ap-people" id="apPeople">
          <article class="ap-person" data-group="guru">
            <span class="ap-mono" aria-hidden="true">BS</span>
            <h4>Budi Santoso, S.Pd.</h4>
            <p>Guru Matematika</p>
            <span class="ap-person-tag">Guru</span>
          </article><article class="ap-person" data-group="guru">
            <span class="ap-mono" aria-hidden="true">SR</span>
            <h4>Sari Rahmawati, S.Pd.</h4>
            <p>Guru Bahasa Inggris</p>
            <span class="ap-person-tag">Guru</span>
          </article><article class="ap-person" data-group="guru">
            <span class="ap-mono" aria-hidden="true">AP</span>
            <h4>Andi Pratama, S.Si.</h4>
            <p>Guru Sains</p>
            <span class="ap-person-tag">Guru</span>
          </article><article class="ap-person" data-group="guru">
            <span class="ap-mono" aria-hidden="true">DL</span>
            <h4>Dewi Lestari, S.Pd.</h4>
            <p>Guru Bahasa Indonesia</p>
            <span class="ap-person-tag">Guru</span>
          </article><article class="ap-person" data-group="guru">
            <span class="ap-mono" aria-hidden="true">RA</span>
            <h4>Rina Amelia, S.Sn.</h4>
            <p>Guru Seni &amp; Musik</p>
            <span class="ap-person-tag">Guru</span>
          </article><article class="ap-person" data-group="guru">
            <span class="ap-mono" aria-hidden="true">FN</span>
            <h4>Fajar Nugroho, S.Pd.</h4>
            <p>Guru Olahraga</p>
            <span class="ap-person-tag">Guru</span>
          </article><article class="ap-person" data-group="staff">
            <span class="ap-mono" aria-hidden="true">MK</span>
            <h4>Maya Kusuma, S.E.</h4>
            <p>Tata Usaha &amp; Administrasi</p>
            <span class="ap-person-tag">Staff</span>
          </article><article class="ap-person" data-group="staff">
            <span class="ap-mono" aria-hidden="true">DP</span>
            <h4>Dimas Prasetyo, S.Psi.</h4>
            <p>Konselor Siswa</p>
            <span class="ap-person-tag">Staff</span>
          </article><article class="ap-person" data-group="staff">
            <span class="ap-mono" aria-hidden="true">PA</span>
            <h4>Putri Ayu, S.IP.</h4>
            <p>Pustakawan</p>
            <span class="ap-person-tag">Staff</span>
          </article><article class="ap-person" data-group="staff">
            <span class="ap-mono" aria-hidden="true">RR</span>
            <h4>Rizky Ramadhan, S.Kom.</h4>
            <p>IT &amp; Media Pembelajaran</p>
            <span class="ap-person-tag">Staff</span>
          </article>
        </div>
        <p class="ap-people-note">Dan masih banyak lagi — total 85 guru &amp; staf yang setiap hari menyambut siswa di gerbang sekolah.</p>
        <a class="ap-next" href="/tentang/profil-sekolah">
          <span><small>Halaman berikutnya</small><b>Profil Sekolah</b></span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </a>
        </div>
      </section>`;

export const menuPage = `<section class="about-page" id="menuPage" hidden aria-labelledby="menuPageTitle">
        <div class="ap-inner">
          <div class="ap-profile-grid ap-rise" style="--d:.06s">
            <div>
              <div class="ap-head">
                <p class="ap-kicker" id="menuPageKicker"></p>
                <h2 class="ap-title" id="menuPageTitle" tabindex="-1"></h2>
                <p class="ap-lead" id="menuPageLead"></p>
              </div>
              <div class="ap-profile-copy" id="menuPageCopy"></div>
            </div>
            <figure class="ap-photo-main mp-photo">
              <img id="menuPageImg" src="/assets/kelas-grup.jpg" alt="" />
            </figure>
          </div>
          <div class="ap-cta">
            <div>
              <h3>Siap kenalan dengan Nava Cendekia School?</h3>
              <p>SPMB 2026/2027 sudah dibuka. Tanya soal program, biaya, atau jadwal kunjungan — tim kami siap membantu.</p>
            </div>
            <a class="ap-cta-btn" href="/admissions/enquire">Hubungi Tim SPMB
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
            </a>
          </div>
          <a class="ap-next" id="menuPageNext" href="/contact">
            <span><small>Halaman berikutnya</small><b id="menuPageNextTitle"></b></span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>
        </div>
      </section>`;

export const pageContact = `<section class="about-page" id="pageContact" hidden aria-labelledby="cpTitle">
        <div class="ap-inner">
          <div class="ap-head ap-rise">
            <p class="ap-kicker">Contact · Nava Cendekia School</p>
            <h2 class="ap-title" id="cpTitle" tabindex="-1">Hubungi <span class="accent">kami</span> <span class="ap-script">ya!</span></h2>
            <p class="ap-lead">Nomor telepon, WhatsApp, email, dan alamat sekolah — semua kontak umum Nava Cendekia School ada di halaman ini.</p>
          </div>
          <div class="cp-grid ap-rise" style="--d:.12s">
            <div class="contact-faces">
              <figure class="contact-face">
                <img src="/assets/life-siswi-1.jpg" alt="Siswi Nava Cendekia School tersenyum" loading="lazy" />
              </figure>
              <figure class="contact-face">
                <img src="/assets/life-siswa-1.jpg" alt="Siswa Nava Cendekia School tersenyum" loading="lazy" />
              </figure>
              <figure class="contact-face">
                <img src="/assets/life-siswi-3.jpg" alt="Siswi Nava Cendekia School di lingkungan sekolah" loading="lazy" />
              </figure>
              <figure class="contact-face">
                <img src="/assets/siswi-portrait.jpg" alt="Siswi Nava Cendekia School memberi dua jempol" loading="lazy" />
              </figure>
              <span class="contact-spark" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg>
              </span>
            </div>
            <div class="cp-list">
              <a class="cp-card" href="tel:+622155501234">
                <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg></span>
                <span><span class="cp-label">Telepon Sekolah</span><b>(021) 5550 1234</b><small>Senin–Jumat, 07.00–16.00 WIB</small></span>
                <svg class="cp-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
              </a>
              <a class="cp-card" href="https://wa.me/6281255501234" target="_blank" rel="noopener">
                <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5z"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01"/></svg></span>
                <span><span class="cp-label">WhatsApp</span><b>+62 812-5550-1234</b><small>Chat untuk pertanyaan umum seputar sekolah</small></span>
                <svg class="cp-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
              </a>
              <a class="cp-card" href="mailto:halo@navacendekia.sch.id">
                <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/></svg></span>
                <span><span class="cp-label">Email</span><b>halo@navacendekia.sch.id</b><small>Dibalas pada jam operasional sekolah</small></span>
                <svg class="cp-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
              </a>
              <a class="cp-card" href="https://www.google.com/maps/search/?api=1&amp;query=Nava%20Cendekia%20School%2C%20Jl.%20Cendekia%20Raya%20No.%2012%2C%20Jakarta%20Selatan%2C%20Indonesia" target="_blank" rel="noopener">
                <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.8"/></svg></span>
                <span><span class="cp-label">Alamat</span><b>Jl. Cendekia Raya No. 12, Jakarta Selatan</b><small>Ketuk untuk membuka di Google Maps</small></span>
                <svg class="cp-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
              </a>
              <div class="cp-card">
                <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg></span>
                <span><span class="cp-label">Jam Operasional</span><b>Senin–Jumat 07.00–16.00 WIB</b><small>Sabtu 08.00–12.00 WIB · Minggu &amp; hari libur tutup</small></span>
              </div>
            </div>
          </div>
          <div class="cp-map ap-rise" style="--d:.2s">
            <div class="cp-map-copy">
              <span class="cp-label">Lokasi Sekolah</span>
              <h3>Nava Cendekia School</h3>
              <p>Jl. Cendekia Raya No. 12, Jakarta Selatan. Buka lokasinya di Google Maps, atau langsung minta petunjuk arah dari tempat Anda.</p>
              <div class="cp-map-actions">
                <a class="cp-map-btn" href="https://www.google.com/maps/search/?api=1&amp;query=Nava%20Cendekia%20School%2C%20Jl.%20Cendekia%20Raya%20No.%2012%2C%20Jakarta%20Selatan%2C%20Indonesia" target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.8"/></svg>
                  Buka di Google Maps
                </a>
                <a class="cp-map-btn is-ghost" href="https://www.google.com/maps/dir/?api=1&amp;destination=Nava%20Cendekia%20School%2C%20Jl.%20Cendekia%20Raya%20No.%2012%2C%20Jakarta%20Selatan%2C%20Indonesia" target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19c6 0 4-6 8-8"/><path d="M13 5.5 18.5 11 13 16.5"/><circle cx="5" cy="19" r="1.6"/></svg>
                  Petunjuk Arah
                </a>
              </div>
            </div>
            <figure class="cp-map-photo">
              <img src="/assets/kelas-grup.jpg" alt="Siswa-siswi Nava Cendekia School berfoto bersama guru di halaman sekolah" loading="lazy" />
              <figcaption class="cp-map-pin">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.8"/></svg>
                Jl. Cendekia Raya No. 12
              </figcaption>
            </figure>
          </div>
        </div>
      </section>`;

export const alumni = `<section class="alumni" id="alumni" aria-label="Testimoni alumni Nava Cendekia School">
        <div class="alumni-head">
          <p class="alumni-kicker">Testimoni Alumni</p>
          <h2>Kata Alumni <span class="accent">Cendekia</span></h2>
          <p class="alumni-sub">
            Dari ruang kelas Cendekia ke kampus impian. Cerita mereka yang
            pernah belajar, tumbuh, dan berprestasi di sini.
          </p>
        </div>

        <div class="alumni-grid">
          <article class="alumni-card">
            <div class="alumni-avatar">
              <img src="/assets/avatar-1.jpg" alt="Foto Nadia Putri Ramadhani, alumni Nava Cendekia School" />
            </div>
            <div class="alumni-stars" aria-label="Bintang 5 dari 5">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>
            </div>
            <p class="alumni-quote">
              “Di Cendekia aku berani ikut lomba dan presentasi pertama kali.
              Kebiasaan itu yang membantuku percaya diri sampai kuliah sekarang.”
            </p>
            <div class="alumni-foot">
              <p class="alumni-name">Nadia Putri R.</p>
              <p class="alumni-meta">Angkatan 2019 · Universitas Indonesia</p>
            </div>
          </article>

          <article class="alumni-card">
            <div class="alumni-avatar">
              <img src="/assets/avatar-2.jpg" alt="Foto Rizky Pratama, alumni Nava Cendekia School" />
            </div>
            <div class="alumni-stars" aria-label="Bintang 5 dari 5">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>
            </div>
            <p class="alumni-quote">
              “Klub robotik dan sains di Cendekia jadi awal minatku ke teknik.
              Guru-gurunya mendampingi sampai aku menemukan jurusan yang pas.”
            </p>
            <div class="alumni-foot">
              <p class="alumni-name">Rizky Pratama</p>
              <p class="alumni-meta">Angkatan 2020 · ITB</p>
            </div>
          </article>

          <article class="alumni-card">
            <div class="alumni-avatar">
              <img src="/assets/avatar-3.jpg" alt="Foto Aisha Zahra, alumni Nava Cendekia School" />
            </div>
            <div class="alumni-stars" aria-label="Bintang 5 dari 5">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>
            </div>
            <p class="alumni-quote">
              “Yang paling terasa itu cara belajarnya. Materi dijelaskan sampai
              paham, bukan sekadar hafal — bekal itu kepakai banget di SMA dan kuliah.”
            </p>
            <div class="alumni-foot">
              <p class="alumni-name">Aisha Zahra</p>
              <p class="alumni-meta">Angkatan 2019 · Universitas Gadjah Mada</p>
            </div>
          </article>
        </div>

        <div class="alumni-dest">
          <p class="alumni-dest-label">Alumni Cendekia melanjutkan studi ke berbagai universitas, antara lain</p>
          <div class="uni-row" aria-label="Sebaran universitas alumni Nava Cendekia School">
            <div class="uni-track">
            <div class="uni-group">
              <span class="uni">
                <img src="/assets/uni-ui.png" alt="Logo Universitas Indonesia" loading="lazy" />
              </span>
              <span class="uni">
                <img src="/assets/uni-ugm.png" alt="Logo Universitas Gadjah Mada" loading="lazy" />
              </span>
              <span class="uni">
                <img src="/assets/uni-itb.png" alt="Logo Institut Teknologi Bandung" loading="lazy" />
              </span>
              <span class="uni">
                <img src="/assets/uni-ipb.png" alt="Logo IPB University" loading="lazy" />
              </span>
              <span class="uni">
                <img src="/assets/uni-unpad.png" alt="Logo Universitas Padjadjaran" loading="lazy" />
              </span>
              <span class="uni">
                <img src="/assets/uni-unair.png" alt="Logo Universitas Airlangga" loading="lazy" />
              </span>
              <span class="uni">
                <img src="/assets/uni-its.png" alt="Logo Institut Teknologi Sepuluh Nopember" loading="lazy" />
              </span>
            </div>
            <div class="uni-group" aria-hidden="true">
              <span class="uni">
                <img src="/assets/uni-ui.png" alt="" loading="lazy" aria-hidden="true" />
              </span>
              <span class="uni">
                <img src="/assets/uni-ugm.png" alt="" loading="lazy" aria-hidden="true" />
              </span>
              <span class="uni">
                <img src="/assets/uni-itb.png" alt="" loading="lazy" aria-hidden="true" />
              </span>
              <span class="uni">
                <img src="/assets/uni-ipb.png" alt="" loading="lazy" aria-hidden="true" />
              </span>
              <span class="uni">
                <img src="/assets/uni-unpad.png" alt="" loading="lazy" aria-hidden="true" />
              </span>
              <span class="uni">
                <img src="/assets/uni-unair.png" alt="" loading="lazy" aria-hidden="true" />
              </span>
              <span class="uni">
                <img src="/assets/uni-its.png" alt="" loading="lazy" aria-hidden="true" />
              </span>
            </div>
            <div class="uni-group" aria-hidden="true">
              <span class="uni">
                <img src="/assets/uni-ui.png" alt="" loading="lazy" aria-hidden="true" />
              </span>
              <span class="uni">
                <img src="/assets/uni-ugm.png" alt="" loading="lazy" aria-hidden="true" />
              </span>
              <span class="uni">
                <img src="/assets/uni-itb.png" alt="" loading="lazy" aria-hidden="true" />
              </span>
              <span class="uni">
                <img src="/assets/uni-ipb.png" alt="" loading="lazy" aria-hidden="true" />
              </span>
              <span class="uni">
                <img src="/assets/uni-unpad.png" alt="" loading="lazy" aria-hidden="true" />
              </span>
              <span class="uni">
                <img src="/assets/uni-unair.png" alt="" loading="lazy" aria-hidden="true" />
              </span>
              <span class="uni">
                <img src="/assets/uni-its.png" alt="" loading="lazy" aria-hidden="true" />
              </span>
            </div>
            <div class="uni-group" aria-hidden="true">
              <span class="uni">
                <img src="/assets/uni-ui.png" alt="" loading="lazy" aria-hidden="true" />
              </span>
              <span class="uni">
                <img src="/assets/uni-ugm.png" alt="" loading="lazy" aria-hidden="true" />
              </span>
              <span class="uni">
                <img src="/assets/uni-itb.png" alt="" loading="lazy" aria-hidden="true" />
              </span>
              <span class="uni">
                <img src="/assets/uni-ipb.png" alt="" loading="lazy" aria-hidden="true" />
              </span>
              <span class="uni">
                <img src="/assets/uni-unpad.png" alt="" loading="lazy" aria-hidden="true" />
              </span>
              <span class="uni">
                <img src="/assets/uni-unair.png" alt="" loading="lazy" aria-hidden="true" />
              </span>
              <span class="uni">
                <img src="/assets/uni-its.png" alt="" loading="lazy" aria-hidden="true" />
              </span>
            </div>
            </div>
          </div>
        </div>
      </section>`;

export const kontak = `<section class="contact" id="kontak" aria-label="Hubungi Nava Cendekia School">
        <div class="contact-inner">
          <div class="contact-faces">
            <figure class="contact-face">
              <img src="/assets/life-siswi-1.jpg" alt="Siswi Nava Cendekia School tersenyum" loading="lazy" />
            </figure>
            <figure class="contact-face">
              <img src="/assets/life-siswa-1.jpg" alt="Siswa Nava Cendekia School tersenyum" loading="lazy" />
            </figure>
            <figure class="contact-face">
              <img src="/assets/life-siswi-3.jpg" alt="Siswi Nava Cendekia School di lingkungan sekolah" loading="lazy" />
            </figure>
            <figure class="contact-face">
              <img src="/assets/siswi-portrait.jpg" alt="Siswi Nava Cendekia School memberi dua jempol" loading="lazy" />
            </figure>
            <span class="contact-spark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg>
            </span>
          </div>

          <div class="contact-copy">
            <p class="contact-kicker">Hubungi Kami</p>
            <h2>Siap Kenalan dengan <span class="accent">Nava Cendekia School?</span></h2>
            <p class="contact-highlight">
              <span class="contact-pill">SPMB Dibuka</span>
              <span>Daftar untuk tahun ajaran baru.</span>
            </p>
            <p class="contact-sub">
              Tanya soal program, biaya, atau jadwal kunjungan sekolah — tim
              kami siap membantu menjawab dan mendampingi proses pendaftarannya
              dari awal sampai selesai.
            </p>
            <a class="contact-btn" href="/admissions/enquire">
              Hubungi Tim SPMB
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M7 17L17 7M8 7h9v9" />
              </svg>
            </a>
          </div>
        </div>
      </section>`;

export const footer = `<footer class="foot" aria-label="Footer Nava Cendekia School">
        <div class="foot-tape" aria-hidden="true">
          <div class="foot-tape-band">
          <div class="foot-tape-track">
            <div class="foot-tape-group">
              <span>Belajar</span><i>✦</i><span>Tumbuh</span><i>✦</i><span>Berprestasi</span><i>✦</i>
              <span>Nava Cendekia School</span><i>✦</i><span>SPMB Dibuka</span><i>✦</i>
              <span>Belajar</span><i>✦</i><span>Tumbuh</span><i>✦</i><span>Berprestasi</span><i>✦</i>
              <span>Nava Cendekia School</span><i>✦</i><span>SPMB Dibuka</span><i>✦</i>
            </div>
            <div class="foot-tape-group">
              <span>Belajar</span><i>✦</i><span>Tumbuh</span><i>✦</i><span>Berprestasi</span><i>✦</i>
              <span>Nava Cendekia School</span><i>✦</i><span>SPMB Dibuka</span><i>✦</i>
              <span>Belajar</span><i>✦</i><span>Tumbuh</span><i>✦</i><span>Berprestasi</span><i>✦</i>
              <span>Nava Cendekia School</span><i>✦</i><span>SPMB Dibuka</span><i>✦</i>
            </div>
          </div>
          </div>
        </div>

        <div class="foot-main">
          <div>
            <p class="foot-badge-label">Nava Cendekia School · Kindergarten–Junior High</p>
            <h2><span class="foot-script">Sampai jumpa</span> di gerbang sekolah!</h2>
            <p class="foot-sub">
              Pintu Cendekia selalu terbuka untuk siswa yang penasaran dan
              berani mencoba. Mampir, kenalan, dan lihat sendiri serunya
              belajar di sini.
            </p>
            <nav class="foot-stickers" aria-label="Navigasi footer">
              <a href="/tentang/profil-sekolah">Tentang ↗</a>
              <a href="/life/extracurricular">Life at ↗</a>
              <a href="/learning/kindergarten">Learning ↗</a>
              <a href="/admissions/enquire">Admissions ↗</a>
              <a href="/contact">Contact ↗</a>
            </nav>
          </div>

          <div class="foot-side">
            <figure class="foot-polaroid">
              <img src="/assets/kelas-grup.jpg" alt="Siswa-siswi Nava Cendekia School berfoto bersama guru di halaman sekolah" loading="lazy" />
              <figcaption>kelas kita, seru kan!</figcaption>
            </figure>
            <a class="foot-top" href="#" aria-label="Kembali ke atas">
              <svg class="foot-top-ring" viewBox="0 0 100 100" aria-hidden="true">
                <defs>
                  <path id="footTopCircle" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
                </defs>
                <text><textPath href="#footTopCircle">Nava Cendekia School · Balik ke atas · Nava Cendekia School ·</textPath></text>
              </svg>
              <svg class="foot-top-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </a>
          </div>
        </div>

        <div class="foot-bar">
          <p>© 2026 Nava Cendekia School. Semua hak dilindungi.</p>
          <p class="foot-motto">belajar, tumbuh, berprestasi!</p>
        </div>

        <div class="foot-word-wrap" aria-hidden="true">
          <p class="foot-word"><span>N</span><span>A</span><span>V</span><span>A</span><span>&nbsp;</span><span>C</span><span>E</span><span>N</span><span>D</span><span class="foot-word-outline">E</span><span>K</span><span>I</span><span>A</span><span>.</span></p>
        </div>
      </footer>`;

export const lifeProgramGroups: Record<string, string> = {
  "extracurricular": `<div class="life-program-group" data-program="extracurricular" hidden>
              <div class="life-program-head">
                <h3><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg> Ekstrakurikuler yang bisa dipilih</h3>
                <p>Pilih kegiatan sesuai minat, lalu tekuni bersama teman dan pembina setiap minggunya.</p>
              </div>
              <div class="life-program-grid">
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4L2.8 20h18.4z"/><path d="M12 12.5L8.6 20h6.8z"/></svg></span>
                  <h4>Pramuka</h4>
                  <p>Latihan baris-berbaris, tali-temali, dan kegiatan alam untuk melatih kemandirian serta kerja sama regu.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3"/><circle cx="12" cy="3" r="1" fill="#191922"/><rect x="5" y="7" width="14" height="11" rx="2.5"/><circle cx="9.2" cy="12" r="1" fill="#191922"/><circle cx="14.8" cy="12" r="1" fill="#191922"/><path d="M9.5 15.5h5M3 12v3M21 12v3"/></svg></span>
                  <h4>Robotik</h4>
                  <p>Merakit dan memprogram robot sederhana, lalu mengujinya lewat tantangan dan lomba antarsekolah.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h13v14H6a2 2 0 0 1-2-2z"/><path d="M17 8h2.5A1.5 1.5 0 0 1 21 9.5V17a2 2 0 0 1-2 2"/><path d="M7 9h7M7 12.5h7M7 16h4.5"/></svg></span>
                  <h4>Jurnalistik</h4>
                  <p>Belajar menulis berita, mewawancarai narasumber, dan menerbitkan majalah serta konten sekolah.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3h4M10.5 3v5.2L5.8 18a2 2 0 0 0 1.8 3h8.8a2 2 0 0 0 1.8-3l-4.7-9.8V3"/><path d="M8 15h8"/></svg></span>
                  <h4>Klub Sains</h4>
                  <p>Eksperimen seru dan proyek penelitian kecil untuk siswa yang suka bertanya kenapa dan bagaimana.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 7L4 12l4.5 5M15.5 7L20 12l-4.5 5M13.5 4.5l-3 15"/></svg></span>
                  <h4>Coding</h4>
                  <p>Membuat game, animasi, dan aplikasi sederhana sambil belajar berpikir runtut memecahkan masalah.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-8 8H4l2.2-2.9A8 8 0 1 1 21 12z"/><path d="M8.5 10.5h7M8.5 14h4.5"/></svg></span>
                  <h4>English Club</h4>
                  <p>Latihan berbicara, debat, dan storytelling bahasa Inggris dengan suasana santai dan percaya diri.</p>
                </article>
              </div>
            </div>`,
  "arts-programme": `<div class="life-program-group" data-program="arts-programme" hidden>
              <div class="life-program-head">
                <h3><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg> Program seni yang bisa dipilih</h3>
                <p>Asah bakat seni dan tampilkan karya serta penampilanmu di acara sekolah setiap semester.</p>
              </div>
              <div class="life-program-grid">
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg></span>
                  <h4>Paduan Suara</h4>
                  <p>Berlatih vokal dan harmoni bersama, lalu tampil membawakan lagu di upacara dan pentas sekolah.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="9" rx="8" ry="3"/><path d="M4 9v7c0 1.7 3.6 3 8 3s8-1.3 8-3V9"/><path d="M6 3.5L10 7M18 3.5L14 7"/></svg></span>
                  <h4>Band</h4>
                  <p>Bermain gitar, drum, keyboard, dan alat musik lain dalam satu band yang kompak dan seru.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 1.6-2.2-.3-1 .5-1.8 1.7-1.8H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10z"/><circle cx="7.5" cy="10" r="1.1" fill="#191922"/><circle cx="12" cy="7.5" r="1.1" fill="#191922"/><circle cx="16.5" cy="10" r="1.1" fill="#191922"/></svg></span>
                  <h4>Lukis</h4>
                  <p>Belajar menggambar dan melukis di kanvas dengan cat air, akrilik, dan berbagai teknik warna.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="4.5" r="1.8"/><path d="M13 8l-3.5 3L6 9.5M13 8l2.5 3 3.5 1M9.5 11L8 16l-3 4M9.5 11l3.5 3.5 1 5.5"/></svg></span>
                  <h4>Tari</h4>
                  <p>Menari tari tradisional dan modern, melatih kelenturan, ritme, dan keberanian tampil di panggung.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v3H4z"/><path d="M5 8l1.5 12h11L19 8"/><path d="M8 5l2.5 3M13 5l2.5 3M18 5l-1 3"/></svg></span>
                  <h4>Teater</h4>
                  <p>Berlatih akting, olah vokal, dan pementasan drama dari naskah pendek sampai pertunjukan sekolah.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="4.5"/><path d="M13 20l4.5-8L22 20z"/><rect x="3" y="15.5" width="7" height="5.5" rx="1"/></svg></span>
                  <h4>Seni Rupa</h4>
                  <p>Berkarya lewat kriya, kolase, dan kerajinan tangan yang dipamerkan di galeri karya siswa.</p>
                </article>
              </div>
            </div>`,
  "sports-programme": `<div class="life-program-group" data-program="sports-programme" hidden>
              <div class="life-program-head">
                <h3><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg> Cabang olahraga yang bisa dipilih</h3>
                <p>Latihan terjadwal bersama pelatih, dari pemula sampai siap membela tim sekolah di pertandingan.</p>
              </div>
              <div class="life-program-grid">
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3c3 3 3 15 0 18M3.5 8.5c5 2.5 12 2.5 17 0M5 18c4.5-3.5 9.5-3.5 14 0"/></svg></span>
                  <h4>Voli</h4>
                  <p>Latihan servis, passing, dan smash sambil belajar membaca permainan dan kompak satu tim.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8l3.2 2.3-1.2 3.7h-4L8.8 10.3z"/><path d="M12 3v5M20.5 8l-5.3 2.3M17.5 19.5L14 14M6.5 19.5L10 14M3.5 8l5.3 2.3"/></svg></span>
                  <h4>Sepak Bola</h4>
                  <p>Pembinaan teknik dasar, strategi, dan pertandingan persahabatan di lapangan sekolah.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M4 9c5 2 11 2 16 0M4 15c5-2 11-2 16 0M12 3v18"/></svg></span>
                  <h4>Futsal</h4>
                  <p>Permainan cepat di lapangan indoor untuk melatih kontrol bola, kelincahan, dan kerja sama.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.5 5c3.5 3.5 3.5 10.5 0 14M18.5 5c-3.5 3.5-3.5 10.5 0 14"/></svg></span>
                  <h4>Basket</h4>
                  <p>Latihan dribel, shooting, dan defense bersama pelatih untuk tim putra dan putri sekolah.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="16.5" cy="6" r="2.2"/><path d="M3 13.5c3.5-3.5 8-4 12-1.5l4-2.5"/><path d="M2.5 18c2.5-2 5-2 7.5 0s5 2 7.5 0 5-2 7.5 0"/></svg></span>
                  <h4>Renang</h4>
                  <p>Belajar gaya bebas, dada, dan punggung dengan pendampingan pelatih di kolam renang.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="15" cy="4.5" r="1.8"/><path d="M13.5 8L10 11l-4 .5M13.5 8l3 2.5 3.5.5M10 11l1.5 4.5L8 20M11.5 15.5l4 2 1 4"/></svg></span>
                  <h4>Atletik</h4>
                  <p>Lari, lompat jauh, dan lempar untuk membangun kecepatan, kekuatan, dan daya tahan tubuh.</p>
                </article>
              </div>
            </div>`,
};

// Versi "terbuka" untuk rute sendiri (tanpa hidden, dengan is-open).
export const pageProfilOpen = `<section class="about-page is-open" id="pageProfil" data-about-page="profil-sekolah" data-about-title="Profil Sekolah" aria-labelledby="apTitleProfil">
        <div class="ap-inner">
        <div class="ap-profile-grid ap-rise" style="--d:.06s">
          <div>
            <div class="ap-head">
              <p class="ap-kicker">Tentang · Nava Cendekia School</p>
              <h2 class="ap-title" id="apTitleProfil" tabindex="-1">Kenalan dengan <span class="accent">Nava Cendekia</span> <span class="ap-script">School</span></h2>
            </div>
            <div class="ap-profile-copy">
              <p><b>Nava Cendekia School</b> mendampingi setiap siswa dengan pembelajaran yang menumbuhkan rasa ingin tahu. Materi disampaikan lewat kegiatan yang aktif — bertanya, mencoba, dan berkarya — bukan sekadar menghafal.</p>
              <p>Jalur belajar disesuaikan dengan minat tiap siswa, dari sains, bahasa, sampai seni. Nilai dan kehadiran terpantau rapi, sehingga orang tua ikut tahu perkembangan anaknya dari waktu ke waktu.</p>
              <p>Di luar kelas, belasan klub, program olahraga dan seni, sampai kegiatan bersama komunitas membuat siswa betah belajar, tumbuh, dan berprestasi di sini.</p>
              <ul class="ap-chips">
                <li>Kindergarten–Junior High</li>
                <li>Belajar sesuai minat</li>
                <li>Guru berpengalaman</li>
                <li>House System</li>
              </ul>
            </div>
          </div>
          <div class="ap-photo-stack">
            <figure class="ap-photo-main">
              <img src="/assets/kelas-grup.jpg" alt="Siswa-siswi Nava Cendekia School berfoto bersama guru di halaman sekolah" />
            </figure>
            <figure class="ap-photo-small">
              <img src="/assets/guru-kelas.jpg" alt="Guru Nava Cendekia School tersenyum di depan kelas saat mengajar" loading="lazy" />
            </figure>
          </div>
        </div>

        <div class="ap-stats ap-rise" style="--d:.16s">
          <div class="ap-stat"><b>1,2K+</b><small>Siswa aktif</small></div>
          <div class="ap-stat"><b>85</b><small>Guru &amp; staf</small></div>
          <div class="ap-stat"><b>3</b><small>Jenjang pendidikan</small></div>
          <div class="ap-stat"><b>7</b><small>Program Life at Nava</small></div>
        </div>

        <h3 class="ap-h3"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg> Jenjang di Cendekia</h3>
        <div class="ap-cards-3">
          <article class="ap-jenjang">
            <span class="ap-jenjang-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="13" width="8" height="7.5" rx="1.5"/><rect x="12.5" y="13" width="8" height="7.5" rx="1.5"/><path d="M12 3.8l4.6 7.2H7.4z"/></svg></span>
            <h4>Kindergarten</h4>
            <p>Awal belajar yang menyenangkan. Anak bermain, bercerita, dan berani mencoba hal baru sambil membangun kebiasaan baik.</p>
          </article>
          <article class="ap-jenjang">
            <span class="ap-jenjang-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.2C10.2 4.8 7.8 4.2 4 4.2v13.6c3.8 0 6.2.6 8 2 1.8-1.4 4.2-2 8-2V4.2c-3.8 0-6.2.6-8 2z"/><path d="M12 6.2v13.6"/></svg></span>
            <h4>Primary School</h4>
            <p>Fondasi kuat sejak dini: literasi, numerasi, dan rasa ingin tahu diasah lewat proyek dan kegiatan yang seru.</p>
          </article>
          <article class="ap-jenjang">
            <span class="ap-jenjang-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 9L12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11.3V16c0 1.6 2.5 3 5.5 3s5.5-1.4 5.5-3v-4.7"/><path d="M21.5 9v5"/></svg></span>
            <h4>Junior High School</h4>
            <p>Kelas 7–9 yang menyiapkan siswa masuk SMA/SMK favorit, lengkap dengan bimbingan karier sejak kelas 8.</p>
          </article>
        </div>

        <h3 class="ap-h3"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg> Ruang belajar kami</h3>
        <div class="ap-fasilitas">
          <figure>
            <img src="/assets/life-sains.jpg" alt="Siswa Nava Cendekia School melakukan percobaan di laboratorium sains" loading="lazy" />
            <figcaption><b>Laboratorium Sains</b><span>Tempat bereksperimen dan mengasah rasa ingin tahu.</span></figcaption>
          </figure>
          <figure>
            <img src="/assets/life-digital.jpg" alt="Siswa Nava Cendekia School belajar di kelas digital dengan laptop" loading="lazy" />
            <figcaption><b>Kelas Digital</b><span>Belajar dengan teknologi, materi bisa diulang kapan saja.</span></figcaption>
          </figure>
          <figure>
            <img src="/assets/life-olahraga.jpg" alt="Siswa Nava Cendekia School berolahraga di lapangan sekolah" loading="lazy" />
            <figcaption><b>Lapangan Olahraga</b><span>Pembinaan futsal, basket, renang, dan atletik.</span></figcaption>
          </figure>
          <figure>
            <img src="/assets/life-musik.jpg" alt="Siswa Nava Cendekia School bermain musik bersama di sekolah" loading="lazy" />
            <figcaption><b>Ruang Seni &amp; Musik</b><span>Ruang berekspresi lewat musik, tari, teater, dan seni rupa.</span></figcaption>
          </figure>
        </div>

        <div class="ap-cta">
          <div>
            <h3>SPMB 2026/2027 sudah dibuka</h3>
            <p>Tanya soal program, biaya, atau jadwal kunjungan sekolah — tim kami siap membantu dari awal sampai selesai.</p>
          </div>
          <a class="ap-cta-btn" href="/admissions/enquire">Hubungi Tim SPMB <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg></a>
        </div>
        <a class="ap-next" href="/tentang/visi-misi">
          <span><small>Halaman berikutnya</small><b>Visi Misi</b></span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </a>
        </div>
      </section>`;
export const pageVisiOpen = `<section class="about-page is-open" id="pageVisi" data-about-page="visi-misi" data-about-title="Visi Misi" aria-labelledby="apTitleVisi">
        <div class="ap-inner">
        <div class="ap-head ap-rise" style="--d:.06s">
          <p class="ap-kicker">Tentang · Visi Misi</p>
          <h2 class="ap-title" id="apTitleVisi" tabindex="-1">Arah dan <span class="accent">tujuan</span> <span class="ap-script">kami</span></h2>
          <p class="ap-lead">Visi dan misi yang jadi pegangan guru, siswa, dan orang tua dalam setiap kegiatan belajar di Nava Cendekia School.</p>
        </div>
        <div class="ap-visi ap-rise" style="--d:.12s">
          <span class="ap-visi-spark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg></span>
          <p class="ap-visi-label">Visi Kami</p>
          <blockquote>Menjadi sekolah tempat setiap anak berani <span class="ap-script">penasaran</span>, tumbuh percaya diri, dan berprestasi dengan karakternya sendiri.</blockquote>
        </div>

        <h3 class="ap-h3"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg> Misi kami</h3>
        <div class="ap-misi">
          <article class="ap-misi-card"><span class="ap-misi-num" aria-hidden="true">1</span><div><h4>Belajar sesuai minat</h4><p>Jalur belajar disesuaikan dengan minat tiap siswa — dari sains, bahasa, sampai seni — supaya anak semangat mendalami yang ia suka.</p></div></article><article class="ap-misi-card"><span class="ap-misi-num" aria-hidden="true">2</span><div><h4>Didampingi guru yang sabar</h4><p>Guru berpengalaman mendampingi di setiap kelas, membuat siswa berani bertanya, mencoba, dan ikut lomba.</p></div></article><article class="ap-misi-card"><span class="ap-misi-num" aria-hidden="true">3</span><div><h4>Perkembangan terpantau</h4><p>Nilai dan kehadiran terpantau rapi. Orang tua ikut tahu kemajuan anaknya dan bisa mendampingi dari rumah.</p></div></article><article class="ap-misi-card"><span class="ap-misi-num" aria-hidden="true">4</span><div><h4>Karakter dan kepedulian</h4><p>Lewat service learning, bakti sosial, dan kegiatan komunitas, siswa belajar peduli pada lingkungan dan sesama.</p></div></article><article class="ap-misi-card"><span class="ap-misi-num" aria-hidden="true">5</span><div><h4>Siap ke jenjang berikutnya</h4><p>Bimbingan karier, pengenalan minat bakat, dan arahan memilih jurusan membuat siswa siap masuk SMA/SMK favorit dan meraih prestasi.</p></div></article>
        </div>

        <h3 class="ap-h3"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg> Nilai yang kami pegang</h3>
        <div class="ap-nilai">
          <article class="ap-nilai-card">
            <span class="ap-script">Belajar</span>
            <p>Rasa ingin tahu dijaga tetap menyala. Bertanya dan mencoba adalah bagian dari belajar, bukan kesalahan.</p>
          </article>
          <article class="ap-nilai-card">
            <span class="ap-script">Tumbuh</span>
            <p>Setiap anak bertumbuh dengan ritmenya sendiri, didampingi guru dan orang tua yang saling terhubung.</p>
          </article>
          <article class="ap-nilai-card">
            <span class="ap-script">Berprestasi</span>
            <p>Prestasi diraih dengan karakter: jujur, peduli, dan berani tampil membawa nama baik sekolah.</p>
          </article>
        </div>
        <a class="ap-next" href="/tentang/sejarah">
          <span><small>Halaman berikutnya</small><b>Sejarah</b></span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </a>
        </div>
      </section>`;
export const pageSejarahOpen = `<section class="about-page is-open" id="pageSejarah" data-about-page="sejarah" data-about-title="Sejarah" aria-labelledby="apTitleSejarah">
        <div class="ap-inner">
        <div class="ap-head ap-rise" style="--d:.06s">
          <p class="ap-kicker">Tentang · Sejarah</p>
          <h2 class="ap-title" id="apTitleSejarah" tabindex="-1">Perjalanan <span class="accent">Cendekia</span> sejak <span class="ap-script">awal</span></h2>
          <p class="ap-lead">Dari kelas kecil yang penuh rasa penasaran sampai sekolah Kindergarten–Junior High School seperti hari ini.</p>
        </div>
        <div class="ap-timeline ap-rise" style="--d:.12s">
          <div class="ap-tl-item"><span class="ap-tl-dot" aria-hidden="true"></span>
            <article class="ap-tl-card">
              <span class="ap-tl-year">2012</span>
              <h4>Langkah pertama</h4>
              <p>Nava Cendekia School berdiri dengan kelas Kindergarten dan Primary School, berangkat dari keyakinan sederhana: anak belajar paling baik saat ia penasaran dan merasa senang.</p>
              <figure><img src="/assets/siswa-tertawa.jpg" alt="Dua siswa Nava Cendekia School tertawa bersama di koridor sekolah" loading="lazy" /></figure>
            </article>
          </div><div class="ap-tl-item"><span class="ap-tl-dot" aria-hidden="true"></span>
            <article class="ap-tl-card">
              <span class="ap-tl-year">2015</span>
              <h4>Junior High School dibuka</h4>
              <p>Jenjang kelas 7–9 resmi dibuka supaya siswa bisa bertumbuh dalam satu lingkungan yang sama, dari awal masuk sampai siap ke SMA/SMK.</p>
              <figure><img src="/assets/life-kelas.jpg" alt="Siswi Nava Cendekia School tersenyum dan memberi tanda damai di kelas" loading="lazy" /></figure>
            </article>
          </div><div class="ap-tl-item"><span class="ap-tl-dot" aria-hidden="true"></span>
            <article class="ap-tl-card">
              <span class="ap-tl-year">2018</span>
              <h4>Lab sains &amp; kelas digital</h4>
              <p>Laboratorium sains dan kelas digital hadir. Siswa mulai bereksperimen langsung dan mengulang materi lewat rekaman kelas.</p>
              <figure><img src="/assets/life-sains.jpg" alt="Siswa Nava Cendekia School melakukan percobaan di laboratorium sains" loading="lazy" /></figure>
            </article>
          </div><div class="ap-tl-item"><span class="ap-tl-dot" aria-hidden="true"></span>
            <article class="ap-tl-card">
              <span class="ap-tl-year">2022</span>
              <h4>House System &amp; komunitas</h4>
              <p>Sistem house untuk siswa asrama dan program kegiatan bersama warga sekitar memperkuat kemandirian, tanggung jawab, dan kepedulian.</p>
              <figure><img src="/assets/kelas-grup.jpg" alt="Siswa-siswi Nava Cendekia School berfoto bersama guru di halaman sekolah" loading="lazy" /></figure>
            </article>
          </div><div class="ap-tl-item"><span class="ap-tl-dot" aria-hidden="true"></span>
            <article class="ap-tl-card">
              <span class="ap-tl-year">2026</span>
              <h4>Hari ini di Cendekia</h4>
              <p>Kini 1,2K+ siswa aktif belajar bersama 85 guru dan staf. SPMB 2026/2027 dibuka untuk keluarga baru yang ingin bergabung.</p>
              <figure><img src="/assets/siswi-portrait.jpg" alt="Siswi Nava Cendekia School tersenyum sambil memberi dua jempol" loading="lazy" /></figure>
            </article>
          </div>
        </div>
        <a class="ap-next" href="/tentang/guru-staff">
          <span><small>Halaman berikutnya</small><b>Guru &amp; Staff</b></span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </a>
        </div>
      </section>`;
export const pageGuruOpen = `<section class="about-page is-open" id="pageGuru" data-about-page="guru-staff" data-about-title="Guru &amp; Staff" aria-labelledby="apTitleGuru">
        <div class="ap-inner">
        <div class="ap-head ap-rise" style="--d:.06s">
          <p class="ap-kicker">Tentang · Guru &amp; Staff</p>
          <h2 class="ap-title" id="apTitleGuru" tabindex="-1">Orang-orang di balik <span class="accent">kelas</span> <span class="ap-script">kita</span></h2>
          <p class="ap-lead">85 guru dan staf mendampingi siswa belajar, tumbuh, dan berprestasi — dengan sabar, seru, dan penuh perhatian.</p>
        </div>
        <div class="ap-principal ap-rise" style="--d:.12s">
          <figure>
            <img src="/assets/guru-kelas.jpg" alt="Kepala Sekolah Nava Cendekia School tersenyum di depan kelas" />
          </figure>
          <div>
            <p class="ap-principal-role">Kepala Sekolah</p>
            <h3>Ratna Wijayanti, M.Pd.</h3>
            <blockquote>“Setiap anak datang dengan rasa penasarannya sendiri. Tugas kami menjaga rasa penasaran itu tetap menyala, sambil mendampingi mereka tumbuh jadi pribadi yang percaya diri dan berkarakter.”</blockquote>
            <span class="ap-principal-sign">— Ratna Wijayanti</span>
          </div>
        </div>

        <div class="ap-filter" role="group" aria-label="Saring guru dan staff">
          <button type="button" data-filter="semua" aria-pressed="true">Semua</button>
          <button type="button" data-filter="guru" aria-pressed="false">Guru</button>
          <button type="button" data-filter="staff" aria-pressed="false">Staff</button>
        </div>

        <div class="ap-people" id="apPeople">
          <article class="ap-person" data-group="guru">
            <span class="ap-mono" aria-hidden="true">BS</span>
            <h4>Budi Santoso, S.Pd.</h4>
            <p>Guru Matematika</p>
            <span class="ap-person-tag">Guru</span>
          </article><article class="ap-person" data-group="guru">
            <span class="ap-mono" aria-hidden="true">SR</span>
            <h4>Sari Rahmawati, S.Pd.</h4>
            <p>Guru Bahasa Inggris</p>
            <span class="ap-person-tag">Guru</span>
          </article><article class="ap-person" data-group="guru">
            <span class="ap-mono" aria-hidden="true">AP</span>
            <h4>Andi Pratama, S.Si.</h4>
            <p>Guru Sains</p>
            <span class="ap-person-tag">Guru</span>
          </article><article class="ap-person" data-group="guru">
            <span class="ap-mono" aria-hidden="true">DL</span>
            <h4>Dewi Lestari, S.Pd.</h4>
            <p>Guru Bahasa Indonesia</p>
            <span class="ap-person-tag">Guru</span>
          </article><article class="ap-person" data-group="guru">
            <span class="ap-mono" aria-hidden="true">RA</span>
            <h4>Rina Amelia, S.Sn.</h4>
            <p>Guru Seni &amp; Musik</p>
            <span class="ap-person-tag">Guru</span>
          </article><article class="ap-person" data-group="guru">
            <span class="ap-mono" aria-hidden="true">FN</span>
            <h4>Fajar Nugroho, S.Pd.</h4>
            <p>Guru Olahraga</p>
            <span class="ap-person-tag">Guru</span>
          </article><article class="ap-person" data-group="staff">
            <span class="ap-mono" aria-hidden="true">MK</span>
            <h4>Maya Kusuma, S.E.</h4>
            <p>Tata Usaha &amp; Administrasi</p>
            <span class="ap-person-tag">Staff</span>
          </article><article class="ap-person" data-group="staff">
            <span class="ap-mono" aria-hidden="true">DP</span>
            <h4>Dimas Prasetyo, S.Psi.</h4>
            <p>Konselor Siswa</p>
            <span class="ap-person-tag">Staff</span>
          </article><article class="ap-person" data-group="staff">
            <span class="ap-mono" aria-hidden="true">PA</span>
            <h4>Putri Ayu, S.IP.</h4>
            <p>Pustakawan</p>
            <span class="ap-person-tag">Staff</span>
          </article><article class="ap-person" data-group="staff">
            <span class="ap-mono" aria-hidden="true">RR</span>
            <h4>Rizky Ramadhan, S.Kom.</h4>
            <p>IT &amp; Media Pembelajaran</p>
            <span class="ap-person-tag">Staff</span>
          </article>
        </div>
        <p class="ap-people-note">Dan masih banyak lagi — total 85 guru &amp; staf yang setiap hari menyambut siswa di gerbang sekolah.</p>
        <a class="ap-next" href="/tentang/profil-sekolah">
          <span><small>Halaman berikutnya</small><b>Profil Sekolah</b></span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </a>
        </div>
      </section>`;
export const menuPageOpen = `<section class="about-page is-open" id="menuPage" aria-labelledby="menuPageTitle">
        <div class="ap-inner">
          <div class="ap-profile-grid ap-rise" style="--d:.06s">
            <div>
              <div class="ap-head">
                <p class="ap-kicker" id="menuPageKicker"></p>
                <h2 class="ap-title" id="menuPageTitle" tabindex="-1"></h2>
                <p class="ap-lead" id="menuPageLead"></p>
              </div>
              <div class="ap-profile-copy" id="menuPageCopy"></div>
            </div>
            <figure class="ap-photo-main mp-photo">
              <img id="menuPageImg" src="/assets/kelas-grup.jpg" alt="" />
            </figure>
          </div>
          <div class="ap-cta">
            <div>
              <h3>Siap kenalan dengan Nava Cendekia School?</h3>
              <p>SPMB 2026/2027 sudah dibuka. Tanya soal program, biaya, atau jadwal kunjungan — tim kami siap membantu.</p>
            </div>
            <a class="ap-cta-btn" href="/admissions/enquire">Hubungi Tim SPMB
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
            </a>
          </div>
          <a class="ap-next" id="menuPageNext" href="/contact">
            <span><small>Halaman berikutnya</small><b id="menuPageNextTitle"></b></span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>
        </div>
      </section>`;
export const pageContactOpen = `<section class="about-page is-open" id="pageContact" aria-labelledby="cpTitle">
        <div class="ap-inner">
          <div class="ap-head ap-rise">
            <p class="ap-kicker">Contact · Nava Cendekia School</p>
            <h2 class="ap-title" id="cpTitle" tabindex="-1">Hubungi <span class="accent">kami</span> <span class="ap-script">ya!</span></h2>
            <p class="ap-lead">Nomor telepon, WhatsApp, email, dan alamat sekolah — semua kontak umum Nava Cendekia School ada di halaman ini.</p>
          </div>
          <div class="cp-grid ap-rise" style="--d:.12s">
            <div class="contact-faces">
              <figure class="contact-face">
                <img src="/assets/life-siswi-1.jpg" alt="Siswi Nava Cendekia School tersenyum" loading="lazy" />
              </figure>
              <figure class="contact-face">
                <img src="/assets/life-siswa-1.jpg" alt="Siswa Nava Cendekia School tersenyum" loading="lazy" />
              </figure>
              <figure class="contact-face">
                <img src="/assets/life-siswi-3.jpg" alt="Siswi Nava Cendekia School di lingkungan sekolah" loading="lazy" />
              </figure>
              <figure class="contact-face">
                <img src="/assets/siswi-portrait.jpg" alt="Siswi Nava Cendekia School memberi dua jempol" loading="lazy" />
              </figure>
              <span class="contact-spark" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg>
              </span>
            </div>
            <div class="cp-list">
              <a class="cp-card" href="tel:+622155501234">
                <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg></span>
                <span><span class="cp-label">Telepon Sekolah</span><b>(021) 5550 1234</b><small>Senin–Jumat, 07.00–16.00 WIB</small></span>
                <svg class="cp-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
              </a>
              <a class="cp-card" href="https://wa.me/6281255501234" target="_blank" rel="noopener">
                <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5z"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01"/></svg></span>
                <span><span class="cp-label">WhatsApp</span><b>+62 812-5550-1234</b><small>Chat untuk pertanyaan umum seputar sekolah</small></span>
                <svg class="cp-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
              </a>
              <a class="cp-card" href="mailto:halo@navacendekia.sch.id">
                <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/></svg></span>
                <span><span class="cp-label">Email</span><b>halo@navacendekia.sch.id</b><small>Dibalas pada jam operasional sekolah</small></span>
                <svg class="cp-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
              </a>
              <a class="cp-card" href="https://www.google.com/maps/search/?api=1&amp;query=Nava%20Cendekia%20School%2C%20Jl.%20Cendekia%20Raya%20No.%2012%2C%20Jakarta%20Selatan%2C%20Indonesia" target="_blank" rel="noopener">
                <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.8"/></svg></span>
                <span><span class="cp-label">Alamat</span><b>Jl. Cendekia Raya No. 12, Jakarta Selatan</b><small>Ketuk untuk membuka di Google Maps</small></span>
                <svg class="cp-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
              </a>
              <div class="cp-card">
                <span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg></span>
                <span><span class="cp-label">Jam Operasional</span><b>Senin–Jumat 07.00–16.00 WIB</b><small>Sabtu 08.00–12.00 WIB · Minggu &amp; hari libur tutup</small></span>
              </div>
            </div>
          </div>
          <div class="cp-map ap-rise" style="--d:.2s">
            <div class="cp-map-copy">
              <span class="cp-label">Lokasi Sekolah</span>
              <h3>Nava Cendekia School</h3>
              <p>Jl. Cendekia Raya No. 12, Jakarta Selatan. Buka lokasinya di Google Maps, atau langsung minta petunjuk arah dari tempat Anda.</p>
              <div class="cp-map-actions">
                <a class="cp-map-btn" href="https://www.google.com/maps/search/?api=1&amp;query=Nava%20Cendekia%20School%2C%20Jl.%20Cendekia%20Raya%20No.%2012%2C%20Jakarta%20Selatan%2C%20Indonesia" target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.8"/></svg>
                  Buka di Google Maps
                </a>
                <a class="cp-map-btn is-ghost" href="https://www.google.com/maps/dir/?api=1&amp;destination=Nava%20Cendekia%20School%2C%20Jl.%20Cendekia%20Raya%20No.%2012%2C%20Jakarta%20Selatan%2C%20Indonesia" target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19c6 0 4-6 8-8"/><path d="M13 5.5 18.5 11 13 16.5"/><circle cx="5" cy="19" r="1.6"/></svg>
                  Petunjuk Arah
                </a>
              </div>
            </div>
            <figure class="cp-map-photo">
              <img src="/assets/kelas-grup.jpg" alt="Siswa-siswi Nava Cendekia School berfoto bersama guru di halaman sekolah" loading="lazy" />
              <figcaption class="cp-map-pin">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.8"/></svg>
                Jl. Cendekia Raya No. 12
              </figcaption>
            </figure>
          </div>
        </div>
      </section>`;

export const lifeDetailOpen = `<div class="life-detail is-open" id="lifeDetail" aria-labelledby="lifeDetailTitle">
        <div class="life-detail-inner">
          <div class="life-detail-grid">
            <div class="life-detail-copy">
              <p class="life-detail-kicker">Life at Nava Cendekia School</p>
              <h2 id="lifeDetailTitle" tabindex="-1"></h2>
              <p class="life-detail-desc" id="lifeDetailDesc"></p>
              <ul class="life-detail-chips" id="lifeDetailChips"></ul>
              <a class="life-detail-next" id="lifeDetailNext" href="/#kehidupan">
                <span>
                  <small>Program berikutnya</small>
                  <b id="lifeDetailNextTitle"></b>
                </span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </a>
            </div>
            <figure class="life-detail-photo">
              <img id="lifeDetailImg" src="/assets/life-pramuka.jpg" alt="" />
            </figure>
          </div>

          <div class="life-program-cards" id="lifeProgramCards">
            <div class="life-program-group" data-program="extracurricular">
              <div class="life-program-head">
                <h3><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg> Ekstrakurikuler yang bisa dipilih</h3>
                <p>Pilih kegiatan sesuai minat, lalu tekuni bersama teman dan pembina setiap minggunya.</p>
              </div>
              <div class="life-program-grid">
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4L2.8 20h18.4z"/><path d="M12 12.5L8.6 20h6.8z"/></svg></span>
                  <h4>Pramuka</h4>
                  <p>Latihan baris-berbaris, tali-temali, dan kegiatan alam untuk melatih kemandirian serta kerja sama regu.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3"/><circle cx="12" cy="3" r="1" fill="#191922"/><rect x="5" y="7" width="14" height="11" rx="2.5"/><circle cx="9.2" cy="12" r="1" fill="#191922"/><circle cx="14.8" cy="12" r="1" fill="#191922"/><path d="M9.5 15.5h5M3 12v3M21 12v3"/></svg></span>
                  <h4>Robotik</h4>
                  <p>Merakit dan memprogram robot sederhana, lalu mengujinya lewat tantangan dan lomba antarsekolah.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h13v14H6a2 2 0 0 1-2-2z"/><path d="M17 8h2.5A1.5 1.5 0 0 1 21 9.5V17a2 2 0 0 1-2 2"/><path d="M7 9h7M7 12.5h7M7 16h4.5"/></svg></span>
                  <h4>Jurnalistik</h4>
                  <p>Belajar menulis berita, mewawancarai narasumber, dan menerbitkan majalah serta konten sekolah.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3h4M10.5 3v5.2L5.8 18a2 2 0 0 0 1.8 3h8.8a2 2 0 0 0 1.8-3l-4.7-9.8V3"/><path d="M8 15h8"/></svg></span>
                  <h4>Klub Sains</h4>
                  <p>Eksperimen seru dan proyek penelitian kecil untuk siswa yang suka bertanya kenapa dan bagaimana.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 7L4 12l4.5 5M15.5 7L20 12l-4.5 5M13.5 4.5l-3 15"/></svg></span>
                  <h4>Coding</h4>
                  <p>Membuat game, animasi, dan aplikasi sederhana sambil belajar berpikir runtut memecahkan masalah.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-8 8H4l2.2-2.9A8 8 0 1 1 21 12z"/><path d="M8.5 10.5h7M8.5 14h4.5"/></svg></span>
                  <h4>English Club</h4>
                  <p>Latihan berbicara, debat, dan storytelling bahasa Inggris dengan suasana santai dan percaya diri.</p>
                </article>
              </div>
            </div>

            <div class="life-program-group" data-program="arts-programme">
              <div class="life-program-head">
                <h3><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg> Program seni yang bisa dipilih</h3>
                <p>Asah bakat seni dan tampilkan karya serta penampilanmu di acara sekolah setiap semester.</p>
              </div>
              <div class="life-program-grid">
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg></span>
                  <h4>Paduan Suara</h4>
                  <p>Berlatih vokal dan harmoni bersama, lalu tampil membawakan lagu di upacara dan pentas sekolah.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="9" rx="8" ry="3"/><path d="M4 9v7c0 1.7 3.6 3 8 3s8-1.3 8-3V9"/><path d="M6 3.5L10 7M18 3.5L14 7"/></svg></span>
                  <h4>Band</h4>
                  <p>Bermain gitar, drum, keyboard, dan alat musik lain dalam satu band yang kompak dan seru.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 1.6-2.2-.3-1 .5-1.8 1.7-1.8H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10z"/><circle cx="7.5" cy="10" r="1.1" fill="#191922"/><circle cx="12" cy="7.5" r="1.1" fill="#191922"/><circle cx="16.5" cy="10" r="1.1" fill="#191922"/></svg></span>
                  <h4>Lukis</h4>
                  <p>Belajar menggambar dan melukis di kanvas dengan cat air, akrilik, dan berbagai teknik warna.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="4.5" r="1.8"/><path d="M13 8l-3.5 3L6 9.5M13 8l2.5 3 3.5 1M9.5 11L8 16l-3 4M9.5 11l3.5 3.5 1 5.5"/></svg></span>
                  <h4>Tari</h4>
                  <p>Menari tari tradisional dan modern, melatih kelenturan, ritme, dan keberanian tampil di panggung.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v3H4z"/><path d="M5 8l1.5 12h11L19 8"/><path d="M8 5l2.5 3M13 5l2.5 3M18 5l-1 3"/></svg></span>
                  <h4>Teater</h4>
                  <p>Berlatih akting, olah vokal, dan pementasan drama dari naskah pendek sampai pertunjukan sekolah.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="4.5"/><path d="M13 20l4.5-8L22 20z"/><rect x="3" y="15.5" width="7" height="5.5" rx="1"/></svg></span>
                  <h4>Seni Rupa</h4>
                  <p>Berkarya lewat kriya, kolase, dan kerajinan tangan yang dipamerkan di galeri karya siswa.</p>
                </article>
              </div>
            </div>

            <div class="life-program-group" data-program="sports-programme">
              <div class="life-program-head">
                <h3><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12C10.8 17.2 6.8 13.2 0 12 6.8 10.8 10.8 6.8 12 0z" /></svg> Cabang olahraga yang bisa dipilih</h3>
                <p>Latihan terjadwal bersama pelatih, dari pemula sampai siap membela tim sekolah di pertandingan.</p>
              </div>
              <div class="life-program-grid">
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3c3 3 3 15 0 18M3.5 8.5c5 2.5 12 2.5 17 0M5 18c4.5-3.5 9.5-3.5 14 0"/></svg></span>
                  <h4>Voli</h4>
                  <p>Latihan servis, passing, dan smash sambil belajar membaca permainan dan kompak satu tim.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8l3.2 2.3-1.2 3.7h-4L8.8 10.3z"/><path d="M12 3v5M20.5 8l-5.3 2.3M17.5 19.5L14 14M6.5 19.5L10 14M3.5 8l5.3 2.3"/></svg></span>
                  <h4>Sepak Bola</h4>
                  <p>Pembinaan teknik dasar, strategi, dan pertandingan persahabatan di lapangan sekolah.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M4 9c5 2 11 2 16 0M4 15c5-2 11-2 16 0M12 3v18"/></svg></span>
                  <h4>Futsal</h4>
                  <p>Permainan cepat di lapangan indoor untuk melatih kontrol bola, kelincahan, dan kerja sama.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.5 5c3.5 3.5 3.5 10.5 0 14M18.5 5c-3.5 3.5-3.5 10.5 0 14"/></svg></span>
                  <h4>Basket</h4>
                  <p>Latihan dribel, shooting, dan defense bersama pelatih untuk tim putra dan putri sekolah.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="16.5" cy="6" r="2.2"/><path d="M3 13.5c3.5-3.5 8-4 12-1.5l4-2.5"/><path d="M2.5 18c2.5-2 5-2 7.5 0s5 2 7.5 0 5-2 7.5 0"/></svg></span>
                  <h4>Renang</h4>
                  <p>Belajar gaya bebas, dada, dan punggung dengan pendampingan pelatih di kolam renang.</p>
                </article>
                <article class="life-program-card">
                  <span class="life-program-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#191922" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="15" cy="4.5" r="1.8"/><path d="M13.5 8L10 11l-4 .5M13.5 8l3 2.5 3.5.5M10 11l1.5 4.5L8 20M11.5 15.5l4 2 1 4"/></svg></span>
                  <h4>Atletik</h4>
                  <p>Lari, lompat jauh, dan lempar untuk membangun kecepatan, kekuatan, dan daya tahan tubuh.</p>
                </article>
              </div>
            </div>
          </div>
        </div>
      </div>`;