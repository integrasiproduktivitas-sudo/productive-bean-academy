import type { StaticImageData } from "next/image";
import yusuf from "@/assets/alumni/m-yusuf-hermansyah.png";
import ragil from "@/assets/alumni/ragil-setia-permana.png";
import vina from "@/assets/alumni/vina-oktaviani.png";
import dita from "@/assets/alumni/dita-anita.webp";
import ayu from "@/assets/alumni/ayu-mita-nuraini.webp";
import reifa from "@/assets/alumni/reifa-azqiyah.webp";
import moliska from "@/assets/alumni/moliska-salsa-nabila.webp";
import siti from "@/assets/alumni/siti-assyifa.webp";
import rafly from "@/assets/alumni/muhammad-achsanul-rafly.webp";
import sabri from "@/assets/alumni/muhammad-sabri-fathurrahim.webp";
import aulia from "@/assets/alumni/aulia-syifa.webp";
import sulis from "@/assets/alumni/sulistianingsih.webp";
import saida from "@/assets/alumni/saida-nur-fika.webp";
import lilis from "@/assets/alumni/lilis-inayah.webp";
import febyana from "@/assets/alumni/febyana.webp";
import hanifah from "@/assets/alumni/hanifah.webp";
import agung from "@/assets/alumni/maha-agung-fauzi.webp";
import rhevan from "@/assets/alumni/rhevan-hendriyeny.webp";
import kevin from "@/assets/alumni/kevin-arkan-efendi.webp";
import naswa from "@/assets/alumni/naswa.webp";
import kayila from "@/assets/alumni/kayila.webp";
import hilda from "@/assets/alumni/hilda-arumia.webp";
import rena from "@/assets/alumni/rena.webp";
import ridwan from "@/assets/alumni/muhammad-ridwan.webp";
import dzaka from "@/assets/alumni/dzaka-arya-putera.webp";

export type Alumni = {
  nama: string;
  langkah: string;
  cerita: string;
  foto: StaticImageData;
};

/**
 * Sumber: halaman success story alumni di linkproductive.com (Program Barista Profesional).
 * Tiga nama pertama tampil di beranda, semuanya tampil di halaman Alumni.
 * Tambahkan alumni baru hanya dengan cerita yang benar dan izin orangnya.
 */
