import type { StaticImageData } from "next/image";
import rataBbs from "@/assets/galeri/rata-coffee-kedai.webp";
import rataRskm from "@/assets/galeri/rata-coffee-rskm-jendela.jpg";
import rataRskmMeja from "@/assets/galeri/rata-coffee-rskm-meja.jpg";
import manualBrew from "@/assets/galeri/latihan-manual-brew.jpg";
import kelasMesin from "@/assets/galeri/kelas-mesin-espresso.jpg";
import kelasGrinder from "@/assets/galeri/kelas-perhatikan-grinder.jpg";
import kelasDemo from "@/assets/galeri/kelas-demo-manual-brew.jpg";
import kelasAmati from "@/assets/galeri/kelas-amati-seduhan.jpg";
import kelasMentor from "@/assets/galeri/kelas-mentor-menyeduh.jpg";
import kelasPenjelasan from "@/assets/galeri/kelas-penjelasan-mentor.jpg";
import kelasBersama from "@/assets/galeri/kelas-bersama-mentor.jpg";
import espresso from "@/assets/galeri/latihan-espresso.jpg";
import mesin from "@/assets/galeri/latihan-grinder-mesin.jpg";
import portafilter from "@/assets/galeri/latihan-portafilter.jpg";
import tuang from "@/assets/galeri/latihan-tuang-manual-brew.jpg";
import dripper from "@/assets/galeri/latihan-siapkan-dripper.jpg";
import seduh from "@/assets/galeri/latihan-seduh-didampingi.jpg";
import tuangan from "@/assets/galeri/latihan-atur-tuangan.jpg";
import mesinEspresso from "@/assets/galeri/latihan-mesin-espresso.jpg";
import timbang from "@/assets/galeri/latihan-timbang-espresso.jpg";
import racik from "@/assets/galeri/latihan-racik-minuman.jpg";
import foam from "@/assets/galeri/latihan-tambah-foam.jpg";
import matcha from "@/assets/galeri/latihan-matcha.jpg";
import duaGelas from "@/assets/galeri/minuman-dua-gelas.jpg";
import berlapis from "@/assets/galeri/minuman-kopi-susu-berlapis.jpg";
import krim from "@/assets/galeri/minuman-krim.jpg";
import hasilPeserta from "@/assets/galeri/minuman-hasil-peserta.jpg";
import kopiSusuPeserta from "@/assets/galeri/minuman-kopi-susu-peserta.jpg";
import materi from "@/assets/galeri/kelas-materi.jpg";
import kenalAlat from "@/assets/galeri/kelas-kenal-alat.jpg";
import contohRacikan from "@/assets/galeri/kelas-contoh-racikan.jpg";
import mejaPanjang from "@/assets/galeri/kelas-meja-panjang.jpg";
import latteMenuang from "@/assets/galeri/latte-art-menuang.jpg";
import latteHati from "@/assets/galeri/latte-art-hati.jpg";
import latteTulip from "@/assets/galeri/latte-art-tulip.jpg";
import latteRosetta from "@/assets/galeri/latte-art-rosetta.jpg";
import latteAngsa from "@/assets/galeri/latte-art-angsa.jpg";
import latteRagam from "@/assets/galeri/latte-art-ragam.jpg";

export type Foto = { src: StaticImageData; alt: string; label: string };
export type KelompokGaleri = {
  id: string;
  judul: string;
  keterangan: string;
  foto: Foto[];
  /** Untuk foto ilustrasi dari luar: siapa fotografernya dan tautan sumbernya. */
  kredit?: { nama: string; url: string }[];
};

/**
 * Cara menambah foto: simpan file di src/assets/galeri, import di atas,
 * tambahkan ke daftar `foto`, lalu masukkan ke kelompok yang sesuai.
 * Kelompok kosong menampilkan "[PERLU DIISI]".
 *
 * Sumber: situs Link Productive dan foto pengulas di halaman Google Maps akademi.
 * Foto latte art adalah ilustrasi dari Unsplash (https://unsplash.com/license), bukan karya peserta.
 * Kalau sudah ada foto asli, ganti isinya, ubah keterangannya, lalu hapus `kredit`.
 */
