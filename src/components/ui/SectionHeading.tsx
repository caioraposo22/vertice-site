import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: string;
  text?: string;
  id?: string;
  /** Linhas curtas em mono, à direita (só no desktop) */
  sideNote?: string[];
  /** Texto à direita em vez do bloco mono */
  aside?: string;
  titleClassName?: string;
};

export function SectionHeading({ eyebrow, title, text, id, sideNote, aside, titleClassName = "" }: Props) {
  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
      <Reveal className="max-w-4xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id} className={`section-title mt-6 ${titleClassName}`}>
          {title}
        </h2>
        {text && <p className="mt-4 max-w-[640px] text-lg leading-normal text-[#C4C4C4]">{text}</p>}
      </Reveal>
      {sideNote && (
        <Reveal delay={120} className="hidden shrink-0 lg:block">
          <p className="side-note">
            {sideNote.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </p>
        </Reveal>
      )}
      {aside && (
        <Reveal delay={120} className="max-w-[420px] shrink-0">
          <p className="text-[0.94rem] leading-relaxed text-[#9A9A9A]">{aside}</p>
        </Reveal>
      )}
    </div>
  );
}
