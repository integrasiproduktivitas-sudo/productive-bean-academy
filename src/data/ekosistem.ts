import type { StaticImageData } from "next/image";
import logoStandaraConsulting from "@/assets/logo/logo-standara-consulting.png";
import logoImpactShare from "@/assets/logo/logo-impact-share.png";
import logoBrandSiap from "@/assets/logo/logo-brand-siap.png";
import logoLinkCode from "@/assets/logo/logo-link-code.png";
import logoLpInkubatorBisnis from "@/assets/logo/logo-lp-inkubator-bisnis.png";
import logoProductiveBeanAcademy from "@/assets/logo/logo-productive-bean-academy.png";
import logoBisapreneurAcademy from "@/assets/logo/logo-bisapreneur-academy.png";
import logoCuanCreatorAcademy from "@/assets/logo/logo-cuan-creator-academy.png";
import logoTeknoAiAcademy from "@/assets/logo/logo-tekno-ai-academy.png";
import logoMentalBertumbuhAcademy from "@/assets/logo/logo-mental-bertumbuh-academy.png";
import logoGreenProductiveAcademy from "@/assets/logo/logo-green-productive-academy.png";
import logoLpAcademicPartner from "@/assets/logo/logo-lp-academic-partner.png";
import logoLpCareerReady from "@/assets/logo/logo-lp-career-ready.png";
import logoTemanPensiun from "@/assets/logo/logo-teman-pensiun.png";
import logoLinkProductiveCapital from "@/assets/logo/logo-link-productive-capital.png";
import logoRataCoffee from "@/assets/logo/logo-rata-coffee.png";
import logoPelataranUmkm from "@/assets/logo/logo-pelataran-umkm.png";
import logoDaurly from "@/assets/logo/logo-daurly.png";
import logoSnappFrame from "@/assets/logo/logo-snapp-frame.png";
import logoTautkasih from "@/assets/logo/logo-tautkasih.png";
import logoKedaiTehNur from "@/assets/logo/logo-kedai-teh-nur.png";
import logoNiengsGabin from "@/assets/logo/logo-niengs-gabin.png";
import logoArRochma from "@/assets/logo/logo-ar-rochma.png";
import logoSriCatering from "@/assets/logo/logo-sri-catering.png";
import mitraYayasanDharmaBhaktiAstra from "@/assets/logo/mitra-yayasan-dharma-bhakti-astra.png";
import mitraPama from "@/assets/logo/mitra-pama.png";
import mitraFifgroup from "@/assets/logo/mitra-fifgroup.png";
import mitraAstraDaihatsu from "@/assets/logo/mitra-astra-daihatsu.png";
import mitraTelkomIndonesia from "@/assets/logo/mitra-telkom-indonesia.png";
import mitraParagoncorp from "@/assets/logo/mitra-paragoncorp.png";
import mitraPlnIndonesiaPower from "@/assets/logo/mitra-pln-indonesia-power.png";
import mitraPelindo from "@/assets/logo/mitra-pelindo.png";
import mitraAngkasaPuraAirports from "@/assets/logo/mitra-angkasa-pura-airports.png";
import mitraBankSyariahIndonesia from "@/assets/logo/mitra-bank-syariah-indonesia.png";
import mitraPermodalanNasionalMadani from "@/assets/logo/mitra-permodalan-nasional-madani.png";
import mitraKementerianKoperasi from "@/assets/logo/mitra-kementerian-koperasi.png";
import mitraKementerianUmkm from "@/assets/logo/mitra-kementerian-umkm.png";
import mitraLpdbKoperasi from "@/assets/logo/mitra-lpdb-koperasi.png";

export type Logo = { nama: string; bidang?: string; logo: StaticImageData };

