# Landing page PT Yohanko Inti Teknika

React + Vite + Tailwind CSS 4. Dwibahasa (ID/EN), tanpa backend.

## Menjalankan

```bash
npm install
npm run dev      # pengembangan, http://localhost:5173
npm run build    # hasil produksi di folder dist
```

## Mengubah isi

| Yang ingin diubah | Berkas |
| --- | --- |
| Nomor WhatsApp, email, alamat, NIB | `src/config.js` |
| Semua teks (ID dan EN), daftar layanan, langkah kerja | `src/i18n/content.js` |
| Foto layanan | `public/images/services/` (ganti berkas dengan nama sama) |
| Logo klien dan logo perusahaan | `public/images/clients/`, `public/images/brand/` |
| Warna dan font | `src/index.css` (bagian `@theme`) |

| Foto galeri dan kategorinya | `gallery.items` di `src/i18n/content.js` (tambahkan berkas ke `public/images/gallery/`) |
| Company profile yang bisa diunduh | Ganti `public/files/Company-Profile-Yohanko.pdf` (nama berkas tetap) |
| Titik peta | `mapEmbedUrl` di `src/config.js` (bisa diganti koordinat) |
| Gambar pratinjau media sosial | `public/og-image.jpg` (1200x630) |

Email saat ini sementara (`rizkygusti93@gmail.com`). Ganti di `src/config.js` dan di blok JSON-LD pada `index.html` setelah email perusahaan aktif.

## Deploy ke Vercel (gratis)

1. Unggah folder ini ke repositori GitHub.
2. Di vercel.com pilih Add New, Project, lalu impor repositorinya.
3. Vercel mendeteksi Vite otomatis (build `npm run build`, output `dist`). Klik Deploy.
4. Saat domain sudah dibeli, tambahkan di Project, Settings, Domains.

Atau lewat terminal: `npx vercel` lalu ikuti petunjuknya.
