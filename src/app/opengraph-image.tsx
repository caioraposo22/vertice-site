import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = "Vértice Projetos Visuais";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagem de compartilhamento (WhatsApp, LinkedIn, Facebook…) gerada no build. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0B0B0B", padding: 72, color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="120" height="60" viewBox="0 0 201.49 100.00">
            <path fill="#FFFFFF" fillRule="evenodd" d="M3.99 5.55 L0.00 0.00 L24.89 0.00 L35.20 0.00 L57.19 0.00 L61.17 5.55 L96.80 55.11 L109.66 72.99 L116.51 82.52 L113.26 87.05 L105.51 97.82 L103.94 100.00 L96.77 100.00 L90.24 100.00 L71.88 100.00 L68.21 94.89 L62.57 87.05 Z M28.87 5.55 L80.65 77.58 L87.46 87.05 L97.77 87.05 L85.81 70.41 L39.19 5.55 Z" />
            <path fill="#FF6A00" fillRule="evenodd" d="M132.43 5.55 L111.31 0.00 L136.42 0.00 L162.13 0.00 L175.83 0.00 L201.49 0.00 L197.50 5.55 L138.92 87.05 L134.41 93.32 L129.61 100.00 L129.07 100.00 L107.08 100.00 L103.94 100.00 L105.51 97.82 L113.26 87.05 L116.51 82.52 L121.58 75.46 L171.84 5.55 L158.14 5.55 L114.73 65.93 L101.88 48.05 Z" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: 10 }}>VÉRTICE</div>
            <div style={{ fontSize: 18, letterSpacing: 8, color: "#8A8A8A", marginTop: 6 }}>PROJETOS VISUAIS</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1, textTransform: "uppercase" }}>Sua marca merece ser vista.</div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#8A8A8A" }}>Letras caixa · Fachadas · Letreiros luminosos · Impressão 3D</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 96, height: 6, background: "#FF6A00" }} />
          <div style={{ fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "#8A8A8A" }}>{siteConfig.slogan}</div>
        </div>
      </div>
    ),
    size,
  );
}
