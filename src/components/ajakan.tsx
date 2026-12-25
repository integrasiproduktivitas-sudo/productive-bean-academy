import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import { programBarista, programBisnis } from "@/data/program";

/** Ajakan penutup. Tanpa `program`, pengunjung memilih jalurnya dulu. */
export function Ajakan({ judul, teks, program }: { judul: string; teks: string; program?: string }) {
  return (
    <section className="bg-kuning text-espresso-tua">
      <div className="wadah grid items-center gap-8 py-14 md:py-20 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h2>{judul}</h2>
          <p className="mt-4 max-w-[52ch] text-lg">{teks}</p>
        </div>
        <div className="flex flex-col gap-3 lg:ml-auto lg:w-full lg:max-w-sm">
          {program ? (
            <TombolWhatsApp variant="secondary" program={program} />
          ) : (
            [programBarista, programBisnis].map((p) => (
              <TombolWhatsApp key={p.slug} variant="secondary" program={p.nama} className="justify-start">
                {p.jalur}
              </TombolWhatsApp>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
