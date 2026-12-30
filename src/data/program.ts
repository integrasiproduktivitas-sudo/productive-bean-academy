import type { StaticImageData } from "next/image";
import { rupiah } from "@/lib/utils";
import { lokasiPraktik } from "@/config/situs";
import { JAM_KELAS } from "@/data/jadwal";
import type { TanyaJawab } from "@/data/faq";
import fotoEspresso from "@/assets/galeri/kelas-mesin-espresso.jpg";
import fotoMesin from "@/assets/galeri/latihan-grinder-mesin.jpg";

export type Modul = { judul: string; isi: string[] };

export type Paket = {
  nama: string;
  ringkas: string;
  cocok: string;
  lama: string;
  kuota: string;
  /** Harga dalam rupiah. DP, FAQ, dan data untuk Google ikut berubah dari angka ini. */
  biaya: number;
  kegiatan: { kapan: string; isi: string }[];
  bisa: string[];
  dukungan: string;
  belum: string;
};

export type Program = {
  slug: string;
  nama: string;
  /** Kalimat pilihan jalur di beranda */
  jalur: string;
  ringkas: string;
  deskripsiSeo: string;
  untuk: string[];
  catatanPeserta: string;
  tujuan: string;
  /** Magang di Rata Coffee: `singkat` untuk kartu dan tabel, `rinci` untuk bagian magang */
  magang: { singkat: string; rinci: string };
  /** Materi yang hanya ada di program ini (dipakai di beranda dan tabel) */
  materi: string[];
  modul: Modul[];
  hasil: string[];
  alat: string[];
  catatanAlat: string;
  foto: { src: StaticImageData; alt: string; label: string; posisi?: string };
  /** Sumber: berkas 8-penjelasan-paket dari pemilik */
  paket: Paket[];
  catatanPaket: string;
  info: {
    durasi: string;
    jadwal: string;
    biaya: string;
    lokasiPraktik: string;
    mentor: string;
    sertifikat: string;
  };
  faq: TanyaJawab[];
};

/** Bagian harga yang dibayar sebagai DP. Starter langsung lunas. */
const BAGIAN_DP = 0.5;
export const caraBayar = (k: Paket) =>
  k.nama === "Starter" ? "Langsung lunas" : `DP ${rupiah(k.biaya * BAGIAN_DP)}`;

export const aturanDp = "DP 50%, lalu lunas sebelum kelas mulai. Paket Starter langsung lunas.";
export const promo = "Potongan 10% untuk lima pendaftar pertama di tiap angkatan.";
export const naikPaket = "Dari Professional ke Business Launch cukup tambah Rp2.000.000, selama kuotanya masih ada.";

export const labelInfo: Record<keyof Program["info"], string> = {
  durasi: "Durasi",
  jadwal: "Jadwal",
  biaya: "Biaya",
  lokasiPraktik: "Lokasi praktik",
  mentor: "Mentor",
  sertifikat: "Sertifikat",
};

