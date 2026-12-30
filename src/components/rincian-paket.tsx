import { aturanDp, caraBayar, jangkarPaket, promo, type Paket } from "@/data/program";
import { rupiah } from "@/lib/utils";
import { tautanPesan } from "@/lib/whatsapp";

export function RincianPaket({ paket }: { paket: Paket[] }) {
  return (
    <>
      <p className="mt-5 inline-block rounded-md bg-espresso px-4 py-2.5 font-bold text-krem">{promo}</p>
      <p className="mt-4 max-w-[60ch]">{paket.some((k) => k.nama === "Starter") ? aturanDp : "DP 50%, lalu lunas sebelum kelas mulai."}</p>
      <nav aria-label="Pilih paket" className="mt-6 flex flex-wrap gap-2.5">
        {paket.map((k) => (
          <a key={k.nama} href={`#${jangkarPaket(k.nama)}`} className="inline-flex min-h-12 items-center rounded-md border-2 border-espresso px-5 font-bold">
            {k.nama}
          </a>
        ))}
      </nav>
      {paket.map((k) => (
        <article key={k.nama} id={jangkarPaket(k.nama)} className="mt-10 scroll-mt-24 border-t-3 border-espresso pt-7">
          <h3 className="text-3xl md:text-4xl">{k.nama}</h3>
          <p className="mt-3 max-w-[44ch] text-lg font-semibold">{k.ringkas}</p>
          <p className="mt-3 max-w-[60ch]"><b>Cocok untuk:</b> {k.cocok}</p>
          <dl className="mt-6 grid gap-x-8 border-t border-espresso/25 sm:grid-cols-3 sm:border-b">
            <Fakta judul="Lama">{k.lama}</Fakta>
            <Fakta judul="Peserta">{k.kuota}</Fakta>
            <Fakta judul="Biaya">
              <span className="text-xl">{rupiah(k.biaya)}</span>
              <span className="block text-[0.9375rem] font-normal">{caraBayar(k)}</span>
            </Fakta>
          </dl>
          <a
            href={tautanPesan(`saya ingin daftar paket ${k.nama}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-12 items-center rounded-md bg-kuning px-6 font-bold text-espresso-tua"
          >
            Daftar paket {k.nama}<span className="sr-only"> lewat WhatsApp (tab baru)</span>
          </a>
          <h4 className="mt-8 text-xl font-extrabold tracking-tight">Kegiatannya</h4>
          <ol className="mt-3">
            {k.kegiatan.map((g) => (
              <li key={g.kapan} className="grid gap-x-5 border-t border-espresso/25 py-3.5 sm:grid-cols-[10rem_1fr]">
                <b>{g.kapan}</b>
                <span>{g.isi}</span>
              </li>
            ))}
          </ol>
          <div className="mt-6 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            <div>
              <h4 className="text-xl font-extrabold tracking-tight">Setelah lulus kamu bisa</h4>
              <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-espresso/60">
                {k.bisa.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-extrabold tracking-tight">Dukungan setelah kelas</h4>
              <p className="mt-2">{k.dukungan}</p>
              <h4 className="mt-5 text-xl font-extrabold tracking-tight">Belum termasuk</h4>
              <p className="mt-2">{k.belum}</p>
            </div>
          </div>
        </article>
      ))}
      <p className="mt-10 max-w-[68ch] border-t border-espresso/25 pt-5">
        Pekerjaan, keuntungan usaha, dan pendanaan tidak dijamin. Sertifikatnya adalah sertifikat pelatihan
        akademi, bukan sertifikat kompetensi BNSP.
      </p>
    </>
  );
}

function Fakta({ judul, children }: { judul: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-espresso/25 py-3 sm:border-b-0">
      <dt className="text-[0.9375rem] text-muted-foreground">{judul}</dt>
      <dd className="font-bold">{children}</dd>
    </div>
  );
}
