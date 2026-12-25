import Image from "next/image";
import type { Foto } from "@/data/galeri";
import { cn } from "@/lib/utils";

type Props = {
  foto: Foto;
  sizes: string;
  className?: string;
  /** Rasio tampilan. Tanpa rasio, foto tampil utuh. */
  rasio?: string;
  posisi?: string;
};

/** Foto dimuat malas (lazy) secara bawaan oleh next/image. */
export function FotoBerlabel({ foto, sizes, className, rasio, posisi }: Props) {
  return (
    <figure className={cn("relative", className)}>
      <Image
        src={foto.src}
        alt={foto.alt}
        sizes={sizes}
        placeholder="blur"
        className={cn("h-auto w-full rounded-md object-cover", rasio)}
        style={{ objectPosition: posisi }}
      />
      <figcaption className="selotip absolute bottom-5 -left-1.5">{foto.label}</figcaption>
    </figure>
  );
}
