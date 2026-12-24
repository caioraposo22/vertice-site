"use client";

import { useEffect, useRef, useState } from "react";
import { HeroVisual, V_LEFT, V_RIGHT } from "@/components/ui/MetalV";
import { MODES, modeById, type ModeId } from "./steps";

/**
 * Hero 3D com quatro demonstrações: letra caixa, vaso, medalha e chaveiro.
 * - O visitante escolhe nos botões e a peça começa a se formar na hora.
 * - Carrega o three.js só depois da página abrir; sem WebGL fica o V em SVG.
 * - "Reduzir movimento" ativo: mostra a peça pronta, sem animação.
 * - Pausa quando sai da tela ou a aba fica em segundo plano.
 */
export function HeroBuild({ className = "" }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const play = useRef<(m: ModeId) => void>(() => {});
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [mode, setMode] = useState<ModeId>("letra");
  const [step, setStep] = useState(-1);
  const [done, setDone] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const el = wrap.current, cv = canvas.current;
    if (!el || !cv) return;
    let alive = true, raf = 0, visible = true, t0 = 0, last = -1;
    let px = 0, py = 0, tpx = 0, tpy = 0;
    let cur = modeById("letra");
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
          tpx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
          tpy = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
        };
        if (!mobile && !reduced) window.addEventListener("pointermove", onMove, { passive: true });

        const begin = () => (t0 = reduced ? performance.now() - cur.total * 1000 - 1 : performance.now());
        begin();
        play.current = (m) => {
          cur = modeById(m);
          s.setMode(m);
          setMode(m);
          setDone(false);
          last = -1;
          begin();
          if (!raf) loop();
        };

        function loop() {
          raf = 0;
          if (!alive || !visible || document.hidden) return;
          const t = (performance.now() - t0) / 1000;
          px += (tpx - px) * 0.05;
          py += (tpy - py) * 0.05;
          s.render(reduced ? cur.total + 0.01 : t, px, py);
          let k = -1;
          cur.steps.forEach((st, i) => { if (t >= st.at) k = i; });
          if (k !== last) { last = k; setStep(k); }
          if (t > cur.total) setDone(true);
          if (reduced && t > cur.total) return; // um quadro parado basta
          raf = requestAnimationFrame(loop);
        }
        const onVis = () => { if (!document.hidden && !raf) loop(); };
        document.addEventListener("visibilitychange", onVis);
        setReady(true);
        loop();

        dispose = () => {
          s.dispose();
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

  const live = ready && !failed;
  const steps = modeById(mode).steps;

  return (
    <div className={`relative ${className}`}>
      {/* SVG enquanto carrega (ou se o aparelho não tiver WebGL) */}
      <HeroVisual className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${live ? "opacity-0" : "opacity-100"}`} />
      <div ref={wrap} className="absolute inset-0" aria-hidden>
        <canvas ref={canvas} className={`h-full w-full transition-opacity duration-700 ${live ? "opacity-100" : "opacity-0"}`} />
      </div>

      {live && (
        <>
          <div
            role="group"
            aria-label="Escolha uma demonstração"
            className="absolute inset-x-0 top-0 flex flex-wrap justify-center gap-1 px-2 md:left-[16%] md:right-[8%] md:top-[128px] md:justify-start md:gap-2 md:px-0"
          >
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                aria-pressed={mode === m.id}
                onClick={() => play.current(m.id)}
                className={`rounded-full border px-2.5 py-1.5 font-mono text-[0.56rem] uppercase tracking-[0.14em] md:tracking-label transition-colors md:px-3.5 md:text-[0.64rem] ${
                  mode === m.id
                    ? "border-brand bg-brand text-ink"
                    : "border-line2 bg-ink/60 text-[#C4C4C4] backdrop-blur hover:border-brand hover:text-white"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-2 flex flex-col items-center gap-3 px-4 md:bottom-16 md:items-start md:pl-[22%]">
            <ol className="flex flex-wrap justify-center gap-x-4 gap-y-1 font-mono text-[0.6rem] uppercase tracking-label md:flex-col md:gap-1.5" aria-live="polite">
              {steps.map((s, i) => (
                <li
                  key={mode + s.label}
                  className={`flex items-center gap-2 transition-colors duration-300 ${i === step ? "text-brand" : i < step ? "text-[#8A8A8A]" : "text-[#3A3A40]"} ${i === step ? "" : "max-md:hidden"}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${i <= step ? "bg-brand" : "bg-line2"}`} />
                  <span>{String(i + 1).padStart(2, "0")} {s.label}</span>
                  <span className="hidden text-[#6A6A6A] md:inline">· {s.detail}</span>
                </li>
              ))}
            </ol>
            <div className="flex items-center gap-4">
              <span className="font-mono text-[0.56rem] uppercase tracking-label text-[#5A5A60]">Animação ilustrativa</span>
              {done && !still && (
                <button
                  type="button"
                  onClick={() => play.current(mode)}
                  className="pointer-events-auto font-mono text-[0.62rem] uppercase tracking-label text-[#9A9A9A] underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:text-white"
                >
                  ↻ Ver de novo
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
