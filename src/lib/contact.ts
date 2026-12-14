import { siteConfig } from "@/config/site";

const { contact, location } = siteConfig;

/** Link do WhatsApp ou null quando não configurado (o botão não é exibido). */
export function whatsappLink(message: string = contact.whatsapp ? contact.whatsappMessage : ""): string | null {
  const digits = contact.whatsapp.replace(/\D/g, "");
  if (digits.length < 10) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${text}`;
}

export function instagramLink(): string | null {
  const user = contact.instagram.replace(/^@/, "").trim();
  return user ? `https://www.instagram.com/${user}/` : null;
}

export function emailLink(): string | null {
  return contact.email ? `mailto:${contact.email}` : null;
}

/** "Cidade — UF" ou "" */
export function cityLabel(): string {
  return [location.city, location.state].filter(Boolean).join(" — ");
}

/** Lista de pendências de configuração (exibida só em desenvolvimento). */
export function missingConfig(): string[] {
  const missing: string[] = [];
  if (!whatsappLink()) missing.push("WhatsApp");
  if (!contact.email) missing.push("E-mail");
  if (!contact.instagram) missing.push("Instagram");
  if (!location.city) missing.push("Cidade/UF");
  if (siteConfig.url.includes("seudominio")) missing.push("URL do site");
  return missing;
}
