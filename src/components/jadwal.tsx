import Link from "next/link";
import { tempatPraktik } from "@/config/situs";
import { angkatanBerikutnya, angkatanTerdekat as a } from "@/data/jadwal";
import { aturanDp, caraBayar, jangkarPaket, naikPaket, promo, semuaProgram } from "@/data/program";
import { rupiah } from "@/lib/utils";
import { tautanPesan } from "@/lib/whatsapp";

const tautan = "inline-block py-2.5 font-bold underline decoration-kuning decoration-4 underline-offset-6";
const paketDari = Object.fromEntries(
  semuaProgram.flatMap((p) => p.paket.map((k) => [k.nama, { ...k, alamat: `/program/${p.slug}#${jangkarPaket(k.nama)}` }])),
);
const kolom = "md:grid md:grid-cols-[1.3fr_1fr_1.2fr_1fr_1.1fr_auto] md:items-center md:gap-x-6";

export function Jadwal() {
  return (
    <section id="jadwal" className="seksi scroll-mt-10 bg-white">
      <div className="wadah">
        <h2>Jadwal dan biaya kelas 2027</h2>
        <p className="mt-4 max-w-[62ch] text-lg">
          Semua paket mulai di hari yang sama. Yang berbeda adalah sampai hari ke berapa kamu belajar.
        </p>

        <h3 className="mt-12 text-2xl md:text-3xl">Mulai {a.mulai}</h3>
        <p className="mt-2">
          Pukul {a.jam} di {tempatPraktik.kota}. Batas daftar {a.batasDaftar}.
        </p>
        <ul className="mt-6 border-t-2 border-espresso">
          {a.paket.map((p) => (
            <li key={p.nama} className={`border-b border-espresso/25 py-4 md:py-3 ${kolom}`}>
              <h4 className="text-xl font-extrabold tracking-tight">
                <Link href={paketDari[p.nama].alamat} className="inline-block py-2 underline underline-offset-4">
                  {p.nama}
                </Link>
              </h4>
              <p>{p.lama}</p>
              <p>Selesai {p.selesai}</p>
              <p className="font-semibold">{p.magang}</p>
              <p>
                <b className="text-lg">{rupiah(paketDari[p.nama].biaya)}</b>
                <span className="block text-[0.9375rem]">{caraBayar(paketDari[p.nama])}</span>
              </p>
              <a
                href={tautanPesan(`saya ingin daftar paket ${p.nama} ${a.sebutan}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className={tautan}
              >
                Daftar<span className="sr-only"> paket {p.nama} lewat WhatsApp (tab baru)</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 inline-block rounded-md bg-kuning px-4 py-2.5 font-bold text-espresso-tua">{promo}</p>
        <ul className="mt-5 max-w-[68ch] list-disc space-y-1 pl-5 marker:text-espresso/60">
          <li><b>Cara bayar:</b> {aturanDp}</li>
          <li><b>Naik paket:</b> {naikPaket}</li>
        </ul>
        <p className="mt-5 max-w-[68ch]">
          Kursi: 15 peserta di hari pertama, 12 mulai hari kedua, dan 8 mulai hari keempat. Kelas mengikuti
          hari kerja dan libur di tanggal merah.
        </p>

        <h3 className="mt-14 text-2xl md:text-3xl">Angkatan berikutnya</h3>
        <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4 lg:gap-x-7">
          {angkatanBerikutnya.map((x) => (
            <li key={x.mulai} className="border-t-3 border-espresso pt-4">
              <h4 className="text-2xl font-extrabold tracking-tight">{x.mulai}</h4>
              <p className="mt-1">Kelas gratis: {x.kelasGratis}</p>
              <p>Batas daftar: {x.batasDaftar}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8">
          Februari tidak ada kelas karena Ramadan.{" "}
          <a
            href={tautanPesan("saya ingin dikabari saat pendaftaran angkatan berikutnya dibuka.")}
            target="_blank"
            rel="noopener noreferrer"
            className={tautan}
          >
            Minta dikabari saat pendaftaran dibuka<span className="sr-only"> lewat WhatsApp (tab baru)</span>
          </a>
        </p>
      </div>
    </section>
  );
}
