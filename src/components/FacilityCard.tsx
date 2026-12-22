import type { Facility } from "@/config/school";
import { CuteButton, PASTEL_BG, PASTEL_SOFT } from "./shared";
import { STICKERS } from "./decorations";

const FACILITY_ART: Record<string, string> = {
  classrooms: "book",
  "play-areas": "kite",
  "creative-space": "crayon",
  "reading-corner": "book",
  "creche-space": "teddy",
  "event-space": "balloon",
};

export function FacilityCard({ facility }: { facility: Facility }) {
  const Art = STICKERS[FACILITY_ART[facility.id] ?? "teddy"]!;
  return (
    <article className={`sticker group flex flex-col items-center p-6 text-center transition-transform duration-300 hover:-translate-y-1.5 ${PASTEL_SOFT[facility.pastel]}`}>
      <div className={`mb-4 w-fit rounded-full p-5 shadow-sticker ${PASTEL_BG[facility.pastel]}`}>
        <Art className="h-14 w-14 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3" />
      </div>
      <h3 className="font-display text-lg font-semibold text-foreground">
        {facility.emoji} {facility.name}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{facility.description}</p>
    </article>
  );
}

export function FacilitiesCTA() {
  return (
    <div className="sticker mx-auto max-w-2xl p-8 text-center">
      <div className="mb-3 text-5xl">🧸</div>
      <h3 className="font-display text-2xl font-semibold text-foreground">Come See Our School!</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
        Pictures are lovely, but giggles are better in person. Request a visit and we'll confirm a
        convenient time on WhatsApp.
      </p>
      <CuteButton to="/admissions" variant="primary" className="mt-5">
        Book a School Visit 🏫
      </CuteButton>
    </div>
  );
}
