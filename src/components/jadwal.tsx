import Link from "next/link";
import { tempatPraktik } from "@/config/situs";
import { angkatanTerbuka, bulan, hariKelas, JAM_KELAS, lamaPaket, tanggal } from "@/data/jadwal";
import { aturanDp, caraBayar, jangkarPaket, naikPaket, promo, semuaProgram } from "@/data/program";
import { rupiah } from "@/lib/utils";
import { tautanPesan } from "@/lib/whatsapp";

const tautan = "inline-block py-2.5 font-bold underline decoration-kuning decoration-4 underline-offset-6";
const barisAngkatan = "md:grid md:grid-cols-[1.1fr_1.5fr_1.1fr_auto] md:items-center md:gap-x-6";
const barisPaket = "md:grid md:grid-cols-[1.3fr_1fr_1fr_1.1fr_auto] md:items-center md:gap-x-6";

/** Spasinya tidak bisa terputus, supaya angka dan bulan tetap sebaris. */
const selesai = (mulai: string, n: number) => tanggal(hariKelas(mulai, n)).replace(" ", "\u00a0");

export function Jadwal() {
  const angkatan = angkatanTerbuka();
  return (
    <section id="jadwal" className="seksi scroll-mt-10 bg-white">
      <div className="wadah">
        <h2>Jadwal kelas 2027</h2>
        <p className="mt-4 max-w-[62ch] text-lg">
          Pendaftaran sudah dibuka untuk setahun. Pilih bulan yang pas buatmu. Semua paket mulai di hari yang
          sama, yang berbeda adalah lamanya.
        </p>
        <p className="mt-3 max-w-[62ch]">
          Kelas berlangsung Senin–Jumat pukul {JAM_KELAS} di {tempatPraktik.kota}, dan libur di tanggal merah.
          Selama puasa dan Lebaran tidak ada kelas.
        </p>

        {angkatan.length > 0 ? (
          <ol className="mt-8 border-t-2 border-espresso">
            {angkatan.map((a, i) => (
              <li key={a.mulai} className={`border-b border-espresso/25 py-4 md:py-3 ${barisAngkatan}`}>
                <h3 className="text-xl md:text-2xl">
                  {tanggal(a.mulai)}
                  {i === 0 && (
                    <span className="ml-3 inline-block rounded-md bg-kuning px-2.5 py-1 align-middle text-sm font-bold tracking-normal text-espresso-tua">
                      Terdekat
                    </span>
                  )}
                </h3>
                <p className="mt-1 md:mt-0">
                  Selesai {selesai(a.mulai, 3)} (Basic), {selesai(a.mulai, 7)} (Intensive),{" "}
                  {selesai(a.mulai, 10)} (Professional dan Business Launch)
                </p>
                <p className="mt-2 md:mt-0">
                  <span className="block font-semibold">Daftar paling lambat {tanggal(a.batasDaftar)}</span>
                  <span className="block">Kelas gratis {tanggal(a.kelasGratis)}</span>
                </p>
                <a
                  href={tautanPesan(`saya ingin daftar kelas angkatan ${bulan(a.mulai)} yang mulai ${tanggal(a.mulai)}. Apakah kursinya masih ada?`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={tautan}
                >
                  Daftar<span className="sr-only"> angkatan {bulan(a.mulai)} lewat WhatsApp (tab baru)</span>
                </a>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-8 font-bold">
            Jadwal berikutnya sedang disusun.{" "}
            <a href={tautanPesan("saya ingin dikabari saat jadwal kelas berikutnya dibuka.")} target="_blank" rel="noopener noreferrer" className={tautan}>
              Minta dikabari<span className="sr-only"> lewat WhatsApp (tab baru)</span>
            </a>
          </p>
        )}
        <p className="mt-5 max-w-[68ch]">
          Kursi tiap angkatan: 15 peserta di hari pertama, 12 mulai hari kedua, dan 8 mulai hari keempat.
        </p>

        <h2 id="biaya" className="mt-16 scroll-mt-24">Biaya tiap paket</h2>
        <ul className="mt-6 border-t-2 border-espresso">
          {semuaProgram.flatMap((p) =>
            p.paket.map((k) => (
              <li key={k.nama} className={`border-b border-espresso/25 py-4 md:py-3 ${barisPaket}`}>
                <h3 className="text-xl">
                  <Link href={`/program/${p.slug}#${jangkarPaket(k.nama)}`} className="inline-block py-2 underline underline-offset-4">
                    {k.nama}
                  </Link>
                </h3>
                <p>{lamaPaket[k.nama].hari} hari kelas</p>
                <p className="font-semibold">{lamaPaket[k.nama].magang && `Magang ${lamaPaket[k.nama].magang} hari`}</p>
                <p>
                  <b className="text-lg">{rupiah(k.biaya)}</b>
                  <span className="block text-[0.9375rem]">{caraBayar(k)}</span>
                </p>
                <a href={tautanPesan(`saya ingin daftar paket ${k.nama}.`)} target="_blank" rel="noopener noreferrer" className={tautan}>
                  Daftar<span className="sr-only"> paket {k.nama} lewat WhatsApp (tab baru)</span>
                </a>
              </li>
            )),
          )}
        </ul>
        <p className="mt-6 inline-block rounded-md bg-kuning px-4 py-2.5 font-bold text-espresso-tua">{promo}</p>
        <ul className="mt-5 max-w-[68ch] list-disc space-y-1 pl-5 marker:text-espresso/60">
          <li><b>Cara bayar:</b> {aturanDp}</li>
          <li><b>Naik paket:</b> {naikPaket}</li>
        </ul>
      </div>
    </section>
  );
}
