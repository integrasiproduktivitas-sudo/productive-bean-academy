import { Isi } from "@/components/isi";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { TanyaJawab } from "@/data/faq";

export function DaftarFaq({ daftar }: { daftar: TanyaJawab[] }) {
  return (
    <Accordion type="single" collapsible className="border-t border-espresso/25">
      {daftar.map((f) => (
        <AccordionItem key={f.tanya} value={f.tanya} className="border-espresso/25 last:border-b">
          <AccordionTrigger className="py-5 text-lg leading-snug font-bold [&>svg]:size-5 [&>svg]:text-espresso">
            {f.tanya}
          </AccordionTrigger>
          <AccordionContent className="max-w-[62ch] pb-6 text-[1.0625rem] leading-relaxed">
            <Isi>{f.jawab}</Isi>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
