"use client";

import { usePathname } from "next/navigation";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";

/** Tombol WhatsApp yang selalu terjangkau ibu jari di layar kecil. */
export function BarWhatsApp({ program }: { program: Record<string, string> }) {
  const jalur = usePathname();
  // Halaman lowongan punya tombol WhatsApp sendiri di tiap tempat.
  if (jalur.startsWith("/lowongan/")) return null;
  const nama = program[jalur];
  return (
    <aside aria-label="Konsultasi WhatsApp" className="fixed inset-x-0 bottom-0 z-40 border-t border-espresso/15 bg-krem px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <TombolWhatsApp program={nama} className="w-full">
        Konsultasi gratis via WhatsApp
      </TombolWhatsApp>
    </aside>
  );
}
