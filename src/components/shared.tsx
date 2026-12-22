import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { Cloud, Flower, Star } from "./decorations";

type InternalRoute =
  | "/"
  | "/about"
  | "/programmes"
  | "/facilities"
  | "/gallery"
  | "/admissions"
  | "/testimonials"
  | "/contact";

/* Pastel background maps — literal class strings so Tailwind keeps them. */
export const PASTEL_BG: Record<string, string> = {
  pink: "bg-pink/60",
  blush: "bg-blush",
  mint: "bg-mint/60",
  sky: "bg-sky/60",
  lavender: "bg-lavender/60",
  sunshine: "bg-sunshine/60",
};

export const PASTEL_SOFT: Record<string, string> = {
  pink: "bg-pink/30",
  blush: "bg-blush/70",
  mint: "bg-mint/30",
  sky: "bg-sky/30",
  lavender: "bg-lavender/30",
  sunshine: "bg-sunshine/30",
};

/* ---------- Buttons ---------- */

const BTN_BASE =
  "btn-lift inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-base font-semibold tracking-wide cursor-pointer select-none";

export function CuteButton({
  children,
  to,
  href,
  onClick,
  variant = "primary",
  className,
  type,
  ariaLabel,
  search,
  hash,
}: {
  children: ReactNode;
  to?: InternalRoute | undefined;
  href?: string | undefined;
  onClick?: (() => void) | undefined;
  variant?: ("primary" | "outline" | "navy" | "mint" | "sunshine") | undefined;
  className?: string | undefined;
  type?: ("button" | "submit") | undefined;
  ariaLabel?: string | undefined;
  search?: { programme?: string } | undefined;
  hash?: string | undefined;
}) {
  const variants: Record<string, string> = {
    primary: "bg-primary text-primary-foreground shadow-soft hover:bg-primary",
    outline: "bg-card text-foreground border-2 border-navy/20 shadow-soft hover:bg-secondary",
    navy: "bg-navy text-cream shadow-soft hover:bg-navy",
    mint: "bg-mint text-navy shadow-soft hover:bg-mint",
    sunshine: "bg-sunshine text-navy shadow-soft hover:bg-sunshine",
  };
  const cls = cn(BTN_BASE, variants[variant], className);

  if (to) {
    const linkHash = hash ? { hash: () => hash } : {};
    if (to === "/admissions" && search) {
      const programme = search["programme"];
      const linkSearch = programme === undefined ? {} : { programme };
      return (
        <Link
          to="/admissions"
          search={linkSearch}
          {...linkHash}
          className={cls}
          aria-label={ariaLabel}
        >
          {children}
        </Link>
      );
    }
    return (
      <Link to={to} {...linkHash} className={cls} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }
  return (
    <button type={type ?? "button"} onClick={onClick} className={cls} aria-label={ariaLabel}>
      {children}
    </button>
  );
}

/* ---------- Section heading ---------- */

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: {
  eyebrow?: string | undefined;
  title: string;
  subtitle?: string | undefined;
  align?: ("center" | "left") | undefined;
  className?: string | undefined;
}) {
  return (
    <div className={cn("relative", align === "center" ? "text-center" : "text-left", className)}>
      {eyebrow && (
        <p className="mb-2 font-display text-sm font-medium tracking-[0.2em] text-navy/60 uppercase">
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "doodle-underline inline-block font-display text-3xl font-semibold text-foreground sm:text-4xl",
          align === "left" && "sm:text-left",
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-base text-muted-foreground sm:text-lg",
            align === "center" && "mx-auto max-w-2xl",
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* ---------- Page hero (inner pages) ---------- */

export function PageHero({
  emoji,
  title,
  subtitle,
  pastel = "pink",
}: {
  emoji?: string | undefined;
  title: string;
  subtitle?: string | undefined;
  pastel?: ("pink" | "mint" | "sky" | "lavender" | "sunshine") | undefined;
}) {
  const bg: Record<string, string> = {
    pink: "bg-pink/40",
    mint: "bg-mint/40",
    sky: "bg-sky/40",
    lavender: "bg-lavender/40",
    sunshine: "bg-sunshine/40",
  };
  return (
    <header className={cn("relative overflow-hidden pt-32 pb-16 sm:pt-36 sm:pb-20", bg[pastel])}>
      <Cloud className="animate-float-slow absolute top-24 left-[6%] w-24 opacity-90" />
      <Cloud className="animate-float-med absolute top-16 right-[8%] w-16 opacity-80" />
      <Star className="animate-twinkle absolute top-40 right-[22%] w-6" />
      <Star className="animate-twinkle absolute top-28 left-[28%] w-4 [animation-delay:1s]" />
      <Flower className="animate-wiggle absolute bottom-6 left-[12%] w-10" color="#DCCAF5" />
      <Flower className="animate-wiggle absolute right-[10%] bottom-10 w-8" color="#BFE8CE" />
      <div className="relative mx-auto max-w-3xl px-4 text-center">
        {emoji && <div className="mb-3 text-5xl">{emoji}</div>}
        <h1 className="font-display text-4xl font-semibold text-foreground sm:text-5xl">{title}</h1>
        {subtitle && <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">{subtitle}</p>}
      </div>
    </header>
  );
}
