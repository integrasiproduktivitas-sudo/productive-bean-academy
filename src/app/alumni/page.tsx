import { Ajakan } from "@/components/ajakan";
import { KartuAlumni } from "@/components/kartu-alumni";
import { KepalaHalaman } from "@/components/kepala-halaman";
import { UlasanGoogle } from "@/components/ulasan-google";
import { Button } from "@/components/ui/button";
import { sosial } from "@/config/situs";
import { alumniVideo, daftarAlumni } from "@/data/alumni";
import { metadataHalaman } from "@/lib/seo";

export const metadata = metadataHalaman(
  "Cerita alumni",
  `Kenalan dengan ${daftarAlumni.length} alumni Program Barista Profesional yang melanjutkan ke tahap magang di Rata Coffee.`,
  "/alumni",
);

const youtube = sosial.find((s) => s.nama === "YouTube");

export default function HalamanAlumni() {
  return (
    <>
      <KepalaHalaman
        judul="Cerita alumni"
        teks={`${daftarAlumni.length} alumni Program Barista Profesional ini memulai dari mengenal alat, berlatih membuat minuman, lalu magang di Rata Coffee.`}
      />
      <section className="seksi">
        <div className="wadah grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-14">
          {daftarAlumni.map((a) => (
            <KartuAlumni key={a.nama} alumni={a} tingkat="h2" ringkas />
          ))}
        </div>
      </section>
      <UlasanGoogle judul="Kata peserta di Google" />
      {youtube && (
        <section className="seksi bg-espresso text-krem">
          <div className="wadah flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2>Dengar langsung dari alumni</h2>
              <p className="mt-4 max-w-[56ch] text-lg text-krem/90">
                {alumniVideo.join(" dan ")} berbagi pengalaman mereka dalam video di kanal YouTube Baristara Academy.
              </p>
            </div>
            <Button asChild size="xl">
              <a href={youtube.url} target="_blank" rel="noopener noreferrer">
                Buka kanal YouTube<span className="sr-only"> (tab baru)</span>
              </a>
            </Button>
          </div>
        </section>
      )}
      <Ajakan judul="Mulai ceritamu sendiri" teks="Pilih jalurmu dan mulai dengan konsultasi gratis lewat WhatsApp." />
    </>
  );
}
