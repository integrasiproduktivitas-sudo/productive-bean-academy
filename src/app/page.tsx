import { ArrowDownIcon, CheckIcon, PlusIcon } from "lucide-react";
import Link from "next/link";
import { Ajakan } from "@/components/ajakan";
import { CuplikanModul } from "@/components/cuplikan-modul";
import { DaftarFaq } from "@/components/daftar-faq";
import { FotoBerlabel } from "@/components/foto-berlabel";
import { KartuAlumni } from "@/components/kartu-alumni";
import { Magang } from "@/components/magang";
import { KelasGratis } from "@/components/kelas-gratis";
import { ManfaatAlumni, ManfaatPeserta } from "@/components/manfaat";
import { Mitra } from "@/components/mitra";
import { KuisPaket } from "@/components/kuis-paket";
import { KolaseHero } from "@/components/kolase-hero";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import { AngkaPasar } from "@/components/angka-pasar";
import { UlasanGoogle } from "@/components/ulasan-google";
import { Button } from "@/components/ui/button";
import { induk, situs } from "@/config/situs";
import { daftarAlumni } from "@/data/alumni";
import { faqUmum } from "@/data/faq";
import { foto } from "@/data/galeri";
import { programBarista, programBisnis, semuaProgram } from "@/data/program";
import { cn, gabung, rupiah } from "@/lib/utils";
import { metadataHalaman } from "@/lib/seo";

/** Diperbarui tiap jam supaya angkatan yang lewat turun sendiri. */
export const revalidate = 3600;

export const metadata = {
  ...metadataHalaman(situs.nama, situs.deskripsi, "/"),
  title: { absolute: `${situs.nama} by ${induk.nama}: sekolah barista dan bisnis kopi` },
};

const infoPaket = Object.fromEntries(
  semuaProgram.flatMap((p) => p.paket.map((k) => [k.nama, { program: p.nama, kuota: k.kuota, biaya: rupiah(k.biaya) }])),
);

