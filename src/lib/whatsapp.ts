import { kontak, situs } from "@/config/situs";

/** Tautan WhatsApp dengan pesan otomatis. Nama program disebut bila ada. */
export function tautanWhatsApp(namaProgram?: string) {
  const pesan = namaProgram
    ? `Halo ${situs.nama}, saya tertarik dengan ${namaProgram}. Saya ingin konsultasi gratis.`
    : `Halo ${situs.nama}, saya ingin konsultasi gratis untuk memilih antara Program Barista Profesional dan Program Barista & Bisnis Kopi.`;
  return `${kontak.whatsapp.url}?text=${encodeURIComponent(pesan)}`;
}
