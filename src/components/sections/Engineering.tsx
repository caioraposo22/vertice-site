import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { engineering } from "@/content/sections";
import { drawings } from "@/content/drawings";

/** Pranchas de desenho técnico (medidas ilustrativas). */
export function Engineering() {
  return (
    <section id="engenharia" aria-labelledby="eng-title" className="border-b border-line py-24 md:py-[120px]">
      <div className="container">
        <SectionHeading id="eng-title" eyebrow={engineering.eyebrow} title={engineering.title} text={engineering.text} sideNote={engineering.sideNote} />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {drawings.map((d, i) => (
            <Reveal as="li" key={d.title} delay={(i % 4) * 100}>
              <article className="relative overflow-hidden rounded-[22px] border border-[#2E2E33] bg-[#050505] px-[18px] pb-[22px] pt-5 transition-colors duration-500 hover:border-brand/60">
                <div className="flex items-center justify-between">
                  <span aria-hidden className="h-[9px] w-[9px] rounded-full bg-white" />
                  <span className="font-mono text-[0.6rem] uppercase tracking-label text-[#9A9A9A]">{d.figure}</span>
                </div>
                <svg
                  viewBox="0 0 300 380"
                  role="img"
                  aria-label={`Desenho técnico ilustrativo: ${d.title}`}
                  className="mt-2 block h-auto w-full"
                  dangerouslySetInnerHTML={{ __html: d.svg }}
                />
                <h3 className="mt-1.5 font-display text-[1.9rem] font-medium">{d.title}</h3>
                <p className="mt-2 font-mono text-[0.6rem] uppercase leading-relaxed tracking-label text-[#9A9A9A]">{d.subtitle}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
