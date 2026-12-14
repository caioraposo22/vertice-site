import Link from "next/link";
import { nav, footer } from "@/content/sections";
import { siteConfig } from "@/config/site";
import { whatsappLink, instagramLink, emailLink, cityLabel } from "@/lib/contact";

/** Placa de aço escovado inclinada (rodapé). */
function Plate({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`min-h-[150px] px-8 py-9 text-[#141416] shadow-[0_30px_50px_rgba(0,0,0,.6),inset_0_0_0_1px_rgba(255,255,255,.25),0_10px_28px_rgba(255,106,0,.25)] [background:linear-gradient(170deg,#E6E7EA_0%,#A9ACB1_45%,#6E7177_100%)] md:origin-bottom md:[transform:rotateX(24deg)] ${className}`}
    >
      {children}
    </div>
  );
}

export function Footer() {
  const wa = whatsappLink();
  const ig = instagramLink();
  const mail = emailLink();
  const city = cityLabel();
  const { location, contact } = siteConfig;
  const year = new Date().getFullYear();
  const mono = "font-mono text-[0.63rem] uppercase leading-[1.7] tracking-label text-[#2A2B2E]";
  const link = "text-[#141416] transition-colors hover:text-[#B84300]";

  return (
    <footer className="bg-[linear-gradient(180deg,#0B0B0B_0%,#141416_100%)] pb-16 pt-14 [perspective:1100px]">
      <div className="container grid gap-3.5 md:grid-cols-3">
        <Plate>
          <img
            src="/brand/vertice-horizontal-negativa.svg"
            alt="Vértice Projetos Visuais"
            width={220}
            height={46}
            className="h-[46px] w-auto [filter:invert(1)_grayscale(1)_contrast(1.2)]"
          />
          <p className={`mt-3.5 ${mono}`}>{footer.finalPhrase.replace(/^VÉRTICE — /, "")}</p>
        </Plate>

        <Plate className="flex flex-col justify-center">
          <nav aria-label="Links do rodapé" className="flex flex-wrap gap-x-6 gap-y-2.5 text-sm">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className={link}>
                {n.label}
              </Link>
            ))}
            {ig && (
              <a href={ig} target="_blank" rel="noopener noreferrer" className={link}>
                Instagram
              </a>
            )}
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className={link}>
                WhatsApp
              </a>
            )}
            {mail && (
              <a href={mail} className={link}>
                E-mail
              </a>
            )}
          </nav>
        </Plate>

        <Plate>
          {(location.street || city) && (
            <address className="not-italic">
              {location.street && <span className="block text-sm">{location.street}</span>}
              {city && <span className="block text-base font-medium">{city}</span>}
            </address>
          )}
          {location.serviceArea.length > 0 && <p className="mt-1 text-sm">Atendimento: {location.serviceArea.join(", ")}</p>}
          {contact.phoneDisplay && <p className="mt-1 text-sm">{contact.phoneDisplay}</p>}
          <p className={`mt-3 ${mono}`}>
            © {year} {siteConfig.legalName}
            <br />
            Todos os direitos reservados
          </p>
        </Plate>
      </div>
    </footer>
  );
}
