import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost" | "link" | "dark";

const base =
  "group relative inline-flex min-h-[50px] items-center justify-center gap-3.5 px-[26px] py-3 text-[0.94rem] font-medium transition-[background-color,color,border-color,transform] duration-300 ease-out active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-ink hover:bg-brand-hover",
  outline: "border border-white/25 text-white hover:border-brand hover:text-brand",
  ghost: "!px-0 text-white hover:text-brand",
  link: "!min-h-0 !px-0 !py-1 border-b border-white text-white hover:border-brand hover:text-brand",
  dark: "bg-ink text-white hover:bg-ink-600",
};

function Arrow() {
  return (
    <ArrowRight
      aria-hidden
      className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
    />
  );
}

type LinkProps = { href: string; variant?: Variant; children: ReactNode; className?: string; arrow?: boolean } & Omit<
  ComponentPropsWithoutRef<"a">,
  "href"
>;

export function ButtonLink({ href, variant = "primary", children, className = "", arrow = true, ...rest }: LinkProps) {
  const external = /^https?:|^mailto:|^tel:/.test(href);
  const cls = `${base} ${variants[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" {...rest}>
        {children}
        {arrow && <Arrow />}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

type BtnProps = { variant?: Variant; arrow?: boolean } & ComponentPropsWithoutRef<"button">;

export function Button({ variant = "primary", className = "", children, arrow = true, type = "button", ...rest }: BtnProps) {
  return (
    <button type={type} className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}
