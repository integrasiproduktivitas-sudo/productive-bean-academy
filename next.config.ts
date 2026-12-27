import type { NextConfig } from "next";
import { LEBAR_FOTO } from "./src/lib/lebar-foto.mjs";

const nextConfig: NextConfig = {
  images: {
    loader: "custom",
    loaderFile: "./src/lib/pemuat-foto.ts",
    imageSizes: LEBAR_FOTO.slice(0, 2),
    deviceSizes: LEBAR_FOTO.slice(2),
  },
  headers: async () => [
    {
      source: "/foto/:berkas*",
      headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
    },
  ],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
