import { bahanSemuaPaket, bahanTambahan, persiapan } from "@/data/persiapan";

export function PersiapanKelas({ program }: { program: string }) {
  const bahan = [{ paket: "Semua paket", isi: bahanSemuaPaket }, ...bahanTambahan[program]];
  return (
    <>
      <section>
        <h2>Yang kamu bawa pulang</h2>
        <dl className="mt-6 border-t border-espresso/25">
          {bahan.map((b) => (
            <div key={b.paket} className="border-b border-espresso/25 py-4">
              <dt className="text-xl font-extrabold tracking-tight">{b.paket}</dt>
              <dd className="mt-0.5">{b.isi}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section>
        <h2>Yang perlu kamu siapkan</h2>
        <ul className="mt-6 grid gap-x-10 border-t border-espresso/25 sm:grid-cols-2">
          {persiapan.map((x) => (
            <li key={x.judul} className="border-b border-espresso/25 py-4">
              <h3 className="text-lg">{x.judul}</h3>
              <p className="mt-0.5">{x.isi}</p>
            </li>
          ))}
        </ul>
        <p className="mt-5">Mesin, alat, kopi, dan susu sudah kami sediakan.</p>
      </section>
    </>
  );
}
