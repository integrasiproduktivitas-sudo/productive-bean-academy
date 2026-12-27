import { CheckIcon } from "lucide-react";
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

/** Manfaat setelah lulus. Dengan `program`, hanya manfaat program itu yang tampil. */
export function ManfaatAlumni({ program }: { program?: string }) {
  const jalur = manfaatAlumni.filter((j) => !program || j.program === program);
  return (
    <>
      <div className={cn("grid gap-12", !program && "lg:grid-cols-2 lg:gap-16")}>
        {jalur.map((j) => (
          <div key={j.program}>
            {!program && <h4 className="text-xl font-extrabold">{j.judul}</h4>}
            <ul className={cn("border-t border-espresso/25", program ? "lg:grid lg:grid-cols-2 lg:gap-x-16" : "mt-4")}>
              {j.isi.map((m) => (
                <li key={m.judul} className="border-b border-espresso/25 py-5">
                  <p className="text-lg leading-snug font-bold">{m.judul}</p>
                  <p className="mt-1">{m.isi}</p>
                  {(m.oleh || m.khusus) && (
                    <p className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.9375rem]">
                      {m.khusus && (
                        <span className="rounded-md bg-kuning px-2.5 py-1 leading-snug font-bold text-espresso-tua">{m.khusus}</span>
                      )}
                      {m.oleh && <span className="text-muted-foreground">Dibantu {m.oleh}</span>}
                    </p>
                  )}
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
