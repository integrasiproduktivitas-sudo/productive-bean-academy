import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** ["Pemula", "Fresh graduate"] menjadi "Pemula, fresh graduate". Singkatan seperti UMKM tetap. */
export function gabung(daftar: string[]) {
  return daftar
    .map((t, i) => (i === 0 || /^[A-Z]{2}/.test(t) ? t : t[0].toLowerCase() + t.slice(1)))
    .join(", ");
}

export const rupiah = (n: number) => `Rp${String(n).replace(/\B(?=(\d{3})+$)/g, ".")}`;
