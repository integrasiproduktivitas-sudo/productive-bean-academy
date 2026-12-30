/**
 * Halaman lowongan barista. Hanya terbuka lewat tautan khusus, tidak ada di menu, sitemap, atau Google.
 *
 * Repo ini publik, jadi JANGAN tulis alamat halamannya di sini. Yang disimpan hanya sidik (SHA-256)
 * dari kode di ujung tautan. Untuk mengganti tautan, buat kode acak baru lalu ganti sidiknya:
 *   printf %s "kode-baru" | sha256sum
 */
export const sidikKode = "6fce4f49b5a7e83551e2b3179580c13ec144f003bcef58e5e40b766db7495a9a";

/** Rincian lowongan, misalnya { label: "Penempatan", isi: "..." }. Selama kosong, bagiannya tidak tampil. */
export const rincianLowongan: { label: string; isi: string }[] = [];

export const pilihanPengalaman = ["Belum pernah", "Kurang dari 1 tahun", "1 sampai 2 tahun", "Lebih dari 2 tahun"];
export const pilihanAlumni = ["Ya, sudah lulus", "Masih jadi peserta", "Bukan"];
