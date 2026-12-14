/**
 * ─────────────────────────────────────────────────────────────
 *  CONFIGURAÇÃO CENTRAL DO SITE — VÉRTICE
 *  Altere aqui contatos, redes, endereço, cidade e horários.
 *
 *  Regra: campo vazio ("") = o item NÃO aparece no site.
 *  Nenhum botão fica sem função: se o WhatsApp estiver vazio,
 *  o botão flutuante e os links de WhatsApp somem.
 * ─────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  name: "VÉRTICE",
  legalName: "Vértice Projetos Visuais", // nome completo da empresa (rodapé, SEO, compartilhamento)
  slogan: "Transformando ideias em experiências visuais.",
  description:
    "Comunicação visual de alto padrão: letras caixa, letreiros luminosos, fachadas comerciais, impressão 3D e projetos especiais, do projeto à instalação.",

  /** URL final do site, sem barra no fim. Usada em SEO, sitemap e Open Graph. */
  url: "https://verticeprojetosvisuais.com.br",

  contact: {
    /** WhatsApp só com números, com DDI e DDD. Ex.: "5581999999999" */
    whatsapp: "5581999607812",
    /** Mensagem que já vem escrita ao abrir o WhatsApp */
    whatsappMessage: "Olá, VÉRTICE! Vim pelo site e quero falar sobre um projeto.",
    /** Telefone exibido (formato livre). Ex.: "(81) 99999-9999" */
    phoneDisplay: "(81) 99960-7812",
    email: "contato.verticecv@gmail.com",
    /** Usuário do Instagram sem @. Ex.: "verticecv" */
    instagram: "verticepv_",
  },

  location: {
    street: "", // Ex.: "Rua Exemplo, 123 — Bairro"
    city: "", // Ex.: "Recife"
    state: "", // Ex.: "PE"
    postalCode: "",
    /** Área de atendimento — aparece no rodapé e no SEO local. Ex.: ["Recife", "Região Metropolitana", "Pernambuco"] */
    serviceArea: [] as string[],
    /** Link do Google Maps (opcional) */
    mapsUrl: "",
  },

  /** Horários de atendimento. Deixe a lista vazia para ocultar. */
  hours: [] as { days: string; time: string }[],
  // Exemplo: [{ days: "Segunda a sexta", time: "8h às 18h" }, { days: "Sábado", time: "8h às 12h" }]

  /** Vídeo opcional do hero (MP4 em /public/videos). Se vazio, usa a imagem. */
  heroVideo: "",
};

export type SiteConfig = typeof siteConfig;
