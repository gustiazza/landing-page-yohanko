# PT Yohanko Inti Teknika: Landing Page

Website company profile untuk **PT Yohanko Inti Teknika**, perusahaan fabrikasi, piping, dan konstruksi industri di Cibinong, Kabupaten Bogor. Halaman tunggal yang ringan, dwibahasa (Indonesia dan Inggris), dan siap di-deploy secara statis tanpa backend.

**Demo:** https://yohanko-inti-teknika.vercel.app

![React](https://img.shields.io/badge/React-19-20232a?logo=react&logoColor=61dafb)
![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)

![Beranda](docs/screenshots/beranda-desktop.png)

## Fitur

- **Dwibahasa ID/EN.** Pilihan bahasa tersimpan di browser, dan judul halaman ikut berganti.
- **Layanan interaktif.** Enam layanan (tangki stainless, platform dan lantai besi, conveyor belt, perancangan piping, konstruksi baja, konstruksi beton) dengan foto besar yang berganti saat dipilih. Di ponsel tampil sebagai akordeon.
- **Portofolio dengan filter dan lightbox.** Lightbox memakai elemen `<dialog>` bawaan browser, bisa dikendalikan dengan panah keyboard dan Esc.
- **Cara kerja, klien, dan legalitas.** Lima langkah kerja, logo lima klien, serta pelat NIB dan status usaha.
- **Kontak tanpa backend.** Tombol WhatsApp (dengan pesan otomatis per layanan), email, peta Google Maps, dan unduhan company profile PDF.
- **Ramah akses.** Navigasi keyboard, fokus terlihat, tautan lewati ke konten, dan animasi dimatikan untuk pengguna yang memilih mengurangi gerakan.
- **SEO dasar.** Meta deskripsi, Open Graph, dan data terstruktur `LocalBusiness`.

## Tangkapan layar

| Layanan | Portofolio |
| --- | --- |
| ![Layanan](docs/screenshots/layanan-desktop.png) | ![Portofolio](docs/screenshots/portofolio-lightbox.png) |

| Cara kerja | Ponsel |
| --- | --- |
| ![Cara kerja](docs/screenshots/cara-kerja-desktop.png) | <img src="docs/screenshots/beranda-ponsel.png" alt="Beranda di ponsel" width="220"> <img src="docs/screenshots/lightbox-ponsel.png" alt="Lightbox di ponsel" width="220"> |

## Teknologi

- [React 19](https://react.dev) dan [Vite 6](https://vite.dev)
- [Tailwind CSS 4](https://tailwindcss.com) lewat plugin `@tailwindcss/vite`
- [lucide-react](https://lucide.dev) untuk ikon
- [Archivo](https://fontsource.org/fonts/archivo) (font variabel, di-host sendiri lewat `@fontsource-variable/archivo`)

## Struktur proyek

```text
├── public/
│   ├── files/            # company profile PDF untuk diunduh
│   ├── images/           # brand, clients, services, gallery
│   ├── og-image.jpg      # pratinjau saat tautan dibagikan (1200x630)
│   └── favicon.png
├── src/
│   ├── components/       # navbar, hero, about, services, gallery, lightbox, ...
│   ├── hooks/            # useInView (animasi saat scroll)
│   ├── i18n/             # content.js (semua teks ID/EN), provider, hook bahasa
│   ├── config.js         # kontak, alamat, NIB, tautan WhatsApp dan email
│   ├── index.css         # tema warna, tipografi, animasi
│   ├── App.jsx
│   └── main.jsx
├── index.html            # meta SEO dan data terstruktur
└── vite.config.js
```

## Menjalankan di komputer

Membutuhkan [Node.js](https://nodejs.org) 20 atau lebih baru.

```bash
npm install
npm run dev       # http://localhost:5173
```

Perintah lain:

```bash
npm run build     # hasil produksi di folder dist
npm run preview   # mencoba hasil build secara lokal
npm run lint      # memeriksa kode dengan ESLint
```

## Mengubah isi

Semua konten dipusatkan agar bisa diubah tanpa menyentuh komponen.

| Yang ingin diubah | Berkas |
| --- | --- |
| Nomor WhatsApp, email, alamat, NIB, titik peta | `src/config.js` |
| Seluruh teks (ID dan EN), layanan, langkah kerja, galeri | `src/i18n/content.js` |
| Foto layanan | `public/images/services/` (ganti berkas dengan nama sama) |
| Foto galeri | `public/images/gallery/`, lalu daftarkan di `gallery.items` pada `content.js` |
| Logo klien dan logo perusahaan | `public/images/clients/`, `public/images/brand/` |
| Company profile yang bisa diunduh | `public/files/Company-Profile-Yohanko.pdf` |
| Warna dan font | bagian `@theme` di `src/index.css` |
| Gambar pratinjau media sosial | `public/og-image.jpg` |

Palet warna mengikuti logo perusahaan: biru `#004A8C`, oranye `#F58A1F`, dengan navy `#0A2540` sebagai warna teks dan latar gelap.

> **Catatan email.** Email kontak saat ini bersifat sementara. Setelah email domain perusahaan aktif, ganti di `src/config.js` dan pada blok JSON-LD di `index.html`.

## Deploy ke Vercel

1. Unggah proyek ini ke repositori GitHub.
2. Di [vercel.com](https://vercel.com), pilih **Add New**, **Project**, lalu impor repositorinya.
3. Vercel mendeteksi Vite otomatis (build `npm run build`, output `dist`). Klik **Deploy**.
4. Untuk domain sendiri, buka **Settings**, **Domains** pada proyek tersebut.

Setelah alamat final diketahui, tambahkan tag `og:image` dan `og:url` dengan alamat lengkap di `index.html` agar pratinjau tautan tampil di WhatsApp dan media sosial.

## Rencana pengembangan

- [x] Tahap 1: struktur halaman, tema biru-oranye, dwibahasa, kontak WhatsApp dan email
- [x] Tahap 2: portofolio dengan lightbox, peta, unduhan company profile, optimasi gambar
- [ ] Mengganti foto dummy dengan foto proyek asli beresolusi tinggi
- [ ] Halaman detail per layanan untuk SEO lokal
- [ ] Domain sendiri dan email perusahaan
- [ ] Analitik pengunjung

## Hak cipta

Logo, foto, dan dokumen company profile adalah milik PT Yohanko Inti Teknika dan pemilik merek terkait (para klien), dan dipakai di sini dengan izin. Repositori ini belum menyertakan lisensi kode; tambahkan berkas `LICENSE` jika ingin membukanya untuk umum.
