import { kontak, situs } from "@/config/situs";
import { kelasGratisTerdekat } from "@/data/kelas-gratis";

/** Tautan WhatsApp dengan pesan otomatis. Nama program disebut bila ada. */
export function tautanWhatsApp(namaProgram?: string, kelasGratis = false) {
  const pesan = kelasGratis
    ? `Halo ${situs.nama}, saya ingin ikut kelas gratis${namaProgram ? ` untuk ${namaProgram}` : ""}. Apakah kursi tanggal ${kelasGratisTerdekat.singkat} masih ada?`
    : namaProgram
    ? `Halo ${situs.nama}, saya tertarik dengan ${namaProgram}. Saya ingin konsultasi gratis.`
    : `Halo ${situs.nama}, saya ingin konsultasi gratis untuk memilih antara Program Barista Profesional dan Program Barista & Bisnis Kopi.`;
  return `${kontak.whatsapp.url}?text=${encodeURIComponent(pesan)}`;
}

/** Tautan WhatsApp dengan kalimat sendiri, didahului sapaan nama akademi. */
export function tautanPesan(kalimat: string) {
  return `${kontak.whatsapp.url}?text=${encodeURIComponent(`Halo ${situs.nama}, ${kalimat}`)}`;
}
