/**
 * Portfólio (Seção 04).
 *
 * ⚠️  TODOS os itens abaixo são DEMONSTRAÇÕES. Não representam clientes nem
 *     trabalhos realizados. Substitua por projetos reais da VÉRTICE:
 *     1. Coloque as fotos em /public/images/projetos/<nome-do-projeto>/
 *     2. Edite título, categoria, descrição e caminhos das imagens.
 *     3. Mude `demo` para false (o selo "Demonstração" deixa de aparecer).
 *
 *  `ratio` controla a proporção do card na galeria: "tall" | "wide" | "square".
 */

export const projectCategories = [
  "Letras caixa",
  "Fachadas",
  "Letreiros luminosos",
  "Impressão 3D",
  "Logotipos tridimensionais",
  "Displays e expositores",
  "Projetos personalizados",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  ratio: "tall" | "wide" | "square";
  images: { src: string; alt: string }[];
  demo: boolean;
};

const DEMO_NOTE = "Imagem ilustrativa de demonstração — será substituída por fotografias reais da VÉRTICE.";

export const projects: Project[] = [
  {
    id: "demo-fachada-academia",
    title: "Fachada academia",
    category: "Fachadas",
    description: `Exemplo de fachada em ACM escuro com letras caixa iluminadas e filete de LED. ${DEMO_NOTE}`,
    ratio: "wide",
    images: [{ src: "/images/projetos/fachadas/academia.jpg", alt: "Fachada de academia com letras caixa e LED verde — demonstração" }],
    demo: true,
  },
  {
    id: "demo-fachada-supermercado",
    title: "Fachada supermercado",
    category: "Fachadas",
    description: `Exemplo de fachada com revestimento em ACM, testeira laranja e letras caixa. ${DEMO_NOTE}`,
    ratio: "wide",
    images: [{ src: "/images/projetos/fachadas/supermercado.jpg", alt: "Fachada de supermercado com testeira em ACM — demonstração" }],
    demo: true,
  },
  {
    id: "demo-fachada-boutique",
    title: "Fachada boutique",
    category: "Letreiros luminosos",
    description: `Exemplo de fachada com letras iluminadas e iluminação de contorno. ${DEMO_NOTE}`,
    ratio: "wide",
    images: [{ src: "/images/projetos/fachadas/boutique.jpg", alt: "Fachada de boutique com letras iluminadas — demonstração" }],
    demo: true,
  },
  {
    id: "demo-fachada-moda-masculina",
    title: "Fachada moda masculina",
    category: "Fachadas",
    description: `Exemplo de fachada em ACM preto com letras caixa em aço e LED azul. ${DEMO_NOTE}`,
    ratio: "wide",
    images: [{ src: "/images/projetos/fachadas/moda-masculina.jpg", alt: "Fachada de loja masculina com LED azul — demonstração" }],
    demo: true,
  },
  {
    id: "demo-expositor",
    title: "Expositor de canecas",
    category: "Displays e expositores",
    description: `Exemplo de expositor sob medida em impressão 3D para canecas personalizadas. ${DEMO_NOTE}`,
    ratio: "wide",
    images: [{ src: "/images/projetos/expositor/expositor-canecas.jpg", alt: "Expositor de canecas personalizado — demonstração" }],
    demo: true,
  },
  {
    id: "demo-letras-volume",
    title: "Letras em volume",
    category: "Impressão 3D",
    description: `Exemplo de letras caixa fabricadas em impressão 3D. ${DEMO_NOTE}`,
    ratio: "wide",
    images: [{ src: "/images/servicos/letras-caixa.jpg", alt: "Impressoras 3D fabricando letras em volume — demonstração" }],
    demo: true,
  },
];
