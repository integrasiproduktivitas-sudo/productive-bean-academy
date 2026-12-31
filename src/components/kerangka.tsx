"use client";

import { usePathname } from "next/navigation";

/** Menu atas, footer, dan bar WhatsApp. Halaman tautan untuk bio (/link) tampil tanpa semuanya. */
export function Kerangka({ children }: { children: React.ReactNode }) {
  return usePathname() === "/link" ? null : children;
}
