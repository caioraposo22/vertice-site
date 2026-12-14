/** Textos das seções. Edite aqui sem mexer nos componentes. */

export const nav = [
  { label: "Soluções", href: "#solucoes" },
  { label: "Projetos", href: "#projetos" },
  { label: "Brindes", href: "#brindes" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

export const hero = {
  eyebrow: "Comunicação visual / Fabricação digital",
  title: "Sua marca merece ser vista.",
  text: "Transformamos ideias em projetos de comunicação visual, unindo tecnologia, design e fabricação especializada.",
  primaryCta: { label: "Conheça nossas soluções", href: "#solucoes" },
  secondaryCta: { label: "Ver projetos", href: "#projetos" },
  /** Destaques abaixo do título (sem números inventados) */
  highlights: [
    { title: "Do projeto à instalação", label: "Processo completo" },
    { title: "Impressão 3D", label: "Produção própria" },
    { title: "Sob medida", label: "Cada projeto é único" },
  ],
  image: "/images/hero/fachada-noturna.jpg",
  imageAlt: "Fachada à noite com letras caixa iluminadas e LED laranja (imagem demonstrativa)",
};

export const specialties = {
  eyebrow: "Nossas especialidades",
  title: "Tecnologia, design e fabricação.",
  text: "Do conceito à peça instalada, cada etapa sob o mesmo padrão de precisão.",
  sideNote: ["Projeto integrado", "Fabricação própria", "Acabamento premium"],
};

export const engineering = {
  eyebrow: "Engenharia de projetos especiais",
  title: "Do desenho técnico à peça pronta.",
  text: "Cada projeto especial nasce no desenho: medidas, materiais e montagem definidos antes da fabricação.",
  sideNote: ["Medidas em mm", "Desenhos ilustrativos"],
};

export const portfolio = {
  eyebrow: "Projetos em destaque",
  title: "Ideias que ganham forma.",
  note: "Galeria em montagem: as imagens são demonstrações ilustrativas e serão substituídas por fotografias de projetos reais.",
};

export const brindes = {
  eyebrow: "Brindes personalizados",
  title: "Brindes que levam sua marca.",
  text: "Chaveiros, medalhas e peças com a sua logo, fabricados em impressão 3D com cores e relevo — para eventos, empresas, igrejas e ações promocionais.",
  items: ["Chaveiros", "Medalhas", "Multicor", "Relevo", "Lotes sob medida"],
  cta: "Orçar brindes",
  /** Troque o vídeo em /public/videos/ (MP4 curto, sem áudio) */
  video: "/videos/brindes.mp4",
  poster: "/images/brindes-poster.jpg",
  videoLabel: "Chaveiros personalizados sendo produzidos em impressão 3D",
  caption: "Produção Vértice · impressão 3D bicolor",
};

export const differentials = {
  eyebrow: "Nosso diferencial",
  title: "Mais que comunicação visual. Soluções que transformam.",
  text: "Unimos projeto, tecnologia e fabricação para entregar peças com precisão, acabamento e durabilidade — pensadas para valorizar a sua marca.",
  sideNote: ["Da ideia", "à instalação"],
  items: [
    { icon: "cpu", title: "Tecnologia e inovação", text: "Processos digitais de projeto e fabricação, incluindo impressão 3D." },
    { icon: "factory", title: "Fabricação personalizada", text: "Cada peça produzida sob medida para a identidade da sua marca." },
    { icon: "gem", title: "Acabamento profissional", text: "Materiais certos para cada uso e atenção a cada detalhe." },
    { icon: "ruler", title: "Soluções sob medida", text: "Do conceito à instalação, a solução certa para o seu espaço." },
  ],
};

export const process = {
  eyebrow: "Processo · Da ideia à instalação",
  title: "Da ideia à instalação.",
  steps: [
    { n: "01", title: "Conceito", text: "Entendemos a necessidade e o objetivo do cliente." },
    { n: "02", title: "Projeto", text: "Desenvolvemos a solução visual e definimos materiais e acabamentos." },
    { n: "03", title: "Fabricação", text: "Transformamos o projeto em um produto físico utilizando tecnologia e processos de fabricação." },
    { n: "04", title: "Entrega", text: "Finalizamos a solução e, quando contratada, realizamos a instalação." },
  ],
};

export const callToAction = {
  eyebrow: "Vamos construir juntos",
  title: "Seu próximo projeto começa aqui.",
  text: "Conte sua ideia, mande fotos do local ou a sua logo. Nossa equipe transforma em uma solução visual personalizada.",
  note: "Atendimento por WhatsApp e e-mail",
  cta: { label: "Solicitar meu orçamento", href: "#contato" },
};

export const contactSection = {
  eyebrow: "Contato e orçamento",
  title: "Conte sua ideia.",
  text: "Quanto mais detalhes, mais rápido o orçamento. Fotos do local, medidas e referências ajudam.",
};

export const footer = {
  about:
    "Comunicação visual com padrão industrial: letras caixa, letreiros luminosos, fachadas, impressão 3D e projetos especiais.",
  finalPhrase: "VÉRTICE — Transformando ideias em experiências visuais.",
};
