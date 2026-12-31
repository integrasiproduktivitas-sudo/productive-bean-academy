/**
 * SATU-SATUNYA file untuk kontak, alamat, media sosial, dan identitas situs.
 * Ubah di sini, seluruh halaman ikut berubah.
 */

/** Penanda untuk informasi yang belum dikonfirmasi. Tampil dengan gaya khusus di situs. */
export const PERLU_DIISI = "[PERLU DIISI]";

export const situs = {
  nama: "Productive Bean Academy",
  deskripsi:
    "Sekolah barista dan bisnis kopi dari Link Productive. Belajar kopi lewat praktik, dari dasar sampai siap kerja atau merintis usaha.",
  /** Alamat resmi situs, dipakai untuk Google dan pratinjau tautan. Tanpa garis miring di akhir. */
  url: "https://productivebean.linkproductive.com",
};

export const induk = {
  nama: "Link Productive",
  perusahaan: "PT Integrasi Produktivitas Indonesia",
};

export const kontak = {
  whatsapp: {
    url: "https://wa.me/628138298543",
    tampil: "+62 813-8298-543",
    internasional: "+628138298543",
  },
  email: "linkproductive@gmail.com",
};

export const kantor = [
  {
    id: "cilegon",
    nama: "Kantor Cilegon",
    jalan: "Office Business BBS III Blok B3 No 9",
    kota: "Cilegon",
    wilayah: "Banten",
    /** Nama di Google Maps, supaya peta menunjuk titik yang tepat */
    peta: "Barista Productive Academy | By Link Productive - Cilegon",
  },
  {
    id: "yogyakarta",
    nama: "Kantor Yogyakarta",
    jalan: "Jl. Daradasih No. 28A, Patangpuluhan, Wirobrajan",
    kota: "Yogyakarta",
    wilayah: "",
    peta: "",
  },
];

/** Praktik berlangsung di kantor Cilegon (dikonfirmasi 25 Desember 2026). */
export const tempatPraktik = kantor[0];
export const lokasiPraktik = `${tempatPraktik.jalan}, ${tempatPraktik.kota}, ${tempatPraktik.wilayah}`;

export const sosial = [
  {
    nama: "Instagram",
    akun: "@productive.bean.academy",
    url: "https://www.instagram.com/productive.bean.academy/",
  },
  {
    nama: "TikTok",
    akun: "@baristara.academy",
    url: "https://www.tiktok.com/@baristara.academy",
  },
  {
    nama: "YouTube",
    akun: "@BaristaraAcademy",
    url: "https://www.youtube.com/@BaristaraAcademy",
  },
];

/** Google Form open call trainer. Kosongkan ("") bila pendaftaran ditutup, bagiannya ikut hilang. */
export const formTrainer =
  "https://docs.google.com/forms/d/e/1FAIpQLSf47nKufI78rfpOlanoUZiSFEXFKsJfwiBVO1YSI5TeD2uT4g/viewform";

export const navigasi = [
  { label: "Beranda", href: "/" },
  { label: "Peluang", href: "/peluang" },
  { label: "Program", href: "/program" },
  { label: "Galeri", href: "/galeri" },
  { label: "Alumni", href: "/alumni" },
  { label: "Tentang & Kontak", href: "/tentang-kontak" },
];
