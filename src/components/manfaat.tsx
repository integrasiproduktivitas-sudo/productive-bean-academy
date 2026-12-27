import { CheckIcon } from "lucide-react";
import Image from "next/image";
import { catatanAlumni, manfaatAlumni, manfaatPeserta } from "@/data/manfaat";
import { cn } from "@/lib/utils";

export function ManfaatPeserta() {
  return (
    <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
      {manfaatPeserta.map((m) => (
        <li key={m.judul}>
          <span className="grid size-9 place-items-center rounded-full bg-kuning text-espresso-tua">
            <CheckIcon className="size-5" strokeWidth={3} aria-hidden="true" />
          </span>
          <p className="mt-3 text-lg leading-snug font-bold">{m.judul}</p>
          <p className="mt-1.5">{m.isi}</p>
        </li>
      ))}
    </ul>
  );
}

/** Jalur setelah lulus. Dengan `program`, hanya jalur program itu yang tampil. */
export function ManfaatAlumni({ program }: { program?: string }) {
  const jalur = manfaatAlumni.filter((j) => !program || j.program === program);
  return (
    <>
      <div className={cn("grid gap-12", !program && "lg:grid-cols-2 lg:gap-16")}>
        {jalur.map((j) => (
          <div key={j.program}>
            {!program && <h4 className="text-xl font-extrabold">{j.judul}</h4>}
            <ul className={cn("border-t border-espresso/25", !program && "mt-4", program && "lg:grid lg:grid-cols-2 lg:gap-x-16")}>
              {j.isi.map((m) => (
                <li key={m.judul} className="grid grid-cols-[6.5rem_1fr] items-center gap-5 border-b border-espresso/25 py-5 sm:grid-cols-[9rem_1fr] sm:gap-7">
                  <Image src={m.logo} alt="" sizes="9rem" className="h-14 w-full object-contain" />
                  <div>
                    <p className="font-bold">{m.judul}</p>
                    <p className="mt-0.5">{m.isi}</p>
                    {m.khusus && (
                      <p className="mt-2 inline-block rounded-md bg-kuning px-2.5 py-1 text-[0.9375rem] leading-snug font-bold text-espresso-tua">
                        {m.khusus}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-6 max-w-[70ch] text-[0.9375rem] text-muted-foreground">{catatanAlumni}</p>
    </>
  );
}
