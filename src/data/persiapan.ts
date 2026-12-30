/** Bahan yang dibawa pulang dan yang perlu disiapkan, tampil di kedua halaman program. */
export const bahanSemuaPaket = "Modul Barista, latihan di rumah 14 hari, dan sertifikat pelatihan";

export const bahanTambahan: Record<string, { paket: string; isi: string }[]> = {
  "barista-profesional": [
    { paket: "Intensive", isi: "Ditambah Buku Magang dan keterangan kompetensi praktik" },
  ],
  "barista-bisnis-kopi": [
    { paket: "Professional", isi: "Ditambah Modul Bisnis dan template hitungan usaha" },
    { paket: "Business Launch", isi: "Isi Professional, ditambah Buku Magang dan surat rekomendasi magang" },
  ],
};

export const persiapan = [
  { judul: "Sepatu tertutup yang tidak licin", isi: "Lantai bar bisa basah, dan airnya panas." },
  { judul: "Rambut diikat, tanpa cincin dan gelang", isi: "Supaya minuman tetap bersih." },
  { judul: "Alat tulis", isi: "Modulnya kamu isi sendiri sambil praktik." },
  { judul: "Kabari mentor soal kesehatanmu", isi: "Misalnya alergi, sedang hamil, atau harus membatasi kafein." },
];
