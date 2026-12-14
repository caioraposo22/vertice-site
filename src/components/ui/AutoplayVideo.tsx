"use client";

import { useEffect, useRef, type VideoHTMLAttributes } from "react";

/**
 * Vídeo em loop, sem som, que inicia sozinho.
 * O React não grava o atributo "muted" no HTML do servidor, e sem ele o navegador
 * bloqueia o autoplay — por isso o som é desligado e o play é feito aqui.
 * Quem pede "reduzir movimento" no sistema vê o vídeo parado (com controles).
 */
export function AutoplayVideo(props: VideoHTMLAttributes<HTMLVideoElement>) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.controls = true;
      return;
    }
    v.play().catch(() => {
      v.controls = true;
    });
  }, []);
  return <video ref={ref} muted loop playsInline {...props} />;
}
