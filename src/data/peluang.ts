/**
 * Data peluang kerja dan usaha kopi. Semua angka diambil dari halaman sumbernya
 * pada 25 Desember 2026. Kalau memperbarui angka, perbarui juga `sumber`.
 */
export type Sumber = { nama: string; isi: string; url?: string };

const luar = {
  kedai: {
    nama: "Indonesiabaik.id",
    isi: "Indonesia Juara Tempat Ngopi Dunia, data Point of Interest November 2025",
    url: "https://indonesiabaik.id/infografis/indonesia-juara-tempat-ngopi-dunia",
  },
  gerai: {
    nama: "World Coffee Portal",
    isi: "Pasar gerai kopi bermerek Indonesia dan kinerja Fore Coffee, 6 April 2026",
    url: "https://www.worldcoffeeportal.com/news/fore-coffee-hits-its-stride-after-significant-ipo-year/",
  },
  konsumsi: {
    nama: "USDA",
    isi: "Indonesia Coffee Annual, 15 Mei 2026",
    url: "https://www.fas.usda.gov/data/gain/2026/05/indonesia-coffee-annual",
  },
  gaji: {
    nama: "Jobstreet",
    isi: "Gaji barista di Indonesia, diperbarui 1 Desember 2026",
    url: "https://id.jobstreet.com/id/career-advice/role/barista/salary",
  },
  gajiCilegon: {
    nama: "Jobstreet",
    isi: "Gaji barista di Cilegon, diperbarui 1 Desember 2026",
    url: "https://id.jobstreet.com/id/career-advice/role/barista/salary/in-cilegon",
  },
};

export const sumber = {
  ...luar,
  /** Perkiraan sendiri, jadi tidak ada tautannya. */
  modal: { nama: "Perkiraan akademi", isi: "Perkiraan modal usaha kopi, dari FAQ Program Barista & Bisnis Kopi" } as Sumber,
};

export const angkaPasar = [
  {
    angka: "461.991",
    judul: "kedai kopi di Indonesia",
    teks: "Terbanyak di dunia, dari warung kopi tradisional sampai kafe modern.",
    sumber: sumber.kedai,
  },
  {
    angka: "670+",
    judul: "gerai kopi bermerek baru pada 2025",
    teks: "Totalnya kini lebih dari 7.000 gerai, dan diperkirakan melewati 10.400 pada akhir 2030.",
    sumber: sumber.gerai,
  },
  {
    angka: "290 juta kg",
    judul: "perkiraan konsumsi kopi setahun",
    teks: "Setara 4,83 juta karung isi 60 kg untuk 2026/27. Permintaannya stabil dari tahun ke tahun.",
    sumber: sumber.konsumsi,
  },
];

export const gajiBarista = [
  { tempat: "Rata-rata Indonesia", nilai: "Rp2,5–3,5 juta" },
  { tempat: "Cilegon", nilai: "Rp2,6–2,9 juta" },
  { tempat: "Badung, Bali", nilai: "Rp3,6 juta" },
  { tempat: "Depok", nilai: "Rp3,8 juta" },
  { tempat: "Klungkung, Bali", nilai: "Rp4,3 juta" },
  { tempat: "Batam", nilai: "Rp5 juta" },
];

export const modalUsaha = [
  { tempat: "Kopi to go sederhana", nilai: "Rp8–15 juta" },
  { tempat: "Booth kecil di mal", nilai: "Rp15–25 juta" },
  { tempat: "Kedai kecil dalam ruangan", nilai: "Rp25–50 juta" },
];
