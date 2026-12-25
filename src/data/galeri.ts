import type { StaticImageData } from "next/image";
import manualBrew from "@/assets/galeri/latihan-manual-brew.jpg";
import espresso from "@/assets/galeri/latihan-espresso.jpg";
import mesin from "@/assets/galeri/latihan-grinder-mesin.jpg";
import portafilter from "@/assets/galeri/latihan-portafilter.jpg";
import materi from "@/assets/galeri/kelas-materi.jpg";
import kenalAlat from "@/assets/galeri/kelas-kenal-alat.jpg";

export type Foto = { src: StaticImageData; alt: string; label: string };
export type KelompokGaleri = {
  id: string;
  judul: string;
  keterangan: string;
  foto: Foto[];
};

/**
 * Cara menambah foto: simpan file di src/assets/galeri, import di atas,
 * lalu tambahkan ke kelompok yang sesuai. Kelompok kosong menampilkan "[PERLU DIISI]".
 */
export const galeri: KelompokGaleri[] = [
  {
    id: "latihan",
    judul: "Latihan",
    keterangan: "Mencoba alat satu per satu, dari grinder sampai manual brew.",
    foto: [
      {
        src: manualBrew,
        alt: "Peserta menakar kopi untuk manual brew, dengan ketel, penggiling tangan, dan dripper V60 di meja",
        label: "Manual brew",
      },
      {
        src: mesin,
        alt: "Tiga peserta memperhatikan pengoperasian mesin espresso, dengan grinder berisi biji kopi di depan",
        label: "Mesin dan grinder",
      },
      {
        src: espresso,
        alt: "Peserta bercelemek memegang portafilter berisi bubuk kopi di samping grinder dan tamper",
        label: "Latihan espresso",
      },
      {
        src: portafilter,
        alt: "Peserta berhijab dan bercelemek menunjukkan portafilter di belakang grinder",
        label: "Mengenal portafilter",
      },
    ],
  },
  {
    id: "latte-art",
    judul: "Latte art",
    keterangan: "Hasil latihan steaming dan menuang susu.",
    foto: [],
  },
  {
    id: "kelas",
    judul: "Kegiatan kelas",
    keterangan: "Membahas materi sebelum kembali ke meja praktik.",
    foto: [
      {
        src: materi,
        alt: "Lima orang duduk mengelilingi meja, membaca modul di depan layar materi",
        label: "Belajar materi",
      },
      {
        src: kenalAlat,
        alt: "Peserta mengamati bubuk kopi di sekitar timbangan dan lembar materi peralatan",
        label: "Mengenal alat",
      },
    ],
  },
];

export const semuaFoto = galeri.flatMap((k) => k.foto);
