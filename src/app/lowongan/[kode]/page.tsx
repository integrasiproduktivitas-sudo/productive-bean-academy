import { createHash } from "node:crypto";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KepalaHalaman } from "@/components/kepala-halaman";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import { diperiksa, lokerTerbuka, sidikKode, type Loker } from "@/data/lowongan";

export const metadata: Metadata = {
  title: "Lowongan kerja barista",
  description: "Kedai yang sedang mencari barista.",
  robots: { index: false, follow: false, noarchive: true },
  referrer: "no-referrer",
};

const tanggal = (t: string) =>
  new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(t));

export default async function HalamanLowongan({ params }: PageProps<"/lowongan/[kode]">) {
  const { kode } = await params;
  if (createHash("sha256").update(kode).digest("hex") !== sidikKode) notFound();
  const loker = lokerTerbuka();
  const wilayah = [...new Set(loker.map((l) => l.wilayah))];

  return (
    <>
      <KepalaHalaman
        judul="Lowongan kerja barista"
        teks={
          loker.length > 0
            ? `Ada ${loker.length} lowongan yang masih buka. Pilih tempat yang cocok, lalu lamar langsung lewat iklan aslinya.`
            : "Belum ada lowongan yang buka saat ini. Minta dikabari kalau ada yang baru."
        }
      />
      <section className="seksi">
        <div className="wadah">
          {loker.length > 0 && (
            <p className="mb-12 max-w-[65ch]">
              Daftar ini kami rangkum dari iklan umum di situs loker, terakhir diperiksa {tanggal(diperiksa)}. Iklannya
              dibuat oleh tiap kedai, bukan oleh kami, dan keputusan diterima ada di mereka. Jangan membayar apa pun untuk melamar.
            </p>
          )}
          {wilayah.map((w) => (
            <div key={w} className="mb-14">
              <h2 className="text-2xl md:text-3xl">{w}</h2>
              <ul className="mt-5 border-t-2 border-espresso">
                {loker.filter((l) => l.wilayah === w).map((l) => <BarisLoker key={l.tautan} l={l} />)}
              </ul>
            </div>
          ))}
          <h2 className="text-2xl">Butuh bantuan melamar?</h2>
          <p className="mt-3 max-w-[52ch]">Tanya kami lowongan mana yang cocok dengan kemampuanmu.</p>
          <TombolWhatsApp pesan="saya mau tanya soal lowongan kerja barista. Nama saya " className="mt-6">
            Tanya lowongan
          </TombolWhatsApp>
        </div>
      </section>
    </>
  );
}

function BarisLoker({ l }: { l: Loker }) {
  const rincian = [
    ["Gaji", l.gaji ?? "Tidak disebut di iklan"],
    ["Pengalaman", l.pengalaman ?? "Tidak disebut di iklan"],
    ["Syarat", l.syarat],
    ["Tutup", tanggal(l.tutup)],
  ];
  return (
    <li className="grid gap-x-10 gap-y-4 border-b border-espresso/25 py-7 md:grid-cols-[1fr_1.5fr_auto] md:items-start">
      <div>
        <h3 className="text-xl">{l.tempat}</h3>
        <p className="mt-1 font-semibold">{l.posisi}</p>
        <p className="mt-0.5">{l.lokasi}</p>
      </div>
      <dl className="space-y-1.5">
        {rincian.map(([label, isi]) => (
          <div key={label} className="grid grid-cols-[6.5rem_1fr] gap-3">
            <dt className="text-muted-foreground">{label}</dt>
            <dd>{isi}</dd>
          </div>
        ))}
      </dl>
      <a
        href={l.tautan}
        target="_blank"
        rel="noopener noreferrer nofollow"
        className="inline-flex min-h-12 items-center justify-center rounded-md bg-espresso px-5 py-2 text-center font-bold text-krem hover:bg-espresso-tua"
      >
        Lihat dan lamar
        <span className="sr-only">
          {" "}di {l.tempat}, {l.posisi}, lewat {l.sumber} (membuka tab baru)
        </span>
      </a>
    </li>
  );
}
