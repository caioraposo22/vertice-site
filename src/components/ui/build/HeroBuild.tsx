"use client";

import { useEffect, useRef, useState } from "react";
import { HeroVisual, V_LEFT, V_RIGHT } from "@/components/ui/MetalV";
import { STEPS, TOTAL } from "./steps";

/**
 * Hero 3D: a letra caixa do V da Vértice se montando em camadas.
 * - Carrega o three.js só depois da página abrir.
 * - Sem WebGL: fica o V metálico em SVG.
 * - "Reduzir movimento" ativo: mostra a peça já montada, sem animação.
 * - Pausa quando sai da tela ou a aba fica em segundo plano.
 */
export function HeroBuild({ className = "" }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const restart = useRef<() => void>(() => {});
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [step, setStep] = useState(-1);
  const [done, setDone] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const el = wrap.current, cv = canvas.current;
    if (!el || !cv) return;
    let alive = true, raf = 0, visible = true, t0 = 0, last = -1;
    let px = 0, py = 0, tpx = 0, tpy = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    setStill(reduced);
    let dispose = () => {};

    import("./scene")
      .then(({ createScene }) => {
        if (!alive) return;
        let s: ReturnType<typeof createScene>;
        try {
          s = createScene(cv, { left: V_LEFT, right: V_RIGHT }, mobile);
        } catch {
          setFailed(true);
          return;
        }
        dispose = s.dispose;
        const size = () => s.resize(el.clientWidth, el.clientHeight);
        size();
        const ro = new ResizeObserver(size);
        ro.observe(el);

        const io = new IntersectionObserver(([e]) => {
          visible = e.isIntersecting;
          if (visible && !raf) loop();
        });
        io.observe(el);

        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          tpx = ((e.clientX - r.left) / r.width - 0.5) * 2;
          tpy = ((e.clientY - r.top) / r.height - 0.5) * 2;
        };
        if (!mobile && !reduced) window.addEventListener("pointermove", onMove, { passive: true });

        const start = performance.now();
        t0 = reduced ? start - TOTAL * 1000 - 1 : start;
        restart.current = () => {
          t0 = performance.now();
          last = -1;
          setDone(false);
          if (!raf) loop();
        };

        function loop() {
          raf = 0;
          if (!alive || !visible || document.hidden) return;
          const t = (performance.now() - t0) / 1000;
          px += (tpx - px) * 0.05;
          py += (tpy - py) * 0.05;
          s.render(reduced ? TOTAL : t, px, py);
          let k = -1;
          STEPS.forEach((st, i) => { if (t >= st.at) k = i; });
          if (k !== last) { last = k; setStep(k); }
          if (t > TOTAL) setDone(true);
          if (reduced && t > TOTAL) return; // um quadro estático basta
          raf = requestAnimationFrame(loop);
        }
        const onVis = () => { if (!document.hidden && !raf) loop(); };
        document.addEventListener("visibilitychange", onVis);
        setReady(true);
        loop();

        const prev = dispose;
        dispose = () => {
          prev();
          ro.disconnect();
          io.disconnect();
          window.removeEventListener("pointermove", onMove);
          document.removeEventListener("visibilitychange", onVis);
        };
      })
      .catch(() => setFailed(true));

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      dispose();
    };
  }, []);

  return (
    <div className={`relative ${className}`}>
      {/* SVG enquanto carrega (ou se o aparelho não tiver WebGL) */}
      <HeroVisual
        className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${ready && !failed ? "opacity-0" : "opacity-100"}`}
      />
      <div ref={wrap} className="absolute inset-0" aria-hidden>
        <canvas ref={canvas} className={`h-full w-full transition-opacity duration-700 ${ready && !failed ? "opacity-100" : "opacity-0"}`} />
      </div>

      {ready && !failed && (
        <div className="pointer-events-none absolute inset-x-0 bottom-2 flex flex-col items-center gap-3 px-4 md:bottom-16 md:items-start md:pl-[22%]">
          <ol className="flex flex-wrap justify-center gap-x-4 gap-y-1 font-mono text-[0.6rem] uppercase tracking-label md:flex-col md:gap-1.5">
            {STEPS.map((s, i) => (
              <li
                key={s.label}
                className={`flex items-center gap-2 transition-colors duration-300 ${i === step ? "text-brand" : i < step ? "text-[#8A8A8A]" : "text-[#3A3A40]"} ${i === step ? "" : "max-md:hidden"}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${i <= step ? "bg-brand" : "bg-line2"}`} />
                <span>{String(i + 1).padStart(2, "0")} {s.label}</span>
                <span className="hidden text-[#6A6A6A] md:inline">· {s.detail}</span>
              </li>
            ))}
          </ol>
          {done && !still && (
            <button
              type="button"
              onClick={() => restart.current()}
              className="pointer-events-auto font-mono text-[0.62rem] uppercase tracking-label text-[#9A9A9A] underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:text-white"
            >
              ↻ Montar de novo
            </button>
          )}
        </div>
      )}
    </div>
  );
}
