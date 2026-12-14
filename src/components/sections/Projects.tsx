"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Dialog } from "@/components/ui/Dialog";
import { Button } from "@/components/ui/Button";
import { projects, projectCategories, type Project } from "@/content/projects";
import { portfolio } from "@/content/sections";
import { requestQuote } from "@/lib/quote";


export function Projects() {
  const [filter, setFilter] = useState<string>("Todos");
  const [open, setOpen] = useState<Project | null>(null);
  const [index, setIndex] = useState(0);

  const usedCategories = useMemo(
    () => projectCategories.filter((c) => projects.some((p) => p.category === c)),
    [],
  );
  const list = filter === "Todos" ? projects : projects.filter((p) => p.category === filter);
  const hasDemo = projects.some((p) => p.demo);

  const show = (p: Project) => {
    setIndex(0);
    setOpen(p);
  };
  const step = useCallback(
    (dir: 1 | -1) => {
      if (!open) return;
      setIndex((i) => (i + dir + open.images.length) % open.images.length);
    },
    [open],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  return (
    <section id="projetos" aria-labelledby="projetos-title" className="relative border-b border-line bg-[#0F0F10] py-24 md:py-[120px]">
      <div className="container">
        <SectionHeading id="projetos-title" eyebrow={portfolio.eyebrow} title={portfolio.title} aside={hasDemo ? portfolio.note : undefined} />

        {/* Filtros */}
        <Reveal className="mt-10">
          <div role="group" aria-label="Filtrar projetos por categoria" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0">
            {["Todos", ...usedCategories].map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={filter === c}
                onClick={() => setFilter(c)}
                className={`pill !min-h-[44px] shrink-0 cursor-pointer transition-colors duration-300 ${
                  filter === c ? "!border-brand bg-brand !text-ink" : "hover:!border-white/60 hover:!text-white"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Galeria em alvenaria */}
        <ul className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-2">
          {list.map((p, i) => (
            <Reveal as="li" key={p.id} delay={(i % 2) * 100}>
              <button
                type="button"
                onClick={() => show(p)}
                aria-haspopup="dialog"
                className="group relative block h-full w-full overflow-hidden text-left"
              >
                <div className="relative aspect-[16/10]">
                  <Media
                    src={p.images[0].src}
                    alt={p.images[0].alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-[transform,filter] duration-700 ease-out group-hover:scale-[1.05] group-hover:brightness-110"
                  />
                </div>
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                {p.demo && (
                  <span className="absolute left-4 top-4 bg-ink/75 px-2.5 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[#D0D0D0]">
                    Demonstração
                  </span>
                )}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <div>
                    <p className="font-mono text-[0.63rem] uppercase tracking-label text-[#FF8A3D]">{p.category}</p>
                    <h3 className="mt-2 font-display text-[1.4rem] leading-tight">{p.title}</h3>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/30 transition-colors duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-ink">
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </span>
                </div>
                <span aria-hidden className="absolute bottom-0 left-0 h-0.5 w-0 bg-brand transition-all duration-500 group-hover:w-full" />
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      {/* Visualização ampliada */}
      <Dialog open={open !== null} onClose={() => setOpen(null)} labelledBy="projeto-titulo">
        {open && (
          <div className="grid lg:grid-cols-[1.6fr_1fr]">
            <div className="relative bg-black">
              <div className="relative aspect-[4/3]">
                <Media
                  key={open.images[index].src}
                  src={open.images[index].src}
                  alt={open.images[index].alt}
                  fill
                  sizes="(min-width: 1024px) 65vw, 100vw"
                  className="animate-rise object-contain [animation-duration:.5s]"
                />
              </div>
              {open.images.length > 1 && (
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-3">
                  <button type="button" onClick={() => step(-1)} aria-label="Imagem anterior" className="flex h-11 w-11 items-center justify-center bg-ink/80 hover:text-brand">
                    <ChevronLeft className="h-5 w-5" aria-hidden />
                  </button>
                  <p className="bg-ink/80 px-3 py-1 text-xs tabular-nums text-tech" aria-live="polite">
                    {index + 1} / {open.images.length}
                  </p>
                  <button type="button" onClick={() => step(1)} aria-label="Próxima imagem" className="flex h-11 w-11 items-center justify-center bg-ink/80 hover:text-brand">
                    <ChevronRight className="h-5 w-5" aria-hidden />
                  </button>
                </div>
              )}
            </div>
            <div className="flex flex-col p-6 md:p-10">
              <p className="eyebrow">{open.category}</p>
              <h3 id="projeto-titulo" className="mt-4 font-display text-4xl leading-tight">
                {open.title}
              </h3>
              {open.demo && (
                <p className="mt-4 inline-block self-start border border-brand/50 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-brand">
                  Imagem demonstrativa
                </p>
              )}
              <p className="mt-5 leading-relaxed text-tech">{open.description}</p>
              {open.images.length > 1 && (
                <div className="mt-8 grid grid-cols-4 gap-2">
                  {open.images.map((img, i) => (
                    <button
                      key={img.src + i}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`Ver imagem ${i + 1}`}
                      aria-current={i === index}
                      className={`relative aspect-square overflow-hidden border-2 ${i === index ? "border-brand" : "border-transparent opacity-60 hover:opacity-100"}`}
                    >
                      <Media src={img.src} alt="" fill sizes="96px" className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
              <Button
                className="mt-10 self-start"
                onClick={() => {
                  setOpen(null);
                  window.setTimeout(() => requestQuote(), 50);
                }}
              >
                Quero um projeto assim
              </Button>
            </div>
          </div>
        )}
      </Dialog>
    </section>
  );
}
