import type { ProjectTypeId } from "@/content/services";

export const QUOTE_EVENT = "vertice:tipo-projeto";

/** Pré-seleciona o tipo de projeto no formulário e leva o usuário até ele. */
export function requestQuote(type?: ProjectTypeId) {
  if (type) window.dispatchEvent(new CustomEvent<ProjectTypeId>(QUOTE_EVENT, { detail: type }));
  const el = document.getElementById("contato");
  if (el) {
    el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    window.setTimeout(() => document.getElementById("campo-nome")?.focus({ preventScroll: true }), 700);
  }
}
