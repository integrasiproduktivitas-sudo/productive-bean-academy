/** Porsi praktik tiap paket, tampil di halaman Program Barista Profesional. */
export type Porsi = "Praktik" | "Demo" | "Mandiri" | "–";

export const kolomPaket = ["Starter", "Basic", "Intensive", "Professional dan Business Launch"];

export const porsiPraktik: { materi: string; porsi: [Porsi, Porsi, Porsi, Porsi] }[] = [
  { materi: "Mencicipi dan menyebut rasa", porsi: ["Praktik", "Praktik", "Praktik", "Praktik"] },
  { materi: "Dasar espresso, kebersihan bar", porsi: ["Praktik", "Praktik", "Praktik", "Praktik"] },
  { materi: "Memperbaiki rasa espresso", porsi: ["Mandiri", "Praktik", "Praktik", "Praktik"] },
  { materi: "Busa susu dan latte art dasar", porsi: ["Demo", "Praktik", "Praktik", "Praktik"] },
  { materi: "V60, French press, tubruk", porsi: ["Demo", "Demo", "Praktik", "Praktik"] },
  { materi: "Kalibrasi grinder", porsi: ["Mandiri", "Demo", "Praktik", "Praktik"] },
  { materi: "Simulasi buka kedai", porsi: ["Mandiri", "Mandiri", "Praktik", "Praktik"] },
  { materi: "Konsep, HPP, rencana bisnis", porsi: ["–", "–", "–", "Praktik"] },
];
