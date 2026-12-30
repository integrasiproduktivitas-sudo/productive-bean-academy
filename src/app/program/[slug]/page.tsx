import { CheckIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Ajakan } from "@/components/ajakan";
import { DaftarFaq } from "@/components/daftar-faq";
import { JsonLd } from "@/components/json-ld";
import { ManfaatAlumni } from "@/components/manfaat";
import { Magang } from "@/components/magang";
import { PersiapanKelas } from "@/components/persiapan-kelas";
import { PraktikTiapPaket } from "@/components/praktik-tiap-paket";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import {
  cariProgram,
  labelInfo,
  programBarista,
  programBisnis,
  semuaProgram,
  type Modul,
  type Program,
} from "@/data/program";
import { gabung } from "@/lib/utils";
import { ldKursus, metadataHalaman } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return semuaProgram.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/program/[slug]">) {
  const p = cariProgram((await params).slug);
  return p ? metadataHalaman(p.nama, p.deskripsiSeo, `/program/${p.slug}`) : {};
}

export default async function DetailProgram({ params }: PageProps<"/program/[slug]">) {
  const p = cariProgram((await params).slug);
  if (!p) notFound();
  const bisnis = p === programBisnis;
  const lain = bisnis ? programBarista : programBisnis;

  return (
    <>
      <JsonLd data={ldKursus(p)} />
      <section className="bg-espresso text-krem">
        <div className="wadah grid gap-8 py-8 md:grid-cols-2 md:items-center md:gap-14 md:py-14">
          <div>
            <nav aria-label="Lokasi halaman">
              <Link href="/program" className="inline-block py-2 font-semibold underline underline-offset-4">
                Semua program
              </Link>
            </nav>
            <h1 className="mt-3">{p.nama}</h1>
            <p className="mt-5 text-lg text-krem/90">{p.ringkas}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <TombolWhatsApp program={p.nama} />
              <TombolWhatsApp program={p.nama} kelasGratis className="bg-krem text-espresso-tua hover:bg-susu">
                Coba kelas gratis dulu
              </TombolWhatsApp>
            </div>
          </div>
          <Image
            src={p.foto.src}
            alt={p.foto.alt}
            preload
            fetchPriority="high"
            placeholder="blur"
            sizes="(min-width: 1216px) 34rem, (min-width: 768px) 46vw, 92vw"
            className="aspect-[4/3] w-full rounded-md object-cover md:aspect-square"
            style={{ objectPosition: p.foto.posisi }}
          />
        </div>
      </section>

      <div className="wadah grid gap-14 py-14 md:py-20 lg:grid-cols-[1fr_22rem] lg:gap-16">
        <div className="min-w-0 space-y-16 md:space-y-20">
          <section>
            <h2>Untuk siapa</h2>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {p.untuk.map((u) => (
                <li key={u} className="rounded-md bg-muted px-4 py-2 font-bold">{u}</li>
              ))}
            </ul>
            <p className="mt-5 max-w-[60ch]">{p.catatanPeserta}</p>
          </section>

          <section>
            <h2>Materi per modul</h2>
            {bisnis && (
              <>
                <h3 className="mt-8 text-2xl">Dasar barista</h3>
                <p className="mt-2 max-w-[60ch]">
                  Mencakup semua materi {programBarista.nama}: {gabung(programBarista.materi).toLowerCase().replace("sop", "SOP")}.{" "}
                  <Link href={`/program/${programBarista.slug}#materi`} className="font-bold underline underline-offset-4">
                    Lihat rincian modul barista
                  </Link>
                </p>
                <h3 className="mt-10 text-2xl">Bisnis kopi</h3>
              </>
            )}
            <DaftarModul modul={p.modul} />
          </section>

          <section>
            <h2>Pilihan paket</h2>
            <p className="mt-5 max-w-[60ch]">{p.catatanPaket}</p>
            <ul className="mt-6 border-t border-espresso/25">
              {p.paket.map((k) => (
                <li key={k.nama} className="grid gap-x-8 gap-y-2 border-b border-espresso/25 py-6 md:grid-cols-[1fr_1.35fr]">
                  <div>
                    <h3 className="text-xl">{k.nama}</h3>
                    <p className="mt-1 font-semibold text-muted-foreground">{k.kuota}</p>
                  </div>
                  <ul className="list-disc space-y-1 pl-5 marker:text-espresso/60">
                    {k.isi.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>

          {!bisnis && <PraktikTiapPaket />}

          <section>
            <h2>Setelah program</h2>
            <ul className="mt-6 space-y-3">
              {p.hasil.map((h) => (
                <li key={h} className="flex gap-3">
                  <CheckIcon className="mt-1 size-5 shrink-0" strokeWidth={3} aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
          </section>

          <PersiapanKelas program={p.slug} />

          <section>
            <h2>{bisnis ? "Alat dan bahan yang dipakai" : "Alat yang dipakai"}</h2>
            <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
              {p.alat.map((a) => (
                <li key={a} className="border-b border-espresso/25 py-3 font-semibold">{a}</li>
              ))}
            </ul>
            <p className="mt-5 max-w-[60ch]">{p.catatanAlat}</p>
          </section>
        </div>

        <InfoProgram p={p} />
      </div>

      <section id="magang" className="seksi scroll-mt-10 bg-susu">
        <div className="wadah">
          <Magang program={p} />
        </div>
      </section>

      <section className="seksi bg-white">
        <div className="wadah">
          <h2 className="max-w-[24ch]">{bisnis ? "Setelah lulus, usahamu tidak jalan sendirian" : "Setelah lulus, kamu tetap punya tempat bertanya"}</h2>
          <p className="mt-4 mb-8 max-w-[60ch] text-lg">
            {bisnis ? "Ini bantuan yang bisa kamu pakai saat mulai merintis kedai." : "Ini bantuan yang bisa kamu pakai saat mulai mencari kerja."}
          </p>
          <ManfaatAlumni program={p.slug} />
        </div>
      </section>

      <section className="seksi">
        <div className="wadah grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <div>
            <h2>Pertanyaan tentang program ini</h2>
            <p className="mt-5">
              Tujuanmu berbeda?{" "}
              <Link href={`/program/${lain.slug}`} className="font-bold underline underline-offset-4">
                Lihat {lain.nama}
              </Link>
            </p>
          </div>
          <DaftarFaq daftar={p.faq} />
        </div>
      </section>

      <Ajakan
        judul={bisnis ? "Bawa rencana kedaimu, kita bahas bersama" : "Siap mulai berlatih?"}
        teks={`Konsultasi gratis tentang ${p.nama}. Pesannya sudah kami siapkan, kamu tinggal kirim.`}
        program={p.nama}
      />
    </>
  );
}

function DaftarModul({ modul }: { modul: Modul[] }) {
  return (
    <ol id="materi" className="mt-6 border-t border-espresso/25">
      {modul.map((m, i) => (
        <li key={m.judul} className="grid gap-x-8 gap-y-2 border-b border-espresso/25 py-6 md:grid-cols-[1fr_1.35fr]">
          <h3 className="text-xl">
            <span className="block text-base font-semibold text-muted-foreground">Modul {i + 1}</span>
            {m.judul}
          </h3>
          <ul className="list-disc space-y-1 pl-5 marker:text-espresso/60">
            {m.isi.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

function InfoProgram({ p }: { p: Program }) {
  return (
    <aside aria-labelledby="judul-info" className="self-start rounded-md bg-susu p-6 lg:sticky lg:top-24">
      <h2 id="judul-info" className="text-2xl">Jadwal, biaya, dan lokasi</h2>
      <dl className="mt-5">
        {(Object.keys(labelInfo) as (keyof Program["info"])[]).map((k) => (
          <div key={k} className="border-b border-espresso/20 py-3">
            <dt className="text-[0.9375rem] text-muted-foreground">{labelInfo[k]}</dt>
            <dd className="font-semibold">{p.info[k]}</dd>
          </div>
        ))}
      </dl>
      <Link href="/program#jadwal" className="mt-4 inline-block py-2 font-bold underline underline-offset-4">Lihat jadwal lengkap</Link>
      <TombolWhatsApp program={p.nama} className="mt-4 w-full">Tanyakan sekarang</TombolWhatsApp>
    </aside>
  );
}
