import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { whatsappLink } from "@/lib/contact";

/** Botão flutuante. Só aparece se o WhatsApp estiver preenchido em src/config/site.ts */
export function WhatsAppFloat() {
  const href = whatsappLink();
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a VÉRTICE no WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center bg-brand text-ink shadow-[0_10px_30px_rgba(255,106,0,.35)] transition-transform duration-300 chamfer hover:-translate-y-1 md:bottom-8 md:right-8"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
