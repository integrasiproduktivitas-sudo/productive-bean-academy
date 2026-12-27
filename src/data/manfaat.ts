import { programBarista, programBisnis } from "@/data/program";

export type Manfaat = {
  /** Hasil yang dirasakan peserta, bukan nama layanan. */
  judul: string;
  isi: string;
  /** Tim yang membantu, kalau di luar paket pelatihan. */
  oleh?: string;
  /** Keuntungan khusus alumni, ditetapkan pemilik 27 Desember 2026. */
  khusus?: string;
};

const POTONGAN = "Potongan 10% untuk alumni";

/** Selama jadi peserta. Sumber: isi paket di src/data/program.ts */
export const manfaatPeserta: Manfaat[] = [
  { judul: "Terbiasa memegang alatnya", isi: "Kamu mencoba sendiri mesin espresso, grinder, dan alat seduh, didampingi mentor." },
  { judul: "Tahu apa yang perlu diperbaiki", isi: "Hasil latihanmu dinilai dan diberi masukan, jadi kamu tidak menebak-nebak." },
  { judul: "Merasakan kerja di kedai", isi: "Magang di Rata Coffee: 7 hari di paket Intensive, 14 hari di paket Business Launch." },
  { judul: "Pulang membawa bukti", isi: "Sertifikat pelatihan yang bisa kamu lampirkan saat melamar kerja." },
];

/**
 * Setelah jadi alumni. Hanya masukkan hal yang benar-benar berguna untuk barista dan pemilik kedai.
 * Layanan pendukung bersumber dari situs tiap layanan (dibaca 27 Desember 2026).
 */
export const manfaatAlumni: { program: string; judul: string; isi: Manfaat[] }[] = [
  {
    program: programBarista.slug,
    judul: "Kalau kamu mau bekerja sebagai barista",
    isi: [
      { judul: "Dapat info lowongan", isi: "Kamu masuk grup alumni, tempat berbagi info lowongan dan pengalaman kerja." },
      { judul: "Lebih siap saat wawancara", isi: "Ada pendampingan sebelum kamu bertemu calon atasan." },
      { judul: "Masih bisa bertanya ke mentor", isi: "Konsultasi setelah pelatihan: 7 hari di paket Basic, 30 hari di paket Intensive." },
      { judul: "CV-mu lebih rapi", isi: "Perbaiki CV dan LinkedIn, lalu coba simulasi wawancara dan psikotes.", oleh: "LP Career Ready", khusus: POTONGAN },
    ],
  },
  {
    program: programBisnis.slug,
    judul: "Kalau kamu mau buka usaha kopi",
    isi: [
      { judul: "Ada mentor setelah kelas selesai", isi: "Paket Business Launch mendapat pendampingan menyiapkan usaha dan mentoring lanjutan." },
      { judul: "Usahamu dibimbing sampai bertemu pembeli", isi: "SOP dan catatan keuangan dirapikan, lalu kamu dipertemukan dengan calon pembeli.", oleh: "LP Inkubator Bisnis", khusus: "Alumni didahulukan saat pendaftaran dibuka" },
      { judul: "Kedaimu tampil lebih menarik", isi: "Dibuatkan foto menu, identitas merek, dan konten media sosial.", oleh: "Brand Siap", khusus: POTONGAN },
      { judul: "Bisa promosi sendiri", isi: "Belajar membuat konten dan mengelola media sosial kedaimu.", oleh: "Cuan Creator Academy", khusus: POTONGAN },
      { judul: "Kopimu bisa dijual online", isi: "Pasang produk seperti kopi kemasan di toko online khusus UMKM.", oleh: "Pelataran UMKM" },
      { judul: "Ada tempat mengajukan modal", isi: "Saat usahamu sudah berjalan dan catatannya rapi, kamu bisa mengajukan pendanaan.", oleh: "Link Productive Capital" },
    ],
  },
];

export const catatanAlumni =
  "Untuk memakai potongan 10%, cukup tunjukkan sertifikat pelatihanmu saat mendaftar. Bantuan yang menyebut nama tim di luar paket pelatihan, jadi ada syarat, seleksi, dan biayanya sendiri. Pekerjaan dan pendanaan tidak dijamin.";
