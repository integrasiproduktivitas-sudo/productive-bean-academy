import Image from "next/image";
import type { Logo } from "@/data/ekosistem";
import { cn } from "@/lib/utils";

/** Deretan logo. Dengan `rinci`, nama dan bidang tiap usaha ikut tampil. */
export function DindingLogo({ daftar, rinci, className }: { daftar: Logo[]; rinci?: boolean; className?: string }) {
  return (
    <ul className={cn("grid gap-x-5 gap-y-9 sm:gap-x-9 sm:gap-y-11", className)}>
      {daftar.map(({ nama, bidang, logo }) => (
        <li key={nama} className={cn(!rinci && "grid place-items-center")}>
          <Image
            src={logo}
            alt={rinci ? "" : nama}
            sizes="(min-width: 640px) 11rem, 40vw"
            className={cn("h-16 w-auto max-w-full rounded-sm object-contain", rinci && "object-left")}
          />
          {rinci && (
            <>
              <p className="mt-4 leading-snug font-bold">{nama}</p>
              <p className="mt-1 text-[0.9375rem] leading-snug text-muted-foreground">{bidang}</p>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
