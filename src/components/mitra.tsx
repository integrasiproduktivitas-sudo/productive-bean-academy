import Image from "next/image";
import { mitra } from "@/data/mitra";

export function Mitra() {
  return (
    <ul className="flex flex-wrap justify-center gap-x-[5%] gap-y-8 lg:gap-x-[3%]">
      {mitra.map((m) => (
        <li key={m.nama} className="w-[30%] md:w-[16%] lg:w-[11.5%]">
          <Image src={m.logo} alt={m.nama} sizes="10rem" className="h-14 w-full object-contain md:h-16" />
        </li>
      ))}
    </ul>
  );
}
