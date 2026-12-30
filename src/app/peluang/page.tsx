import Link from "next/link";
import { Ajakan } from "@/components/ajakan";
import { AngkaPasar } from "@/components/angka-pasar";
import { FotoBerlabel } from "@/components/foto-berlabel";
import { KalkulatorCup } from "@/components/kalkulator-cup";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import { daftarAlumni } from "@/data/alumni";
import { foto } from "@/data/galeri";
import { gajiBarista, modalUsaha, sumber, type Sumber } from "@/data/peluang";
import { programBarista, programBisnis } from "@/data/program";
import { metadataHalaman } from "@/lib/seo";

export const metadata = metadataHalaman(
  "Peluang jadi barista dan buka bisnis kopi",
  "Data peluang kopi di Indonesia: jumlah kedai, pertumbuhan gerai, kisaran gaji barista, dan perkiraan modal usaha kopi, lengkap dengan sumbernya.",
  "/peluang",
);

const tautan = "font-bold underline decoration-4 underline-offset-6";

export default function HalamanPeluang() {
  return (
    <>
      <section className="bg-espresso text-krem">
        <div className="wadah py-12 md:py-18">
          <h1 className="max-w-[20ch]">Negeri dengan kedai kopi terbanyak di dunia butuh orang yang ahli</h1>
          <p className="mt-5 mb-14 max-w-[58ch] text-lg text-krem/90 md:mb-20">
            Kamu sudah tinggal di pasarnya. Tinggal pilih peranmu: orang yang meracik kopinya, atau orang yang
            punya kedainya.
          </p>
          <AngkaPasar tingkat="h2" />
        </div>
      </section>

      <section className="seksi">
        <div className="wadah grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2>Jadi barista: keterampilan yang bisa kamu bawa ke mana saja</h2>
            <p className="mt-5 max-w-[56ch] text-lg">
              Setiap gerai baru butuh orang di balik bar. Mulainya dari barista, lalu naik ke barista senior,
              kepala barista, atau pemanggang kopi. Lowongan untuk semua posisi itu ada di Jobstreet pada
              Desember 2026.
            </p>
            <p className="mt-4 max-w-[56ch] text-lg">
              {daftarAlumni.length} alumni kami sudah melangkah dari kelas ke tahap magang di Rata Coffee.{" "}
              <Link href="/alumni" className={`${tautan} decoration-kuning`}>Kenalan dengan mereka</Link>
            </p>
            <FotoBerlabel foto={foto.manualBrew} rasio="aspect-[4/3]" posisi="50% 55%" sizes="(min-width: 1024px) 34rem, 92vw" className="mt-9" />
          </div>
          <div className="lg:pt-2">
            <DaftarNilai
              judul="Kisaran gaji barista per bulan"
              isi={gajiBarista}
              catatan="Gaji awal memang belum besar. Lokasi, pengalaman, dan keahlianmu ikut menentukan kenaikannya."
              asal={sumber.gaji}
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
              <TombolWhatsApp program={programBarista.nama} />
              <Link href={`/program/${programBarista.slug}`} className={`${tautan} py-2 decoration-kuning`}>
                Lihat {programBarista.nama}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="seksi bg-kuning text-espresso-tua">
        <div className="wadah grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="lg:order-2">
            <h2>Buka usaha kopi: bisa mulai kecil, lalu bertumbuh</h2>
            <p className="mt-5 max-w-[56ch] text-lg">
              Kopi murah dari pedagang kaki lima dan penjual keliling tetap ramai pembeli, dan kopi susu masih
              jadi minuman favorit peminum kopi baru. Artinya, kamu tidak harus langsung punya kafe besar.
            </p>
            <p className="mt-4 max-w-[56ch] text-lg">
              Lihat Fore Coffee, merek asli Indonesia. Pada 2025 pendapatannya naik 44% menjadi Rp1,5 triliun,
              dengan laba bersih Rp90,1 miliar dari 316 gerai. Skalanya memang jauh di atas usaha baru, tetapi
              ini bukti kopi lokal bisa jadi bisnis yang untung.
            </p>
            <FotoBerlabel foto={foto.hasilPeserta} rasio="aspect-[4/3]" posisi="50% 48%" sizes="(min-width: 1024px) 34rem, 92vw" className="mt-9 [&_figcaption]:bg-espresso [&_figcaption]:text-krem" />
          </div>
          <div className="lg:pt-2">
            <DaftarNilai
              judul="Perkiraan modal awal"
              isi={modalUsaha}
              catatan="Angka ini perkiraan umum. Kebutuhanmu bergantung pada lokasi, alat, dan konsep, dan kita hitung bersama di kelas."
              asal={sumber.modal}
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
              <TombolWhatsApp program={programBisnis.nama} variant="secondary" />
              <Link href={`/program/${programBisnis.slug}`} className={`${tautan} py-2 decoration-espresso`}>
                Lihat {programBisnis.nama}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <KalkulatorCup program={programBisnis.nama} />

      <section className="seksi">
        <div className="wadah grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <h2>Peluangnya besar, saingannya juga</h2>
            <div className="mt-5 max-w-[58ch] space-y-4 text-lg">
              <p>
                Ratusan ribu kedai berarti pembeli punya banyak pilihan. Yang bertahan biasanya yang rasanya
                konsisten, pelayanannya baik, dan hitungannya benar.
              </p>
              <p>
                Kami tidak menjanjikan pekerjaan atau keuntungan. Yang kami berikan adalah latihan langsung,
                masukan dari mentor, dan dasar yang kuat supaya kamu melangkah dengan lebih siap.
              </p>
            </div>
          </div>
          <div>
            <h2 className="text-2xl">Sumber data</h2>
            <ul className="mt-4">
              {Object.values(sumber).map((s: Sumber) => (
                <li key={s.isi} className="border-b border-espresso/20 text-[0.9375rem]">
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="block py-3 underline-offset-4 hover:underline">
                      <span className="font-bold underline underline-offset-4">{s.nama}</span>
                      <span className="block text-muted-foreground">{s.isi}</span>
                      <span className="sr-only"> (tab baru)</span>
                    </a>
                  ) : (
                    <p className="py-3">
                      <span className="font-bold">{s.nama}</span>
                      <span className="block text-muted-foreground">{s.isi}</span>
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Ajakan judul="Mulai dari satu cangkir pertamamu" teks="Ceritakan tujuanmu lewat WhatsApp. Konsultasinya gratis, dan kamu tidak perlu pengalaman." />
    </>
  );
}

type Nilai = { tempat: string; nilai: string };

function DaftarNilai({ judul, isi, catatan, asal }: { judul: string; isi: Nilai[]; catatan: string; asal: Sumber }) {
  return (
    <div>
      <h3 className="text-2xl">{judul}</h3>
      <dl className="mt-4 border-t-2 border-current">
        {isi.map((x) => (
          <div key={x.tempat} className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-current/25 py-3.5">
            <dt>{x.tempat}</dt>
            <dd className="text-xl font-extrabold tracking-tight tabular-nums">{x.nilai}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4">{catatan}</p>
      {asal.url ? (
        <a href={asal.url} target="_blank" rel="noopener noreferrer" className="inline-block py-2 text-[0.9375rem] underline underline-offset-4">
          Sumber: {asal.nama}
          <span className="sr-only"> (tab baru)</span>
        </a>
      ) : (
        <p className="py-2 text-[0.9375rem]">Sumber: {asal.nama}</p>
      )}
    </div>
  );
}
