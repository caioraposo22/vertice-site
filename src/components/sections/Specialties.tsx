"use client";

import { useState } from "react";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { services, type Service } from "@/content/services";
import { specialties } from "@/content/sections";
import { requestQuote } from "@/lib/quote";

const dotClass = ["bg-brand", "bg-[#9A9A9A]", "bg-white", "border-2 border-brand bg-transparent"];

export function Specialties() {
  const [current, setCurrent] = useState<Service | null>(null);

  return (
    <section id="solucoes" aria-labelledby="solucoes-title" className="relative border-b border-line py-24 md:py-[120px]">
      <div className="container">
        <SectionHeading id="solucoes-title" eyebrow={specialties.eyebrow} title={specialties.title} text={specialties.text} sideNote={specialties.sideNote} />

        <ul className="mt-16 grid gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal as="li" key={s.id} delay={(i % 4) * 100} className="flex">
              <article className="group flex w-full flex-col border-l border-[#2E2E33] px-[22px] pb-2">
                <div className="-ml-[28px] flex items-center gap-3">
                  <span aria-hidden className={`h-2.5 w-2.5 shrink-0 rounded-full ${dotClass[i % dotClass.length]}`} />
                  <span className="text-sm">{s.number}</span>
                  <span aria-hidden className="h-px flex-1 bg-[#2E2E33]" />
                </div>
                <div className="relative mt-[22px] aspect-[4/3] overflow-hidden bg-ink-800">
                  <Media
                    src={s.image}
                    alt={s.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <h3 className="mt-[22px] font-display text-2xl leading-tight">{s.title}</h3>
                <p className="mt-2.5 flex-1 text-[0.91rem] leading-relaxed text-[#B5B5B5]">{s.description}</p>
                <div className="mt-[22px] flex items-center justify-between gap-3">
                  <span className="pill">{s.tag}</span>
                  <button
                    type="button"
                    onClick={() => setCurrent(s)}
                    aria-haspopup="dialog"
                    aria-label={`Saiba mais sobre ${s.title}`}
                    className="flex h-11 w-11 items-center justify-center text-xl transition-colors hover:text-brand"
                  >
                    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>

      <Dialog open={current !== null} onClose={() => setCurrent(null)} labelledBy="servico-titulo">
        {current && (
          <div className="grid md:grid-cols-2">
            <div className="relative min-h-[240px] md:min-h-[520px]">
              <Media src={current.image} alt={current.imageAlt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col p-6 md:p-10">
              <p className="eyebrow">Especialidade {current.number}</p>
              <h3 id="servico-titulo" className="mt-4 font-display text-4xl leading-tight">
                {current.title}
              </h3>
              <p className="mt-4 leading-relaxed text-tech">{current.description}</p>
              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                {current.details.map((d) => (
                  <div key={d.heading}>
                    <h4 className="font-mono text-[0.69rem] uppercase tracking-label text-white">{d.heading}</h4>
                    <ul className="mt-4 space-y-3">
                      {d.items.map((it) => (
                        <li key={it} className="flex gap-3 text-sm leading-relaxed text-tech">
                          <span aria-hidden className="mt-2 h-1.5 w-3 shrink-0 bg-brand [clip-path:polygon(0_0,100%_0,78%_100%,22%_100%)]" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <Button
                className="mt-10 self-start"
                onClick={() => {
                  const t = current.formType;
                  setCurrent(null);
                  window.setTimeout(() => requestQuote(t), 50);
                }}
              >
                Solicitar orçamento
              </Button>
            </div>
          </div>
        )}
      </Dialog>
    </section>
  );
}
