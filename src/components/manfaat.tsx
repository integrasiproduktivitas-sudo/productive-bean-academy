import Image from "next/image";
import { catatanAlumni, manfaatAlumni, manfaatPeserta, type Manfaat } from "@/data/manfaat";

export function ManfaatPeserta() {
  return (
    <ul className="grid border-t border-espresso/25 md:grid-cols-3 md:gap-x-10 md:border-t-0">
      {manfaatPeserta.map((m) => (
        <li key={m.judul} className="border-b border-espresso/25 py-6 md:border-t md:border-b-0">
          <Image src={m.oleh.logo} alt={m.oleh.nama} sizes="12rem" className="h-16 w-44 object-contain object-left" />
          <Isi m={m} className="mt-4" />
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
      <div className="space-y-14">
        {jalur.map((j) => (
          <div key={j.program}>
            {!program && <h4 className="mb-4 text-xl font-extrabold">{j.judul}</h4>}
            <ul className="border-t border-espresso/25 lg:grid lg:grid-cols-2 lg:gap-x-16">
              {j.isi.map((m) => (
                <li key={m.judul} className="grid grid-cols-[6.5rem_1fr] items-center gap-5 border-b border-espresso/25 py-6 sm:grid-cols-[10rem_1fr] sm:gap-8">
                  <Image src={m.oleh.logo} alt={m.oleh.nama} sizes="10rem" className="h-20 w-full object-contain" />
                  <Isi m={m} />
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

function Isi({ m, className }: { m: Manfaat; className?: string }) {
  return (
    <div className={className}>
      <p className="text-lg leading-snug font-bold">{m.judul}</p>
      <p className="mt-1">{m.isi}</p>
      {m.khusus && (
        <p className="mt-2.5 inline-block rounded-md bg-kuning px-2.5 py-1 text-[0.9375rem] leading-snug font-bold text-espresso-tua">
          {m.khusus}
        </p>
      )}
    </div>
  );
}
