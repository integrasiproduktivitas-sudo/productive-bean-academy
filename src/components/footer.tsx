import Link from "next/link";
import { Logo } from "@/components/logo";
import { formTrainer, induk, kantor, kontak, navigasi, sosial } from "@/config/situs";
import { tautanWhatsApp } from "@/lib/whatsapp";

const tautan = "inline-block py-1.5 underline-offset-4 hover:underline";

export function Footer() {
  return (
    <footer className="bg-espresso-tua pb-28 text-krem md:pb-0">
      <div className="wadah grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.4fr_1fr]">
        <div>
          <Logo className="w-52" />
          <p className="mt-5 font-semibold">Bagian dari ekosistem {induk.nama}</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-base font-bold tracking-normal">Halaman</h2>
          <ul className="mt-3">
            {navigasi.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={tautan}>{n.label}</Link>
              </li>
            ))}
            {formTrainer && (
              <li>
                <Link href="/tentang-kontak#trainer" className={tautan}>Open call trainer</Link>
              </li>
            )}
          </ul>
        </nav>
        <div>
          <h2 className="text-base font-bold tracking-normal">Kontak</h2>
          <ul className="mt-3">
            <li>
              <a href={tautanWhatsApp()} target="_blank" rel="noopener noreferrer" className={tautan}>
                WhatsApp {kontak.whatsapp.tampil}
              </a>
            </li>
            <li>
              <a href={`mailto:${kontak.email}`} className={tautan}>{kontak.email}</a>
            </li>
            {kantor.map((k) => (
              <li key={k.id} className="mt-2 text-krem/85">
                {k.nama}: {k.jalan}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-base font-bold tracking-normal">Media sosial</h2>
          <ul className="mt-3">
            {sosial.map((s) => (
              <li key={s.nama}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className={tautan}>
                  {s.nama} <span className="text-krem/75">{s.akun}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-krem/15">
        <p className="wadah py-5 text-[0.9375rem] text-krem/80">{induk.perusahaan}</p>
      </div>
    </footer>
  );
}
