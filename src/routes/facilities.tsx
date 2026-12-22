import { createFileRoute } from "@tanstack/react-router";
import { FACILITIES } from "@/config/school";
import { FacilityCard, FacilitiesCTA } from "@/components/FacilityCard";
import { PageHero, SectionHeading } from "@/components/shared";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/facilities")({
  component: FacilitiesPage,
  head: () => ({ meta: pageMeta("School Spaces | Sibling Garden School & Creche", "Ask about the spaces and activities at Sibling Garden School & Creche in Sonarpur, and request a visit to see the school for yourself.") }),
});

function FacilitiesPage() {
  return <><PageHero emoji="🧸" title="A Little World Made for Big Discoveries!" subtitle="Come and see the school for yourself. Contact us to learn which spaces and activities are currently available." pastel="lavender" /><section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16"><SectionHeading eyebrow="Come explore" title="A place for little discoveries" subtitle="These are areas families often ask about. Please contact the school to confirm what is available and learn more." /><div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{FACILITIES.map((facility) => <FacilityCard key={facility.id} facility={facility} />)}</div><div className="mt-12"><FacilitiesCTA /></div></section></>;
}