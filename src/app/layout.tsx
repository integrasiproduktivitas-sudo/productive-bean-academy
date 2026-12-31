import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { BarWhatsApp } from "@/components/bar-whatsapp";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { Kerangka } from "@/components/kerangka";
import { situs } from "@/config/situs";
import { semuaProgram } from "@/data/program";
import { ldOrganisasi } from "@/lib/seo";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(situs.url),
  title: { default: situs.nama, template: `%s | ${situs.nama}` },
  description: situs.deskripsi,
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#F6EFE4" };

const programPerHalaman = Object.fromEntries(
  semuaProgram.map((p) => [`/program/${p.slug}`, p.nama]),
);

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${jakarta.variable} antialiased`} data-scroll-behavior="smooth">
      <body>
        <a
          href="#isi"
          className="sr-only z-50 bg-kuning px-4 py-3 font-bold text-espresso-tua focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Langsung ke isi
        </a>
        <Kerangka>
          <Header />
        </Kerangka>
        <main id="isi">{children}</main>
        <Kerangka>
          <Footer />
          <BarWhatsApp program={programPerHalaman} />
        </Kerangka>
        <JsonLd data={ldOrganisasi} />
      </body>
    </html>
  );
}
