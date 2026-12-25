import type { MetadataRoute } from "next";
import { navigasi, situs } from "@/config/situs";
import { semuaProgram } from "@/data/program";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...navigasi.map((n) => n.href), ...semuaProgram.map((p) => `/program/${p.slug}`)].map(
    (jalur) => ({ url: jalur === "/" ? situs.url : `${situs.url}${jalur}` }),
  );
}
