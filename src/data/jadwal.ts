/** Jadwal angkatan. Setelah satu angkatan mulai, ganti `angkatanTerdekat` dengan angkatan berikutnya. */
export const angkatanTerdekat = {
  mulai: "Senin, 18 Januari 2027",
  /** Tanggal mulai untuk Google, bentuk tahun-bulan-tanggal */
  mulaiIso: "2027-01-18",
  sebutan: "angkatan Januari 2027",
  jam: "09.00–16.00",
  batasDaftar: "11 Januari",
  paket: [
    { nama: "Starter", lama: "1 hari", selesai: "18 Januari", magang: "" },
    { nama: "Basic", lama: "3 hari", selesai: "20 Januari", magang: "" },
    { nama: "Intensive", lama: "7 hari kelas", selesai: "26 Januari", magang: "Magang 7 hari" },
    { nama: "Professional", lama: "10 hari kelas", selesai: "29 Januari", magang: "" },
    { nama: "Business Launch", lama: "10 hari kelas", selesai: "29 Januari", magang: "Magang 14 hari" },
  ],
};

export const angkatanBerikutnya = [
  { mulai: "29 Maret", kelasGratis: "20 Maret", batasDaftar: "22 Maret" },
  { mulai: "19 April", kelasGratis: "10 April", batasDaftar: "12 April" },
  { mulai: "24 Mei", kelasGratis: "8 Mei", batasDaftar: "14 Mei" },
  { mulai: "21 Juni", kelasGratis: "12 Juni", batasDaftar: "14 Juni" },
];
