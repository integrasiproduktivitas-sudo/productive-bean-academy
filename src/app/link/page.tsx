import Image from "next/image";
import { DaftarTautan, type Tautan } from "@/components/daftar-tautan";
import { Logo } from "@/components/logo";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import { formTrainer, induk, kontak, situs, sosial, tempatPraktik } from "@/config/situs";
import { foto } from "@/data/galeri";
import { angkatanTerbuka, kelasGratisTerdekat, lamaPaket, tanggal } from "@/data/jadwal";
import { jangkarPaket, semuaProgram } from "@/data/program";
import { metadataHalaman } from "@/lib/seo";
import { rupiah } from "@/lib/utils";

/** Diperbarui tiap jam supaya tanggal terdekat selalu benar. */
export const revalidate = 3600;

export const metadata = metadataHalaman(
  "Semua tautan",
  "Jadwal, biaya, program, kelas gratis, dan kontak Productive Bean Academy dalam satu halaman.",
  "/link",
);

/** Halaman tautan untuk bio Instagram dan TikTok. Tambah atau ubah tautan di daftar ini. */
export default function HalamanTautan() {
  const angkatan = angkatanTerbuka()[0];
  const gratis = kelasGratisTerdekat();
  const termurah = Math.min(...semuaProgram.flatMap((p) => p.paket.map((k) => k.biaya)));

  const kelompok: { judul: string; isi: Tautan[] }[] = [
    {
      judul: "Kelas",
      isi: [
        {
          judul: "Jadwal dan biaya",
          ket: `${angkatan ? `Kelas terdekat ${tanggal(angkatan.mulai)}, biaya` : "Biaya"} mulai ${rupiah(termurah)}`,
          href: "/program#jadwal",
          kata: "harga bayar dp promo diskon potongan tanggal daftar pendaftaran kapan kursi",
        },
        {
          judul: "Kelas gratis 90 menit",
          ket: gratis ? `Terdekat ${tanggal(gratis)} di ${tempatPraktik.kota}` : undefined,
          href: "/#kelas-gratis",
          kata: "coba percobaan trial",
        },
        ...semuaProgram.map((p) => ({
          judul: p.nama,
          ket: `Paket ${p.paket.map((k) => k.nama).join(", ")}`,
          href: `/program/${p.slug}`,
          kata: "kelas kursus belajar materi sertifikat",
        })),
        ...semuaProgram.flatMap((p) =>
          p.paket.map((k) => ({
            judul: `Paket ${k.nama}`,
            ket: `${lamaPaket[k.nama].hari} hari kelas${lamaPaket[k.nama].magang ? `, magang ${lamaPaket[k.nama].magang} hari` : ""}, ${rupiah(k.biaya)}`,
            href: `/program/${p.slug}#${jangkarPaket(k.nama)}`,
            kata: "harga biaya",
            hanyaCari: true,
          })),
        ),
        { judul: "Tempat magang", href: "/#magang", kata: "praktik kerja outlet rata coffee", hanyaCari: true },
        { judul: "Bingung pilih paket?", ket: "Jawab kuis singkat", href: "/#kuis-paket", kata: "rekomendasi cocok" },
      ],
    },
    {
      judul: "Kenali kami",
      isi: [
        { judul: "Cerita alumni", href: "/alumni", kata: "testimoni lulusan" },
        { judul: "Galeri foto kelas", href: "/galeri", kata: "latte art suasana" },
        { judul: "Peluang barista dan bisnis kopi", href: "/peluang", kata: "gaji usaha kedai kerja karier" },
        ...(formTrainer
          ? [{ judul: "Open call trainer", ket: "Untuk barista yang mau mengajar", href: "/tentang-kontak#trainer", kata: "pengajar mentor formulir" }]
          : []),
        { judul: "Ulasan Google", href: "/#ulasan", kata: "testimoni review bintang", hanyaCari: true },
        { judul: "Buka website lengkap", href: "/" },
      ],
    },
    {
      judul: "Kontak dan media sosial",
      isi: [
        {
          judul: "Lokasi praktik",
          ket: `${tempatPraktik.jalan}, ${tempatPraktik.kota}`,
          href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(tempatPraktik.peta)}`,
          kata: "alamat maps peta kantor",
        },
        ...sosial.map((s) => ({ judul: s.nama, ket: s.akun, href: s.url })),
        { judul: "Email", ket: kontak.email, href: `mailto:${kontak.email}` },
      ],
    },
  ];

  return (
    <div className="mx-auto min-h-dvh max-w-[34rem] bg-susu pb-12">
      <div className="relative h-60 sm:h-80">
        <Image
          src={foto.kelasMentor.src}
          alt={foto.kelasMentor.alt}
          fill
          preload
          fetchPriority="high"
          placeholder="blur"
          sizes="(min-width: 544px) 34rem, 100vw"
          className="object-cover object-[50%_8%]"
        />
      </div>
      <header className="bg-espresso px-5 py-6 text-krem">
        <h1>
          <Logo className="w-60 tracking-normal" />
        </h1>
        <p className="mt-4">Sekolah barista dan bisnis kopi. Belajar lewat praktik di {tempatPraktik.kota}.</p>
        <TombolWhatsApp pesan="saya dari tautan di bio dan ingin konsultasi gratis." className="mt-5 w-full">
          Konsultasi gratis via WhatsApp
        </TombolWhatsApp>
      </header>

      <div className="px-5">
        <DaftarTautan kelompok={kelompok} />
        <p className="mt-10 text-[0.9375rem]">{situs.nama}, bagian dari ekosistem {induk.nama}</p>
      </div>
    </div>
  );
}
