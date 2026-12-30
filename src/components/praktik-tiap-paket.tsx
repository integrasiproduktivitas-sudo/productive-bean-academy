import { kolomPaket, porsiPraktik, type Porsi } from "@/data/praktik";

const gaya: Record<Porsi, string> = {
  Praktik: "rounded-md bg-kuning px-3 py-1 font-bold text-espresso-tua",
  Demo: "rounded-md px-3 py-1 font-semibold ring-[1.5px] ring-espresso ring-inset",
  Mandiri: "px-3",
  "–": "px-3",
};

export function PraktikTiapPaket() {
  return (
    <section id="praktik" className="scroll-mt-10">
      <h2>Yang kamu praktikkan di tiap paket</h2>
      <p className="mt-5 max-w-[60ch]">
        Semua paket mendapat Modul Barista yang sama. Bedanya, seberapa banyak kamu mengerjakannya sendiri di
        kelas.
      </p>
      <p className="mt-3 text-[0.9375rem] md:hidden">Geser tabelnya ke samping untuk melihat semua paket.</p>
      <div role="region" aria-label="Tabel porsi praktik tiap paket" tabIndex={0} className="relative mt-5 overflow-x-auto border-t-2 border-espresso">
        <table className="w-full min-w-[42rem] text-left text-base">
          <thead>
            <tr className="border-b border-espresso/25 align-bottom">
              <th scope="col" className="sticky left-0 w-36 bg-background py-3 pr-3 font-bold sm:w-52">Materi</th>
              {kolomPaket.map((k) => (
                <th key={k} scope="col" className="px-2 py-3 leading-snug font-extrabold">{k}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {porsiPraktik.map((b) => (
              <tr key={b.materi} className="border-b border-espresso/25">
                <th scope="row" className="sticky left-0 bg-background py-3 pr-3 leading-snug font-semibold">{b.materi}</th>
                {b.porsi.map((x, i) => (
                  <td key={kolomPaket[i]} className="px-2 py-3">
                    {x === "–" ? (
                      <span className={gaya[x]}><span aria-hidden="true">–</span><span className="sr-only">Tidak termasuk</span></span>
                    ) : (
                      <span className={`inline-block ${gaya[x]}`}>{x}</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-[0.9375rem]">
        <b>Praktik:</b> kamu mengerjakan sendiri. <b>Demo:</b> mentor memberi contoh. <b>Mandiri:</b> kamu
        membaca di modul.
      </p>
    </section>
  );
}