export const foto = {
  rataBbs: {
    src: rataBbs,
    alt: "Dinding depan Rata Coffee dengan papan nama, jendela pesan, dan logo kedai",
    label: "Rata Coffee, Ruko BBS",
  },
  rataRskm: {
    src: rataRskm,
    alt: "Jendela pesan Rata Coffee di RSKM dengan tanda buka, daftar menu, dan logo kedai di bawahnya",
    label: "Rata Coffee, RSKM",
  },
  rataRskmMeja: {
    src: rataRskmMeja,
    alt: "Meja pesan bermotif marmer di Rata Coffee RSKM dengan daftar menu kopi dan nonkopi",
    label: "Meja pesan RSKM",
  },
  manualBrew: {
    src: manualBrew,
    alt: "Peserta menakar kopi untuk manual brew, dengan ketel, penggiling tangan, dan dripper V60 di meja",
    label: "Manual brew",
  },
  mesin: {
    src: mesin,
    alt: "Tiga peserta memperhatikan pengoperasian mesin espresso, dengan grinder berisi biji kopi di depan",
    label: "Mesin dan grinder",
  },
  espresso: {
    src: espresso,
    alt: "Peserta bercelemek memegang portafilter berisi bubuk kopi di samping grinder dan tamper",
    label: "Latihan espresso",
  },
  portafilter: {
    src: portafilter,
    alt: "Peserta berhijab dan bercelemek menunjukkan portafilter di belakang grinder",
    label: "Mengenal portafilter",
  },
  tuang: {
    src: tuang,
    alt: "Peserta menuang air dari ketel ke dripper di atas timbangan, didampingi orang bercelemek akademi",
    label: "Menuang air",
  },
  dripper: {
    src: dripper,
    alt: "Peserta menyiapkan dripper dan kertas saring di atas timbangan digital",
    label: "Menyiapkan dripper",
  },
  seduh: {
    src: seduh,
    alt: "Peserta mengangkat ketel hitam di dekat dripper berisi bubuk kopi, dengan pendamping di sebelahnya",
    label: "Menyeduh",
  },
  tuangan: {
    src: tuangan,
    alt: "Peserta memegang ketel sambil memperhatikan tuangan ke dripper, dengan pendamping di belakangnya",
    label: "Mengatur tuangan",
  },
  mesinEspresso: {
    src: mesinEspresso,
    alt: "Peserta berbaju merah muda mengoperasikan mesin espresso, diperhatikan pendamping bercelemek",
    label: "Mesin espresso",
  },
  timbang: {
    src: timbang,
    alt: "Peserta memakai timbangan digital di samping mesin espresso, tamper, dan grinder",
    label: "Menimbang kopi",
  },
  racik: {
    src: racik,
    alt: "Seorang berkemeja kotak-kotak menakar bahan minuman di belakang grinder",
    label: "Menakar bahan",
  },
  foam: {
    src: foam,
    alt: "Peserta menyendok busa susu dari gelas takar ke gelas minuman",
    label: "Menambah busa susu",
  },
  matcha: {
    src: matcha,
    alt: "Mangkuk matcha dengan pengocok bambu di meja kayu, dikelilingi alat latihan",
    label: "Meracik matcha",
  },
  duaGelas: {
    src: duaGelas,
    alt: "Dua gelas minuman berbusa susu dengan taburan cokelat, dilihat dari atas",
    label: "Taburan di atas busa",
  },
  berlapis: {
    src: berlapis,
    alt: "Es kopi susu berlapis dengan krim putih dan taburan cokelat di meja kayu",
    label: "Es kopi susu",
  },
  krim: {
    src: krim,
    alt: "Minuman dingin dengan krim dan taburan cokelat di samping modul pelatihan",
    label: "Krim dan taburan",
  },
  hasilPeserta: {
    src: hasilPeserta,
    alt: "Peserta berhijab cokelat tersenyum sambil menunjukkan segelas minuman berlapis",
    label: "Hasil latihan",
  },
  kopiSusuPeserta: {
    src: kopiSusuPeserta,
    alt: "Peserta berhijab hijau tersenyum dan menunjuk gelas kopi susu di tangannya",
    label: "Siap dicicipi",
  },
  materi: {
    src: materi,
    alt: "Lima orang duduk mengelilingi meja, membaca modul di depan layar materi",
    label: "Belajar materi",
  },
  kenalAlat: {
    src: kenalAlat,
    alt: "Peserta mengamati bubuk kopi di sekitar timbangan dan lembar materi peralatan",
    label: "Mengenal alat",
  },
  contohRacikan: {
    src: contohRacikan,
    alt: "Pendamping bercelemek menuang bahan ke gelas di meja bar, dengan peserta di sebelahnya",
    label: "Contoh racikan",
  },
  mejaPanjang: {
    src: mejaPanjang,
    alt: "Peserta berkumpul di sekitar meja panjang berisi gelas dan peralatan kopi",
    label: "Praktik bersama",
  },
  kelasMesin: {
    src: kelasMesin,
    alt: "Mentor menunjukkan cara memakai mesin espresso kepada seorang peserta bercelemek",
    label: "Belajar mesin espresso",
  },
  kelasGrinder: {
    src: kelasGrinder,
    alt: "Empat peserta bercelemek memperhatikan mentor menyiapkan grinder di meja panjang",
    label: "Menyiapkan grinder",
  },
  kelasDemo: {
    src: kelasDemo,
    alt: "Mentor menuang air ke dripper di depan peserta, dengan moka pot dan French press di meja",
    label: "Contoh manual brew",
  },
  kelasAmati: {
    src: kelasAmati,
    alt: "Peserta mencondongkan badan untuk mengamati seduhan yang dibuat mentor",
    label: "Mengamati seduhan",
  },
  kelasMentor: {
    src: kelasMentor,
    alt: "Mentor memegang ketel di atas timbangan sambil menjelaskan kepada empat peserta",
    label: "Dijelaskan mentor",
  },
  kelasPenjelasan: {
    src: kelasPenjelasan,
    alt: "Mentor menjelaskan sambil menunjuk alat seduh, peserta menyimak dari seberang meja",
    label: "Mengenal alat seduh",
  },
  kelasBersama: {
    src: kelasBersama,
    alt: "Enam peserta bercelemek berdiri di seberang mentor di meja praktik berisi alat seduh",
    label: "Satu meja praktik",
  },
  latteMenuang: {
    src: latteMenuang,
    alt: "Susu dituang dari pitcher ke cangkir kopi, membentuk lapisan pola putih",
    label: "Menuang susu",
  },
  latteHati: {
    src: latteHati,
    alt: "Pola hati putih di atas kopi dalam cangkir hitam",
    label: "Pola hati",
  },
  latteTulip: {
    src: latteTulip,
    alt: "Pola tulip di cangkir kopi dengan tatakan hitam, dilihat dari atas",
    label: "Pola tulip",
  },
  latteRosetta: {
    src: latteRosetta,
    alt: "Pola rosetta menyerupai daun di cangkir biru di atas meja kayu",
    label: "Pola rosetta",
  },
  latteAngsa: {
    src: latteAngsa,
    alt: "Tangan memegang cangkir kopi dengan pola angsa",
    label: "Pola angsa",
  },
  latteRagam: {
    src: latteRagam,
    alt: "Empat cangkir kopi dengan pola berbeda di atas meja kayu bundar",
    label: "Ragam pola",
  },
} satisfies Record<string, Foto>;

