# Web Sekolah SMP — Nava Cendekia School (Next.js)

Versi Next.js dari preview `web-sekolah-smp` (artifact, versi live terbaru
setelah nomor fax dihapus dari halaman Contact). Desain sama persis dengan
preview; yang berubah hanya routing: hash `#/...` di preview menjadi rute
sungguhan App Router.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build produksi
npm start        # server produksi
```

## Struktur

```
src/
  app/
    layout.tsx            # <html>, metadata, .page (container maks 1680px), Navbar + Footer
    globals.css           # font lokal + CSS VERBATIM preview (tanpa Tailwind preflight)
    page.tsx              # landing: hero full viewport + loader, Tentang, Life at, alumni, Contact
    tentang/
      profil-sekolah/     # Profil Sekolah
      visi-misi/          # Visi Misi
      sejarah/            # Sejarah
      guru-staff/         # Guru & Staff (dengan saringan Semua/Guru/Staff)
    learning/[slug]/      # kindergarten, primary-school, junior-high-school, service-learning
    admissions/[slug]/    # enquire, visit, apply, school-fees, school-calendars, parent-information
    life/[slug]/          # extracurricular, sports-programme, arts-programme, house-system,
                          # alumni, community, careers
    contact/              # Contact — kontak umum saja, TANPA fax
  components/
    Navbar.tsx            # navbar biasa (transparan) + navbar floating (pill)
    Footer.tsx            # footer anti-mainstream preview
    SiteEffects.tsx       # perilaku JS preview: intro, collage, carousel drag,
                          # dropdown navbar, video profil, counter, filter guru
    SubPage.tsx           # pengisi template halaman Learning/Admissions & detail Life at
    RawHtml.tsx           # pembungkus dangerouslySetInnerHTML
  data/
    fragments.ts          # markup VERBATIM preview (header, hero, section, halaman, footer)
    site.ts               # data menu Learning/Admissions, program Life at, nav, kontak
public/
  assets/                 # foto siswa/guru, foto Life at, logo universitas (dari preview)
  fonts/                  # Poppins 400–700 + Caveat 600/700, subset latin, lokal
```

## Cara port (supaya desain sama persis)

Markup dan CSS diambil verbatim dari `index.html` preview ke
`src/data/fragments.ts` dan `src/app/globals.css`. Yang diubah hanya:

- `href="#/tentang/..."` → `/tentang/...` (begitu juga Learning, Admissions,
  Life at, Contact), `#beranda` → `/`, `#tentang` → `/#tentang`, dst.
- `assets/...` → `/assets/...`.
- Font Google Fonts (CDN di preview) diunduh ke `public/fonts/` dan dimuat
  lewat `@font-face` lokal, supaya tampil sama tanpa koneksi Google Fonts.
- CSS preview **sengaja tanpa `@tailwind base`/preflight**: preview punya
  reset sendiri dan preflight Tailwind akan mengubah tampilannya. Tailwind
  tetap terpasang (lihat `tailwind.config.ts`) untuk utilitas bila diperlukan.
- Tiga tombol hero yang di preview mati (`href="#"`) diberi tujuan yang
  dimaksud: Daftar SPMB → `/admissions/apply`, Pelajari Dulu → `/#tentang`,
  Cerita siswa lain → `/#alumni`. Logo navbar → `/`.
- Halaman submenu di preview disembunyikan dengan atribut `hidden` + class
  `is-open` yang diatur JS saat routing hash; di sini halaman dirender
  langsung sebagai rute dengan `hidden` dihapus dan `is-open` ditambahkan.
- Routing hash + penutup halaman dari script preview tidak di-port;
  gantinya rute Next.js + tombol Escape kembali ke beranda (di `SiteEffects`).

## Yang masih contoh (sama seperti preview)

Semua isi masih contoh dari preview dan perlu diganti data asli sekolah:
statistik (1,2K+ siswa, 85 guru & staf), kutipan Nadia, nama/foto guru &
staf, tahun/sejarah, testimoni alumni, nomor telepon/WhatsApp/email/alamat
di halaman Contact, serta video profil (saat ini slideshow foto). Daftar
ekstrakurikuler/seni/olahraga di kartu bawah halaman detail juga contoh.
