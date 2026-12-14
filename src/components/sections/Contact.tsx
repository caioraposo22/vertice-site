import type { ReactNode } from "react";
import { Mail, MapPin, Clock } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon, InstagramIcon } from "@/components/ui/BrandIcons";
import { ContactForm } from "./ContactForm";
import { contactSection } from "@/content/sections";
import { siteConfig } from "@/config/site";
import { whatsappLink, instagramLink, emailLink, cityLabel } from "@/lib/contact";

export function Contact() {
  const wa = whatsappLink();
  const ig = instagramLink();
  const mail = emailLink();
  const city = cityLabel();
  const { location, hours, contact } = siteConfig;
  const address = [location.street, city].filter(Boolean).join(" · ");

  const items = [
    wa && { icon: <WhatsAppIcon className="h-4 w-4" />, label: "WhatsApp", value: contact.phoneDisplay || "Iniciar conversa", href: wa },
    mail && { icon: <Mail className="h-4 w-4" aria-hidden />, label: "E-mail", value: contact.email, href: mail },
    ig && { icon: <InstagramIcon className="h-4 w-4" />, label: "Instagram", value: `@${contact.instagram.replace(/^@/, "")}`, href: ig },
    address && { icon: <MapPin className="h-4 w-4" aria-hidden />, label: "Localização", value: address, href: location.mapsUrl || undefined },
  ].filter(Boolean) as { icon: ReactNode; label: string; value: string; href?: string }[];

  return (
    <section id="contato" aria-labelledby="contato-title" className="relative py-24 md:py-[120px]">
      <div className="container grid gap-14 lg:grid-cols-12 lg:gap-[72px]">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow">{contactSection.eyebrow}</p>
            <h2 id="contato-title" className="section-title mt-6">
              {contactSection.title}
            </h2>
            <p className="mt-5 max-w-[420px] leading-relaxed text-[#B5B5B5]">{contactSection.text}</p>
          </Reveal>

          {items.length > 0 && (
            <Reveal delay={120}>
              <ul className="mt-10 border-t border-[#2E2E33]">
                {items.map((it) => (
                  <li key={it.label} className="border-b border-[#2E2E33]">
                    {it.href ? (
                      <a
                        href={it.href}
                        target={it.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-4 py-[18px] transition-colors hover:text-brand"
                      >
                        <span className="flex items-center gap-3 font-mono text-[0.69rem] uppercase tracking-label text-[#9A9A9A]">
                          <span className="text-brand">{it.icon}</span>
                          {it.label}
                        </span>
                        <span className="text-right">{it.value}</span>
                      </a>
                    ) : (
                      <div className="flex items-center justify-between gap-4 py-[18px]">
                        <span className="flex items-center gap-3 font-mono text-[0.69rem] uppercase tracking-label text-[#9A9A9A]">
                          <span className="text-brand">{it.icon}</span>
                          {it.label}
                        </span>
                        <span className="text-right">{it.value}</span>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {hours.length > 0 && (
            <Reveal delay={200} className="mt-8 flex gap-4">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden />
              <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
                {hours.map((h) => (
                  <div key={h.days} className="contents">
                    <dt className="text-tech">{h.days}</dt>
                    <dd>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          )}
        </div>

        <Reveal delay={150} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
