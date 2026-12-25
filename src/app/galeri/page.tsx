import { FotoBerlabel } from "@/components/foto-berlabel";
import { Isi } from "@/components/isi";
import { Ajakan } from "@/components/ajakan";
import { KepalaHalaman } from "@/components/kepala-halaman";
import { PERLU_DIISI } from "@/config/situs";
import { galeri } from "@/data/galeri";
import { metadataHalaman } from "@/lib/seo";

export const metadata = metadataHalaman(
  "Galeri latihan dan kegiatan kelas",
  "Foto asli latihan espresso, manual brew, penggunaan grinder, dan kegiatan kelas di Productive Bean Academy.",
  "/galeri",
);

export default function HalamanGaleri() {
  return (
    <>
      <KepalaHalaman judul="Galeri" teks="Foto asli dari sesi latihan dan kegiatan kelas." />
      <div className="wadah">
        {galeri.map((k) => (
          <section key={k.id} id={k.id} className="border-b border-espresso/20 py-14 last:border-0 md:py-20">
            <h2>{k.judul}</h2>
            <p className="mt-3 text-lg">{k.keterangan}</p>
            {k.foto.length > 0 ? (
              <div className="mt-8 gap-6 sm:columns-2">
                {k.foto.map((f) => (
                  <FotoBerlabel key={f.label} foto={f} sizes="(min-width: 1216px) 35rem, (min-width: 640px) 46vw, 92vw" className="mb-6 break-inside-avoid" />
                ))}
              </div>
            ) : (
              <p className="mt-8 grid min-h-52 place-items-center rounded-md border-2 border-dashed border-espresso/40 p-6 text-center">
                <span><Isi>{`Foto ${k.judul.toLowerCase()}: ${PERLU_DIISI}`}</Isi></span>
              </p>
            )}
          </section>
        ))}
      </div>
      <Ajakan judul="Mau ikut berlatih?" teks="Pilih jalurmu dan mulai dengan konsultasi gratis lewat WhatsApp." />
    </>
  );
}
