/** Regras do formulário de orçamento — usadas no navegador e no servidor. */
import { projectTypes } from "@/content/services";

export const MAX_FILES = 5;
/** Limite total dos anexos. A Vercel aceita até ~4,5 MB por requisição. */
export const MAX_TOTAL_BYTES = 4 * 1024 * 1024;
export const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/heic", "image/heif", "application/pdf"];
export const ACCEPT_ATTR = ".jpg,.jpeg,.png,.webp,.gif,.heic,.heif,.pdf";

export type QuoteFields = {
  nome: string;
  empresa: string;
  telefone: string;
  email: string;
  tipo: string;
  descricao: string;
};

export type FieldErrors = Partial<Record<keyof QuoteFields | "arquivos", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateFields(f: QuoteFields): FieldErrors {
  const e: FieldErrors = {};
  if (f.nome.trim().length < 2) e.nome = "Informe seu nome.";
  const digits = f.telefone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) e.telefone = "Informe um telefone/WhatsApp com DDD.";
  if (!EMAIL_RE.test(f.email.trim())) e.email = "Informe um e-mail válido.";
  if (!projectTypes.some((t) => t.id === f.tipo)) e.tipo = "Selecione o tipo de projeto.";
  if (f.descricao.trim().length < 15) e.descricao = "Descreva o projeto (mínimo de 15 caracteres).";
  if (f.descricao.length > 4000) e.descricao = "A descrição pode ter no máximo 4000 caracteres.";
  if (f.empresa.length > 120) e.empresa = "Nome da empresa muito longo.";
  return e;
}

export function validateFiles(files: { size: number; type: string; name: string }[]): string | undefined {
  if (files.length > MAX_FILES) return `Envie no máximo ${MAX_FILES} arquivos.`;
  const total = files.reduce((s, f) => s + f.size, 0);
  if (total > MAX_TOTAL_BYTES) return "Os anexos somam mais de 4 MB. Reduza as imagens ou envie menos arquivos.";
  const bad = files.find((f) => f.type && !ACCEPTED_TYPES.includes(f.type));
  if (bad) return `Formato não aceito: ${bad.name}. Use JPG, PNG, WebP, HEIC ou PDF.`;
  return undefined;
}

export function projectTypeLabel(id: string): string {
  return projectTypes.find((t) => t.id === id)?.label ?? id;
}

export function formatPhone(v: string): string {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export type QuoteResponse =
  | { ok: true }
  | { ok: false; code: "NOT_CONFIGURED" | "VALIDATION" | "SEND_FAILED" | "BAD_REQUEST"; message: string; errors?: FieldErrors };
