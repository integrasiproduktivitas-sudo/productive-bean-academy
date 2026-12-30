/**
 * Jadwal angkatan setahun. Tanggal ditulis tahun-bulan-hari.
 * Angkatan yang batas daftarnya lewat hilang sendiri dari situs, dan yang berikutnya menjadi terdekat.
 * Tidak ada kelas saat puasa dan Lebaran (8 Februari–15 Maret 2027).
 */
export const JAM_KELAS = "09.00–16.00";

const semuaAngkatan = [
  { mulai: "2027-01-18", kelasGratis: "2027-01-09", batasDaftar: "2027-01-11" },
  { mulai: "2027-03-29", kelasGratis: "2027-03-20", batasDaftar: "2027-03-22" },
  { mulai: "2027-04-19", kelasGratis: "2027-04-10", batasDaftar: "2027-04-12" },
  { mulai: "2027-05-24", kelasGratis: "2027-05-08", batasDaftar: "2027-05-14" },
  { mulai: "2027-06-21", kelasGratis: "2027-06-12", batasDaftar: "2027-06-14" },
  { mulai: "2027-07-19", kelasGratis: "2027-07-10", batasDaftar: "2027-07-12" },
  { mulai: "2027-08-23", kelasGratis: "2027-08-14", batasDaftar: "2027-08-16" },
  { mulai: "2027-09-20", kelasGratis: "2027-09-11", batasDaftar: "2027-09-13" },
  { mulai: "2027-10-18", kelasGratis: "2027-10-09", batasDaftar: "2027-10-11" },
  { mulai: "2027-11-15", kelasGratis: "2027-11-06", batasDaftar: "2027-11-08" },
  { mulai: "2027-12-06", kelasGratis: "2027-11-27", batasDaftar: "2027-11-29" },
];

/** Libur nasional dan cuti bersama 2027 yang jatuh di hari kerja (SKB 3 Menteri). */
const libur = new Set([
  "2027-01-01", "2027-01-05", "2027-02-05", "2027-03-08", "2027-03-09", "2027-03-10", "2027-03-11",
  "2027-03-12", "2027-03-15", "2027-03-25", "2027-03-26", "2027-05-06", "2027-05-17", "2027-05-18",
  "2027-05-19", "2027-05-20", "2027-06-01", "2027-08-17", "2027-12-24",
]);

export type Angkatan = (typeof semuaAngkatan)[number];

export const lamaPaket: Record<string, { hari: number; magang?: number }> = {
  Starter: { hari: 1 },
  Basic: { hari: 3 },
  Intensive: { hari: 7, magang: 7 },
  Professional: { hari: 10 },
  "Business Launch": { hari: 10, magang: 14 },
};

/** Tanggal hari kelas ke-n, melewati Sabtu, Minggu, dan tanggal merah. */
export function hariKelas(mulai: string, n: number) {
  const t = new Date(`${mulai}T00:00:00Z`);
  for (let ke = 1; ke < n; ) {
    t.setUTCDate(t.getUTCDate() + 1);
    if (t.getUTCDay() % 6 !== 0 && !libur.has(t.toISOString().slice(0, 10))) ke++;
  }
  return t.toISOString().slice(0, 10);
}

const hariIni = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(new Date());

export const angkatanTerbuka = () => semuaAngkatan.filter((a) => a.batasDaftar >= hariIni());

export const kelasGratisTerdekat = () => semuaAngkatan.find((a) => a.kelasGratis >= hariIni())?.kelasGratis;

const format = (pilihan: Intl.DateTimeFormatOptions) => (iso: string) =>
  new Intl.DateTimeFormat("id-ID", { ...pilihan, timeZone: "UTC" }).format(new Date(iso));

/** 18 Januari */
export const tanggal = format({ day: "numeric", month: "long" });
/** Senin, 18 Januari 2027 */
export const tanggalLengkap = format({ weekday: "long", day: "numeric", month: "long", year: "numeric" });
/** Januari 2027 */
export const bulan = format({ month: "long", year: "numeric" });
