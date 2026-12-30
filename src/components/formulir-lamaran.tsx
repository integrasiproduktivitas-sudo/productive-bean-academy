"use client";

import type { FormEvent } from "react";
import { IkonWhatsApp } from "@/components/ikon";
import { Button } from "@/components/ui/button";
import { pilihanAlumni, pilihanPengalaman } from "@/data/lowongan";
import { tautanPesan } from "@/lib/whatsapp";

const kotak = "mt-2 w-full rounded-md border-2 border-espresso/60 bg-white px-4 py-3 text-base focus:border-espresso";

/** Isian disusun jadi pesan WhatsApp. Tidak ada data yang dikirim ke atau disimpan di server. */
export function FormulirLamaran() {
  function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const isi = (nama: string) => String(data.get(nama) ?? "").trim();
    const baris = [
      "saya ingin melamar sebagai barista.",
      "",
      `Nama: ${isi("nama")}`,
      `Domisili: ${isi("domisili")}`,
      `Pengalaman barista: ${isi("pengalaman")}`,
      `Alumni Productive Bean Academy: ${isi("alumni")}`,
      `Bisa mulai: ${isi("mulai")}`,
      ...(isi("cerita") ? ["", isi("cerita")] : []),
    ];
    window.location.href = tautanPesan(baris.join("\n"));
  }

  return (
    <form onSubmit={kirim} className="space-y-7">
      <h2 className="text-2xl">Data pelamar</h2>
      <Isian nama="nama" label="Nama lengkap" autoComplete="name" />
      <Isian nama="domisili" label="Domisili" bantuan="Kota atau kecamatan tempat tinggalmu sekarang" autoComplete="address-level2" />
      <Pilihan nama="pengalaman" judul="Pengalaman sebagai barista" pilihan={pilihanPengalaman} />
      <Pilihan nama="alumni" judul="Apakah kamu alumni Productive Bean Academy?" pilihan={pilihanAlumni} />
      <Isian nama="mulai" label="Kapan bisa mulai bekerja?" bantuan="Contoh: minggu depan" />
      <div>
        <label htmlFor="cerita" className="font-bold">Ceritakan singkat tentang dirimu (boleh dikosongkan)</label>
        <textarea id="cerita" name="cerita" rows={4} maxLength={600} className={kotak} />
      </div>
      <Button type="submit" size="xl" className="w-full cursor-pointer sm:w-auto">
        <IkonWhatsApp />
        Kirim lamaran via WhatsApp
      </Button>
    </form>
  );
}

function Isian({ nama, label, bantuan, autoComplete }: { nama: string; label: string; bantuan?: string; autoComplete?: string }) {
  return (
    <div>
      <label htmlFor={nama} className="font-bold">{label}</label>
      {bantuan && <p id={`${nama}-bantuan`} className="text-[0.9375rem] text-muted-foreground">{bantuan}</p>}
      <input
        id={nama}
        name={nama}
        required
        pattern=".*\S.*"
        maxLength={100}
        autoComplete={autoComplete}
        aria-describedby={bantuan && `${nama}-bantuan`}
        className={kotak}
      />
    </div>
  );
}

function Pilihan({ nama, judul, pilihan }: { nama: string; judul: string; pilihan: string[] }) {
  return (
    <fieldset>
      <legend className="font-bold">{judul}</legend>
      <div className="mt-2 flex flex-wrap gap-2.5">
        {pilihan.map((p) => (
          <label
            key={p}
            className="flex min-h-12 cursor-pointer items-center gap-2.5 rounded-md border-2 border-espresso/60 bg-white px-4 py-2 font-semibold has-checked:border-espresso has-checked:bg-kuning has-checked:text-espresso-tua"
          >
            <input type="radio" name={nama} value={p} required className="size-4 accent-espresso" />
            {p}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
