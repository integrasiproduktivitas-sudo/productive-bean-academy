import { StarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { daftarUlasan, googleUlasan, type Ulasan } from "@/data/ulasan";
import { cn } from "@/lib/utils";

/** Testimoni dari Google Maps. Tanpa `batas`, semua ulasan tampil. */
export function UlasanGoogle({ judul, batas }: { judul: string; batas?: number }) {
  return (
    <section id="ulasan" className="seksi bg-muted">
      <div className="wadah">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h2 className="max-w-[18ch]">{judul}</h2>
          <div className="flex items-center gap-4">
            <p className="text-6xl leading-none font-extrabold tracking-tight">{googleUlasan.nilai}</p>
            <div>
              <Bintang jumlah={5} label={`Nilai ${googleUlasan.nilai} dari 5`} />
              <p className="mt-1 leading-snug">
                dari {googleUlasan.jumlah} ulasan di Google Maps,
                <br />
                dicek {googleUlasan.dicek}
              </p>
            </div>
          </div>
        </div>
        <ul className="mt-10 gap-5 sm:columns-2 lg:columns-3">
          {daftarUlasan.slice(0, batas).map((u, i) => (
            <Kutipan key={u.nama} ulasan={u} utama={i === 0} />
          ))}
        </ul>
        <Button asChild size="xl" variant="secondary" className="mt-5">
          <a href={googleUlasan.url} target="_blank" rel="noopener noreferrer">
            Baca semua di Google<span className="sr-only"> Maps (tab baru)</span>
          </a>
        </Button>
      </div>
    </section>
  );
}

function Kutipan({ ulasan, utama }: { ulasan: Ulasan; utama: boolean }) {
  return (
    <li className={cn("mb-5 break-inside-avoid rounded-md p-6", utama ? "bg-kuning text-espresso-tua" : "bg-susu")}>
      <figure>
        <Bintang jumlah={ulasan.bintang} />
        <blockquote className={cn("mt-3 [overflow-wrap:anywhere]", utama && "text-lg font-semibold")}>
          <p>{ulasan.teks}</p>
        </blockquote>
        <figcaption className="mt-4">
          <span className="font-bold">{ulasan.nama}</span>
          <span className="block text-[0.9375rem]">{ulasan.waktu}</span>
        </figcaption>
      </figure>
    </li>
  );
}

function Bintang({ jumlah, label }: { jumlah: number; label?: string }) {
  return (
    <p className="flex gap-0.5">
      <span className="sr-only">{label ?? `${jumlah} dari 5 bintang`}</span>
      {[1, 2, 3, 4, 5].map((n) => (
        <StarIcon key={n} aria-hidden="true" className={cn("size-5", n <= jumlah && "fill-current")} />
      ))}
    </p>
  );
}