export const programBarista: Program = {
  slug: "barista-profesional",
  nama: "Program Barista Profesional",
  jalur: "Mau kerja sebagai barista",
  ringkas:
    "Mulai dari mengenal biji kopi, lalu berlatih espresso, susu, manual brew, dan pelayanan sampai terbiasa dengan alur kerja di balik bar.",
  deskripsiSeo:
    "Pelatihan barista untuk pemula, fresh graduate, dan pencari kerja: espresso, kalibrasi grinder, steaming susu, manual brew, latte art dasar, dan simulasi kerja.",
  untuk: ["Pemula", "Fresh graduate", "Pencari kerja", "Pencinta kopi"],
  catatanPeserta:
    "Belum pernah menyentuh mesin espresso tidak masalah. Yang dibutuhkan adalah niat belajar dan kesiapan untuk praktik.",
  tujuan: "Siap melamar kerja sebagai barista",
  magang: {
    singkat: "7 hari di Rata Coffee, untuk paket Intensive",
    rinci: "Termasuk di paket Intensive: 7 hari, setelah semua materi selesai.",
  },
  materi: [
    "Dasar kopi dan espresso",
    "Kalibrasi grinder",
    "Steaming susu",
    "Manual brew",
    "Latte art dasar",
    "Pelayanan pelanggan",
    "Simulasi kerja",
    "SOP kedai kopi",
  ],
  modul: [
    {
      judul: "Mengenal kopi",
      isi: [
        "Sejarah dan perkembangan kopi",
        "Arabika, Robusta, dan Liberika",
        "Proses pascapanen: washed, honey, natural",
      ],
    },
    {
      judul: "Dasar profesi barista",
      isi: [
        "Peran dan etika kerja barista",
        "SOP kerja dan penataan area bar",
        "Kebersihan dan keselamatan kerja",
      ],
    },
    {
      judul: "Espresso dan kalibrasi grinder",
      isi: [
        "Mengoperasikan mesin espresso dan grinder",
        "Grinding, dosing, tamping, dan ekstraksi",
        "Kalibrasi agar rasa espresso konsisten",
      ],
    },
    {
      judul: "Susu, latte art, dan manual brew",
      isi: [
        "Steaming susu dan latte art dasar",
        "Cappuccino, latte, dan flat white",
        "Manual brew: V60, French press, dan tubruk",
      ],
    },
    {
      judul: "Rasa dan kontrol kualitas",
      isi: [
        "Dasar cupping",
        "Mengenali aroma, rasa, body, dan aftertaste",
        "Standar kualitas minuman kopi",
      ],
    },
    {
      judul: "Simulasi kerja dan pelayanan",
      isi: [
        "Bermain peran sebagai barista di kedai",
        "Latihan kecepatan dan pelayanan",
        "Menghadapi pelanggan dan keluhan dasar",
      ],
    },
  ],
  hasil: [
    "Menguasai teknik barista tingkat dasar sampai menengah",
    "Memahami SOP dan ritme kerja di kedai kopi",
    "Lebih percaya diri saat melamar kerja",
  ],
  alat: [
    "Mesin espresso",
    "Grinder",
    "Portafilter dan tamper",
    "Alat steaming susu",
    "Dripper V60",
    "French press",
    "Ketel seduh",
    "Timbangan kopi",
  ],
  catatanAlat: "Kamu tidak wajib punya mesin sendiri untuk ikut pelatihan.",
  foto: {
    src: fotoEspresso,
    alt: "Mentor menunjukkan cara memakai mesin espresso kepada seorang peserta bercelemek",
    label: "Belajar mesin espresso",
    posisi: "50% 45%",
  },
  paket: [
    {
      nama: "Starter",
      ringkas: "Kenalan dengan kopi dalam satu hari, lalu pulang setelah membuat espresso pertamamu.",
      cocok: "Kamu yang penasaran dengan kopi dan belum yakin mau mendalaminya.",
      lama: "1 hari",
      kuota: "Maksimal 15 peserta",
      biaya: 750_000,
      kegiatan: [
        {
          kapan: "Hari 1",
          isi: "Mengenal jenis dan proses kopi, mencicipi tiga kopi, lalu mencoba enam langkah membuat espresso. Busa susu dan seduh V60 dicontohkan mentor.",
        },
      ],
      bisa: ["Menyebut perbedaan rasa kopi", "Membuat espresso dengan panduan", "Menjaga kebersihan dasar di bar"],
      dukungan: "Masuk grup alumni, dengan info lowongan kerja.",
      belum: "Praktik busa susu, seduh manual, dan konsultasi mentor.",
    },
    {
      nama: "Basic",
      ringkas: "Belajar dua dasar minuman kedai: espresso yang rasanya pas dan susu yang busanya halus.",
      cocok: "Kamu yang ingin bisa membuat kopi susu sendiri, di rumah atau sebagai bekal awal bekerja.",
      lama: "3 hari",
      kuota: "Maksimal 12 peserta mulai hari ke-2",
      biaya: 1_750_000,
      kegiatan: [
        { kapan: "Hari 1", isi: "Mengenal kopi, mencicipi, dan espresso pertama." },
        {
          kapan: "Hari 2",
          isi: "Berlatih espresso berulang, lalu memperbaiki rasa yang terlalu asam atau pahit. Kalibrasi grinder dicontohkan mentor.",
        },
        { kapan: "Hari 3", isi: "Steaming susu, latte art pola hati, dan penilaian singkat 15 menit bersama mentor." },
      ],
      bisa: [
        "Membuat espresso sesuai resep",
        "Mengenali rasa yang salah dan cara memperbaikinya",
        "Membuat busa susu yang halus untuk latte",
      ],
      dukungan: "Konsultasi dengan mentor selama 7 hari.",
      belum: "Praktik seduh manual, simulasi kedai, dan magang.",
    },
    {
      nama: "Intensive",
      ringkas: "Latihan lengkap di kelas kecil, lalu bekerja sungguhan di kedai selama tujuh hari.",
      cocok: "Kamu yang ingin melamar kerja sebagai barista dan butuh pengalaman nyata.",
      lama: "7 hari kelas, lalu 7 hari magang",
      kuota: "Maksimal 8 peserta mulai hari ke-4",
      biaya: 3_250_000,
      kegiatan: [
        { kapan: "Hari 1–3", isi: "Mengenal kopi, espresso, busa susu, dan latte art dasar." },
        { kapan: "Hari 4", isi: "Kalibrasi grinder dan membuat enam shot yang konsisten." },
        { kapan: "Hari 5", isi: "Seduh manual: V60, French press, dan tubruk." },
        { kapan: "Hari 6", isi: "Enam menu klasik, matcha dan teh, menu kreasi, serta modal per cup." },
        { kapan: "Hari 7", isi: "Pelayanan, simulasi antrean, ujian praktik, dan kuis teori." },
        {
          kapan: "Magang",
          isi: "Di Rata Coffee: kasir, espresso, menu susu, seduh manual, sampai memegang satu shift penuh.",
        },
      ],
      bisa: [
        "Menjaga rasa minuman tetap sama",
        "Melayani pelanggan dan menangani keluhan",
        "Bekerja mengikuti SOP kedai",
      ],
      dukungan: "Konsultasi 30 hari, keterangan kompetensi praktik, dan pendampingan sebelum wawancara kerja.",
      belum: "Materi bisnis dan surat rekomendasi magang.",
    },
  ],
  catatanPaket:
    "Semua paket memegang mesin espresso. Makin tinggi paketnya, makin banyak jam praktik dan makin kecil kelasnya.",
  info: {
    durasi: "Starter 1 hari, Basic 3 hari, Intensive 7 hari ditambah magang 7 hari",
    jadwal: `Sebulan sekali sepanjang 2027, kecuali saat puasa dan Lebaran. Senin–Jumat, pukul ${JAM_KELAS}`,
    biaya: "Rp750.000 sampai Rp3.250.000, mengikuti paket. DP 50%, kecuali Starter yang langsung lunas",
    lokasiPraktik,
    mentor: "Praktisi industri kopi",
    sertifikat: "Sertifikat Pelatihan Barista Profesional",
  },
  faq: [
    {
      tanya: "Apakah ada magangnya?",
      jawab:
        "Ada di paket Intensive: 7 hari di Rata Coffee setelah semua materi selesai. Rata Coffee adalah coffee shop di Cilegon yang satu jaringan dengan akademi. Paket Starter dan Basic tidak termasuk magang.",
    },
    {
      tanya: "Apakah saya benar-benar memegang mesin espresso?",
      jawab:
        "Ya. Peserta tidak hanya melihat demo, tetapi ikut mengoperasikan mesin espresso dan belajar memperbaiki hasil shot.",
    },
    {
      tanya: "Kalau satu teknik belum bisa, boleh diulang?",
      jawab:
        "Boleh. Selama sesi praktik berlangsung, kamu bisa mengulang sesuai waktu yang tersedia.",
    },
    {
      tanya: "Bagaimana perkembangan saya dinilai?",
      jawab:
        "Lewat pengamatan langsung saat praktik, penilaian rasa dan tampilan minuman, serta simulasi pelayanan. Dari situ kamu tahu apa yang sudah kuat dan apa yang perlu dilatih lagi.",
    },
    {
      tanya: "Bagaimana latihan di rumah tanpa alat?",
      jawab:
        "Kamu mendapat checklist latihan, panduan rasio, dan saran alat minimal, jadi tidak perlu membeli mesin sendiri.",
    },
    {
      tanya: "Setelah selesai, apakah dijamin dapat kerja?",
      jawab:
        "Tidak ada jaminan penempatan kerja. Kami membantu lewat info lowongan, pendampingan interview, dan grup alumni. Hasilnya tetap bergantung pada kemampuan dan kesiapanmu.",
    },
    {
      tanya: "Berapa biayanya dan kapan jadwalnya?",
      jawab:
        `Kelas dibuka sebulan sekali sepanjang 2027, kecuali saat puasa dan Lebaran. Semua tanggalnya ada di halaman Program. Biayanya Rp750.000 untuk Starter, Rp1.750.000 untuk Basic, dan Rp3.250.000 untuk Intensive. ${aturanDp} ${promo}`,
    },
    {
      tanya: "Bagaimana kalau saya batal ikut?",
      jawab:
        "Pendaftaranmu bisa dialihkan ke angkatan berikutnya sesuai kebijakan administrasi. Rinciannya dijelaskan saat registrasi.",
    },
  ],
};

