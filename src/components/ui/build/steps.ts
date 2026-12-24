/** Etapas da montagem da letra caixa na hero (segundos) */
export type Step = { at: number; label: string; detail: string };

export const STEPS: Step[] = [
  { at: 0.0, label: "Desenho técnico", detail: "Vetor da marca" },
  { at: 1.2, label: "Fundo", detail: "ACM" },
  { at: 2.1, label: "Lateral", detail: "Chapa dobrada" },
  { at: 3.1, label: "Iluminação", detail: "Módulos de LED" },
  { at: 4.1, label: "Frente", detail: "Acrílico" },
  { at: 5.0, label: "Ligado", detail: "Pronto para instalar" },
];
export const TOTAL = 6.2;
