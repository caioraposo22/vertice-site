import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { DarkMetalV } from "@/components/ui/MetalV";
import { callToAction } from "@/content/sections";

export function CallToAction() {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-[linear-gradient(120deg,#FF5A14_0%,#FF6A00_55%,#E85400_100%)]">
      <DarkMetalV className="pointer-events-none absolute right-5 top-1/2 -z-10 hidden w-[600px] -translate-y-1/2 lg:block" />
      <div className="container py-24 md:py-[110px]">
        <Reveal className="max-w-[640px]">
          <p className="eyebrow !text-[#3A1500] after:!bg-[#3A1500]/40">{callToAction.eyebrow}</p>
          <h2 id="cta-title" className="mt-6 font-display text-[clamp(2.4rem,5vw,4.25rem)] font-normal leading-[1.02] tracking-[-0.025em] text-white">
            {callToAction.title}
          </h2>
          <p className="mt-5 max-w-[480px] text-[1.06rem] leading-normal text-[#2A1000]">{callToAction.text}</p>
          <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
            <ButtonLink href={callToAction.cta.href} variant="dark">
              {callToAction.cta.label}
            </ButtonLink>
            <span aria-hidden className="hidden h-8 w-px bg-black/30 sm:block" />
            <span className="text-sm text-[#2A1000]">{callToAction.note}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
