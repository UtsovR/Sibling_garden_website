import { createFileRoute } from "@tanstack/react-router";
import { SCHOOL, TESTIMONIALS } from "@/config/school";
import { TestimonialCard, TestimonialsEmpty } from "@/components/TestimonialCard";
import { PageHero } from "@/components/shared";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/testimonials")({
  component: TestimonialsPage,
  head: () => ({ meta: pageMeta("Parent Reviews | Sibling Garden School & Creche", "Read genuine, permission-approved parent reviews for Sibling Garden School & Creche, or find the school on Google.") }),
});

function TestimonialsPage() {
  return <><PageHero emoji="💌" title="Little Smiles, Big Love From Parents!" subtitle="Real words from our school family, shared with care." pastel="pink" /><section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">{TESTIMONIALS.length ? <div className="grid gap-5 md:grid-cols-2">{TESTIMONIALS.map((t) => <TestimonialCard key={`${t.parentName}-${t.quote}`} t={t} />)}</div> : <TestimonialsEmpty googleUrl={SCHOOL.googleReviewsUrl} />}</section></>;
}