import { DindingLogo } from "@/components/dinding-logo";
import { KepalaHalaman } from "@/components/kepala-halaman";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import { induk, kantor, kontak, situs, sosial, tempatPraktik } from "@/config/situs";
import { kelompokEkosistem, mitra, semuaUnit } from "@/data/ekosistem";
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
                {situs.nama} bagian dari ekosistem{" "}
                <a href={induk.url} target="_blank" rel="noopener noreferrer" className={tautan}>{induk.nama}</a>{" "}
                ({induk.perusahaan}).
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

      <section id="ekosistem" className="seksi scroll-mt-10 bg-white">
        <div className="wadah">
          <h2 className="max-w-[24ch]">Satu ekosistem, saling membuka jaringan</h2>
          <p className="mt-4 max-w-[62ch] text-lg">
            {induk.nama} bergerak di konsultasi, program, dan investasi. Dari situ tumbuh {semuaUnit.length} layanan
            dan usaha yang saling terhubung. Contohnya, peserta {situs.nama} bisa magang di Rata Coffee, kedai kopi
            di ekosistem yang sama.
          </p>
          {kelompokEkosistem.map((k) => (
            <div key={k.judul} className="mt-12 border-t border-espresso/25 pt-6">
              <h3 className="text-xl">{k.judul}</h3>
              <DindingLogo daftar={k.isi} rinci className="mt-8 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" />
            </div>
          ))}
          <h2 className="mt-20 max-w-[24ch] md:mt-28">Mitra yang bekerja bersama Link Productive</h2>
          <p className="mt-4 max-w-[62ch] text-lg">
            Jaringan {induk.nama} mencakup industri, pemerintah, kampus, koperasi, dan lembaga keuangan.
            Pada 2025, produk UMKM peserta Inkubator Bisnis Provinsi Banten masuk ke koperasi, hotel, dan retail
            setelah dipertemukan dengan calon pembeli. Kalau kamu membuka usaha kopi, kamu bisa mendaftar program
            seperti ini saat dibuka. Kerja sama ini bukan jalur penerimaan kerja.
          </p>
          <DindingLogo daftar={mitra} className="mt-10 grid-cols-3 md:grid-cols-5 lg:grid-cols-7" />
          <p className="mt-12">
            <a href={`${induk.url}/ekosistem`} target="_blank" rel="noopener noreferrer" className={`${tautan} inline-block py-1`}>
              Lihat semua mitra di linkproductive.com<span className="sr-only"> (tab baru)</span>
            </a>
          </p>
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
