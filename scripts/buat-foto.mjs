/**
 * Membuat versi kecil (WebP) dari semua foto di src/assets ke public/foto.
 * Berjalan otomatis sebelum `npm run dev` dan `npm run build`, sehingga situs
 * tidak bergantung pada kuota pengecil gambar milik hosting.
 */
import { mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { LEBAR_FOTO } from "../src/lib/lebar-foto.mjs";

const sumber = "src/assets";
const tujuan = "public/foto";

const berkas = (await readdir(sumber, { recursive: true })).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
const nama = berkas.map((f) => path.parse(f).name);
const kembar = nama.find((n, i) => nama.indexOf(n) !== i);
if (kembar) throw new Error(`Ada dua foto bernama "${kembar}". Ganti salah satu namanya.`);

await rm(tujuan, { recursive: true, force: true });
await mkdir(tujuan, { recursive: true });
await Promise.all(
  berkas.flatMap((f, i) =>
    LEBAR_FOTO.map((lebar) =>
      sharp(path.join(sumber, f))
        .rotate()
        .resize({ width: lebar, withoutEnlargement: true })
        .webp({ quality: 72 })
        .toFile(path.join(tujuan, `${nama[i]}-${lebar}.webp`)),
    ),
  ),
);
console.log(`${berkas.length} foto siap dalam ${LEBAR_FOTO.length} ukuran.`);
