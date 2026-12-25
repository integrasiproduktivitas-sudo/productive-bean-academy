import { induk } from "@/config/situs";
import { cn } from "@/lib/utils";

/** Logo asli sebagai mask (warnanya mengikuti teks), dengan keterangan "by Link Productive". */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("block w-44", className)}>
      <span
        role="img"
        aria-label="Productive Bean Academy"
        className="block aspect-[3200/699] w-full bg-current [mask:url(/logo.svg)_center/contain_no-repeat]"
      />
      <span className="mt-0.5 block pl-[26.5%] text-[0.8125rem] leading-tight font-semibold whitespace-nowrap">
        {" "}by {induk.nama}
      </span>
    </span>
  );
}
