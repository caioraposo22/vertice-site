/**
 * Especialidades (Seção 03). Para trocar a foto, substitua o arquivo
 * em /public/images/servicos/ mantendo o nome, ou altere o caminho aqui.
 */

export type ProjectTypeId =
  | "letras-caixa"
  | "fachadas"
  | "luminosos"
  | "impressao-3d"
  | "displays"
  | "brindes"
  | "especiais";

/** Opções do campo "Tipo de projeto" do formulário */
export const projectTypes: { id: ProjectTypeId; label: string }[] = [
  { id: "letras-caixa", label: "Letras caixa" },
  { id: "fachadas", label: "Fachadas comerciais" },
  { id: "luminosos", label: "Letreiros luminosos" },
  { id: "impressao-3d", label: "Impressão 3D" },
  { id: "displays", label: "Displays e expositores" },
  { id: "brindes", label: "Brindes personalizados" },
  { id: "especiais", label: "Projetos especiais" },
];

export type Service = {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Tipo pré-selecionado no formulário ao pedir orçamento deste serviço */
  formType: ProjectTypeId;
  /** Etiqueta do card (materiais/técnica) */
  tag: string;
  /** Exibido no painel "Saiba mais" */
  details: { heading: string; items: string[] }[];
};

export const services: Service[] = [
  {
    id: "letras-caixa",
    number: "01",
    title: "Letras caixa e luminosos",
    tag: "ACM · Acrílico · LED",
    description:
      "Desenvolvimento e fabricação de letras caixa, logotipos tridimensionais, letreiros luminosos e soluções personalizadas para destacar marcas.",
    image: "/images/servicos/letras-caixa.jpg",
    imageAlt: "Impressoras 3D fabricando letras caixa em volume (imagem demonstrativa)",
    formType: "letras-caixa",
    details: [
      { heading: "Aplicações", items: ["Fachadas e testeiras", "Recepções e paredes institucionais", "Logotipos em relevo", "Letreiros luminosos internos e externos"] },
      { heading: "Possibilidades", items: ["Iluminação frontal, lateral ou backlight", "Acrílico, ACM, PVC e metais", "Acabamentos pintados, escovados ou espelhados", "Fixação com espaçadores ou faceada"] },
    ],
  },
  {
    id: "fachadas",
    number: "02",
    title: "Fachadas comerciais",
    tag: "ACM · Testeiras",
    description:
      "Projetos de fachadas modernas, comunicação externa, revestimentos, sinalização e identificação comercial.",
    image: "/images/servicos/fachadas.jpg",
    imageAlt: "Fachada comercial moderna com revestimento escuro e letreiro (imagem demonstrativa)",
    formType: "fachadas",
    details: [
      { heading: "Aplicações", items: ["Lojas, clínicas e escritórios", "Galpões e indústrias", "Franquias e redes", "Reforma de fachadas existentes"] },
      { heading: "Possibilidades", items: ["Revestimento em ACM", "Testeiras e painéis", "Integração com letras caixa e luminosos", "Sinalização externa e totens"] },
    ],
  },
  {
    id: "impressao-3d",
    number: "03",
    title: "Impressão 3D",
    tag: "FDM · Multicor",
    description:
      "Fabricação de peças personalizadas, logotipos tridimensionais, displays, componentes e projetos especiais utilizando tecnologia de impressão 3D.",
    image: "/images/servicos/impressao-3d.jpg",
    imageAlt: "Chaveiros personalizados impressos em 3D na mesa da impressora",
    formType: "impressao-3d",
    details: [
      { heading: "Aplicações", items: ["Logotipos tridimensionais", "Displays e peças promocionais", "Protótipos e componentes", "Maquetes e peças sob medida"] },
      { heading: "Possibilidades", items: ["Peças a partir do seu arquivo ou da sua logo", "Diferentes materiais e cores", "Acabamento e pintura", "Pequenas séries e peças únicas"] },
    ],
  },
  {
    id: "especiais",
    number: "04",
    title: "Projetos especiais",
    tag: "Sob medida",
    description:
      "Soluções personalizadas de comunicação visual, displays, expositores, sinalização e fabricação sob medida.",
    image: "/images/servicos/especiais.jpg",
    imageAlt: "Expositor de canecas personalizado em impressão 3D (imagem demonstrativa)",
    formType: "especiais",
    details: [
      { heading: "Aplicações", items: ["Displays e expositores", "Stands e PDV", "Sinalização interna", "Peças cenográficas"] },
      { heading: "Possibilidades", items: ["Combinação de materiais e processos", "Projeto desenvolvido do zero", "Fabricação sob medida", "Instalação, quando contratada"] },
    ],
  },
];
