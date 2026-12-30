/** Kuis "Paket mana yang pas untukmu?" di Beranda. Kuota tiap paket diambil dari program.ts. */
export type NamaPaket = "Starter" | "Basic" | "Intensive" | "Professional" | "Business Launch";

export type Tujuan = {
  label: string;
  tanya: string;
  pilihan: { label: string; paket: NamaPaket }[];
};

export const tujuanKuis: Tujuan[] = [
  {
    label: "Mengenal kopi",
    tanya: "Seberapa jauh ingin mencoba?",
    pilihan: [
      { label: "Mengenal dasarnya", paket: "Starter" },
      { label: "Bisa membuat minuman sendiri", paket: "Basic" },
    ],
  },
  {
    label: "Bekerja sebagai barista",
    tanya: "Pengalaman apa yang kamu cari?",
    pilihan: [
      { label: "Latihan espresso dan susu", paket: "Basic" },
      { label: "Latihan lengkap, lalu magang", paket: "Intensive" },
    ],
  },
  {
    label: "Membuka usaha kopi",
    tanya: "Kapan rencana bukanya?",
    pilihan: [
      { label: "Masih menyiapkan konsep", paket: "Professional" },
      { label: "1–3 bulan lagi", paket: "Business Launch" },
    ],
  },
];

export const saranPaket: Record<NamaPaket, { alasan: string; isi: string[] }> = {
  Starter: {
    alasan: "Cocok untuk berkenalan dengan kopi sebelum memutuskan langkah berikutnya.",
    isi: ["Praktik dasar dan pengenalan espresso", "Sertifikat pelatihan", "Masuk grup alumni"],
  },
  Basic: {
    alasan: "Cocok kalau kamu ingin bisa membuat espresso dan minuman susu sendiri.",
    isi: ["Praktik espresso dan steaming susu", "Penilaian singkat dari mentor", "Konsultasi 7 hari setelah pelatihan"],
  },
  Intensive: {
    alasan: "Cocok kalau kamu ingin punya pengalaman kedai sebelum melamar kerja.",
    isi: ["Kalibrasi, konsistensi shot, simulasi antrean", "Magang 7 hari di Rata Coffee", "Konsultasi 30 hari setelah pelatihan"],
  },
  Professional: {
    alasan: "Cocok untuk menyiapkan konsep dulu, atau bekerja sambil mengumpulkan modal.",
    isi: ["Semua materi barista dari dasar", "Menghitung HPP dan harga jual", "Menyusun rencana bisnis kopi"],
  },
  "Business Launch": {
    alasan: "Cocok kalau kedaimu akan segera dibuka dan kamu butuh pendamping.",
    isi: [
      "Semua isi paket Professional",
      "Magang 14 hari dan surat rekomendasi",
      "Rencana bisnis ditinjau mentor, lalu mentoring lanjutan",
    ],
  },
};