export const programBisnis: Program = {
  slug: "barista-bisnis-kopi",
  nama: "Program Barista & Bisnis Kopi",
  jalur: "Mau buka usaha kopi",
  ringkas:
    "Semua materi barista, ditambah cara menyusun konsep, menghitung HPP, memasarkan, dan menjalankan operasional kedai.",
  deskripsiSeo:
    "Pelatihan barista dan bisnis kopi untuk calon pemilik kedai dan UMKM: konsep usaha, menu, HPP dan harga jual, branding, pemasaran, dan simulasi operasional.",
  untuk: [
    "Calon pemilik kedai",
    "UMKM kopi",
    "Barista yang ingin berkembang",
  ],
  catatanPeserta:
    "Tidak perlu latar belakang bisnis. Kamu belajar sambil menyusun rencana usaha kopimu sendiri.",
  tujuan: "Siap merintis atau memajukan usaha kopi",
  magang: {
    singkat: "14 hari di Rata Coffee, untuk paket Business Launch",
    rinci: "Termasuk di paket Business Launch: 14 hari, dengan surat rekomendasi magang.",
  },
  materi: [
    "Konsep usaha",
    "Penyusunan menu",
    "HPP dan harga jual",
    "Branding",
    "Pemasaran",
    "Simulasi operasional",
  ],
  modul: [
    {
      judul: "Konsep usaha",
      isi: [
        "Model usaha: take away, kafe, atau ruang komunitas",
        "Segmen pasar dan posisi kedai",
        "Pembeda utama usahamu",
      ],
    },
    {
      judul: "Penyusunan menu",
      isi: [
        "Standar resep minuman kopi",
        "Biaya per cangkir",
        "Efisiensi bahan baku",
      ],
    },
    {
      judul: "HPP dan harga jual",
      isi: [
        "Menghitung HPP",
        "Menentukan harga jual",
        "Arus kas dan titik impas (BEP)",
      ],
    },
    {
      judul: "Operasional kedai",
      isi: [
        "Kegiatan harian dan SOP kedai",
        "Mengatur barista dan sistem shift",
        "Memilih biji, mesin, dan alat sesuai skala usaha",
      ],
    },
    {
      judul: "Branding dan pemasaran",
      isi: ["Konsep visual kedai", "Membangun merek", "Strategi promosi"],
    },
    {
      judul: "Simulasi operasional",
      isi: [
        "Simulasi membuka kedai kopi",
        "Studi kasus bisnis kopi lokal",
        "Menyusun rencana bisnis ringkas",
      ],
    },
  ],
  hasil: [
    "Mampu menjalankan operasional kedai kopi",
    "Memahami perhitungan biaya dan harga jual",
    "Punya draf rencana bisnis kopi",
  ],
  alat: [
    "Mesin espresso",
    "Grinder",
    "Alat seduh manual",
    "Kopi dan susu",
    "Sirup dan bahan minuman",
    "Template perhitungan usaha",
  ],
  catatanAlat:
    "Alat dan bahan praktik sudah tersedia, jadi kamu tidak perlu membawa sendiri.",
  foto: {
    src: fotoMesin,
    alt: "Tiga peserta memperhatikan pengoperasian mesin espresso, dengan grinder berisi biji kopi di depan",
    label: "Latihan mesin dan grinder",
    posisi: "50% 70%",
  },
  paket: [
    {
      nama: "Professional",
      ringkas: "Keterampilan barista lengkap, ditambah tiga hari menyusun usaha kopimu di atas kertas.",
      cocok: "Kamu yang ingin punya usaha kopi, tetapi masih menyiapkan konsep atau modalnya.",
      lama: "10 hari kelas",
      kuota: "Maksimal 8 peserta mulai hari ke-4",
      biaya: 3_950_000,
      kegiatan: [
        { kapan: "Hari 1–7", isi: "Semua materi barista, dari mengenal kopi sampai ujian praktik." },
        { kapan: "Hari 8", isi: "Model usaha, calon pembeli, pembeda kedai, dan kartu resep." },
        { kapan: "Hari 9", isi: "HPP, harga jual, titik impas, arus kas, SOP, shift, dan alat." },
        { kapan: "Hari 10", isi: "Merek, promosi, simulasi buka kedai, lalu presentasi rencana bisnis." },
      ],
      bisa: [
        "Menghitung HPP dan harga jual menu",
        "Memperkirakan jumlah cup supaya tidak rugi",
        "Menjelaskan rencana bisnis satu halaman",
      ],
      dukungan: "Modul Bisnis Kopi dan template hitungan tetap bisa kamu pakai.",
      belum: "Magang, tinjauan rencana oleh mentor, dan mentoring lanjutan.",
    },
    {
      nama: "Business Launch",
      ringkas: "Semua isi Professional, lalu belajar mengelola kedai dan didampingi menyiapkan pembukaan.",
      cocok: "Kamu yang berencana membuka usaha kopi dalam 1–3 bulan.",
      lama: "10 hari kelas, lalu 14 hari magang",
      kuota: "Maksimal 8 peserta mulai hari ke-4",
      biaya: 5_950_000,
      kegiatan: [
        { kapan: "Hari 1–10", isi: "Semua materi barista dan bisnis, sama seperti Professional." },
        { kapan: "Magang minggu 1", isi: "Bekerja di balik bar Rata Coffee, dari kasir sampai satu shift penuh." },
        {
          kapan: "Magang minggu 2",
          isi: "Belajar mengelola: jam ramai, stok, belanja, HPP, jadwal tim, dan memimpin shift.",
        },
        {
          kapan: "Setelah magang",
          isi: "Mentor meninjau rencana bisnismu dan menandai yang harus diperbaiki sebelum buka.",
        },
      ],
      bisa: [
        "Mengatur stok, shift, dan kas harian",
        "Menghitung usaha dengan angka belanja asli",
        "Tahu apa yang harus dibereskan sebelum buka",
      ],
      dukungan: "Surat rekomendasi magang, pendampingan menyiapkan usaha, dan mentoring lanjutan.",
      belum: "Modal usaha, sewa tempat, dan biaya izin.",
    },
  ],
  catatanPaket:
    `Mau naik paket? ${naikPaket}`,
  info: {
    durasi: "10 hari kelas. Business Launch ditambah magang 14 hari",
    jadwal: `Sebulan sekali sepanjang 2027, kecuali saat puasa dan Lebaran. Senin–Jumat, pukul ${JAM_KELAS}`,
    biaya: "Rp3.950.000 atau Rp5.950.000, mengikuti paket. DP 50%. Alat dan bahan praktik sudah termasuk",
    lokasiPraktik,
    mentor: "Praktisi industri kopi",
    sertifikat: "Sertifikat Program Barista & Bisnis Kopi",
  },
  faq: [
    {
      tanya: "Apakah ada magangnya?",
      jawab:
        "Ada di paket Business Launch: 14 hari di Rata Coffee, coffee shop di Cilegon yang satu jaringan dengan akademi. Kamu juga mendapat surat rekomendasi magang.",
    },
    {
      tanya: "Saya belum pernah membuat kopi. Bisa ikut?",
      jawab:
        "Bisa. Materi dimulai dari pengenalan mesin espresso, teknik ekstraksi, steaming susu, dan standar resep, baru kemudian masuk ke sisi usaha.",
    },
    {
      tanya: "Apakah saya bisa langsung buka usaha setelah program?",
      jawab:
        "Kamu dibekali perhitungan HPP, harga jual, simulasi titik impas, SOP operasional, dan draf rencana bisnis. Hasil akhirnya tetap dipengaruhi oleh modal, eksekusi, dan konsistensimu.",
    },
    {
      tanya: "Bagaimana kalau saya belum punya modal?",
      jawab:
        "Tidak masalah. Kamu bisa ikut untuk menyiapkan konsep dulu, atau bekerja sebagai barista sambil mengumpulkan modal.",
    },
    {
      tanya: "Apakah cocok kalau saya hanya ingin bekerja?",
      jawab:
        "Bisa, karena materi baristanya lengkap dan pemahaman bisnis menjadi nilai tambah. Kalau fokusmu murni bekerja, Program Barista Profesional lebih langsung ke tujuan.",
    },
    {
      tanya: "Berapa biayanya dan kapan jadwalnya?",
      jawab:
        `Kelas dibuka sebulan sekali sepanjang 2027, kecuali saat puasa dan Lebaran. Semua tanggalnya ada di halaman Program. Biayanya Rp3.950.000 untuk Professional dan Rp5.950.000 untuk Business Launch, sudah termasuk alat dan bahan praktik. DP 50%, lalu lunas sebelum kelas mulai. ${promo}`,
    },
  ],
};

export const semuaProgram = [programBarista, programBisnis];

export const jangkarPaket = (nama: string) => nama.toLowerCase().replaceAll(" ", "-");

export function cariProgram(slug: string) {
  return semuaProgram.find((p) => p.slug === slug);
}
