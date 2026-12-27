import { FotoBerlabel } from "@/components/foto-berlabel";
import { tempatMagang } from "@/data/magang";
import { semuaProgram, type Program } from "@/data/program";

/** Penjelasan magang di Rata Coffee. Dengan `program`, hanya ketentuan program itu yang tampil. */
export function Magang({ program }: { program?: Program }) {
  const { nama, url, outlet, menu, foto } = tempatMagang;
  return (
    <div className="grid items-center gap-8 md:grid-cols-[2fr_3fr] md:gap-12">
      <FotoBerlabel foto={foto} rasio="aspect-square md:aspect-[3/5]" posisi="50% 5%" sizes="(min-width: 1216px) 28rem, (min-width: 768px) 38vw, 92vw" />
      <div>
        <h2>Setelah kelas, magang di kedai kami sendiri</h2>
        <p className="mt-5 max-w-[56ch] text-lg">
          {nama} adalah coffee shop di Cilegon yang juga bagian dari ekosistem Link Productive. Di sini
          kamu merasakan kerja di kedai yang melayani pelanggan setiap hari.
        </p>
        <dl className="mt-7 border-t border-espresso/25">
          {(program ? [program] : semuaProgram).map((p) => (
            <div key={p.slug} className="border-b border-espresso/25 py-4">
              <dt className="font-bold">{program ? "Magang di program ini" : p.nama}</dt>
              <dd className="mt-1">{p.magang.rinci}</dd>
            </div>
          ))}
          <div className="border-b border-espresso/25 py-4">
            <dt className="font-bold">Dua outlet di Cilegon</dt>
            {outlet.map((o) => (
              <dd key={o.nama} className="mt-1">
                {o.nama}. <span className="text-muted-foreground">{o.catatan}</span>
              </dd>
            ))}
          </div>
          <div className="border-b border-espresso/25 py-4">
            <dt className="font-bold">Menu kedainya</dt>
            <dd className="mt-1">{menu}</dd>
          </div>
        </dl>
        <p className="mt-6">
          <a href={url} target="_blank" rel="noopener noreferrer" className="inline-block py-1 font-bold underline decoration-kuning decoration-4 underline-offset-6">
            Kenalan dengan {nama}<span className="sr-only"> (tab baru)</span>
          </a>
        </p>
      </div>
    </div>
  );
}
