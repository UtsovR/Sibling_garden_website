import { createFileRoute } from "@tanstack/react-router";
import { PROGRAMMES } from "@/config/school";
import { PageHero, SectionHeading } from "@/components/shared";
import { ProgrammeDetailCard } from "@/components/ProgrammeCard";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/programmes")({
  component: ProgrammesPage,
  head: () => ({ meta: pageMeta("Early Learning Programmes | Sibling Garden Sonarpur", "Explore Playgroup, Nursery, Kindergarten and Creche & Daycare at Sibling Garden School & Creche. Ask the school about current age groups and timings.") }),
});

function ProgrammesPage() {
  return <><PageHero emoji="🧩" title="Every Little Learner Has Their Own Adventure!" subtitle="Explore our early-learning programmes and ask us for current age groups and timings." pastel="sky" /><section className="mx-auto max-w-5xl space-y-6 px-4 py-12 sm:px-6 lg:py-16"><SectionHeading eyebrow="Choose an adventure" title="Our Little Learning Worlds" />{PROGRAMMES.map((programme) => <ProgrammeDetailCard key={programme.id} programme={programme} />)}</section></>;
}