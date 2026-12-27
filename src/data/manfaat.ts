import { semuaUnit } from "@/data/ekosistem";
import { programBarista, programBisnis } from "@/data/program";

/** Yang didapat selama program. Sumber: isi paket di src/data/program.ts */
export const manfaatPeserta = [
  { judul: "Praktik didampingi mentor", isi: "Kamu memegang alatnya sendiri dan mendapat masukan di tempat." },
  { judul: "Magang di Rata Coffee", isi: "7 hari untuk paket Intensive, 14 hari untuk paket Business Launch." },
  { judul: "Sertifikat pelatihan", isi: "Bisa kamu lampirkan saat melamar kerja." },
  { judul: "Tempat bertanya setelah kelas", isi: "Konsultasi 7 hari di paket Basic, 30 hari di Intensive, dan mentoring lanjutan di Business Launch." },
];

/** Keuntungan khusus alumni, disetujui pemilik 27 Desember 2026. Potongan 10% ditetapkan pemilik. */
const HARGA_KHUSUS = "Potongan 10% untuk alumni";
const DIDAHULUKAN = "Alumni didahulukan saat pendaftaran dibuka";

function unit(nama: string, isi: string, { judul = nama, khusus }: { judul?: string; khusus?: string } = {}) {
  const u = semuaUnit.find((x) => x.nama === nama);
  if (!u) throw new Error(`Unit "${nama}" tidak ada di src/data/ekosistem.ts`);
  return { judul, isi, khusus, logo: u.logo };
}

/** Yang bisa diakses setelah lulus. Sumber: situs tiap unit (dibaca 27 Desember 2026). */
export const manfaatAlumni = [
  {
    program: programBarista.slug,
    judul: "Kalau kamu mau bekerja",
    isi: [
      unit("Productive Bean Academy", "Tempat berbagi info lowongan, dengan pendampingan sebelum wawancara.", { judul: "Grup alumni" }),
      unit("LP Career Ready", "Rapikan CV dan LinkedIn, lalu coba simulasi wawancara dan psikotes.", { khusus: HARGA_KHUSUS }),
      unit("Cuan Creator Academy", "Tambah keterampilan membuat konten dan mengelola media sosial.", { khusus: HARGA_KHUSUS }),
    ],
  },
  {
    program: programBisnis.slug,
    judul: "Kalau kamu mau buka usaha",
    isi: [
      unit("LP Inkubator Bisnis", "Bimbingan mentor, merapikan SOP dan keuangan, sampai bertemu calon pembeli dan mitra.", { khusus: DIDAHULUKAN }),
      unit("Brand Siap", "Foto produk, identitas merek, dan konten media sosial untuk kedaimu.", { khusus: HARGA_KHUSUS }),
      unit("Pelataran UMKM", "Etalase online untuk menjual produk, misalnya kopi kemasan buatanmu."),
      unit("Link Productive Capital", "Ajukan pendanaan saat usahamu sudah siap dinilai."),
    ],
  },
];

export const catatanAlumni =
  "Untuk memakai potongan 10%, cukup tunjukkan sertifikat pelatihanmu saat mendaftar. Layanan di luar paket pelatihan punya syarat, seleksi, dan biaya masing-masing. Alumni yang didahulukan tetap mengikuti seleksi. Pekerjaan dan pendanaan tidak dijamin.";
