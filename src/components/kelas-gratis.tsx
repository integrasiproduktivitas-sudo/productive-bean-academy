import { FotoBerlabel } from "@/components/foto-berlabel";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import { foto } from "@/data/galeri";
import { langkahKelasGratis } from "@/data/kelas-gratis";

export function KelasGratis() {
  return (
    <section id="kelas-gratis" className="seksi scroll-mt-10">
      <div className="wadah grid items-center gap-10 md:grid-cols-2 md:gap-14">
        <div>
          <h2>Belum yakin? Coba kelas gratis dulu</h2>
          <p className="mt-4 max-w-[52ch] text-lg">
            Rasakan suasana belajarnya sebelum memilih program. Kelas percobaan ini tidak dipungut biaya.
          </p>
          <ol className="mt-7 border-t border-espresso/25">
            {langkahKelasGratis.map((l, i) => (
              <li key={l.judul} className="flex gap-4 border-b border-espresso/25 py-4">
                <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-kuning font-extrabold text-espresso-tua">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg">{l.judul}</h3>
                  <p className="mt-0.5">{l.isi}</p>
                </div>
              </li>
            ))}
          </ol>
          <TombolWhatsApp kelasGratis className="mt-8 w-full sm:w-auto">Daftar kelas gratis</TombolWhatsApp>
        </div>
        <FotoBerlabel foto={foto.contohRacikan} rasio="aspect-[4/3] md:aspect-square" sizes="(min-width: 1216px) 34rem, (min-width: 768px) 46vw, 92vw" />
      </div>
    </section>
  );
}
