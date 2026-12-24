/** Demonstrações da hero: etapas de cada peça (tempos em segundos) */
export type Step = { at: number; label: string; detail: string };
export type ModeId = "letra" | "vaso" | "medalha" | "chaveiro";
export type Mode = { id: ModeId; label: string; steps: Step[]; total: number };

export const MODES: Mode[] = [
  {
    id: "letra",
    label: "Letra caixa",
    total: 6.2,
    steps: [
      { at: 0.0, label: "Desenho técnico", detail: "Vetor da marca" },
      { at: 1.2, label: "Fundo", detail: "ACM" },
      { at: 2.1, label: "Lateral", detail: "Chapa dobrada" },
      { at: 3.1, label: "Iluminação", detail: "Módulos de LED" },
      { at: 4.1, label: "Frente", detail: "Acrílico" },
      { at: 5.0, label: "Ligado", detail: "Pronto para instalar" },
    ],
  },
  {
    id: "vaso",
    label: "Vaso 3D",
    total: 9.6,
    steps: [
      { at: 0.0, label: "Modelagem 3D", detail: "Peça desenhada" },
      { at: 1.1, label: "Fatiamento", detail: "Camadas finas" },
      { at: 2.0, label: "Impressão", detail: "Camada por camada" },
      { at: 8.2, label: "Pronto", detail: "Saindo da mesa" },
    ],
  },
  {
    id: "medalha",
    label: "Medalha",
    total: 9.2,
    steps: [
      { at: 0.0, label: "Arte da medalha", detail: "Logo do evento" },
      { at: 1.1, label: "Fatiamento", detail: "Camadas finas" },
      { at: 2.0, label: "Impressão", detail: "Várias cores" },
      { at: 6.6, label: "Acabamento", detail: "Fita" },
    ],
  },
  {
    id: "chaveiro",
    label: "Chaveiro",
    total: 8.6,
    steps: [
      { at: 0.0, label: "Arte do chaveiro", detail: "Logo do cliente" },
      { at: 1.1, label: "Fatiamento", detail: "Camadas finas" },
      { at: 2.0, label: "Impressão", detail: "Várias cores" },
      { at: 6.0, label: "Acabamento", detail: "Argola" },
    ],
  },
];

export const modeById = (id: ModeId) => MODES.find((m) => m.id === id)!;
