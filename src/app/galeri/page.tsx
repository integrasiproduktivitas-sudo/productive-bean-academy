import { Fragment } from "react";
import { FotoBerlabel } from "@/components/foto-berlabel";
import { Isi } from "@/components/isi";
import { Ajakan } from "@/components/ajakan";
import { KepalaHalaman } from "@/components/kepala-halaman";
import { PERLU_DIISI } from "@/config/situs";
import { galeri } from "@/data/galeri";
import { metadataHalaman } from "@/lib/seo";

export const metadata = metadataHalaman(
  "Galeri latihan dan kegiatan kelas",
  "Foto asli latihan espresso, manual brew, hasil minuman, dan kegiatan kelas di Productive Bean Academy.",
  "/galeri",
);

export default function HalamanGaleri() {
  return (
    <>
      <KepalaHalaman judul="Galeri" teks="Foto asli dari sesi latihan dan kegiatan kelas, ditambah contoh pola latte art." />
      <div className="wadah">
        {galeri.map((k) => (
          <section key={k.id} id={k.id} className="border-b border-espresso/20 py-14 last:border-0 md:py-20">
            <h2>{k.judul}</h2>
            <p className="mt-3 max-w-[60ch] text-lg">{k.keterangan}</p>
            {k.foto.length > 0 ? (
              <div className="mt-8 columns-2 gap-3 sm:gap-5 lg:columns-3">
                {k.foto.map((f) => (
                  <FotoBerlabel key={f.label} foto={f} sizes="(min-width: 1216px) 24rem, (min-width: 1024px) 31vw, 46vw" className="mb-3 break-inside-avoid sm:mb-5 max-sm:[&_figcaption]:bottom-3 max-sm:[&_figcaption]:-left-1 max-sm:[&_figcaption]:pl-2.5 max-sm:[&_figcaption]:text-[0.8125rem]" />
                ))}
              </div>
            ) : (
              <p className="mt-8 grid min-h-52 place-items-center rounded-md border-2 border-dashed border-espresso/40 p-6 text-center">
                <span><Isi>{`Foto ${k.judul.toLowerCase()}: ${PERLU_DIISI}`}</Isi></span>
              </p>
            )}
            {k.kredit && (
              <p className="mt-3 text-[0.9375rem] text-muted-foreground">
                Foto dari Unsplash oleh{" "}
                {k.kredit.map((x, i) => (
                  <Fragment key={x.url}>
                    {i > 0 && ", "}
                    <a href={x.url} target="_blank" rel="noopener noreferrer" className="inline-block py-1 underline underline-offset-4">
                      {x.nama}
                      <span className="sr-only"> (tab baru)</span>
                    </a>
                  </Fragment>
                ))}
                .
              </p>
            )}
          </section>
        ))}
      </div>
      <Ajakan judul="Mau ikut berlatih?" teks="Pilih jalurmu dan mulai dengan konsultasi gratis lewat WhatsApp." />
    </>
  );
}
