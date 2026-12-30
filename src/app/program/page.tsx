import { CheckIcon, MinusIcon } from "lucide-react";
import Link from "next/link";
import { Ajakan } from "@/components/ajakan";
import { Jadwal } from "@/components/jadwal";
import { KepalaHalaman } from "@/components/kepala-halaman";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { labelInfo, programBarista, programBisnis, semuaProgram, type Program } from "@/data/program";
import { gabung, rupiah } from "@/lib/utils";
import { metadataHalaman } from "@/lib/seo";

/** Diperbarui tiap jam supaya angkatan yang lewat turun sendiri. */
export const revalidate = 3600;

export const metadata = metadataHalaman(
  "Perbandingan program barista dan bisnis kopi",
  "Bandingkan Program Barista Profesional dan Program Barista & Bisnis Kopi: peserta, tujuan, dan materi yang dipelajari.",
  "/program",
);

const barisKepala = "h-auto px-2 py-3 text-left align-top font-bold whitespace-normal text-espresso sm:px-5 sm:py-4";
const sel = "px-2 py-3 align-top whitespace-normal sm:px-5 sm:py-4";

export default function HalamanProgram() {
  return (
    <>
      <KepalaHalaman
        judul="Jadwal, biaya, dan perbandingan program"
        teks="Lihat tanggal mulainya dulu. Mau bekerja di balik bar, atau mengelola kedainya? Lihat perbedaannya, lalu konsultasikan pilihanmu."
      />
      <Jadwal />
      <section className="seksi">
        <div className="wadah">
          <h2 className="mb-10">Bandingkan kedua program</h2>
          <Table className="table-fixed text-sm sm:text-base">
            <TableCaption className="sr-only">
              Perbandingan Program Barista Profesional dan Program Barista & Bisnis Kopi
            </TableCaption>
            <TableHeader>
              <TableRow className="border-espresso hover:bg-transparent">
                <TableHead scope="col" className={`${barisKepala} w-[31%] sm:w-[34%]`}>
                  <span className="sr-only">Hal yang dibandingkan</span>
                </TableHead>
                {semuaProgram.map((p) => (
                  <TableHead key={p.slug} scope="col" className={`${barisKepala} text-[0.9375rem] leading-snug sm:text-xl ${p === programBisnis ? "bg-kuning" : ""}`}>
                    {p.nama.replace("Program ", "")}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              <Baris judul="Jalur" nilai={(p) => p.jalur} />
              <Baris judul="Cocok untuk" nilai={(p) => gabung(p.untuk)} />
              <Baris judul="Tujuan akhir" nilai={(p) => p.tujuan} />
              <JudulGrup>Materi barista</JudulGrup>
              {programBarista.materi.map((m) => (
                <Baris key={m} judul={m} nilai={() => true} />
              ))}
              <JudulGrup>Materi bisnis</JudulGrup>
              {programBisnis.materi.map((m) => (
                <Baris key={m} judul={m} nilai={(p) => p === programBisnis} />
              ))}
              <JudulGrup>Pelaksanaan</JudulGrup>
              <Baris judul="Magang" nilai={(p) => p.magang.singkat} />
              <Baris judul="Paket" nilai={(p) => p.paket.map((k) => `${k.nama} ${rupiah(k.biaya)}`).join(", ")} />
              {(Object.keys(labelInfo) as (keyof Program["info"])[]).map((k) => (
                <Baris key={k} judul={labelInfo[k]} nilai={(p) => p.info[k]} />
              ))}
            </TableBody>
          </Table>

          <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-14">
            {semuaProgram.map((p) => (
              <div key={p.slug}>
                <h2 className="text-2xl">{p.nama}</h2>
                <p className="mt-3">{p.ringkas}</p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <TombolWhatsApp program={p.nama} />
                  <Button asChild size="xl" variant="outline" className="border-2 border-espresso bg-transparent shadow-none">
                    <Link href={`/program/${p.slug}`}>
                      Lihat detail<span className="sr-only"> {p.nama}</span>
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Ajakan
        judul="Masih ragu memilih?"
        teks="Kirim pesan sesuai tujuanmu. Kami bantu mencocokkan programnya, gratis."
      />
    </>
  );
}

function JudulGrup({ children }: { children: React.ReactNode }) {
  return (
    <TableRow className="border-espresso hover:bg-transparent">
      <th scope="colgroup" colSpan={3} className="px-2 pt-9 pb-3 text-left text-lg font-extrabold sm:px-5 sm:text-xl">
        {children}
      </th>
    </TableRow>
  );
}

function Baris({ judul, nilai }: { judul: string; nilai: (p: Program) => string | boolean }) {
  return (
    <TableRow className="border-espresso/20 hover:bg-transparent">
      <th scope="row" className={`${sel} text-left font-semibold`}>{judul}</th>
      {semuaProgram.map((p) => {
        const v = nilai(p);
        return (
          <TableCell key={p.slug} className={`${sel} ${p === programBisnis ? "bg-kuning/20" : ""}`}>
            {typeof v === "string" ? (
              v
            ) : v ? (
              <>
                <CheckIcon className="size-6" strokeWidth={3} aria-hidden="true" />
                <span className="sr-only">Termasuk</span>
              </>
            ) : (
              <>
                <MinusIcon className="size-6 text-espresso/60" aria-hidden="true" />
                <span className="sr-only">Tidak termasuk</span>
              </>
            )}
          </TableCell>
        );
      })}
    </TableRow>
  );
}
