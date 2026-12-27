import type { StaticImageData } from "next/image";
import logoAkademi from "@/assets/logo/logo-productive-bean-academy.png";
import logoBisapreneur from "@/assets/logo/logo-bisapreneur-academy.png";
import logoBrandSiap from "@/assets/logo/logo-brand-siap.png";
import logoCapital from "@/assets/logo/logo-link-productive-capital.png";
import logoCareerReady from "@/assets/logo/logo-lp-career-ready.png";
import logoCuan from "@/assets/logo/logo-cuan-creator-academy.png";
import logoInkubator from "@/assets/logo/logo-lp-inkubator-bisnis.png";
import logoLinkCode from "@/assets/logo/logo-link-code.png";
import logoPelataran from "@/assets/logo/logo-pelataran-umkm.png";
import logoRata from "@/assets/logo/logo-rata-coffee.png";
import { programBarista, programBisnis } from "@/data/program";

export type Manfaat = {
  /** Hasil yang dirasakan peserta, bukan nama layanan. */
  judul: string;
  isi: string;
  /** Yang membantu. Logonya tampil di sebelah manfaatnya. */
  oleh: { nama: string; logo: StaticImageData };
  /** Keuntungan khusus alumni, ditetapkan pemilik 27 Desember 2026. */
  khusus?: string;
};

const POTONGAN = "Potongan 10% untuk alumni";
const akademi = { nama: "Productive Bean Academy", logo: logoAkademi };
const cuan = { nama: "Cuan Creator Academy", logo: logoCuan };

/** Selama jadi peserta. Sumber: isi paket di src/data/program.ts */
export const manfaatPeserta: Manfaat[] = [
  { judul: "Terbiasa memegang alatnya", isi: "Kamu mencoba sendiri mesin espresso, grinder, dan alat seduh. Hasilnya dinilai mentor, jadi kamu tahu apa yang perlu diperbaiki.", oleh: akademi },
  { judul: "Merasakan kerja di kedai", isi: "Magang di kedai yang melayani pelanggan setiap hari: 7 hari di paket Intensive, 14 hari di paket Business Launch.", oleh: { nama: "Rata Coffee", logo: logoRata } },
  { judul: "Pulang membawa bukti", isi: "Sertifikat pelatihan yang bisa kamu lampirkan saat melamar kerja.", oleh: akademi },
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
      { judul: "Ditemani saat mencari kerja", isi: "Ada info lowongan di grup alumni dan pendampingan sebelum wawancara.", oleh: akademi },
      { judul: "Masih bisa bertanya ke mentor", isi: "Konsultasi setelah pelatihan: 7 hari di paket Basic, 30 hari di paket Intensive.", oleh: akademi },
      { judul: "CV lebih rapi, lebih siap diuji", isi: "Perbaiki CV dan LinkedIn, lalu coba simulasi wawancara dan psikotes.", oleh: { nama: "LP Career Ready", logo: logoCareerReady }, khusus: POTONGAN },
      { judul: "Punya keahlian tambahan", isi: "Belajar membuat konten dan mengelola media sosial, keahlian yang juga dibutuhkan kedai.", oleh: cuan, khusus: POTONGAN },
    ],
  },
  {
    program: programBisnis.slug,
    judul: "Kalau kamu mau buka usaha kopi",
    isi: [
      { judul: "Ada mentor setelah kelas selesai", isi: "Paket Business Launch mendapat pendampingan menyiapkan usaha dan mentoring lanjutan.", oleh: akademi },
      { judul: "Dibimbing sampai bertemu pembeli", isi: "SOP dan catatan keuangan dirapikan, lalu kamu dipertemukan dengan calon pembeli.", oleh: { nama: "LP Inkubator Bisnis", logo: logoInkubator }, khusus: "Alumni didahulukan saat pendaftaran dibuka" },
      { judul: "Kedaimu tampil lebih menarik", isi: "Dibuatkan foto menu, identitas merek, dan konten media sosial.", oleh: { nama: "Brand Siap", logo: logoBrandSiap }, khusus: POTONGAN },
      { judul: "Bisa promosi sendiri", isi: "Belajar membuat konten dan mengelola media sosial kedaimu.", oleh: cuan, khusus: POTONGAN },
      { judul: "Penjualan dan stok tercatat", isi: "Dibuatkan kasir digital, pencatatan stok, dan website kedai. Rata Coffee sudah memakainya.", oleh: { nama: "Link Code", logo: logoLinkCode } },
      { judul: "Terus belajar mengembangkan usaha", isi: "Kelas untuk usaha yang sudah berjalan: penjualan, pembukuan, dan pelayanan.", oleh: { nama: "Bisapreneur Academy", logo: logoBisapreneur } },
      { judul: "Kopimu bisa dijual online", isi: "Pasang produk seperti kopi kemasan di toko online khusus UMKM.", oleh: { nama: "Pelataran UMKM", logo: logoPelataran } },
      { judul: "Ada tempat mengajukan modal", isi: "Saat usahamu sudah berjalan dan catatannya rapi, kamu bisa mengajukan pendanaan.", oleh: { nama: "Link Productive Capital", logo: logoCapital } },
    ],
  },
];

export const catatanAlumni =
  "Untuk memakai potongan 10%, cukup tunjukkan sertifikat pelatihanmu saat mendaftar. Bantuan dari selain Productive Bean Academy ada di luar paket pelatihan, jadi punya syarat, seleksi, dan biaya sendiri. Pekerjaan dan pendanaan tidak dijamin.";
