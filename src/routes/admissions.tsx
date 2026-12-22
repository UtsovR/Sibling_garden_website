import { createFileRoute } from "@tanstack/react-router";
import { ADMISSION_FAQS, ENQUIRY_STEPS, PROGRAMMES } from "@/config/school";
import { AdmissionEnquiryForm } from "@/components/AdmissionEnquiryForm";
import { SchoolVisitForm } from "@/components/SchoolVisitForm";
import { FAQAccordion } from "@/components/FAQAccordion";
import { CuteButton, PageHero, SectionHeading } from "@/components/shared";
import { pageMeta } from "@/lib/seo";

type AdmissionSearch = { programme?: string };

export const Route = createFileRoute("/admissions")({
  validateSearch: (search: Record<string, unknown>): AdmissionSearch =>
    typeof search["programme"] === "string" ? { programme: search["programme"] } : {},
  component: AdmissionsPage,
  head: () => ({ meta: pageMeta("Admissions & School Visits | Sibling Garden Sonarpur", "Ask about admission to Playgroup, Nursery, Kindergarten or Creche & Daycare at Sibling Garden School & Creche in Sonarpur. Enquiries are sent through WhatsApp.") }),
});

function AdmissionsPage() {
  const { programme } = Route.useSearch();
  const initialProgramme = PROGRAMMES.find((item) => item.id === programme)?.id;
  return <><PageHero emoji="🌸" title="Join Our Little Family!" subtitle="Tell us a little about your family, or request a visit. We’ll be happy to chat." pastel="pink" />
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14"><SectionHeading eyebrow="A little journey" title="Explore · Enquire · Visit · Begin" subtitle="A simple way to get to know the school. An enquiry or visit request is not a confirmation of admission or appointment." /><ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{ENQUIRY_STEPS.map((step, index) => <li key={step.title} className="border-b border-border/70 p-4 text-center"><span className="text-4xl" aria-hidden="true">{step.emoji}</span><p className="mt-2 text-xs font-semibold text-muted-foreground">{index + 1} / 4</p><h3 className="mt-1 font-display text-lg font-semibold">{step.title}</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.text}</p></li>)}</ol></section>
    <section id="admission-enquiry" className="bg-blush/70 px-4 py-12 sm:px-6 lg:py-16"><div className="mx-auto max-w-3xl"><AdmissionEnquiryForm key={initialProgramme ?? "all-programmes"} defaultProgramme={initialProgramme} /></div></section>
    <section id="visit" className="mx-auto max-w-4xl scroll-mt-24 px-4 py-12 sm:px-6 lg:py-16"><div className="mb-8 text-center"><SectionHeading eyebrow="A visit request" title="Come Visit Our Happy Little World! 🏫" subtitle="Choose a preferred date and time. The school will confirm arrangements with you on WhatsApp." /></div><SchoolVisitForm /></section>
    <section className="bg-sky/35 px-4 py-12 sm:px-6 lg:py-16"><div className="mx-auto max-w-4xl"><SectionHeading eyebrow="Little questions" title="Admission FAQs" /><div className="mt-8"><FAQAccordion faqs={ADMISSION_FAQS} pastel="sky" /></div><div className="mt-8 text-center"><CuteButton to="/contact" variant="outline">Still curious? Contact us</CuteButton></div></div></section>
  </>;
}