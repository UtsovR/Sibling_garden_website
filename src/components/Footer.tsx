import { Link } from "@tanstack/react-router";
import { MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { CuteButton } from "./shared";
import { Butterfly, Flower, Rainbow, Star } from "./decorations";
import { SCHOOL } from "@/config/school";
import { whatsappUrl } from "@/lib/whatsapp";

const FOOTER_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/programmes", label: "Our Programmes" },
  { to: "/facilities", label: "Facilities" },
  { to: "/gallery", label: "Gallery" },
  { to: "/admissions", label: "Admissions" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden bg-blush">
      {/* Little garden illustrations along the top edge */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-end justify-center gap-3 px-4 pt-3 opacity-90 sm:gap-6">
        <Flower className="w-7 sm:w-9" color="#F5B8CF" />
        <Star className="w-4 sm:w-5" />
        <Rainbow className="w-16 sm:w-20" />
        <Flower className="w-6 sm:w-8" color="#BFE8CE" />
        <Butterfly className="animate-float-med w-7 sm:w-9" />
        <Star className="w-3 sm:w-4" />
        <Flower className="w-7 sm:w-9" color="#DCCAF5" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 pt-20 pb-28 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <Logo className="h-16 w-16" />
            <div>
              <p className="font-display text-lg font-semibold text-foreground">Sibling Garden</p>
              <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">School &amp; Creche</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{SCHOOL.description}</p>
          <CuteButton href={whatsappUrl()} variant="mint" className="mt-4 !px-5 !py-2.5 text-sm">
            💬 Chat on WhatsApp
          </CuteButton>
        </div>

        <nav aria-label="Footer navigation">
          <h3 className="font-display text-base font-semibold text-foreground">Our Little Pages</h3>
          <ul className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {FOOTER_LINKS.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-display text-base font-semibold text-foreground">Say Hello</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{SCHOOL.address.full}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <a href={SCHOOL.phoneTel} className="hover:text-foreground">
                {SCHOOL.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden="true">💬</span>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                WhatsApp: {SCHOOL.phoneDisplay}
              </a>
            </li>
          </ul>
          {SCHOOL.socialLinks.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {SCHOOL.socialLinks.map((s) => (
                <a
                  key={s.url}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-card px-3 py-1.5 text-xs font-medium shadow-sticker hover:bg-secondary"
                >
                  {s.label}
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-3xl bg-card p-5 shadow-soft">
          <h3 className="font-display text-base font-semibold text-foreground">Thinking of Joining Us? 🌈</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            A beautiful beginning awaits your little one. Send us an enquiry — we'd love to meet you!
          </p>
          <div className="mt-4 flex flex-col gap-2">
            <CuteButton to="/admissions" variant="primary" className="!px-4 !py-2.5 text-sm">
              🎈 Admission Enquiry
            </CuteButton>
            <CuteButton to="/contact" variant="outline" className="!px-4 !py-2.5 text-sm">
              📍 Find &amp; Contact Us
            </CuteButton>
          </div>
        </div>
      </div>

      <div className="relative border-t border-pink/30 py-5 text-center">
        <p className="px-4 text-xs text-muted-foreground">
          © {new Date().getFullYear()} {SCHOOL.name}, {SCHOOL.address.line2} · Made with 💗 for little learners
        </p>
        <p className="mt-2 px-4 text-xs text-muted-foreground">Privacy note: enquiry details are not saved on this website; you review and send them yourself in WhatsApp.</p>
      </div>
    </footer>
  );
}
