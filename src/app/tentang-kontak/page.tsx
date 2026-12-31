import { KepalaHalaman } from "@/components/kepala-halaman";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import { Button } from "@/components/ui/button";
import { formTrainer, induk, kantor, kontak, situs, sosial, tempatPraktik } from "@/config/situs";
import { semuaProgram } from "@/data/program";
import { metadataHalaman } from "@/lib/seo";

export const metadata = metadataHalaman(
  "Tentang dan kontak",
  "Kenali Productive Bean Academy dan hubungi kami lewat WhatsApp atau email. Praktik di Cilegon, kantor Link Productive ada di Cilegon dan Yogyakarta.",
  "/tentang-kontak",
);

const tautan = "font-bold underline decoration-kuning decoration-4 underline-offset-6";

export default function HalamanTentangKontak() {
  return (
    <>
      <KepalaHalaman
        judul="Tentang dan kontak"
        teks={`${situs.nama} adalah sekolah barista dan bisnis kopi dari ${induk.nama}.`}
      />

      <section className="seksi">
        <div className="wadah grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <h2>Keterampilan kopi dibangun dari praktik</h2>
            <div className="mt-6 max-w-[62ch] space-y-4 text-lg">
              <p>
                Banyak orang menyukai kopi tetapi bingung harus mulai dari mana: ingin bekerja di kedai tetapi
                belum punya keterampilan, atau ingin membuka usaha tetapi belum memahami bisnisnya.
              </p>
              <p>
                Karena itu, kelas kami menempatkan praktik di depan. Peserta mengenal alat, mencoba sendiri,
                dievaluasi, lalu memperbaiki hasilnya. Dari dasar yang sama, ada dua arah: siap melamar kerja
                sebagai barista, atau siap merintis usaha kopi.
              </p>
              <p>
                {situs.nama} bagian dari ekosistem {induk.nama} ({induk.perusahaan}).
              </p>
            </div>
          </div>
          <div>
            <h2 className="text-2xl">Hubungi kami</h2>
            <div className="mt-5 flex flex-col gap-3">
              {semuaProgram.map((p) => (
                <TombolWhatsApp key={p.slug} program={p.nama} className="justify-start">{p.jalur}</TombolWhatsApp>
              ))}
            </div>
            <dl className="mt-6">
              <Kontak label="WhatsApp" href={kontak.whatsapp.url} isi={kontak.whatsapp.tampil} luar />
              <Kontak label="Email" href={`mailto:${kontak.email}`} isi={kontak.email} />
              {sosial.map((s) => (
                <Kontak key={s.nama} label={s.nama} href={s.url} isi={s.akun} luar />
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="seksi bg-susu">
        <div className="wadah">
          <h2>Lokasi praktik dan kantor</h2>
          <p className="mt-4 max-w-[60ch] text-lg">
            Kelas praktik berlangsung di {tempatPraktik.nama.replace("Kantor", "kantor")}.
          </p>
          <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-10">
            {kantor.map((k) => {
              const alamat = [k.jalan, k.kota, k.wilayah].filter(Boolean).join(", ");
              const cari = encodeURIComponent(k.peta || alamat);
              return (
                <div key={k.id}>
                  <h3 className="text-xl">
                    {k.nama}
                    {k.id === tempatPraktik.id && " (lokasi praktik)"}
                  </h3>
                  <address className="mt-1 not-italic">{alamat}</address>
                  <iframe
                    title={`Peta ${k.nama}`}
                    src={`https://www.google.com/maps?q=${cari}&hl=id&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="mt-5 aspect-[4/3] w-full rounded-md border border-espresso/25 bg-muted"
                  />
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${cari}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${tautan} mt-4 inline-block py-2`}
                  >
                    Buka di Google Maps<span className="sr-only">: {k.nama} (tab baru)</span>
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {formTrainer && (
        <section id="trainer" className="seksi scroll-mt-10">
          <div className="wadah">
            <h2>Open call trainer</h2>
            <p className="mt-4 max-w-[60ch] text-lg">
              Kami mencari barista yang mau mengajar di kelas-kelas berikutnya. Belum pernah mengajar? Tetap
              boleh daftar. Sertifikat menjadi nilai tambah, bukan syarat.
            </p>
            <p className="mt-3 max-w-[60ch]">
              <b>Alurnya:</b> isi formulir sekitar 5 menit, interview, seleksi, lalu masuk daftar trainer kami.
              Interview bisa di Cilegon, lewat video call, atau telepon WhatsApp.
            </p>
            <Button asChild size="xl" className="mt-8 w-full sm:w-auto">
              <a href={formTrainer} target="_blank" rel="noopener noreferrer">
                Daftar jadi trainer<span className="sr-only"> lewat Google Form (tab baru)</span>
              </a>
            </Button>
          </div>
        </section>
      )}
    </>
  );
}

function Kontak({ label, href, isi, luar }: { label: string; href: string; isi: string; luar?: boolean }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 border-b border-espresso/25 py-1.5">
      <dt className="font-semibold">{label}</dt>
      <dd>
        <a
          href={href}
          className="inline-block py-2 underline underline-offset-4"
          {...(luar && { target: "_blank", rel: "noopener noreferrer" })}
        >
          {isi}
        </a>
      </dd>
    </div>
  );
}