export default function Beranda() {
  return (
    <>
      <section className="bg-espresso text-krem">
        <div className="mx-auto grid max-w-[100rem] lg:grid-cols-2">
          <div className="order-2 flex flex-col justify-center px-[clamp(1.125rem,4vw,2.5rem)] pt-6 pb-8 md:py-14 lg:order-1 lg:min-h-[min(44rem,calc(100svh-4.5rem))] lg:pr-14 lg:pl-[max(2.5rem,calc((100vw-76rem)/2+2.5rem))] min-[100rem]:lg:pl-[14.5rem]">
            <h1>Belajar kopi lewat praktik, dari dasar sampai siap kerja atau merintis usaha</h1>
            <p className="mt-3 max-w-[46ch] text-lg text-krem/90 md:mt-5">
              Pilih tujuanmu, lalu konsultasi gratis lewat WhatsApp.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:max-w-md md:mt-7">
              {semuaProgram.map((p, i) => (
                <Button
                  key={p.slug}
                  asChild
                  size="xl"
                  className={cn(
                    "h-15 justify-between text-lg",
                    i === 1 && "bg-krem text-espresso-tua hover:bg-susu",
                  )}
                >
                  <a href={`#${p.slug}`}>
                    {p.jalur}
                    <ArrowDownIcon />
                  </a>
                </Button>
              ))}
            </div>
            <p className="mt-4">
              Belum yakin?{" "}
              <a href="#kelas-gratis" className="inline-block py-1.5 font-bold text-kuning underline underline-offset-4">
                Coba kelas gratis dulu
              </a>
            </p>
          </div>
          <KolaseHero className="order-1 aspect-[2/1] lg:order-2 lg:aspect-auto" />
        </div>
      </section>

      <section aria-labelledby="judul-jalur">
        <h2 id="judul-jalur" className="sr-only">Pilih jalurmu</h2>
        {semuaProgram.map((p, i) => (
          <div key={p.slug} id={p.slug} className={cn("scroll-mt-18", i === 1 && "bg-kuning text-espresso-tua")}>
            <div className="wadah grid items-center gap-8 py-14 md:grid-cols-2 md:gap-14 md:py-20">
              <FotoBerlabel
                foto={p.foto}
                rasio="aspect-[4/3] md:aspect-[5/4]"
                posisi={p.foto.posisi}
                sizes="(min-width: 1216px) 34rem, (min-width: 768px) 46vw, 92vw"
                className={cn(i === 1 && "md:order-2 [&_figcaption]:bg-espresso [&_figcaption]:text-krem")}
              />
              <div>
                <p className="mb-2 text-lg font-bold">{p.nama}</p>
                <h3 className="text-[clamp(1.75rem,1.35rem+1.7vw,2.75rem)] leading-[1.08] font-extrabold tracking-[-0.03em]">
                  {p.jalur}
                </h3>
                <p className="mt-4 text-lg">{p.ringkas}</p>
                <dl className="mt-5 space-y-3">
                  <div>
                    <dt className="font-bold">Cocok untuk</dt>
                    <dd>{gabung(p.untuk)}</dd>
                  </div>
                  <div>
                    <dt className="font-bold">Tujuan akhir</dt>
                    <dd>{p.tujuan}</dd>
                  </div>
                  <div>
                    <dt className="font-bold">Magang</dt>
                    <dd>
                      <a href="#magang" className="inline-block py-1 underline underline-offset-4">{p.magang.singkat}</a>
                    </dd>
                  </div>
                </dl>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <TombolWhatsApp program={p.nama} variant="secondary" />
                  <Button asChild size="xl" variant="outline" className="border-2 border-espresso bg-transparent shadow-none hover:bg-espresso hover:text-krem">
                    <Link href={`/program/${p.slug}`}>
                      Lihat detail<span className="sr-only"> {p.nama}</span>
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      <KuisPaket info={infoPaket} />

      <section id="manfaat" className="seksi scroll-mt-10 bg-white">
        <div className="wadah">
          <h2 className="max-w-[26ch]">Yang kamu dapat, dari kelas pertama sampai jadi alumni</h2>
          <p className="mt-4 max-w-[60ch] text-lg">
            Pelatihannya selesai, dukungannya berlanjut. Ini yang bisa kamu pakai di tiap tahap.
          </p>
          <h3 className="mt-12 mb-6 text-2xl">Selama jadi peserta</h3>
          <ManfaatPeserta />
          <h3 className="mt-16 mb-6 text-2xl">Setelah jadi alumni</h3>
          <ManfaatAlumni />
          <h3 className="mt-16 text-2xl">Jaringan yang bisa membuka peluang usahamu</h3>
          <p className="mt-3 mb-10 max-w-[62ch]">
            {induk.nama} sudah bekerja sama dengan instansi dan perusahaan ini. Kalau usahamu ikut program
            inkubatornya, kamu dipertemukan dengan calon pembeli. Contohnya pada 2025, produk UMKM peserta
            Inkubator Bisnis Provinsi Banten masuk ke koperasi, hotel, dan retail. Logo di bawah bukan daftar
            pembeli atau jalur penerimaan kerja.
          </p>
          <Mitra />
        </div>
      </section>

      <KelasGratis />

      <section className="seksi bg-espresso text-krem">
        <div className="wadah">
          <h2 className="mb-10 max-w-[24ch] md:mb-14">Kenapa sekarang waktu yang baik untuk belajar kopi</h2>
          <AngkaPasar />
          <Button asChild size="xl" className="mt-10 w-full sm:w-auto">
            <Link href="/peluang">Lihat peluang, gaji, dan modal</Link>
          </Button>
        </div>
      </section>

      <section className="seksi">
        <div className="wadah">
          <h2 className="max-w-[20ch]">Dasarnya sama, tujuannya yang berbeda</h2>
          <p className="mt-4 max-w-[60ch] text-lg">
            Semua materi barista ada di kedua program. Program bisnis menambahkan enam materi untuk
            menyiapkan usaha.
          </p>
          <div className="mt-10 grid items-stretch lg:grid-cols-[1fr_auto_1fr]">
            <DaftarMateri judul={programBarista.nama} materi={programBarista.materi} className="border-2 border-espresso" />
            <div className="z-10 mx-auto -my-5 grid size-14 place-items-center self-center rounded-full bg-kuning text-espresso-tua lg:-mx-5 lg:my-0">
              <PlusIcon className="size-7" strokeWidth={3} aria-hidden="true" />
              <span className="sr-only">ditambah</span>
            </div>
            <DaftarMateri
              judul="Tambahan di Program Barista & Bisnis Kopi"
              materi={programBisnis.materi}
              className="bg-espresso text-krem [&_svg]:text-kuning"
            />
          </div>
          <p className="mt-8">
            <Link href="/program" className="font-bold underline decoration-kuning decoration-4 underline-offset-6">
              Bandingkan kedua program dalam tabel
            </Link>
          </p>
        </div>
      </section>

      <section className="seksi bg-espresso text-krem">
        <div className="wadah">
          <div className="grid gap-x-14 gap-y-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <h2>Belajar, coba sendiri, dinilai, lalu diperbaiki</h2>
              <p className="mt-4 max-w-[52ch] text-lg text-krem/90">
                Peserta memegang alatnya langsung dan mendapat masukan di tempat. Ini suasana kelasnya.
              </p>
              <FotoBerlabel foto={foto.kenalAlat} rasio="aspect-[4/3]" posisi="50% 60%" sizes="(min-width: 1216px) 40rem, (min-width: 768px) 55vw, 92vw" className="mt-10" />
            </div>
            <div className="grid grid-cols-2 content-between gap-4 md:col-span-5 md:grid-cols-1 md:gap-8">
              <FotoBerlabel foto={foto.materi} rasio="aspect-square md:aspect-[4/3]" posisi="50% 75%" sizes="(min-width: 768px) 38vw, 46vw" />
              <FotoBerlabel foto={foto.portafilter} rasio="aspect-square md:aspect-[4/3]" posisi="50% 42%" sizes="(min-width: 768px) 38vw, 46vw" />
            </div>
          </div>
          <Button asChild size="xl" className="mt-10">
            <Link href="/galeri">Lihat galeri</Link>
          </Button>
        </div>
      </section>

      <CuplikanModul />

      <section id="magang" className="seksi scroll-mt-10">
        <div className="wadah">
          <Magang />
          <h2 className="mt-20 max-w-[22ch] md:mt-28">Mereka sudah magang di Rata Coffee</h2>
          <div className="mt-10 grid gap-10 sm:grid-cols-3 sm:gap-6 lg:gap-10">
            {daftarAlumni.slice(0, 3).map((a) => (
              <KartuAlumni key={a.nama} alumni={a} />
            ))}
          </div>
          <Button asChild size="xl" className="mt-10 w-full sm:w-auto">
            <Link href="/alumni">Lihat semua {daftarAlumni.length} alumni</Link>
          </Button>
        </div>
      </section>

      <UlasanGoogle judul="Kata peserta di Google" batas={6} />

      <section className="seksi">
        <div className="wadah grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <h2>Yang sering ditanyakan</h2>
          <DaftarFaq daftar={faqUmum} />
        </div>
      </section>

      <Ajakan
        judul="Ceritakan tujuanmu, kami bantu pilih programnya"
        teks="Konsultasinya gratis lewat WhatsApp. Pilih jalurmu dan pesannya sudah kami siapkan."
      />
    </>
  );
}

function DaftarMateri({ judul, materi, className }: { judul: string; materi: string[]; className?: string }) {
  return (
    <div className={cn("rounded-md p-6 pb-9 md:p-10", className)}>
      <h3 className="text-xl md:text-2xl">{judul}</h3>
      <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {materi.map((m) => (
          <li key={m} className="flex gap-3">
            <CheckIcon className="mt-1 size-5 shrink-0" strokeWidth={3} aria-hidden="true" />
            {m}
          </li>
        ))}
      </ul>
    </div>
  );
}
