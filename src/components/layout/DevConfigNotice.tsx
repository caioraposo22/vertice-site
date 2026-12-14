import { missingConfig } from "@/lib/contact";

/** Aviso exibido SOMENTE em desenvolvimento (npm run dev) com o que falta configurar. */
export function DevConfigNotice() {
  if (process.env.NODE_ENV !== "development") return null;
  const missing = missingConfig();
  if (!missing.length) return null;
  return (
    <div role="note" className="fixed bottom-5 left-5 z-[60] max-w-xs border border-brand/60 bg-ink/95 p-4 text-xs leading-relaxed text-white shadow-xl">
      <p className="font-semibold uppercase tracking-[0.14em] text-brand">Configuração pendente</p>
      <p className="mt-2 text-tech">
        Preencha em <code className="text-white">src/config/site.ts</code>: {missing.join(", ")}. Itens vazios ficam ocultos no site.
      </p>
      <p className="mt-2 text-white/40">Este aviso não aparece no site publicado.</p>
    </div>
  );
}
