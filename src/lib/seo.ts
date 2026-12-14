import { siteConfig } from "@/config/site";
import { services } from "@/content/services";
import { whatsappLink, instagramLink } from "@/lib/contact";

export const keywords = [
  "comunicação visual",
  "letras caixa",
  "letras luminosas",
  "letreiro luminoso",
  "fachadas comerciais",
  "fachada em ACM",
  "impressão 3D",
  "letreiros personalizados",
  "logotipo tridimensional",
  "logo 3D",
  "displays personalizados",
  "expositores",
  "brindes personalizados",
  "chaveiros personalizados",
];

/** Adiciona a cidade às palavras-chave quando configurada (SEO local). */
export function localKeywords(): string[] {
  const { city, state } = siteConfig.location;
  if (!city) return keywords;
  const local = ["comunicação visual", "letras caixa", "fachadas comerciais", "impressão 3D"].map((k) => `${k} em ${city}`);
  return [...keywords, ...local, ...(state ? [`comunicação visual ${state}`] : [])];
}

/**
 * Dados estruturados (schema.org) para o Google.
 * Só inclui o que estiver preenchido em src/config/site.ts — nada é inventado.
 */
export function jsonLd() {
  const { location, contact, hours, url, name, description } = siteConfig;
  const sameAs = [instagramLink()].filter(Boolean);
  const hasAddress = Boolean(location.street || location.city);

  const business: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${url}/#empresa`,
    name: siteConfig.legalName,
    alternateName: name,
    description,
    url,
    image: `${url}/opengraph-image`,
    logo: `${url}/icon.svg`,
    slogan: siteConfig.slogan,
    knowsAbout: keywords,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Soluções de comunicação visual",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.description },
      })),
    },
  };
  if (contact.email) business.email = contact.email;
  const wa = whatsappLink("");
  if (contact.whatsapp && wa) business.telephone = `+${contact.whatsapp.replace(/\D/g, "")}`;
  if (sameAs.length) business.sameAs = sameAs;
  if (hasAddress) {
    business.address = {
      "@type": "PostalAddress",
      ...(location.street && { streetAddress: location.street }),
      ...(location.city && { addressLocality: location.city }),
      ...(location.state && { addressRegion: location.state }),
      ...(location.postalCode && { postalCode: location.postalCode }),
      addressCountry: "BR",
    };
  }
  if (location.serviceArea.length) {
    business.areaServed = location.serviceArea.map((a) => ({ "@type": "Place", name: a }));
  }
  if (hours.length) {
    business.openingHours = hours.map((h) => `${h.days} ${h.time}`);
  }

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${url}/#site`,
    url,
    name: siteConfig.legalName,
    inLanguage: "pt-BR",
    publisher: { "@id": `${url}/#empresa` },
  };

  return [business, website];
}
