import Image from "next/image";
import type { Alumni } from "@/data/alumni";
import { cn } from "@/lib/utils";

type Props = {
  alumni: Alumni;
  tingkat?: "h2" | "h3";
  /** Ukuran kecil untuk daftar panjang di halaman Alumni */
  ringkas?: boolean;
};

export function KartuAlumni({ alumni, tingkat = "h3", ringkas = false }: Props) {
  const Judul = tingkat;
  return (
    <article>
      <div className="flex aspect-[5/6] items-end justify-center overflow-hidden rounded-md bg-kuning">
        <Image
          src={alumni.foto}
          alt={`Potret ${alumni.nama} mengenakan celemek barista`}
          sizes={
            ringkas
              ? "(min-width: 1024px) 18rem, (min-width: 640px) 31vw, 46vw"
              : "(min-width: 1024px) 24rem, (min-width: 640px) 33vw, 92vw"
          }
          className="h-[88%] w-full object-contain object-bottom"
        />
      </div>
      <Judul className={cn("leading-snug font-bold tracking-tight", ringkas ? "mt-4 text-lg" : "mt-5 text-xl")}>{alumni.nama}</Judul>
      <p className={cn("font-semibold text-muted-foreground", ringkas && "text-[0.9375rem]")}>{alumni.langkah}</p>
      <p className={ringkas ? "mt-2 text-[0.9375rem] leading-relaxed" : "mt-3"}>{alumni.cerita}</p>
    </article>
  );
}
