import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { differentials, process } from "@/content/sections";

/** Diferenciais + processo (mesma seção, como na v2). */
export function Differentials() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="border-b border-line bg-[#0F0F10] py-24 md:py-[120px]">
      <div className="container">
        <SectionHeading id="sobre-title" eyebrow={differentials.eyebrow} title={differentials.title} sideNote={differentials.sideNote} titleClassName="max-w-[760px]" />
        <p className="mt-4 max-w-[620px] text-lg leading-normal text-[#C4C4C4]">{differentials.text}</p>

        <ul className="mt-16 grid border-t border-[#2E2E33] sm:grid-cols-2 lg:grid-cols-4">
          {differentials.items.map((d, i) => (
            <Reveal as="li" key={d.title} delay={i * 100} className="border-b border-[#2E2E33] py-8 sm:pr-6 lg:border-b-0 lg:border-r lg:pr-[26px] [&:not(:first-child)]:lg:pl-[26px] last:lg:border-r-0">
              <p className="font-mono text-[0.69rem] uppercase tracking-label text-[#FF8A3D]">0{i + 1}</p>
              <h3 className="mt-5 font-display text-[1.4rem] leading-tight">{d.title}</h3>
              <p className="mt-2.5 text-[0.91rem] leading-relaxed text-[#B5B5B5]">{d.text}</p>
            </Reveal>
          ))}
        </ul>

        <div id="processo" className="mt-24">
          <Reveal>
            <p className="eyebrow">{process.eyebrow}</p>
          </Reveal>
          <ol className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {process.steps.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 120}>
                <div className="flex items-center gap-3">
                  <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-brand shadow-[0_0_12px_rgba(255,106,0,.6)]" />
                  <span className="text-sm">{s.n}</span>
                  <span aria-hidden className="line-draw h-px flex-1 bg-[#2E2E33]" />
                </div>
                <h3 className="mt-[22px] font-display text-2xl">{s.title}</h3>
                <p className="mt-2.5 text-[0.91rem] leading-relaxed text-[#B5B5B5]">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
