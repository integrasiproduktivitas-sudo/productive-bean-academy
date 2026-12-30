"use client";

import { useState } from "react";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";

const angka = (x: number) => Math.round(x).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const rupiah = (x: number) => `Rp${angka(x)}`;

const isian = [
  { id: "tetap", label: "Biaya tetap sebulan: sewa, gaji, listrik", min: 2_000_000, max: 40_000_000, step: 500_000, tampil: rupiah },
  { id: "harga", label: "Harga jual per cup", min: 8_000, max: 50_000, step: 1_000, tampil: rupiah },
  { id: "hpp", label: "Biaya bahan dan kemasan per cup", min: 2_000, max: 25_000, step: 500, tampil: rupiah },
  { id: "buka", label: "Hari buka sebulan", min: 15, max: 31, step: 1, tampil: (x: number) => `${x} hari` },
] as const;

/** Angka awalnya sama dengan contoh di Modul Bisnis halaman 9: 800 cup sebulan, 31 cup sehari. */
const awal = { tetap: 10_000_000, harga: 20_000, hpp: 7_500, buka: 26 };

export function KalkulatorCup({ program }: { program: string }) {
  const [nilai, setNilai] = useState(awal);
  const untung = nilai.harga - nilai.hpp;
  const sebulan = untung > 0 ? Math.ceil(nilai.tetap / untung) : 0;

  return (
    <section id="hitung-cup" className="seksi scroll-mt-10 bg-espresso text-krem">
      <div className="wadah grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2>Berapa cup sehari supaya kedaimu tidak rugi?</h2>
          <div aria-live="polite" className="mt-6">
            <p className="text-[clamp(5.5rem,4rem+8vw,11rem)] leading-[0.95] font-extrabold tracking-[-0.05em] text-kuning tabular-nums">
              {untung > 0 ? angka(Math.ceil(sebulan / nilai.buka)) : "–"}
            </p>
            <p className="mt-2 text-xl font-bold">
              {untung > 0 ? "cup per hari" : "Harga jual harus di atas biaya per cup"}
            </p>
            <p className="mt-1">
              {untung > 0
                ? `${angka(sebulan)} cup sebulan, dengan untung kotor ${rupiah(untung)} per cup.`
                : "Naikkan harga jual atau turunkan biaya bahan."}
            </p>
          </div>
        </div>
        <div className="space-y-5 rounded-md bg-krem p-6 text-espresso md:p-9">
          {isian.map((x) => (
            <div key={x.id}>
              <div className="flex flex-wrap justify-between gap-x-4">
                <label htmlFor={`isi-${x.id}`} className="font-semibold">{x.label}</label>
                <output htmlFor={`isi-${x.id}`} aria-live="off" className="font-extrabold tabular-nums">
                  {x.tampil(nilai[x.id])}
                </output>
              </div>
              <input
                id={`isi-${x.id}`}
                type="range"
                min={x.min}
                max={x.max}
                step={x.step}
                value={nilai[x.id]}
                aria-valuetext={x.tampil(nilai[x.id])}
                onChange={(e) => setNilai({ ...nilai, [x.id]: Number(e.target.value) })}
                className="h-9 w-full cursor-pointer accent-espresso"
              />
            </div>
          ))}
          <p className="border-t border-espresso/20 pt-5 text-[0.9375rem]">
            Ini hitungan sederhana sebelum gaji pemilik, cicilan, dan pajak. Di {program}, kamu menghitungnya
            dengan angka usahamu sendiri.
          </p>
          <TombolWhatsApp program={program} variant="secondary" className="w-full">
            Bahas rencana usahamu
          </TombolWhatsApp>
        </div>
      </div>
    </section>
  );
}