/** Layanan dan usaha Link Productive. Sumber: linkproductive.com/ekosistem (dibaca 27 Desember 2026). */
export const kelompokEkosistem: { judul: string; isi: Logo[] }[] = [
  {
    judul: "Konsultasi dan program",
    isi: [
      { nama: "Standara Consulting", bidang: "Standar, mutu, dan produktivitas", logo: logoStandaraConsulting },
      { nama: "Impact Share", bidang: "CSR dan ukur dampak", logo: logoImpactShare },
      { nama: "Brand Siap", bidang: "Merek dan pemasaran digital", logo: logoBrandSiap },
      { nama: "Link Code", bidang: "Website, software, dan AI", logo: logoLinkCode },
      { nama: "LP Inkubator Bisnis", bidang: "Pendampingan UMKM dan startup", logo: logoLpInkubatorBisnis },
    ],
  },
  {
    judul: "Akademi dan karier",
    isi: [
      { nama: "Productive Bean Academy", bidang: "Barista dan bisnis kopi", logo: logoProductiveBeanAcademy },
      { nama: "Bisapreneur Academy", bidang: "Bisnis dan UMKM", logo: logoBisapreneurAcademy },
      { nama: "Cuan Creator Academy", bidang: "Pemasaran digital", logo: logoCuanCreatorAcademy },
      { nama: "Tekno AI Academy", bidang: "Coding dan AI", logo: logoTeknoAiAcademy },
      { nama: "Mental Bertumbuh Academy", bidang: "Kesehatan mental", logo: logoMentalBertumbuhAcademy },
      { nama: "Green Productive Academy", bidang: "Teknologi hijau", logo: logoGreenProductiveAcademy },
      { nama: "LP Academic Partner", bidang: "Pendampingan tugas akhir", logo: logoLpAcademicPartner },
      { nama: "LP Career Ready", bidang: "Persiapan masuk dunia kerja", logo: logoLpCareerReady },
      { nama: "Teman Pensiun", bidang: "Persiapan pensiun karyawan", logo: logoTemanPensiun },
    ],
  },
  {
    judul: "Investasi dan usaha",
    isi: [
      { nama: "Link Productive Capital", bidang: "Pengelola pendanaan", logo: logoLinkProductiveCapital },
      { nama: "Rata Coffee", bidang: "Kedai kopi, tempat magang", logo: logoRataCoffee },
      { nama: "Pelataran UMKM", bidang: "Etalase produk UMKM", logo: logoPelataranUmkm },
      { nama: "Daurly", bidang: "Produk daur ulang", logo: logoDaurly },
      { nama: "Snapp.frame", bidang: "Studio photobox", logo: logoSnappFrame },
      { nama: "Tautkasih", bidang: "Wedding organizer", logo: logoTautkasih },
      { nama: "Kedai Teh Nur", bidang: "Aneka kue basah", logo: logoKedaiTehNur },
      { nama: "Niengs Gabin", bidang: "Kue gabin", logo: logoNiengsGabin },
      { nama: "Ar Rochma", bidang: "Gula aren", logo: logoArRochma },
      { nama: "Sri Catering", bidang: "Katering", logo: logoSriCatering },
    ],
  },
];

export const semuaUnit = kelompokEkosistem.flatMap((k) => k.isi);

/** Sebagian mitra Link Productive yang ditampilkan di beranda linkproductive.com */
export const mitra: Logo[] = [
  { nama: "Yayasan Dharma Bhakti Astra", logo: mitraYayasanDharmaBhaktiAstra },
  { nama: "PAMA", logo: mitraPama },
  { nama: "FIFGROUP", logo: mitraFifgroup },
  { nama: "Astra Daihatsu", logo: mitraAstraDaihatsu },
  { nama: "Telkom Indonesia", logo: mitraTelkomIndonesia },
  { nama: "ParagonCorp", logo: mitraParagoncorp },
  { nama: "PLN Indonesia Power", logo: mitraPlnIndonesiaPower },
  { nama: "Pelindo", logo: mitraPelindo },
  { nama: "Angkasa Pura Airports", logo: mitraAngkasaPuraAirports },
  { nama: "Bank Syariah Indonesia", logo: mitraBankSyariahIndonesia },
  { nama: "Permodalan Nasional Madani", logo: mitraPermodalanNasionalMadani },
  { nama: "Kementerian Koperasi", logo: mitraKementerianKoperasi },
  { nama: "Kementerian UMKM", logo: mitraKementerianUmkm },
  { nama: "LPDB Koperasi", logo: mitraLpdbKoperasi },
];
