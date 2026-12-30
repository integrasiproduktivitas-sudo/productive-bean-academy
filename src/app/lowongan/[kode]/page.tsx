import { createHash } from "node:crypto";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FormulirLamaran } from "@/components/formulir-lamaran";
import { KepalaHalaman } from "@/components/kepala-halaman";
import { rincianLowongan, sidikKode } from "@/data/lowongan";

export const metadata: Metadata = {
  title: "Lowongan barista",
  description: "Isi data singkat, lalu kirim lamaranmu lewat WhatsApp.",
  robots: { index: false, follow: false, noarchive: true },
  referrer: "no-referrer",
};

export default async function HalamanLowongan({ params }: PageProps<"/lowongan/[kode]">) {
  const { kode } = await params;
  if (createHash("sha256").update(kode).digest("hex") !== sidikKode) notFound();

  return (
    <>
      <KepalaHalaman
        judul="Lowongan barista"
        teks="Isi data singkat di bawah. Lamaranmu langsung tersusun jadi pesan WhatsApp, kamu tinggal kirim."
      />
      <section className="seksi">
        <div className="wadah grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <FormulirLamaran />
          <div className="space-y-10 lg:order-first lg:col-start-2 lg:row-start-1">
            {rincianLowongan.length > 0 && (
              <div>
                <h2 className="text-2xl">Tentang lowongan ini</h2>
                <dl className="mt-4 border-t border-espresso/25">
                  {rincianLowongan.map((r) => (
                    <div key={r.label} className="border-b border-espresso/25 py-3">
                      <dt className="text-muted-foreground">{r.label}</dt>
                      <dd className="font-semibold">{r.isi}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            <div>
              <h2 className="text-2xl">Cara melamar</h2>
              <ol className="mt-4 list-decimal space-y-3 pl-5 marker:font-bold">
                <li>Isi formulirnya, lalu ketuk tombol kirim.</li>
                <li>WhatsApp terbuka dengan pesan yang sudah jadi. Periksa, lalu kirim.</li>
                <li>Lampirkan CV di percakapan yang sama kalau kamu punya.</li>
              </ol>
              <p className="mt-5">
                Datamu tidak disimpan di website ini, hanya masuk ke pesan WhatsApp yang kamu kirim. Mengirim
                lamaran belum berarti diterima.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
