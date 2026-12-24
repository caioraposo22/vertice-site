/**
 * Símbolo V em "metal 3D" (SVG puro, sem imagens).
 * <MetalDefs /> fica uma vez na página: define o símbolo e os materiais.
 */

export const V_LEFT =
  "M3.99 5.55 L0 0 L57.19 0 L61.17 5.55 L96.8 55.11 L109.66 72.99 L116.51 82.52 L113.26 87.05 L105.51 97.82 L103.94 100 L71.88 100 L68.21 94.89 L62.57 87.05 Z M28.87 5.55 L80.65 77.58 L87.46 87.05 L97.77 87.05 L85.81 70.41 L39.19 5.55 Z";
export const V_RIGHT =
  "M132.43 5.55 L111.31 0 L201.49 0 L197.5 5.55 L138.92 87.05 L134.41 93.32 L129.61 100 L103.94 100 L105.51 97.82 L113.26 87.05 L116.51 82.52 L121.58 75.46 L171.84 5.55 L158.14 5.55 L114.73 65.93 L101.88 48.05 Z";

export function MetalDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden focusable="false">
      <defs>
        <path id="vL" d={V_LEFT} fillRule="evenodd" />
        <path id="vR" d={V_RIGHT} />
        <linearGradient id="steel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F4F5F7" />
          <stop offset=".38" stopColor="#9A9DA3" />
          <stop offset=".52" stopColor="#4A4D52" />
          <stop offset=".7" stopColor="#C9CCD1" />
          <stop offset="1" stopColor="#6B6E74" />
        </linearGradient>
        <linearGradient id="steelD" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5A5C61" />
          <stop offset=".45" stopColor="#1B1C1F" />
          <stop offset=".6" stopColor="#2E3034" />
          <stop offset="1" stopColor="#0E0E10" />
        </linearGradient>
        <linearGradient id="orangeM" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFB27A" />
          <stop offset=".4" stopColor="#FF6A00" />
          <stop offset=".75" stopColor="#B84300" />
          <stop offset="1" stopColor="#FF8A3D" />
        </linearGradient>
        <linearGradient id="gearG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2A2B2F" />
          <stop offset=".5" stopColor="#8E9196" />
          <stop offset="1" stopColor="#1A1B1E" />
        </linearGradient>
        <radialGradient id="halo" cx=".55" cy=".5" r=".5">
          <stop offset="0" stopColor="#FF6A00" stopOpacity=".28" />
          <stop offset="1" stopColor="#FF6A00" stopOpacity="0" />
        </radialGradient>
        <filter id="vglow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
      </defs>
    </svg>
  );
}

/** Visual do hero: engrenagens + V metálico com brilho laranja. */
export function HeroVisual({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 700 700" className={className} aria-hidden focusable="false">
      <circle cx="390" cy="350" r="300" fill="url(#halo)" />
      <g className="motion-safe:animate-[spin_120s_linear_infinite] [transform-box:fill-box] [transform-origin:center]">
        <circle cx="470" cy="190" r="150" fill="none" stroke="url(#gearG)" strokeWidth="44" strokeDasharray="22 14" />
      </g>
      <circle cx="470" cy="190" r="118" fill="none" stroke="#2A2B2F" strokeWidth="20" />
      <circle cx="470" cy="190" r="70" fill="none" stroke="url(#gearG)" strokeWidth="10" />
      <g className="motion-safe:animate-[spin_90s_linear_infinite_reverse] [transform-box:fill-box] [transform-origin:center]">
        <circle cx="230" cy="520" r="120" fill="none" stroke="url(#gearG)" strokeWidth="36" strokeDasharray="18 12" opacity=".8" />
      </g>
      <circle cx="230" cy="520" r="92" fill="none" stroke="#222326" strokeWidth="16" />
      <circle cx="390" cy="350" r="250" fill="none" stroke="#FF6A00" strokeOpacity=".35" />
      <circle cx="390" cy="350" r="275" fill="none" stroke="#FFFFFF" strokeOpacity=".08" strokeDasharray="2 8" />
      <g transform="translate(130 245) scale(2.6)">
        <g transform="translate(5 6)" fill="#050505"><use href="#vL" /><use href="#vR" /></g>
        <g transform="translate(3.4 4)" fill="#1C1D20"><use href="#vL" /><use href="#vR" /></g>
        <g transform="translate(1.7 2)" fill="#3A3C40"><use href="#vL" /><use href="#vR" /></g>
        <use href="#vR" fill="#FF6A00" filter="url(#vglow)" opacity=".9" />
        <use href="#vL" fill="url(#steel)" />
        <use href="#vR" fill="url(#orangeM)" />
        <use href="#vL" fill="none" stroke="#FFFFFF" strokeOpacity=".55" strokeWidth=".5" />
        <use href="#vR" fill="none" stroke="#FFD2AE" strokeOpacity=".7" strokeWidth=".5" />
      </g>
    </svg>
  );
}

/** Símbolo em aço escuro para a faixa laranja. */
export function DarkMetalV({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 420" className={className} aria-hidden focusable="false">
      <g transform="translate(40 90) scale(2.2)">
        <g transform="translate(6 8)" fill="#7A2E00" opacity=".5"><use href="#vL" /><use href="#vR" /></g>
        <g transform="translate(4 5)" fill="#111"><use href="#vL" /><use href="#vR" /></g>
        <g transform="translate(2 2.5)" fill="#2A2B2E"><use href="#vL" /><use href="#vR" /></g>
        <use href="#vL" fill="url(#steelD)" />
        <use href="#vR" fill="url(#steelD)" />
        <use href="#vL" fill="none" stroke="#FFB27A" strokeOpacity=".8" strokeWidth=".6" />
        <use href="#vR" fill="none" stroke="#FFB27A" strokeOpacity=".8" strokeWidth=".6" />
      </g>
    </svg>
  );
}
