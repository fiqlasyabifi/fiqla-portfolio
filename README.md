# FIQLA SYABIFI — Personal Portfolio

Portfolio multi-halaman dengan konsep **scrapbook editorial**: kertas bergaris, sticky notes, elemen polaroid, warna aksen pastel, dan animasi scroll/parallax.

## Teknologi

- Next.js App Router + TypeScript
- Tailwind CSS v4
- Motion for React (`motion/react`)
- Lucide React
- Siap deploy ke Vercel

## Persyaratan

- Node.js 20.9 atau lebih baru
- npm 10+ (atau pnpm/yarn)

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Build untuk produksi

```bash
npm run lint
npm run build
npm run start
```

## Struktur halaman

- `/` — Home
- `/about` — Profil, pendidikan, skill, dan pengalaman
- `/case-study` — Galeri proyek
- `/case-study/[slug]` — Detail tiap proyek
- `/playground` — Publikasi, karya, dan eksperimen
- `/contact` — Kontak

## Personalisasi yang perlu dilakukan

1. **Foto profil:** letakkan foto yang ingin digunakan di `public/images/profile/` lalu ubah `src` pada `src/components/home-hero.tsx` atau `src/app/about/page.tsx`.
2. **Screenshot proyek:** folder `public/images/projects/` saat ini berisi ilustrasi antarmuka buatan (SVG) sebagai placeholder visual, bukan screenshot produk asli. Ganti dengan screenshot yang sudah mendapat izin sebelum website dipublikasikan.
3. **CV:** letakkan PDF CV terbaru di `public/cv/fiqla-syabifi-cv.pdf`. Setelah itu, tambahkan tautan unduhan pada `src/components/navbar.tsx` atau `src/app/contact/page.tsx`.
4. **LinkedIn:** tambahkan URL LinkedIn pada `src/lib/site.ts` setelah profil diperbarui.
5. **Data proyek:** seluruh judul, deskripsi, role, stack, dan kontribusi dikelola di `src/data/projects.ts`.
6. **Publikasi:** metadata jurnal dikelola di `src/data/publications.ts`.
7. **Warna dan ornamen:** ubah variabel pada `src/app/globals.css`.

## Deploy gratis ke Vercel

1. Buat repository baru di GitHub, misalnya `fiqla-portfolio`.
2. Upload seluruh isi folder proyek ini ke repository.
3. Login ke [Vercel](https://vercel.com/) menggunakan GitHub.
4. Pilih **Add New → Project**, lalu import repository `fiqla-portfolio`.
5. Framework preset akan terdeteksi sebagai Next.js. Biarkan Build Command dan Output Directory menggunakan pengaturan default.
6. Klik **Deploy**. Setelah selesai, Vercel memberikan URL `*.vercel.app`.
7. Setiap `git push` ke branch yang terhubung akan memicu deployment baru.

Tidak ada environment variable yang wajib untuk versi statis ini.

## Catatan kualitas dan privasi

- Hormati `prefers-reduced-motion`; animasi dikurangi untuk pengguna yang mengaktifkan pengaturan tersebut.
- Jangan unggah data keuangan SIPD, data pengguna perusahaan, rekaman CCTV, atau identitas wajah tanpa izin.
- Untuk Smoking Detection Campus, gunakan rekaman uji dan data wajah yang memiliki izin.
- Proyek FHRI Legal diberi status **pengembangan selesai, belum diluncurkan** agar tidak memberi kesan sudah live.
- Isi portofolio membedakan kontribusi Fiqla dengan komponen yang dibuat anggota tim lain.

## Sumber dokumentasi

- Next.js: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- Motion: https://motion.dev/docs/react
- Vercel: https://vercel.com/docs
