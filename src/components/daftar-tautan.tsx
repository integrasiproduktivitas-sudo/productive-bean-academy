"use client";

import { ArrowRightIcon, SearchIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";

export type Tautan = {
  judul: string;
  ket?: string;
  href: string;
  /** Kata lain yang mungkin diketik orang untuk mencari tautan ini */
  kata?: string;
  /** Hanya muncul di hasil pencarian, supaya daftarnya tetap pendek */
  hanyaCari?: boolean;
};

/** Daftar tautan dengan kolom pencarian. Semua kata yang diketik harus cocok. */
export function DaftarTautan({ kelompok }: { kelompok: { judul: string; isi: Tautan[] }[] }) {
  const [cari, setCari] = useState("");
  const kata = cari.toLowerCase().split(/\s+/).filter(Boolean);
  const hasil = kelompok
    .map((k) => ({
      ...k,
      isi: k.isi.filter((t) => {
        if (kata.length === 0) return !t.hanyaCari;
        const teks = `${t.judul} ${t.ket ?? ""} ${t.kata ?? ""}`.toLowerCase();
        return kata.every((x) => teks.includes(x));
      }),
    }))
    .filter((k) => k.isi.length > 0);
  const jumlah = hasil.reduce((n, k) => n + k.isi.length, 0);

  return (
    <>
      <div role="search" className="relative mt-6">
        <SearchIcon aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2" />
        <input
          type="search"
          value={cari}
          onChange={(e) => setCari(e.target.value)}
          aria-label="Cari di halaman ini"
          placeholder="Cari: harga, jadwal, magang"
          enterKeyHint="search"
          autoComplete="off"
          className="h-13 w-full rounded-md border-2 border-espresso bg-white pr-4 pl-12 text-base placeholder:text-muted-foreground"
        />
      </div>
      <p role="status" className="sr-only">
        {kata.length > 0 && `${jumlah} tautan ditemukan`}
      </p>

      {hasil.map((k) => (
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

      {jumlah === 0 && (
        <div className="mt-8">
          <p className="font-bold">Belum ketemu. Tanyakan langsung saja, ya.</p>
          <TombolWhatsApp pesan={`saya ingin bertanya tentang ${cari.trim()}.`} className="mt-4 w-full">
            Tanya lewat WhatsApp
          </TombolWhatsApp>
        </div>
      )}
    </>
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
