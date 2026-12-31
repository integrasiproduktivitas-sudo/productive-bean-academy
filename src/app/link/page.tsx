import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import { formTrainer, induk, kontak, situs, sosial, tempatPraktik } from "@/config/situs";
import { foto } from "@/data/galeri";
import { angkatanTerbuka, kelasGratisTerdekat, tanggal } from "@/data/jadwal";
import { semuaProgram } from "@/data/program";
import { metadataHalaman } from "@/lib/seo";
import { rupiah } from "@/lib/utils";

/** Diperbarui tiap jam supaya tanggal terdekat selalu benar. */
export const revalidate = 3600;

export const metadata = metadataHalaman(
  "Semua tautan",
  "Jadwal, biaya, program, kelas gratis, dan kontak Productive Bean Academy dalam satu halaman.",
  "/link",
);

type Tautan = { judul: string; ket?: string; href: string };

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
        },
        {
          judul: "Kelas gratis 90 menit",
          ket: gratis ? `Terdekat ${tanggal(gratis)} di ${tempatPraktik.kota}` : undefined,
          href: "/#kelas-gratis",
        },
        ...semuaProgram.map((p) => ({
          judul: p.nama,
          ket: `Paket ${p.paket.map((k) => k.nama).join(", ")}`,
          href: `/program/${p.slug}`,
        })),
        { judul: "Bingung pilih paket?", ket: "Jawab kuis singkat", href: "/#kuis-paket" },
      ],
    },
    {
      judul: "Kenali kami",
      isi: [
        { judul: "Cerita alumni", href: "/alumni" },
        { judul: "Galeri foto kelas", href: "/galeri" },
        { judul: "Peluang barista dan bisnis kopi", href: "/peluang" },
        ...(formTrainer
          ? [{ judul: "Open call trainer", ket: "Untuk barista yang mau mengajar", href: "/tentang-kontak#trainer" }]
          : []),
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
        {kelompok.map((k) => (
          <section key={k.judul} className="mt-8">
            <h2 className="text-xl tracking-tight">{k.judul}</h2>
            <ul className="mt-3 space-y-2.5">
              {k.isi.map((t) => (
                <li key={t.judul}>
                  <Baris {...t} />
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="mt-10 text-[0.9375rem]">{situs.nama}, bagian dari ekosistem {induk.nama}</p>
      </div>
    </div>
  );
}

function Baris({ judul, ket, href }: Tautan) {
  const kelas =
    "flex min-h-14 items-center justify-between gap-4 rounded-md border border-espresso/30 bg-white px-4 py-3 transition-colors hover:bg-kuning hover:text-espresso-tua active:bg-kuning";
  const isi = (
    <>
      <span className="min-w-0">
        <span className="block leading-snug font-bold">{judul}</span>
        {ket && <span className="mt-0.5 block text-[0.9375rem] leading-snug break-words">{ket}</span>}
      </span>
      <ArrowRightIcon aria-hidden="true" className="size-5 shrink-0" />
    </>
  );
  if (href.startsWith("/")) return <Link href={href} className={kelas}>{isi}</Link>;
  const luar = href.startsWith("http");
  return (
    <a href={href} className={kelas} {...(luar && { target: "_blank", rel: "noopener noreferrer" })}>
      {isi}
      {luar && <span className="sr-only">(tab baru)</span>}
    </a>
  );
}
