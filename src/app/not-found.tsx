import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Halaman tidak ditemukan" };

export default function TidakDitemukan() {
  return (
    <section className="wadah seksi">
      <h1>Halaman ini tidak ada</h1>
      <p className="mt-4 text-lg">Alamatnya mungkin berubah atau salah ketik.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild size="xl"><Link href="/program">Lihat program</Link></Button>
        <Button asChild size="xl" variant="secondary"><Link href="/">Ke beranda</Link></Button>
      </div>
    </section>
  );
}
