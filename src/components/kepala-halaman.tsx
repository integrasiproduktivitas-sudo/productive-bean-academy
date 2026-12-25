/** Kepala halaman dalam. */
export function KepalaHalaman({ judul, teks }: { judul: string; teks: string }) {
  return (
    <section className="bg-espresso text-krem">
      <div className="wadah py-12 md:py-18">
        <h1 className="max-w-[18ch]">{judul}</h1>
        <p className="mt-5 max-w-[58ch] text-lg text-krem/90">{teks}</p>
      </div>
    </section>
  );
}