export const galeri: KelompokGaleri[] = [
  {
    id: "latihan",
    judul: "Latihan",
    keterangan: "Mencoba alat satu per satu, dari grinder sampai manual brew.",
    foto: [
      foto.tuang,
      foto.mesinEspresso,
      foto.manualBrew,
      foto.seduh,
      foto.mesin,
      foto.tuangan,
      foto.espresso,
      foto.timbang,
      foto.portafilter,
      foto.dripper,
      foto.matcha,
      foto.foam,
      foto.racik,
    ],
  },
  {
    id: "minuman",
    judul: "Hasil minuman",
    keterangan: "Minuman dari meja latihan, difoto oleh pesertanya.",
    foto: [foto.berlapis, foto.hasilPeserta, foto.duaGelas, foto.kopiSusuPeserta, foto.krim],
  },
  {
    id: "latte-art",
    judul: "Latte art",
    keterangan:
      "Seni menggambar dengan susu. Dasarnya kamu pelajari di kelas, lalu polanya makin rapi seiring latihan. Foto di bagian ini adalah ilustrasi, bukan karya peserta.",
    foto: [
      foto.latteMenuang,
      foto.latteHati,
      foto.latteTulip,
      foto.latteRosetta,
      foto.latteAngsa,
      foto.latteRagam,
    ],
    kredit: [
      { nama: "Tim Umphreys", url: "https://unsplash.com/photos/milk-being-poured-on-cappuccino-Lmz2D7ZLhJM" },
      { nama: "Zhang Ziyu", url: "https://unsplash.com/photos/a-close-up-of-latte-art-in-a-black-mug-2A57PuLmCw0" },
      { nama: "Fallon Michael", url: "https://unsplash.com/photos/cup-of-coffee-on-gray-surface-b14IWOcm_lA" },
      { nama: "Sarah Swainson", url: "https://unsplash.com/photos/a-cup-of-coffee-with-a-leaf-drawn-on-it-fknnQ18xrds" },
      { nama: "pourya z", url: "https://unsplash.com/photos/a-person-holding-a-cup-of-coffee-in-their-hand-sAo6_Z9asWk" },
      { nama: "Nathan Dumlao", url: "https://unsplash.com/photos/aerial-photography-of-cafe-latte-on-table-ikU3J1nr52w" },
    ],
  },
  {
    id: "kelas",
    judul: "Kegiatan kelas",
    keterangan: "Membahas materi, melihat contoh, lalu kembali ke meja praktik.",
    foto: [
      foto.kelasMentor,
      foto.kelasDemo,
      foto.mejaPanjang,
      foto.kelasMesin,
      foto.materi,
      foto.kelasBersama,
      foto.contohRacikan,
      foto.kelasGrinder,
      foto.kenalAlat,
      foto.kelasAmati,
      foto.kelasPenjelasan,
    ],
  },
  {
    id: "tempat-magang",
    judul: "Tempat magang",
    keterangan: "Dua outlet Rata Coffee di Cilegon: Ruko BBS dan RS Krakatau Medika (RSKM).",
    foto: [foto.rataBbs, foto.rataRskm, foto.rataRskmMeja],
  },
];
