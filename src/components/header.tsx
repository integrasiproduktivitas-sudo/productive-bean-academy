"use client";

import { MenuIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/logo";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navigasi } from "@/config/situs";

export function Header() {
  const lokasi = usePathname();
  const [buka, setBuka] = useState(false);
  const aktif = (href: string) =>
    lokasi === href || lokasi.startsWith(`${href}/`) ? ("page" as const) : undefined;

  return (
    <header className="sticky top-0 z-40 border-b border-espresso/15 bg-krem">
      <div className="wadah flex h-18 items-center justify-between gap-4 xl:gap-6">
        <Link href="/" className="py-2">
          <Logo />
        </Link>

        <nav aria-label="Utama" className="hidden lg:block">
          <ul className="flex gap-1">
            {navigasi.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={aktif(n.href)}
                  className="block px-2 py-2.5 text-base whitespace-nowrap xl:px-3 font-semibold decoration-kuning decoration-4 underline-offset-8 hover:underline aria-[current=page]:underline"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <TombolWhatsApp size="lg" className="h-11 text-base font-bold" />
        </div>

        <Sheet open={buka} onOpenChange={setBuka}>
          <SheetTrigger asChild>
            <Button variant="ghost" className="-mr-3 h-12 gap-2 px-3 text-base font-bold lg:hidden">
              <MenuIcon className="size-7" aria-hidden="true" />
              Menu
            </Button>
          </SheetTrigger>
          <SheetContent className="w-[86vw] gap-0 border-0 bg-espresso text-krem">
            <SheetTitle className="px-6 pt-6 text-lg font-bold text-krem">Menu</SheetTitle>
            <SheetDescription className="sr-only">Navigasi situs</SheetDescription>
            <nav aria-label="Menu" className="px-6 pt-4">
              <ul>
                {navigasi.map((n) => (
                  <li key={n.href} className="border-b border-krem/20">
                    <Link
                      href={n.href}
                      onClick={() => setBuka(false)}
                      className="block py-4 text-2xl font-bold"
                    >
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto p-6">
              <TombolWhatsApp className="w-full" />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
