import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { brindes } from "@/content/sections";
import { AutoplayVideo } from "@/components/ui/AutoplayVideo";

export function Brindes() {
  return (
    <section id="brindes" aria-labelledby="brindes-title" className="border-b border-line py-24 md:py-[120px]">
      <div className="container grid items-center gap-14 lg:grid-cols-2 lg:gap-[72px]">
        <Reveal as="figure" className="m-0">
          <div className="relative mx-auto aspect-[4/5] max-w-[470px] overflow-hidden border border-[#2E2E33] bg-ink-800 lg:mx-0">
            <AutoplayVideo
              className="absolute inset-0 h-full w-full object-cover"
              src={brindes.video}
              poster={brindes.poster}
              preload="metadata"
              aria-label={brindes.videoLabel}
            />
                      </div>
          <figcaption className="mt-3.5 font-mono text-[0.63rem] uppercase tracking-[0.16em] text-[#9A9A9A]">{brindes.caption}</figcaption>
        </Reveal>
        <div>
          <Reveal>
            <p className="eyebrow">{brindes.eyebrow}</p>
            <h2 id="brindes-title" className="section-title mt-5">
              {brindes.title}
            </h2>
            <p className="mt-5 max-w-[480px] text-[1.06rem] leading-relaxed text-[#C4C4C4]">{brindes.text}</p>
          </Reveal>
          <Reveal delay={120}>
            <ul className="mt-7 flex flex-wrap gap-2">
              {brindes.items.map((it) => (
                <li key={it} className="pill">
                  {it}
                </li>
              ))}
            </ul>
            <ButtonLink href="/?tipo=brindes#contato" className="mt-9">
              {brindes.cta}
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
