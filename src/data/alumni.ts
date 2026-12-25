import type { StaticImageData } from "next/image";
import yusuf from "@/assets/alumni/m-yusuf-hermansyah.png";
import ragil from "@/assets/alumni/ragil-setia-permana.png";
import vina from "@/assets/alumni/vina-oktaviani.png";

export type Alumni = {
  nama: string;
  program: string;
  langkah: string;
  cerita: string;
  foto: StaticImageData;
};

/**
 * Sumber: linkproductive.com/services/sekolah-barista-bisnis-kopi
 * Tambahkan alumni baru hanya dengan cerita yang benar dan izin orangnya.
 */
export const daftarAlumni: Alumni[] = [
  {
    nama: "M. Yusuf Hermansyah",
    program: "Program Barista Profesional",
    langkah: "Lanjut magang di Rata Coffee",
    cerita:
      "Yusuf belajar mengenal alat kopi dan cara memakainya, lalu berlatih membuat minuman dengan manual brew dan mesin espresso. Bekal itu ia bawa ke tahap magang.",
    foto: yusuf,
  },
  {
    nama: "Ragil Setia Permana",
    program: "Program Barista Profesional",
    langkah: "Lanjut magang di Rata Coffee",
    cerita:
      "Selama program, Ragil memperdalam teknik penggunaan alat dan menguasai beragam minuman, baik manual brew maupun espresso. Magang membuatnya makin siap bekerja.",
    foto: ragil,
  },
  {
    nama: "Vina Oktaviani",
    program: "Program Barista Profesional",
    langkah: "Lanjut magang di Rata Coffee",
    cerita:
      "Vina memahami fungsi tiap alat kopi lewat praktik langsung, dari manual brew sampai mesin espresso, sebelum menjalani magang di kedai.",
    foto: vina,
  },
];

/** Alumni yang ceritanya tersedia dalam video di kanal YouTube */
export const alumniVideo = ["Lilis", "Reifa"];
