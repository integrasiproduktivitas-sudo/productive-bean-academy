import { createHash } from "node:crypto";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KepalaHalaman } from "@/components/kepala-halaman";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import { sidikKode, tempatKerja } from "@/data/lowongan";

export const metadata: Metadata = {
  title: "Penempatan kerja barista",
  description: "Kedai yang sedang membutuhkan barista.",
  robots: { index: false, follow: false, noarchive: true },
  referrer: "no-referrer",
};

export default async function HalamanLowongan({ params }: PageProps<"/lowongan/[kode]">) {
  const { kode } = await params;
  if (createHash("sha256").update(kode).digest("hex") !== sidikKode) notFound();
  const ada = tempatKerja.length > 0;

  return (
    <>
      <KepalaHalaman
        judul="Penempatan kerja barista"
        teks={
          ada
            ? "Kedai di bawah ini sedang butuh barista. Pilih tempat yang kamu mau, lalu kirim minatmu lewat WhatsApp."
            : "Di sini kamu bisa melihat kedai yang sedang butuh barista, lalu memilih tempat yang kamu mau."
        }
      />
      <section className="seksi">
        <div className="wadah">
          {ada ? (
            <>
              <ul className="border-t-2 border-espresso">
                {tempatKerja.map((t) => (
                  <li key={`${t.nama} ${t.lokasi}`} className="grid gap-x-10 gap-y-5 border-b border-espresso/25 py-8 md:grid-cols-[1fr_1.4fr_auto] md:items-start">
                    <div>
                      <h2 className="text-2xl">{t.nama}</h2>
                      <p className="mt-1.5">{t.lokasi}</p>
                    </div>
                    <dl className="space-y-2">
                      {t.rincian.map((r) => (
                        <div key={r.label} className="grid grid-cols-[7.5rem_1fr] gap-3">
                          <dt className="text-muted-foreground">{r.label}</dt>
                          <dd className="font-semibold">{r.isi}</dd>
                        </div>
                      ))}
                    </dl>
                    <TombolWhatsApp pesan={`saya berminat bekerja sebagai barista di ${t.nama}, ${t.lokasi}. Nama saya `}>
                      Pilih tempat ini
                    </TombolWhatsApp>
                  </li>
                ))}
              </ul>
              <p className="mt-6 max-w-[62ch]">
                Memilih tempat belum berarti diterima. Keputusannya ada di kedai yang membuka lowongan.
              </p>
            </>
          ) : (
            <>
              <h2>Belum ada tempat yang dibuka</h2>
              <p className="mt-4 max-w-[52ch] text-lg">Minta dikabari, supaya kamu tahu saat ada kedai yang butuh barista.</p>
              <TombolWhatsApp pesan="tolong kabari saya kalau ada kedai yang butuh barista. Nama saya " className="mt-7">
                Kabari saya
              </TombolWhatsApp>
            </>
          )}
        </div>
      </section>
    </>
  );
}
