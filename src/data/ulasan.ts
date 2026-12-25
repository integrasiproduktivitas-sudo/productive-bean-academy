/**
 * Ulasan asli di Google Maps, disalin apa adanya (ejaan dan emoji tidak diubah).
 * Angka penilaian perlu diperbarui manual. Terakhir dicek: 25 Desember 2026.
 */
export const googleUlasan = {
  nilai: "4,9",
  jumlah: 18,
  dicek: "Desember 2026",
  url: "https://www.google.com/maps/place/Barista+Productive+Academy+%7C+By+Link+Productive+-+Cilegon/@-6.0292717,106.0434062,17z/data=!4m8!3m7!1s0x2d8db16dabf6886d:0x96637e551109e692!8m2!3d-6.0292717!4d106.0434062!9m1!1b1!16s%2Fg%2F11xvycwyy2",
};

export type Ulasan = { nama: string; bintang: number; waktu: string; teks: string };

/** Beranda menampilkan enam teratas. Halaman alumni menampilkan semuanya. */
export const daftarUlasan: Ulasan[] = [
  {
    nama: "Sulis Tianingsih",
    bintang: 5,
    waktu: "Februari 2026",
    teks: "Pelatihan barista ini sangat seru dan penuh ilmu baru. Saya tidak hanya belajar teori tentang kopi, tetapi juga langsung praktik membuat espresso, steaming susu, dan latte art. Metode belajarnya interaktif, jadi peserta bisa langsung mencoba dan bertanya.",
  },
  {
    nama: "Siti Assyifa",
    bintang: 5,
    waktu: "Februari 2026",
    teks: "rekomendasi banget buat yang ingin belajar jadi barista, bukan hanya belajar coffee tapi juga non coffee, jangan lupa ikut baristara academy guys! #matchalovers #baristaraacademy #coffeelovers🤫👍🏻",
  },
  {
    nama: "Ayumita30 30",
    bintang: 5,
    waktu: "Januari 2026",
    teks: "pelatihan nya sangat menarik bagi pemula, banyak sekali ilmu yg sangat besar saat pembuatan kopi pertama kali nya",
  },
  {
    nama: "Nazwa Ailsyahira J",
    bintang: 5,
    waktu: "Januari 2026",
    teks: "pelatihannya sangat informatif dan seru, pokonya rekomen banget",
  },
  {
    nama: "Aulia syifa",
    bintang: 5,
    waktu: "Februari 2026",
    teks: "bagus untuk kita yang ingin belajar membuat kopi, recommend 👍👍👍",
  },
  {
    nama: "Nur Aini",
    bintang: 4,
    waktu: "Februari 2026",
    teks: "Menambah wawasan tentang pengenalan kopi",
  },
  {
    nama: "siti hofifah",
    bintang: 5,
    waktu: "Agustus 2026",
    teks: "baguss bgtt pelatihannya wajibb cobaa in pelatihan barista disinii!!!",
  },
  {
    nama: "Kayla Er",
    bintang: 5,
    waktu: "Januari 2026",
    teks: "wahh pelatihanny seruu dan semangattt untuk mengikuti pelatihann baristara🤩🤩",
  },
  {
    nama: "Reifa Azqiyah",
    bintang: 5,
    waktu: "Januari 2026",
    teks: "memiliki aktifitas baru karna baristara academy by link productive",
  },
  {
    nama: "Rena Nuraini",
    bintang: 5,
    waktu: "Januari 2026",
    teks: "Pertama kali pelatihan Kopi seru banget",
  },
  {
    nama: "Hanifah",
    bintang: 5,
    waktu: "Januari 2026",
    teks: "Pelatihan nya seru dan menyenangkan.",
  },
  {
    nama: "Dita Anita",
    bintang: 5,
    waktu: "Januari 2026",
    teks: "Pelatihannya seru bangett👍👍",
  },
];
