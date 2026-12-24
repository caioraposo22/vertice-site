import { ButtonLink } from "@/components/ui/Button";
import { HeroBuild } from "@/components/ui/build/HeroBuild";
import { AutoplayVideo } from "@/components/ui/AutoplayVideo";
import { hero } from "@/content/sections";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative isolate overflow-hidden border-b border-line pt-[var(--header-h)]">
      {/* Visual: vídeo (se configurado em site.ts) ou a letra caixa 3D se montando */}
      {siteConfig.heroVideo ? (
        <div className="absolute inset-0 -z-10">
          <AutoplayVideo className="h-full w-full object-cover opacity-50" src={siteConfig.heroVideo} aria-hidden />
        </div>
      ) : (
        <HeroBuild className="relative z-0 mx-auto -mb-2 mt-2 h-[420px] w-full max-w-none animate-[rise_1.2s_cubic-bezier(.2,.7,.2,1)_both] md:absolute md:-right-[90px] md:top-[-20px] md:mx-0 md:mb-0 md:mt-0 md:h-[780px] md:w-[780px] md:translate-x-0 lg:-right-[40px]" />
      )}

      <div className="container pb-20 pt-6 md:pb-24 md:pt-20">
        <p className="eyebrow animate-rise [animation-delay:150ms]">{hero.eyebrow}</p>
        <h1
          id="hero-title"
          className="mt-7 max-w-[640px] animate-rise font-display text-[clamp(2.9rem,6.4vw,4.75rem)] font-normal leading-[1.04] tracking-[-0.025em] [animation-delay:300ms]"
        >
          {hero.title}
        </h1>
        <p className="mt-6 max-w-[470px] animate-rise text-lg leading-relaxed text-[#C4C4C4] [animation-delay:450ms]">{hero.text}</p>
        <div className="mt-10 flex animate-rise flex-col gap-5 [animation-delay:600ms] sm:flex-row sm:items-center sm:gap-6">
          <ButtonLink href={hero.primaryCta.href}>{hero.primaryCta.label}</ButtonLink>
          <span aria-hidden className="hidden h-8 w-px bg-line2 sm:block" />
          <ButtonLink href={hero.secondaryCta.href} variant="link" className="self-start sm:self-auto">
            {hero.secondaryCta.label}
          </ButtonLink>
        </div>

        <ul className="mt-16 grid animate-rise gap-6 [animation-delay:750ms] sm:flex sm:gap-0 md:mt-[72px]">
          {hero.highlights.map((h, i) => (
            <li key={h.title} className={`sm:px-8 ${i === 0 ? "sm:pl-0" : "sm:border-l sm:border-line2"}`}>
              <p className="font-display text-[1.35rem] leading-tight">{h.title}</p>
              <p className="mt-2 font-mono text-[0.66rem] uppercase tracking-label text-[#9A9A9A]">{h.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
