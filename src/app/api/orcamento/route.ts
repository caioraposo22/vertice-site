/**
 * Recebe as solicitações de orçamento.
 *
 * Envia por UMA destas integrações, conforme as variáveis de ambiente
 * (veja .env.example e o README):
 *   A) Resend (e-mail)  → RESEND_API_KEY + CONTACT_TO_EMAIL + CONTACT_FROM_EMAIL
 *   B) Webhook genérico → FORM_WEBHOOK_URL (+ FORM_WEBHOOK_SECRET opcional)
 *
 * Sem nenhuma configurada, responde 503 e o site informa ao visitante que
 * o envio não está disponível — nunca finge que deu certo.
 */
import { NextResponse } from "next/server";
import {
  validateFields,
  validateFiles,
  projectTypeLabel,
  type QuoteFields,
  type QuoteResponse,
} from "@/lib/quote-form";
import { siteConfig } from "@/config/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function reply(body: QuoteResponse, status = 200) {
  return NextResponse.json(body, { status });
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return reply({ ok: false, code: "BAD_REQUEST", message: "Não foi possível ler o formulário. Verifique o tamanho dos anexos (máx. 4 MB)." }, 400);
  }

  // Campo-isca: robôs preenchem, pessoas não veem
  if (String(form.get("website") ?? "").trim()) return reply({ ok: true });

  const fields: QuoteFields = {
    nome: String(form.get("nome") ?? "").trim(),
    empresa: String(form.get("empresa") ?? "").trim(),
    telefone: String(form.get("telefone") ?? "").trim(),
    email: String(form.get("email") ?? "").trim(),
    tipo: String(form.get("tipo") ?? "").trim(),
    descricao: String(form.get("descricao") ?? "").trim(),
  };
  const files = form.getAll("arquivos").filter((f): f is File => f instanceof File && f.size > 0);

  const errors = validateFields(fields);
  const fileError = validateFiles(files);
  if (fileError) errors.arquivos = fileError;
  if (Object.keys(errors).length) {
    return reply({ ok: false, code: "VALIDATION", message: "Revise os campos destacados.", errors }, 422);
  }

  const attachments = await Promise.all(
    files.map(async (f) => ({
      filename: f.name.replace(/[^\w.\- ]+/g, "_").slice(0, 120),
      contentType: f.type || "application/octet-stream",
      content: Buffer.from(await f.arrayBuffer()).toString("base64"),
    })),
  );

  const tipo = projectTypeLabel(fields.tipo);
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  const webhook = process.env.FORM_WEBHOOK_URL;

  try {
    if (resendKey && to && from) {
      const rows: [string, string][] = [
        ["Nome", fields.nome],
        ["Empresa", fields.empresa || "—"],
        ["Telefone/WhatsApp", fields.telefone],
        ["E-mail", fields.email],
        ["Tipo de projeto", tipo],
      ];
      const html = `
        <div style="font-family:Arial,sans-serif;color:#0B0B0B">
          <h2 style="margin:0 0 16px">Nova solicitação de orçamento — ${esc(tipo)}</h2>
          <table cellpadding="6" style="border-collapse:collapse">${rows
            .map(([k, v]) => `<tr><td style="color:#8A8A8A">${k}</td><td><strong>${esc(v)}</strong></td></tr>`)
            .join("")}</table>
          <h3 style="margin:24px 0 8px">Descrição</h3>
          <p style="white-space:pre-wrap;line-height:1.5">${esc(fields.descricao)}</p>
          <p style="color:#8A8A8A;font-size:12px">Anexos: ${attachments.length} · Enviado pelo site ${esc(siteConfig.url)}</p>
        </div>`;
      const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nDescrição:\n${fields.descricao}`;

      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to: to.split(",").map((s) => s.trim()),
          reply_to: fields.email,
          subject: `Orçamento — ${tipo} — ${fields.nome}`,
          html,
          text,
          attachments: attachments.map((a) => ({ filename: a.filename, content: a.content })),
        }),
      });
      if (!res.ok) {
        console.error("[orcamento] Resend falhou:", res.status, await res.text().catch(() => ""));
        throw new Error("resend");
      }
      return reply({ ok: true });
    }

    if (webhook) {
      const res = await fetch(webhook, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(process.env.FORM_WEBHOOK_SECRET && { "x-webhook-secret": process.env.FORM_WEBHOOK_SECRET }),
        },
        body: JSON.stringify({
          ...fields,
          tipoLabel: tipo,
          origem: siteConfig.url,
          recebidoEm: new Date().toISOString(),
          anexos: attachments,
        }),
      });
      if (!res.ok) {
        console.error("[orcamento] Webhook falhou:", res.status);
        throw new Error("webhook");
      }
      return reply({ ok: true });
    }
  } catch {
    return reply(
      { ok: false, code: "SEND_FAILED", message: "Não conseguimos enviar sua solicitação agora. Tente novamente em alguns minutos." },
      502,
    );
  }

  console.warn("[orcamento] Nenhuma integração configurada. Veja .env.example.");
  return reply(
    {
      ok: false,
      code: "NOT_CONFIGURED",
      message: "O envio pelo formulário ainda não está ativo. Sua solicitação NÃO foi enviada.",
    },
    503,
  );
}
