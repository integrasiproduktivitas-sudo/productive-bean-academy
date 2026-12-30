"use client";

import { CheckIcon } from "lucide-react";
import { useState } from "react";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import { saranPaket, tujuanKuis, type NamaPaket } from "@/data/kuis";
import { cn } from "@/lib/utils";

/** `info` dikirim dari halaman supaya data program tidak ikut terunduh ke HP pengunjung. */
export function KuisPaket({ info }: { info: Record<string, { program: string; kuota: string; biaya: string }> }) {
  const [tujuan, setTujuan] = useState(1);
  const [pilihan, setPilihan] = useState(1);
  const t = tujuanKuis[tujuan];
  const nama: NamaPaket = t.pilihan[pilihan].paket;
  const saran = saranPaket[nama];

  return (
    <section id="kuis-paket" className="seksi scroll-mt-10">
      <div className="wadah grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <h2>Paket mana yang pas untukmu?</h2>
          <p className="mt-4 max-w-[46ch] text-lg">
            Jawab dua pertanyaan. Kamu langsung melihat paket yang paling dekat dengan tujuanmu.
          </p>
          <Pertanyaan
            judul="1. Apa tujuanmu?"
            pilihan={tujuanKuis.map((x) => x.label)}
            aktif={tujuan}
            pilih={(i) => {
              setTujuan(i);
              setPilihan(0);
            }}
          />
          <Pertanyaan
            judul={`2. ${t.tanya}`}
            pilihan={t.pilihan.map((x) => x.label)}
            aktif={pilihan}
            pilih={setPilihan}
          />
        </div>
        <div className="flex flex-col rounded-md bg-espresso p-6 text-krem md:p-10">
          <div aria-live="polite">
            <p className="font-semibold text-kuning">Saran untukmu</p>
            <h3 className="mt-1 text-[clamp(2.25rem,1.7rem+2.2vw,3.25rem)] leading-[1.05] font-extrabold tracking-[-0.03em]">
              {nama}
            </h3>
            <p className="mt-2 font-semibold">
              {info[nama].program}. {info[nama].kuota}. Biaya {info[nama].biaya}.
            </p>
            <p className="mt-4">{saran.alasan}</p>
            <ul className="mt-5 mb-7">
              {saran.isi.map((x) => (
                <li key={x} className="flex gap-3 border-t border-krem/25 py-3">
                  <CheckIcon className="mt-1 size-5 shrink-0 text-kuning" strokeWidth={3} aria-hidden="true" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <TombolWhatsApp pesan={`saya tertarik dengan paket ${nama}. Kapan jadwal terdekatnya?`} className="mt-auto w-full">
            Tanya jadwal {nama}
          </TombolWhatsApp>
        </div>
      </div>
    </section>
  );
}

function Pertanyaan({
  judul,
  pilihan,
  aktif,
  pilih,
}: {
  judul: string;
  pilihan: string[];
  aktif: number;
  pilih: (i: number) => void;
}) {
  return (
    <fieldset className="mt-8">
      <legend className="text-xl font-bold">{judul}</legend>
      <div className="mt-3 flex flex-wrap gap-2.5">
        {pilihan.map((x, i) => (
          <button
            key={x}
            type="button"
            aria-pressed={i === aktif}
            onClick={() => pilih(i)}
            className={cn(
              "min-h-13 cursor-pointer rounded-md border-2 border-espresso px-5 py-2.5 text-left font-semibold",
              i === aktif ? "bg-kuning text-espresso-tua" : "hover:bg-muted",
            )}
          >
            {x}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