export const daftarAlumni: Alumni[] = [
  {
    nama: "M. Yusuf Hermansyah",
    langkah: "Magang di Rata Coffee",
    cerita:
      "Yusuf belajar mengenal alat kopi dan cara memakainya, lalu berlatih membuat minuman dengan manual brew dan mesin espresso. Bekal itu ia bawa ke tahap magang.",
    foto: yusuf,
  },
  {
    nama: "Ragil Setia Permana",
    langkah: "Magang di Rata Coffee",
    cerita:
      "Selama program, Ragil memperdalam teknik penggunaan alat dan menguasai beragam minuman, baik manual brew maupun espresso. Magang membuatnya makin siap bekerja.",
    foto: ragil,
  },
  {
    nama: "Vina Oktaviani",
    langkah: "Magang di Rata Coffee",
    cerita:
      "Vina memahami fungsi tiap alat kopi lewat praktik langsung, dari manual brew sampai mesin espresso, sebelum menjalani magang di kedai.",
    foto: vina,
  },
  {
    nama: "Dita Anita",
    langkah: "Magang di Rata Coffee",
    cerita: "Dita belajar dari pengenalan alat sampai membuat minuman, dan menguasai standar penyajian kopi.",
    foto: dita,
  },
  {
    nama: "Ayu Mita Nuraini",
    langkah: "Magang di Rata Coffee",
    cerita: "Ayu mengenal ragam alat kopi, lalu berlatih membuat minuman dengan manual brew dan mesin espresso.",
    foto: ayu,
  },
  {
    nama: "Reifa Azqiyah",
    langkah: "Magang di Rata Coffee",
    cerita: "Reifa berlatih meracik minuman dengan beragam cita rasa, dari manual brew sampai espresso.",
    foto: reifa,
  },
  {
    nama: "Moliska Salsa Nabila",
    langkah: "Magang di Rata Coffee",
    cerita: "Selain teknik, Moliska belajar mengenali cita rasa dan menjaga penyajian tetap konsisten.",
    foto: moliska,
  },
  {
    nama: "Siti Assyifa",
    langkah: "Magang di Rata Coffee",
    cerita: "Siti mendalami fungsi dan cara pakai alat kopi lewat praktik, lalu membuat beragam minuman.",
    foto: siti,
  },
  {
    nama: "Muhammad Achsanul Rafly",
    langkah: "Magang di Rata Coffee",
    cerita: "Rafly memperkuat pemahaman alat kopi sambil berlatih manual brew dan mesin espresso.",
    foto: rafly,
  },
  {
    nama: "Muhammad Sabri Fathurrahim",
    langkah: "Magang di Rata Coffee",
    cerita: "Sabri berlatih membuat berbagai varian minuman dan mengasah kemampuannya langsung di tempat kerja.",
    foto: sabri,
  },
  {
    nama: "Aulia Syifa",
    langkah: "Magang di Rata Coffee",
    cerita: "Aulia tidak berhenti di teori. Ia langsung mempraktikkan manual brew dan espresso.",
    foto: aulia,
  },
  {
    nama: "Sulistianingsih",
    langkah: "Magang di Rata Coffee",
    cerita: "Sulistianingsih menguasai alat dan teknik dasar, lalu menambah pengalaman kerja lewat magang.",
    foto: sulis,
  },
  {
    nama: "Sa’ida Nur Fika",
    langkah: "Magang di Rata Coffee",
    cerita: "Sa’ida memadukan teori dengan latihan langsung, dari mengenal alat sampai membuat minuman.",
    foto: saida,
  },
  {
    nama: "Lilis Inayah",
    langkah: "Magang di Rata Coffee",
    cerita: "Lilis berlatih membuat minuman dengan beragam rasa, baik manual brew maupun espresso.",
    foto: lilis,
  },
  {
    nama: "Febyana",
    langkah: "Magang di Rata Coffee",
    cerita: "Selama latihan, Febyana makin terampil dan makin percaya diri meracik kopi.",
    foto: febyana,
  },
  {
    nama: "Hanifah",
    langkah: "Magang di Rata Coffee",
    cerita: "Hanifah menguasai manual brew sampai mesin espresso dengan berbagai varian rasa.",
    foto: hanifah,
  },
  {
    nama: "Maha Agung Fauzi",
    langkah: "Magang di Rata Coffee",
    cerita: "Agung belajar memakai alat, membuat minuman, dan menyajikannya sesuai standar.",
    foto: agung,
  },
  {
    nama: "Rhevan Hendriyeny",
    langkah: "Magang di Rata Coffee",
    cerita: "Rhevan mengasah teknik secara langsung, dari pengenalan alat sampai membuat minuman.",
    foto: rhevan,
  },
  {
    nama: "Kevin Arkan Efendi",
    langkah: "Magang di Rata Coffee",
    cerita: "Kevin mendalami alat dan teknik, lalu membuat berbagai varian minuman kopi.",
    foto: kevin,
  },
  {
    nama: "Naswa",
    langkah: "Magang di Rata Coffee",
    cerita: "Naswa meracik minuman beragam rasa dengan manual brew dan mesin espresso.",
    foto: naswa,
  },
  {
    nama: "Kayila",
    langkah: "Magang di Rata Coffee",
    cerita: "Kayila mempelajari alat dan teknik, sampai menguasai standar penyajian kopi.",
    foto: kayila,
  },
  {
    nama: "Hilda Arumia",
    langkah: "Magang di Rata Coffee",
    cerita: "Hilda memperdalam pemahaman alat kopi dan berlatih membuat beragam minuman.",
    foto: hilda,
  },
  {
    nama: "Rena",
    langkah: "Magang di Rata Coffee",
    cerita: "Rena berlatih membuat varian minuman kopi dan merasakan langsung lingkungan kerja kedai.",
    foto: rena,
  },
  {
    nama: "Muhammad Ridwan",
    langkah: "Magang di Rata Coffee",
    cerita: "Ridwan mengasah teknik sekaligus kepercayaan dirinya dalam meracik kopi.",
    foto: ridwan,
  },
  {
    nama: "Dzaka Arya Putera",
    langkah: "Magang di Rata Coffee",
    cerita: "Dzaka mulai dari mengenal alat, lalu berlatih manual brew dan mesin espresso.",
    foto: dzaka,
  },
];

/** Alumni yang ceritanya tersedia dalam video di kanal YouTube */
export const alumniVideo = ["Lilis", "Reifa"];
