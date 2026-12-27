type Props = { src: string; width: number };

/**
 * Mengarahkan next/image ke foto yang sudah dikecilkan di public/foto.
 * src dari import berbentuk ".../nama.hash.jpg"; hash ikut di URL agar foto yang diganti tidak tertahan cache.
 */
export default function pemuatFoto({ src, width }: Props) {
  const [nama, hash] = src.slice(src.lastIndexOf("/") + 1).split(".");
  return `/foto/${nama}-${width}.webp?v=${hash}`;
}
