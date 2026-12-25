import { PERLU_DIISI } from "@/config/situs";

/** Menampilkan teks dan menandai setiap "[PERLU DIISI]" agar mudah ditemukan. */
export function Isi({ children }: { children: string }) {
  return children.split(PERLU_DIISI).map((bagian, i) => (
    <span key={i}>
      {i > 0 && (
        <mark className="box-decoration-clone rounded-sm border border-dashed border-espresso/60 bg-kuning/35 px-1 font-semibold text-espresso-tua">
          {PERLU_DIISI}
        </mark>
      )}
      {bagian}
    </span>
  ));
}
