# Productive Bean Academy

Situs sekolah barista dan bisnis kopi, bagian dari ekosistem Link Productive.
Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui.

## Menjalankan

```bash
npm install
npm run dev
```

Versi produksi: `npm run build` lalu `npm start`.

## Mengubah isi

| Yang diubah | File |
| --- | --- |
| Kontak, alamat, media sosial, lokasi praktik, tautan formulir trainer | `src/config/situs.ts` |
| Halaman tautan untuk bio (`/link`) | `src/app/link/page.tsx` |
| Program: materi, alat, paket, biaya, jadwal, mentor, sertifikat, FAQ program | `src/data/program.ts` |
| FAQ beranda | `src/data/faq.ts` |
| Foto (versi kecilnya dibuat otomatis saat build) | `src/assets` |
| Kuis paket di Beranda | `src/data/kuis.ts` |
| Cuplikan modul di Beranda | `src/data/modul.ts` (gambar di `src/assets/modul`) |
| Lowongan barista (hanya lewat tautan khusus) | `src/data/lowongan.ts` |
| Rincian, biaya, DP, dan promo tiap paket | `src/data/program.ts` |
| Jadwal angkatan setahun dan tanggal kelas gratis | `src/data/jadwal.ts` |
| Porsi praktik tiap paket | `src/data/praktik.ts` |
| Bahan dan persiapan kelas | `src/data/persiapan.ts` |
| Kelas gratis | `src/data/kelas-gratis.ts` |
| Manfaat peserta dan alumni | `src/data/manfaat.ts` (logo di `src/assets/logo`) |
| Logo mitra | `src/data/mitra.ts` |
| Tempat magang (Rata Coffee) | `src/data/magang.ts` |
| Angka peluang, gaji, modal, dan sumbernya | `src/data/peluang.ts` |
| Alumni | `src/data/alumni.ts` (foto di `src/assets/alumni`) |
| Testimoni dan nilai Google | `src/data/ulasan.ts` |
| Kolase beranda | `src/components/kolase-hero.tsx` |
| Galeri | `src/data/galeri.ts` (foto di `src/assets/galeri`) |
| Pesan otomatis WhatsApp | `src/lib/whatsapp.ts` |

Informasi yang belum pasti memakai `PERLU_DIISI`. Lihat semua yang tersisa:

```bash
grep -rn "PERLU_DIISI" src/config src/data src/app
```

## Sebelum tayang

1. Alamat situs ada di `url` pada `src/config/situs.ts` (sekarang `https://productivebean.linkproductive.com`). Dipakai untuk canonical, sitemap, dan structured data.
2. Foto latte art di `src/data/galeri.ts` masih ilustrasi dari Unsplash. Ganti dengan karya peserta kalau sudah ada. Setelah angka biaya dan tanggal kelas pasti, isi di `src/data/program.ts`, lalu tambahkan `offers` dan `hasCourseInstance` di `src/lib/seo.ts`.
