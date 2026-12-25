import type { Metadata } from "next";
import { induk, kantor, kontak, situs, sosial, tempatPraktik } from "@/config/situs";
import type { Program } from "@/data/program";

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
    url: induk.url,
    address: kantor.map(alamatLd),
  },
};

/**
 * Biaya dan jadwal sengaja tidak dimasukkan selama masih "[PERLU DIISI]".
 * Setelah pasti, tambahkan `offers` dan `hasCourseInstance` di sini.
 */
export function ldKursus(p: Program) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: p.nama,
    description: p.deskripsiSeo,
    url: `${situs.url}/program/${p.slug}`,
    inLanguage: "id",
    teaches: p.modul.map((m) => m.judul),
    audience: { "@type": "EducationalAudience", educationalRole: "student", audienceType: p.untuk.join(", ") },
    provider: { "@type": "EducationalOrganization", "@id": idOrganisasi, name: situs.nama, url: situs.url },
  };
}
