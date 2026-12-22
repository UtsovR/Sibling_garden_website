import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { CuteButton } from "./shared";
import { Cloud, Star } from "./decorations";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/programmes", label: "Programmes" },
  { to: "/facilities", label: "Facilities" },
  { to: "/gallery", label: "Gallery" },
  { to: "/admissions", label: "Admissions" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const pathname = location.pathname;

  // Close the storybook panel whenever the page changes.
  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className="sticky top-0 z-50 px-3 pt-3 sm:px-4">
      <nav
        aria-label="Main navigation"
        className="relative mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full border-2 border-pink/40 bg-card/95 py-2 pr-2 pl-3 shadow-soft backdrop-blur-md sm:pl-4"
      >
        <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="Sibling Garden School & Creche — home">
          <Logo className="h-11 w-11 sm:h-12 sm:w-12" />
          <span className="hidden font-display text-lg leading-tight font-semibold text-foreground md:block">
            Sibling Garden
            <span className="block text-[0.65rem] font-medium tracking-[0.18em] text-muted-foreground uppercase">
              School &amp; Creche
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.to;
            return (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={cn(
                    "rounded-full px-3 py-2 font-display text-sm font-medium transition-colors",
                    active
                      ? "bg-primary text-primary-foreground shadow-sticker"
                      : "text-foreground/80 hover:bg-secondary hover:text-foreground",
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <CuteButton to="/admissions" variant="primary" className="hidden !px-5 !py-2.5 text-sm sm:inline-flex">
            🎈 Admission Enquiry
          </CuteButton>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-primary/40 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile storybook panel */}
      <div
        id="mobile-menu"
        className={cn(
          "relative mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border-2 border-pink/40 bg-card shadow-lift transition-all duration-300 lg:hidden",
          open ? "max-h-[32rem] opacity-100" : "pointer-events-none max-h-0 border-transparent opacity-0 shadow-none",
        )}
      >
        <Cloud className="pointer-events-none absolute -top-2 right-4 w-16 opacity-50" />
        <Star className="animate-twinkle pointer-events-none absolute top-8 left-8 w-4" />
        <ul className="relative grid gap-1 p-4">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.to;
            return (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={cn(
                    "block rounded-2xl px-4 py-3 font-display text-base font-medium transition-colors",
                    active ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-secondary",
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
          <li className="pt-1">
            <CuteButton to="/admissions" variant="primary" className="w-full">
              🎈 Admission Enquiry
            </CuteButton>
          </li>
        </ul>
      </div>
    </div>
  );
}
