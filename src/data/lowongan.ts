/**
 * Halaman lowongan barista. Hanya terbuka lewat tautan khusus, tidak ada di menu, sitemap, atau Google.
 *
 * Repo ini publik, jadi JANGAN tulis alamat halamannya di sini. Yang disimpan hanya sidik (SHA-256)
 * dari kode di ujung tautan. Untuk mengganti tautan, buat kode acak baru lalu ganti sidiknya:
 *   printf %s "kode-baru" | sha256sum
 */
export const sidikKode = "6fce4f49b5a7e83551e2b3179580c13ec144f003bcef58e5e40b766db7495a9a";

export type Loker = {
  wilayah: string;
  posisi: string;
  tempat: string;
  lokasi: string;
  /** Kosongkan kalau iklannya tidak menyebut. Jangan ditebak. */
  gaji?: string;
  pengalaman?: string;
  syarat: string;
  /** Hari terakhir melamar, YYYY-MM-DD. Setelah lewat, loker hilang sendiri dari halaman. */
  tutup: string;
  sumber: string;
  tautan: string;
};

/** Tanggal terakhir semua iklan di bawah dibuka satu per satu. */
export const diperiksa = "2026-12-31";

/** Diringkas dari iklan umum di situs loker. Isinya hanya yang tertulis di iklan. */
const semuaLoker: Loker[] = [
  {
    "wilayah": "Cilegon dan Serang",
    "posisi": "Rider kopi keliling",
    "tempat": "Sejuta Jiwa (Jiwa Group)",
    "lokasi": "Cilegon dan Serang",
    "gaji": "Rp1.500.000 sampai Rp6.000.000 per bulan",
    "pengalaman": "Tidak wajib",
    "syarat": "Usia maksimal 55 tahun, bisa mengendarai motor dan sepeda, punya HP Android",
    "tutup": "2027-01-01",
    "sumber": "KitaLulus",
    "tautan": "https://www.kitalulus.com/lowongan/detail/rider-kopi-sejuta-jiwa-area-cilegon-serang-qbtn"
  },
  {
    "wilayah": "Cilegon dan Serang",
    "posisi": "Barista",
    "tempat": "Sekala Coffee",
    "lokasi": "Kota Serang",
    "pengalaman": "Minimal 1 tahun",
    "syarat": "Usia maksimal 25 tahun, CV memakai foto",
    "tutup": "2027-01-04",
    "sumber": "KitaLulus",
    "tautan": "https://www.kitalulus.com/lowongan/detail/barista-hhsm",
    "gaji": "Dapat dinegosiasikan"
  },
  {
    "wilayah": "Tangerang dan Tangerang Selatan",
    "posisi": "Bar staff",
    "tempat": "Clay Coffee Space",
    "lokasi": "Pondok Aren, Tangerang Selatan",
    "pengalaman": "Diutamakan, lulusan baru boleh melamar",
    "syarat": "Usia 18 sampai 28 tahun, minimal SMA/SMK, siap kerja shift",
    "tutup": "2027-01-25",
    "sumber": "KitaLulus",
    "tautan": "https://www.kitalulus.com/lowongan/detail/bar-staff-phvn",
    "gaji": "Dapat dinegosiasikan"
  },
  {
    "wilayah": "Tangerang dan Tangerang Selatan",
    "posisi": "Barista keliling",
    "tempat": "Jago Coffee",
    "lokasi": "Cimone, Kota Tangerang",
    "gaji": "Rp3.000.000 sampai Rp9.000.000 per bulan",
    "pengalaman": "Tidak wajib, pengalaman jualan jadi nilai tambah",
    "syarat": "Usia maksimal 28 tahun, minimal SMA/SMK, bisa mengendarai sepeda atau motor",
    "tutup": "2027-01-28",
    "sumber": "KitaLulus",
    "tautan": "https://www.kitalulus.com/lowongan/detail/mobile-barista-jagoan-depot-tangerang-cimone-2key"
  },
  {
    "wilayah": "Tangerang dan Tangerang Selatan",
    "posisi": "Barista",
    "tempat": "Oddity Coffee",
    "lokasi": "Tangerang Selatan",
    "syarat": "Bisa latte art, manual brew, dan mengoperasikan alat kopi",
    "tutup": "2027-01-20",
    "sumber": "KitaLulus",
    "tautan": "https://www.kitalulus.com/lowongan/detail/barista-b1rk",
    "pengalaman": "Minimal 2 tahun",
    "gaji": "Dapat dinegosiasikan"
  },
  {
    "wilayah": "Tangerang dan Tangerang Selatan",
    "posisi": "Barista",
    "tempat": "Joca Coffee (Jantra Group)",
    "lokasi": "Tangerang Selatan, Jakarta, atau Bogor",
    "gaji": "Rp2.500.000 sampai Rp3.750.000 per bulan",
    "pengalaman": "Minimal 1 tahun",
    "syarat": "Usia maksimal 30 tahun, minimal SMA/SMK, paham biji kopi dan metode seduh",
    "tutup": "2027-01-14",
    "sumber": "KitaLulus",
    "tautan": "https://www.kitalulus.com/lowongan/detail/barista-joca-coffee-znmi"
  },
  {
    "wilayah": "Tangerang dan Tangerang Selatan",
    "posisi": "Barista",
    "tempat": "First Crack Coffee",
    "lokasi": "Kota Tangerang",
    "pengalaman": "Minimal 1 tahun",
    "syarat": "Siap kerja shift",
    "tutup": "2027-01-11",
    "sumber": "KitaLulus",
    "tautan": "https://www.kitalulus.com/lowongan/detail/barista-tangerang-bucs",
    "gaji": "Dapat dinegosiasikan"
  },
  {
    "wilayah": "Tangerang dan Tangerang Selatan",
    "posisi": "Barista",
    "tempat": "Gwen's Space",
    "lokasi": "Tangerang Selatan",
    "pengalaman": "Berpengalaman",
    "syarat": "Komunikatif, bisa bekerja dalam tim",
    "tutup": "2027-01-11",
    "sumber": "KitaLulus",
    "tautan": "https://www.kitalulus.com/lowongan/detail/barista-0wvr",
    "gaji": "Dapat dinegosiasikan"
  },
  {
    "wilayah": "Tangerang dan Tangerang Selatan",
    "posisi": "Barista",
    "tempat": "Kembang Kawung",
    "lokasi": "Gading Serpong atau Kelapa Gading",
    "pengalaman": "Minimal 2 tahun",
    "syarat": "Siap ditempatkan di salah satu lokasi",
    "tutup": "2027-01-07",
    "sumber": "KitaLulus",
    "tautan": "https://www.kitalulus.com/lowongan/detail/barista-gading-serpong-q6ku",
    "gaji": "Dapat dinegosiasikan"
  },
  {
    "wilayah": "Tangerang dan Tangerang Selatan",
    "posisi": "Barista",
    "tempat": "Koop Coffee",
    "lokasi": "Tangerang Selatan",
    "pengalaman": "Minimal 1 tahun",
    "syarat": "Usia 20 sampai 35 tahun, paham espresso dan kalibrasi",
    "tutup": "2027-01-04",
    "sumber": "KitaLulus",
    "tautan": "https://www.kitalulus.com/lowongan/detail/barista-mwea",
    "gaji": "Dapat dinegosiasikan"
  },
  {
    "wilayah": "Tangerang dan Tangerang Selatan",
    "posisi": "Barista",
    "tempat": "Diadon Cakes",
    "lokasi": "Gading Serpong",
    "pengalaman": "Minimal 1 tahun",
    "syarat": "Usia maksimal 28 tahun, minimal SMA/SMK, bisa latte art",
    "tutup": "2027-01-04",
    "sumber": "KitaLulus",
    "tautan": "https://www.kitalulus.com/lowongan/detail/barista-8ipy",
    "gaji": "Dapat dinegosiasikan"
  },
  {
    "wilayah": "Jakarta dan Bogor",
    "posisi": "Barista paruh waktu",
    "tempat": "Megaze Coffee",
    "lokasi": "Jakarta Barat",
    "gaji": "Rp2.000.000 sampai Rp3.500.000 per bulan",
    "syarat": "Perempuan, usia maksimal 30 tahun, terampil sebagai barista dan menyiapkan makanan",
    "tutup": "2027-01-27",
    "sumber": "KitaLulus",
    "tautan": "https://www.kitalulus.com/lowongan/detail/barista-wrla",
    "pengalaman": "Minimal 1 tahun"
  },
  {
    "wilayah": "Jakarta dan Bogor",
    "posisi": "Barista keliling",
    "tempat": "Jago Coffee",
    "lokasi": "Cengkareng, Jakarta Barat",
    "gaji": "Rp3.000.000 sampai Rp5.000.000 per bulan",
    "syarat": "Berjualan dengan sepeda listrik di lokasi yang ditentukan",
    "tutup": "2027-01-27",
    "sumber": "KitaLulus",
    "tautan": "https://www.kitalulus.com/lowongan/detail/mobile-barista-cengkareng-75wg",
    "pengalaman": "Tidak wajib"
  },
  {
    "wilayah": "Jakarta dan Bogor",
    "posisi": "Barista",
    "tempat": "Saap Thai",
    "lokasi": "Jakarta Selatan",
    "pengalaman": "Minimal 1 tahun di F&B",
    "syarat": "Komunikasi dan pelayanan yang baik",
    "tutup": "2027-01-14",
    "sumber": "KitaLulus",
    "tautan": "https://www.kitalulus.com/lowongan/detail/barista-kljg",
    "gaji": "Dapat dinegosiasikan"
  },
  {
    "wilayah": "Jakarta dan Bogor",
    "posisi": "Barista",
    "tempat": "Matchaman",
    "lokasi": "Melawai, Jakarta Selatan",
    "pengalaman": "Pengalaman F&B 1 tahun jadi nilai tambah",
    "syarat": "Minimal SMA/SMK, siap kerja shift",
    "tutup": "2027-01-21",
    "sumber": "Loker Tangerang",
    "tautan": "https://www.lokertangerang.id/2026/12/barista-matchaman.html"
  },
  {
    "wilayah": "Jakarta dan Bogor",
    "posisi": "Barista",
    "tempat": "Maiku Tiramisu",
    "lokasi": "Melawai, Jakarta Selatan",
    "pengalaman": "Pengalaman barista 1 tahun jadi nilai tambah",
    "syarat": "Minimal SMA/SMK, siap kerja shift",
    "tutup": "2027-01-14",
    "sumber": "Loker Tangerang",
    "tautan": "https://www.lokertangerang.id/2026/12/barista-maiku-tiramisu.html"
  },
  {
    "wilayah": "Jakarta dan Bogor",
    "posisi": "Head barista",
    "tempat": "Bento Kopi",
    "lokasi": "Dramaga, Bogor",
    "pengalaman": "Minimal 1 tahun sebagai barista",
    "syarat": "Usia minimal 24 tahun, bisa memimpin tim dan mengatur stok",
    "tutup": "2027-01-23",
    "sumber": "Loker Tangerang",
    "tautan": "https://www.lokertangerang.id/2026/12/head-barista-bento-kopi.html"
  },
  {
    "wilayah": "Yogyakarta dan Sleman",
    "posisi": "Barista",
    "tempat": "Joglo Kapulogo",
    "lokasi": "Sleman",
    "pengalaman": "Minimal 1 tahun",
    "syarat": "Bisa mengoperasikan kasir, siap kerja akhir pekan",
    "tutup": "2027-01-15",
    "sumber": "KitaLulus",
    "tautan": "https://www.kitalulus.com/lowongan/detail/barista-pjtc",
    "gaji": "Dapat dinegosiasikan"
  },
  {
    "wilayah": "Yogyakarta dan Sleman",
    "posisi": "Barista",
    "tempat": "KVille Kaliurang",
    "lokasi": "Sleman",
    "pengalaman": "Berpengalaman",
    "syarat": "Komunikatif, bisa bekerja dalam tim",
    "tutup": "2027-01-15",
    "sumber": "KitaLulus",
    "tautan": "https://www.kitalulus.com/lowongan/detail/barista-lfnk",
    "gaji": "Dapat dinegosiasikan"
  },
  {
    "wilayah": "Yogyakarta dan Sleman",
    "posisi": "Barista paruh waktu",
    "tempat": "Personality Kopi",
    "lokasi": "Kota Yogyakarta",
    "pengalaman": "Tidak wajib",
    "syarat": "Siap kerja shift pagi, malam, dan hari libur",
    "tutup": "2027-01-13",
    "sumber": "KitaLulus",
    "tautan": "https://www.kitalulus.com/lowongan/detail/part-time-barista-q4ia",
    "gaji": "Dapat dinegosiasikan"
  },
  {
    "wilayah": "Yogyakarta dan Sleman",
    "posisi": "Barista",
    "tempat": "Canopea",
    "lokasi": "Kota Yogyakarta",
    "pengalaman": "Minimal 6 bulan di F&B",
    "syarat": "Usia maksimal 27 tahun",
    "tutup": "2027-01-13",
    "sumber": "KitaLulus",
    "tautan": "https://www.kitalulus.com/lowongan/detail/barista-8gqh",
    "gaji": "Dapat dinegosiasikan"
  },
  {
    "wilayah": "Yogyakarta dan Sleman",
    "posisi": "Barista",
    "tempat": "Hexagon Coffee",
    "lokasi": "Kota Yogyakarta",
    "pengalaman": "Jadi nilai tambah",
    "syarat": "Bisa latte art",
    "tutup": "2027-01-10",
    "sumber": "KitaLulus",
    "tautan": "https://www.kitalulus.com/lowongan/detail/barista-socl",
    "gaji": "Dapat dinegosiasikan"
  },
  {
    "wilayah": "Yogyakarta dan Sleman",
    "posisi": "Junior barista",
    "tempat": "Mor Café and Beauty",
    "lokasi": "Kota Yogyakarta",
    "pengalaman": "Minimal 1 tahun",
    "syarat": "Usia maksimal 28 tahun, tinggal di Yogyakarta",
    "tutup": "2027-01-10",
    "sumber": "KitaLulus",
    "tautan": "https://www.kitalulus.com/lowongan/detail/junior-barista-hh2s",
    "gaji": "Dapat dinegosiasikan"
  }
];

/** Loker yang belum lewat tanggal tutup menurut waktu Jakarta. */
export function lokerTerbuka(): Loker[] {
  const hariIni = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(new Date());
  return semuaLoker.filter((l) => l.tutup >= hariIni);
}
