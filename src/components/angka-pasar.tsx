import { angkaPasar } from "@/data/peluang";
import { cn } from "@/lib/utils";

/** Tiga angka pasar kopi beserta sumbernya. Angka pertama tampil paling besar. */
export function AngkaPasar({ tingkat: Judul = "h3" }: { tingkat?: "h2" | "h3" }) {
  return (
    <ul className="grid gap-x-14 gap-y-10 md:grid-cols-2">
      {angkaPasar.map((a, i) => (
        <li key={a.angka} className={cn("border-t border-krem/30 pt-6", i === 0 && "border-0 pt-0 md:col-span-2")}>
          <Judul className="text-xl font-bold tracking-tight">
            <span
              className={cn(
                "mb-2 block leading-none font-extrabold tracking-[-0.04em] text-kuning",
                i === 0 ? "text-[clamp(4rem,1.5rem+12vw,10.5rem)]" : "text-[clamp(2.75rem,2rem+3vw,4.5rem)]",
              )}
            >
              {a.angka}
            </span>
            {a.judul}
          </Judul>
          <p className="mt-2 max-w-[48ch] text-krem/90">{a.teks}</p>
          <p className="mt-1">
            <a
              href={a.sumber.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-2 text-[0.9375rem] text-krem/80 underline underline-offset-4"
            >
              Sumber: {a.sumber.nama}
              <span className="sr-only"> (tab baru)</span>
            </a>
          </p>
        </li>
      ))}
    </ul>
  );
}
