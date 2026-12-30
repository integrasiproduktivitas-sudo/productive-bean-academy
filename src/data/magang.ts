import { foto } from "@/data/galeri";

/** Tempat magang. Sumber: ratacoffee.linkproductive.com (dibaca 27 Desember 2026). */
export const tempatMagang = {
  nama: "Rata Coffee",
  outlet: [
    { nama: "Ruko BBS, Ciwaduk", catatan: "Satu alamat dengan tempat praktik akademi" },
    { nama: "RS Krakatau Medika (RSKM)", catatan: "Outlet kedua, di area rumah sakit" },
  ],
  menu: "Espresso, flavour latte, manual brew, matcha, dan teh",
  foto: foto.rataBbs,
  /** Foto outlet kedua, tampil berdampingan di bawah foto utama. */
  fotoOutletKedua: [foto.rataRskm, foto.rataRskmMeja],
};
