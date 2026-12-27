import type { ComponentProps } from "react";
import { IkonWhatsApp } from "@/components/ikon";
import { Button } from "@/components/ui/button";
import { tautanWhatsApp } from "@/lib/whatsapp";

type Props = Pick<ComponentProps<typeof Button>, "variant" | "size" | "className"> & {
  /** Nama program yang disebut dalam pesan otomatis */
  program?: string;
  /** Pesan otomatisnya untuk mendaftar kelas gratis, bukan konsultasi */
  kelasGratis?: boolean;
  children?: React.ReactNode;
};

export function TombolWhatsApp({
  program,
  kelasGratis,
  size = "xl",
  children = "Konsultasi gratis",
  ...props
}: Props) {
  return (
    <Button asChild size={size} {...props}>
      <a href={tautanWhatsApp(program, kelasGratis)} target="_blank" rel="noopener noreferrer">
        <IkonWhatsApp />
        {children}
        <span className="sr-only">
          {program ? ` tentang ${program}` : ""} lewat WhatsApp (tab baru)
        </span>
      </a>
    </Button>
  );
}
