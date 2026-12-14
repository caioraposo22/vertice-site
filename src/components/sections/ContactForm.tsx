"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Paperclip, X, LoaderCircle, CircleCheck, CircleAlert } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { projectTypes, type ProjectTypeId } from "@/content/services";
import {
  ACCEPT_ATTR,
  MAX_FILES,
  formatPhone,
  validateFields,
  validateFiles,
  type FieldErrors,
  type QuoteFields,
  type QuoteResponse,
} from "@/lib/quote-form";
import { QUOTE_EVENT } from "@/lib/quote";
import { whatsappLink, emailLink } from "@/lib/contact";

const empty: QuoteFields = { nome: "", empresa: "", telefone: "", email: "", tipo: "", descricao: "" };
type Status = "idle" | "sending" | "success" | "error";

const inputCls =
  "w-full border-0 border-b bg-transparent px-0 py-3 text-base text-white placeholder:text-white/30 transition-colors duration-300 focus:border-brand focus:outline-none focus:ring-0";

export function ContactForm() {
  const [values, setValues] = useState<QuoteFields>(empty);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof QuoteFields, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const uid = useId();

  // Pré-seleção do tipo vinda dos botões do site ou de ?tipo= na URL
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("tipo");
    if (fromUrl && projectTypes.some((t) => t.id === fromUrl)) setValues((v) => ({ ...v, tipo: fromUrl }));
    const onSelect = (e: Event) => {
      const id = (e as CustomEvent<ProjectTypeId>).detail;
      setValues((v) => ({ ...v, tipo: id }));
      setStatus((s) => (s === "success" ? "idle" : s));
    };
    window.addEventListener(QUOTE_EVENT, onSelect);
    return () => window.removeEventListener(QUOTE_EVENT, onSelect);
  }, []);

  const set = (k: keyof QuoteFields, v: string) => {
    const next = { ...values, [k]: k === "telefone" ? formatPhone(v) : v };
    setValues(next);
    if (touched[k]) setErrors((e) => ({ ...validateFields(next), arquivos: e.arquivos }));
  };
  const blur = (k: keyof QuoteFields) => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors((e) => ({ ...e, [k]: validateFields(values)[k] }));
  };

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const next = [...files, ...Array.from(list)].slice(0, MAX_FILES + 1);
    setFiles(next);
    setErrors((e) => ({ ...e, arquivos: validateFiles(next) }));
    if (fileInput.current) fileInput.current.value = "";
  };
  const removeFile = (i: number) => {
    const next = files.filter((_, j) => j !== i);
    setFiles(next);
    setErrors((e) => ({ ...e, arquivos: validateFiles(next) }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fieldErrors: FieldErrors = { ...validateFields(values), arquivos: validateFiles(files) };
    Object.keys(fieldErrors).forEach((k) => fieldErrors[k as keyof FieldErrors] === undefined && delete fieldErrors[k as keyof FieldErrors]);
    setErrors(fieldErrors);
    setTouched({ nome: true, empresa: true, telefone: true, email: true, tipo: true, descricao: true });
    const first = Object.keys(fieldErrors)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    setServerMsg("");
    const data = new FormData(e.currentTarget);
    data.delete("arquivos");
    files.forEach((f) => data.append("arquivos", f, f.name));

    try {
      const res = await fetch("/api/orcamento", { method: "POST", body: data });
      const json = (await res.json().catch(() => null)) as QuoteResponse | null;
      if (res.ok && json?.ok) {
        setStatus("success");
        setValues(empty);
        setFiles([]);
        setTouched({});
        return;
      }
      if (json && !json.ok && json.errors) setErrors(json.errors);
      setServerMsg(json && !json.ok ? json.message : "Não foi possível enviar agora. Tente novamente em instantes.");
      setStatus("error");
    } catch {
      setServerMsg("Falha de conexão. Verifique sua internet e tente novamente.");
      setStatus("error");
    }
  }

  const wa = whatsappLink();
  const mail = emailLink();

  if (status === "success") {
    return (
      <div role="status" className="flex min-h-[420px] flex-col items-start justify-center border border-[#2E2E33] bg-[#0F0F10] p-8 md:p-12">
        <CircleCheck className="h-10 w-10 text-brand" aria-hidden strokeWidth={1.5} />
        <h3 className="mt-6 font-display text-4xl">Solicitação enviada.</h3>
        <p className="mt-4 max-w-md leading-relaxed text-tech">
          Recebemos as informações do seu projeto. Nossa equipe vai analisar e retornar pelo contato informado.
        </p>
        <Button variant="outline" className="mt-10" onClick={() => setStatus("idle")}>
          Enviar outra solicitação
        </Button>
      </div>
    );
  }

  const err = (k: keyof FieldErrors) => (errors[k] && (touched[k as keyof QuoteFields] || k === "arquivos") ? errors[k] : undefined);
  const fid = (k: keyof QuoteFields) => (k === "nome" ? "campo-nome" : `${uid}-${k}`);
  const field = (k: keyof QuoteFields) => ({
    id: fid(k),
    name: k,
    value: values[k],
    "aria-invalid": err(k) ? true : undefined,
    "aria-describedby": err(k) ? `${uid}-${k}-erro` : undefined,
    onBlur: () => blur(k),
  });
  const Label = ({ k, children, optional }: { k: keyof QuoteFields; children: string; optional?: boolean }) => (
    <label htmlFor={fid(k)} className="font-mono text-[0.69rem] uppercase tracking-label text-[#9A9A9A]">
      {children} {optional ? <span className="normal-case tracking-normal text-white/40">(opcional)</span> : <span className="text-brand" aria-hidden>*</span>}
    </label>
  );
  const Err = ({ k }: { k: keyof FieldErrors }) =>
    err(k) ? (
      <p id={`${uid}-${k}-erro`} className="mt-2 flex items-center gap-1.5 text-sm text-[#FF9A5C]">
        <CircleAlert className="h-4 w-4 shrink-0" aria-hidden />
        {err(k)}
      </p>
    ) : null;
  const border = (k: keyof QuoteFields) => (err(k) ? "border-[#FF9A5C]" : "border-line2");

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative border border-[#2E2E33] bg-[#0F0F10] p-6 md:p-10" aria-describedby={`${uid}-obrig`}>
      <p id={`${uid}-obrig`} className="mb-8 text-xs text-tech">
        Campos com <span className="text-brand">*</span> são obrigatórios.
      </p>

      {/* Campo-isca anti-spam: fica invisível para pessoas */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          Site
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-x-8 gap-y-7 md:grid-cols-2">
        <div>
          <Label k="nome">Nome</Label>
          <input {...field("nome")} autoComplete="name" required className={`${inputCls} ${border("nome")}`} onChange={(e) => set("nome", e.target.value)} />
          <Err k="nome" />
        </div>
        <div>
          <Label k="empresa" optional>Empresa</Label>
          <input {...field("empresa")} autoComplete="organization" className={`${inputCls} ${border("empresa")}`} onChange={(e) => set("empresa", e.target.value)} />
          <Err k="empresa" />
        </div>
        <div>
          <Label k="telefone">Telefone / WhatsApp</Label>
          <input {...field("telefone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="(00) 00000-0000" required className={`${inputCls} ${border("telefone")}`} onChange={(e) => set("telefone", e.target.value)} />
          <Err k="telefone" />
        </div>
        <div>
          <Label k="email">E-mail</Label>
          <input {...field("email")} type="email" inputMode="email" autoComplete="email" required className={`${inputCls} ${border("email")}`} onChange={(e) => set("email", e.target.value)} />
          <Err k="email" />
        </div>
        <div className="md:col-span-2">
          <Label k="tipo">Tipo de projeto</Label>
          <select {...field("tipo")} required className={`${inputCls} ${border("tipo")} cursor-pointer bg-ink [&>option]:bg-ink`} onChange={(e) => set("tipo", e.target.value)}>
            <option value="" disabled>
              Selecione…
            </option>
            {projectTypes.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>
          <Err k="tipo" />
        </div>
        <div className="md:col-span-2">
          <Label k="descricao">Descrição do projeto</Label>
          <textarea
            {...field("descricao")}
            rows={5}
            required
            maxLength={4000}
            placeholder="Conte o que você precisa: local, medidas aproximadas, materiais, prazo…"
            className={`${inputCls} ${border("descricao")} resize-y`}
            onChange={(e) => set("descricao", e.target.value)}
          />
          <Err k="descricao" />
        </div>

        {/* Anexos */}
        <div className="md:col-span-2">
          <span className="font-mono text-[0.69rem] uppercase tracking-label text-[#9A9A9A]">
            Imagens ou referências <span className="normal-case tracking-normal text-white/40">(opcional · até {MAX_FILES} arquivos, 4 MB no total)</span>
          </span>
          <label
            htmlFor={`${uid}-arquivos`}
            className="mt-3 flex min-h-[54px] cursor-pointer items-center gap-3 border border-dashed border-[#4A4A50] px-4 py-3 text-sm text-[#9A9A9A] transition-colors hover:border-brand hover:text-white focus-within:border-brand"
          >
            <Paperclip className="h-4 w-4 text-brand" aria-hidden />
            Anexar fotos do local, logotipo ou referências (JPG, PNG, WebP, HEIC, PDF)
            <input
              ref={fileInput}
              id={`${uid}-arquivos`}
              name="arquivos"
              type="file"
              multiple
              accept={ACCEPT_ATTR}
              className="sr-only"
              aria-describedby={errors.arquivos ? `${uid}-arquivos-erro` : undefined}
              onChange={(e) => addFiles(e.target.files)}
            />
          </label>
          {files.length > 0 && (
            <ul className="mt-3 space-y-2">
              {files.map((f, i) => (
                <li key={f.name + i} className="flex items-center justify-between gap-3 bg-ink-700 px-3 py-2 text-sm">
                  <span className="truncate">{f.name}</span>
                  <span className="flex shrink-0 items-center gap-3 text-xs text-tech">
                    {(f.size / 1024 / 1024).toFixed(1)} MB
                    <button type="button" onClick={() => removeFile(i)} aria-label={`Remover ${f.name}`} className="flex h-8 w-8 items-center justify-center hover:text-brand">
                      <X className="h-4 w-4" aria-hidden />
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          )}
          <Err k="arquivos" />
        </div>
      </div>

      {status === "error" && (
        <div role="alert" className="mt-8 border-l-2 border-brand bg-brand/10 p-4 text-sm leading-relaxed">
          <p>{serverMsg}</p>
          {(wa || mail) && (
            <p className="mt-2 text-tech">
              Se preferir, fale com a gente{" "}
              {wa && (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="text-white underline underline-offset-4 hover:text-brand">
                  pelo WhatsApp
                </a>
              )}
              {wa && mail && " ou "}
              {mail && (
                <a href={mail} className="text-white underline underline-offset-4 hover:text-brand">
                  por e-mail
                </a>
              )}
              .
            </p>
          )}
        </div>
      )}

      <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-relaxed text-white/45">
          Usamos seus dados apenas para responder a esta solicitação.
        </p>
        <Button type="submit" disabled={status === "sending"} arrow={status !== "sending"} aria-live="polite">
          {status === "sending" ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden />
              Enviando…
            </>
          ) : (
            "Enviar solicitação"
          )}
        </Button>
      </div>
    </form>
  );
}
