import Image from "next/image";
import type { Alumni } from "@/data/alumni";

export function KartuAlumni({ alumni, tingkat = "h3" }: { alumni: Alumni; tingkat?: "h2" | "h3" }) {
  const Judul = tingkat;
  return (
    <article>
      <div className="flex aspect-[5/6] items-end justify-center overflow-hidden rounded-md bg-kuning">
        <Image
          src={alumni.foto}
          alt={`Potret ${alumni.nama} mengenakan celemek barista`}
          sizes="(min-width: 1024px) 24rem, (min-width: 640px) 33vw, 92vw"
          className="h-[88%] w-full object-contain object-bottom"
        />
      </div>
      <Judul className="mt-5 text-xl leading-snug font-bold tracking-tight">{alumni.nama}</Judul>
      <p className="font-semibold text-muted-foreground">{alumni.langkah}</p>
      <p className="mt-3">{alumni.cerita}</p>
    </article>
  );
}
