import { StarIcon } from "lucide-react";
import Image from "next/image";
import { foto, type Foto } from "@/data/galeri";
import { googleUlasan } from "@/data/ulasan";
import { cn } from "@/lib/utils";

/**
 * Kolase foto di samping judul beranda. HP menampilkan tiga foto dan nilai Google,
 * layar lebar enam foto. Ganti foto dengan mengubah daftar ini.
 */
const ubin: { foto: Foto; kelas: string; sizes: string; utama?: boolean }[] = [
  {
    foto: foto.tuang,
    kelas: "col-span-2 row-span-2 lg:row-span-4 [&_img]:object-[50%_45%]",
    sizes: "(min-width: 1024px) 25vw, 50vw",
    utama: true,
  },
  {
    foto: foto.mesinEspresso,
    kelas: "col-span-2 lg:row-span-3 [&_img]:object-[50%_30%] lg:[&_img]:object-[50%_40%]",
    sizes: "(min-width: 1024px) 25vw, 50vw",
  },
  {
    foto: foto.duaGelas,
    kelas: "lg:row-span-3 [&_img]:object-[50%_62%]",
    sizes: "(min-width: 1024px) 13vw, 25vw",
  },
  {
    foto: foto.seduh,
    kelas: "hidden lg:block lg:row-span-3 [&_img]:object-[60%_60%]",
    sizes: "(min-width: 1024px) 13vw, 1px",
  },
  {
    foto: foto.berlapis,
    kelas: "hidden lg:block lg:row-span-2 [&_img]:object-[50%_30%]",
    sizes: "(min-width: 1024px) 13vw, 1px",
  },
];

export function KolaseHero({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "grid grid-flow-dense grid-cols-4 grid-rows-2 gap-1.5 lg:grid-rows-6 lg:gap-2.5",
        className,
      )}
    >
      {ubin.map((u) => (
        <div key={u.foto.label} className={cn("relative overflow-hidden", u.kelas)}>
          <Image
            src={u.foto.src}
            alt={u.foto.alt}
            fill
            preload={u.utama}
            fetchPriority={u.utama ? "high" : undefined}
            placeholder="blur"
            sizes={u.sizes}
            className="object-cover"
          />
        </div>
      ))}
      <a
        href="#ulasan"
        className="flex flex-col justify-center bg-kuning p-2 text-espresso-tua transition-colors hover:bg-susu focus-visible:-outline-offset-4 sm:p-4 lg:row-span-2"
      >
        <span className="flex items-center gap-1 text-2xl leading-none font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
          {googleUlasan.nilai}
          <StarIcon aria-hidden="true" className="size-[0.6em] fill-current" />
        </span>
        <span className="mt-1.5 text-xs leading-tight font-semibold sm:text-base">
          {googleUlasan.jumlah} ulasan Google
        </span>
      </a>
    </div>
  );
}
