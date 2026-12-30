import Image from "next/image";
import { cuplikanModul } from "@/data/modul";

export function CuplikanModul() {
  return (
    <section id="modul" className="seksi scroll-mt-10 bg-white">
      <div className="wadah">
        <h2 className="max-w-[24ch]">Modul bergambar yang tetap kamu pakai setelah lulus</h2>
        <p className="mt-4 max-w-[56ch] text-lg">
          Resep, langkah, dan lembar latihannya sudah ada. Kamu tinggal mengisi sambil praktik. Ketuk
          halamannya untuk memperbesar.
        </p>
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-9 lg:grid-cols-4 lg:gap-x-7">
          {cuplikanModul.map((m) => (
            <li key={m.judul}>
              <a href={m.src.src} target="_blank" rel="noopener" className="block rounded-md">
                <Image
                  src={m.src}
                  alt={m.alt}
                  sizes="(min-width: 1216px) 17rem, (min-width: 1024px) 23vw, 46vw"
                  className="h-auto w-full rounded-md border border-border"
                />
                <span className="sr-only"> Perbesar halaman (tab baru)</span>
              </a>
              <h3 className="mt-4 text-lg md:text-xl">{m.judul}</h3>
              <p className="mt-1">{m.isi}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-[70ch] border-t border-border pt-5">
          Modul Barista untuk semua paket. Modul Bisnis untuk Professional dan Business Launch. Buku Magang
          untuk Intensive dan Business Launch.
        </p>
      </div>
    </section>
  );
}
