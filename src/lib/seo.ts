import type { Metadata } from "next";
import { induk, kantor, kontak, situs, sosial, tempatPraktik } from "@/config/situs";
import { angkatanTerbuka, bulan, hariKelas, lamaPaket } from "@/data/jadwal";
import { jangkarPaket, type Program } from "@/data/program";

export function metadataHalaman(judul: string, deskripsi: string, jalur: string): Metadata {
  return {
    title: judul,
    description: deskripsi,
    alternates: { canonical: jalur },
    openGraph: {
      type: "website",
      locale: "id_ID",
      siteName: situs.nama,
      title: judul,
      description: deskripsi,
      url: jalur,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Peserta Productive Bean Academy berlatih manual brew" }],
    },
  };
}

const idOrganisasi = `${situs.url}/#organisasi`;

const alamatLd = (k: (typeof kantor)[number]) => ({
  "@type": "PostalAddress",
  streetAddress: k.jalan,
  addressLocality: k.kota,
  ...(k.wilayah && { addressRegion: k.wilayah }),
  addressCountry: "ID",
});

export const ldOrganisasi = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "@id": idOrganisasi,
  name: situs.nama,
  description: situs.deskripsi,
  url: situs.url,
  logo: `${situs.url}/apple-icon.png`,
  email: kontak.email,
  telephone: kontak.whatsapp.internasional,
  sameAs: sosial.map((s) => s.url),
  address: alamatLd(tempatPraktik),
  parentOrganization: {
    "@type": "Organization",
    name: induk.nama,
    legalName: induk.perusahaan,
    address: kantor.map(alamatLd),
  },
};

export function ldKursus(p: Program) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: p.nama,
    description: p.deskripsiSeo,
    url: `${situs.url}/program/${p.slug}`,
    inLanguage: "id",
    offers: p.paket.map((k) => ({
      "@type": "Offer",
      name: `Paket ${k.nama}`,
      category: "Paid",
      price: k.biaya,
      priceCurrency: "IDR",
      url: `${situs.url}/program/${p.slug}#${jangkarPaket(k.nama)}`,
    })),
    hasCourseInstance: angkatanTerbuka().map((a) => ({
      "@type": "CourseInstance",
      name: `Angkatan ${bulan(a.mulai)}`,
      courseMode: "Onsite",
      startDate: a.mulai,
      endDate: hariKelas(a.mulai, Math.max(...p.paket.map((k) => lamaPaket[k.nama].hari))),
      location: { "@type": "Place", name: situs.nama, address: alamatLd(tempatPraktik) },
    })),
    teaches: p.modul.map((m) => m.judul),
    audience: { "@type": "EducationalAudience", educationalRole: "student", audienceType: p.untuk.join(", ") },
    provider: { "@type": "EducationalOrganization", "@id": idOrganisasi, name: situs.nama, url: situs.url },
  };
}
