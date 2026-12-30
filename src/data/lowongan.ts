/**
 * Halaman lowongan barista. Hanya terbuka lewat tautan khusus, tidak ada di menu, sitemap, atau Google.
 *
 * Repo ini publik, jadi JANGAN tulis alamat halamannya di sini. Yang disimpan hanya sidik (SHA-256)
 * dari kode di ujung tautan. Untuk mengganti tautan, buat kode acak baru lalu ganti sidiknya:
 *   printf %s "kode-baru" | sha256sum
 */
export const sidikKode = "6fce4f49b5a7e83551e2b3179580c13ec144f003bcef58e5e40b766db7495a9a";

export type TempatKerja = {
  nama: string;
  lokasi: string;
  /** Rincian yang sudah pasti saja, misalnya { label: "Jam kerja", isi: "..." } */
  rincian: { label: string; isi: string }[];
};

/** Kedai yang sedang butuh barista. Hapus dari daftar setelah posisinya terisi. */
export const tempatKerja: TempatKerja[] = [];
