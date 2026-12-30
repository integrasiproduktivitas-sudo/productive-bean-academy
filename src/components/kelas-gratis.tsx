import { FotoBerlabel } from "@/components/foto-berlabel";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import { tempatPraktik } from "@/config/situs";
import { foto } from "@/data/galeri";
import { kelasGratisTerdekat, tanggalLengkap } from "@/data/jadwal";
import { acaraKelasGratis } from "@/data/kelas-gratis";
import { cn } from "@/lib/utils";

export function KelasGratis() {
  const terdekat = kelasGratisTerdekat();
  return (
    <section id="kelas-gratis" className="seksi scroll-mt-10">
      <div className="wadah grid items-center gap-10 md:grid-cols-2 md:gap-14">
        <div>
          <h2>Kelas gratis: 90 menit, kamu sudah menyeduh sendiri</h2>
          <p className="mt-4 max-w-[52ch] text-lg">
            Tidak perlu pengalaman, dan tidak wajib mendaftar setelahnya.
          </p>
          {terdekat && (
            <p className="mt-3 text-lg font-bold">
              Terdekat: {tanggalLengkap(terdekat)} di {tempatPraktik.kota}
            </p>
          )}
          <ol className="mt-7">
            {acaraKelasGratis.map((a) => (
              <li
                key={a.isi}
                className={cn(
                  "flex gap-5 border-t border-espresso/25 py-3.5",
                  a.utama && "-mx-4 rounded-md border-transparent bg-kuning px-4 font-semibold text-espresso-tua [&+li]:border-transparent",
                )}
              >
                <span className="w-20 shrink-0 font-bold">{a.menit} menit</span>
                {a.isi}
              </li>
            ))}
          </ol>
          <TombolWhatsApp kelasGratis className="mt-8 w-full sm:w-auto">Daftar kelas gratis</TombolWhatsApp>
        </div>
        <FotoBerlabel foto={foto.kelasMentor} rasio="aspect-[4/3] md:aspect-square" sizes="(min-width: 1216px) 34rem, (min-width: 768px) 46vw, 92vw" />
      </div>
    </section>
  );
}
