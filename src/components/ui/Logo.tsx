/**
 * Logotipo VÉRTICE Projetos Visuais — vetorizado (texto em curvas).
 * Arquivos-fonte: /public/brand/*.svg (versões completas: pasta vertice-logo).
 */
import Image from "next/image";

const ARM_LEFT = "M3.99 5.55 L0.00 0.00 L24.89 0.00 L35.20 0.00 L57.19 0.00 L61.17 5.55 L96.80 55.11 L109.66 72.99 L116.51 82.52 L113.26 87.05 L105.51 97.82 L103.94 100.00 L96.77 100.00 L90.24 100.00 L71.88 100.00 L68.21 94.89 L62.57 87.05 Z M28.87 5.55 L80.65 77.58 L87.46 87.05 L97.77 87.05 L85.81 70.41 L39.19 5.55 Z";
const ARM_RIGHT = "M132.43 5.55 L111.31 0.00 L136.42 0.00 L162.13 0.00 L175.83 0.00 L201.49 0.00 L197.50 5.55 L138.92 87.05 L134.41 93.32 L129.61 100.00 L129.07 100.00 L107.08 100.00 L103.94 100.00 L105.51 97.82 L113.26 87.05 L116.51 82.52 L121.58 75.46 L171.84 5.55 L158.14 5.55 L114.73 65.93 L101.88 48.05 Z";

type SymbolProps = { className?: string; mono?: boolean; title?: string };

/** Símbolo V. Braço esquerdo usa currentColor; o direito é laranja (ou currentColor se mono). */
export function VSymbol({ className, mono = false, title }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 201.49 100.00"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <path fill="currentColor" fillRule="evenodd" d={ARM_LEFT} />
      <path fill={mono ? "currentColor" : "#FF6A00"} fillRule="evenodd" d={ARM_RIGHT} />
    </svg>
  );
}

type LogoProps = { className?: string; size?: "sm" | "md" | "lg"; /** mantido por compatibilidade */ descriptor?: boolean };

const heights = { sm: 42, md: 52, lg: 64 };

/** Logotipo horizontal (símbolo + VÉRTICE + PROJETOS VISUAIS) para fundos escuros. */
export function Logo({ className = "", size = "md" }: LogoProps) {
  const h = heights[size];
  const ratio = 5.4926;
  return (
    <Image
      src="/brand/vertice-horizontal-negativa.svg"
      alt="Vértice Projetos Visuais"
      width={Math.round(h * ratio)}
      height={h}
      priority={size === "sm"}
      unoptimized
      className={className}
    />
  );
}
