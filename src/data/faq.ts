import { lokasiPraktik } from "@/config/situs";
import { angkatanTerdekat } from "@/data/jadwal";
import { kelasGratisTerdekat } from "@/data/kelas-gratis";

export type TanyaJawab = { tanya: string; jawab: string };

/** FAQ umum di beranda. FAQ tiap program ada di src/data/program.ts */
export const faqUmum: TanyaJawab[] = [
  {
    tanya: "Apakah harus punya pengalaman dulu?",
    jawab:
      "Tidak. Kedua program dimulai dari dasar, termasuk pengenalan mesin espresso, grinder, dan alur kerja kedai.",
  },
  {
    tanya: "Program mana yang cocok untuk saya?",
    jawab:
      "Pilih Program Barista Profesional kalau tujuanmu bekerja di kedai kopi. Pilih Program Barista & Bisnis Kopi kalau kamu ingin membuka atau mengembangkan usaha, karena ada materi konsep usaha, HPP, pemasaran, dan operasional. Masih ragu? Ceritakan rencanamu lewat WhatsApp.",
  },
  {
    tanya: "Bisa coba kelasnya dulu sebelum mendaftar?",
    jawab:
      `Bisa. Ada kelas percobaan gratis selama 90 menit supaya kamu bisa merasakan suasana belajarnya dulu. Yang terdekat ${kelasGratisTerdekat.tanggal}. Daftar lewat WhatsApp.`,
  },
  {
    tanya: "Apakah kelasnya langsung praktik?",
    jawab:
      "Ya, porsi praktiknya dominan. Peserta memegang alat, mencoba sendiri, lalu mendapat masukan untuk memperbaiki hasilnya.",
  },
  {
    tanya: "Apakah saya harus punya mesin espresso sendiri?",
    jawab: "Tidak. Kamu tidak wajib punya mesin sendiri untuk mengikuti pelatihan.",
  },
  {
    tanya: "Apakah ada program magang?",
    jawab:
      "Ada, di Rata Coffee, coffee shop di Cilegon yang satu jaringan dengan akademi. Magang 7 hari termasuk di paket Intensive (Program Barista Profesional), dan 14 hari di paket Business Launch (Program Barista & Bisnis Kopi). Magang ini untuk menambah pengalaman, bukan jaminan diterima kerja.",
  },
  {
    tanya: "Apa manfaatnya setelah jadi alumni?",
    jawab:
      "Kalau kamu mau bekerja, ada info lowongan di grup alumni, pendampingan sebelum wawancara, dan bantuan merapikan CV. Kalau kamu mau buka usaha, ada bimbingan usaha, bantuan foto menu dan merek, kasir digital, tempat jualan online, sampai pengajuan modal. Untuk merapikan CV, foto menu dan merek, serta kelas konten, alumni mendapat potongan 10% cukup dengan menunjukkan sertifikat. Bantuan di luar paket pelatihan punya syarat, seleksi, dan biayanya sendiri.",
  },
  {
    tanya: "Apakah dijamin dapat kerja setelah lulus?",
    jawab:
      "Tidak ada jaminan penempatan kerja. Peserta dibekali keterampilan agar siap melamar, dan kesempatannya bergantung pada kemampuan serta kesiapan masing-masing.",
  },
  {
    tanya: "Di mana lokasi praktiknya?",
    jawab: `Di kantor Link Productive Cilegon: ${lokasiPraktik}. Petanya ada di halaman Tentang & Kontak.`,
  },
  {
    tanya: "Apakah ada sertifikat?",
    jawab:
      "Ada. Peserta Program Barista Profesional mendapat Sertifikat Pelatihan Barista Profesional, dan peserta Program Barista & Bisnis Kopi mendapat Sertifikat Program Barista & Bisnis Kopi.",
  },
  {
    tanya: "Berapa biaya, durasi, dan jadwalnya?",
    jawab:
      `Angkatan terdekat mulai ${angkatanTerdekat.mulai}. Durasinya 1 sampai 10 hari kelas, mengikuti paket yang kamu pilih. Biayanya Rp750.000 sampai Rp5.950.000, dengan DP 50% kecuali Starter yang langsung lunas. Harga tiap paket dan tanggal lengkapnya ada di halaman Program.`,
  },
];
