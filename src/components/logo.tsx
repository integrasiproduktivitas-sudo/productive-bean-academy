import { cn } from "@/lib/utils";

/** Logo asli sebagai mask, sehingga warnanya mengikuti warna teks. */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Productive Bean Academy"
      className={cn(
        "block aspect-[3200/699] w-44 bg-current [mask:url(/logo.svg)_center/contain_no-repeat]",
        className,
      )}
    />
  );
}
