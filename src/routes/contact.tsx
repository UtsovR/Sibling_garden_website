import { createFileRoute } from "@tanstack/react-router";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { SCHOOL } from "@/config/school";
import { GeneralEnquiryForm } from "@/components/GeneralEnquiryForm";
import { CuteButton, PageHero, SectionHeading } from "@/components/shared";
import { whatsappUrl } from "@/lib/whatsapp";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({ meta: pageMeta("Contact Sibling Garden School & Creche | Sonarpur", "Call, message or request directions to Sibling Garden School & Creche at Sonarpur Bazaar, West Bengal. General questions can be sent through WhatsApp.") }),
});

function ContactPage() {
  return <><PageHero emoji="🌈" title="Say Hello to Our Little Garden!" subtitle="We’re just a call or WhatsApp message away." pastel="mint" />
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16"><div className="grid gap-8 lg:grid-cols-2"><div><SectionHeading eyebrow="Find us" title="We’d love to hear from you" align="left" /><address className="mt-6 space-y-5 not-italic"><p className="flex items-start gap-3 text-muted-foreground"><MapPin className="mt-1 h-5 w-5 shrink-0 text-foreground" />{SCHOOL.address.full}</p><p className="flex items-center gap-3"><Phone className="h-5 w-5 text-foreground" /><a className="font-semibold text-foreground underline-offset-4 hover:underline" href={SCHOOL.phoneTel}>{SCHOOL.phoneDisplay}</a></p><p className="flex items-center gap-3"><MessageCircle className="h-5 w-5 text-foreground" /><a className="font-semibold text-foreground underline-offset-4 hover:underline" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp {SCHOOL.phoneDisplay}</a></p></address><div className="mt-7 flex flex-wrap gap-3"><CuteButton href={SCHOOL.phoneTel} variant="outline"><Phone className="h-4 w-4" />Call the School</CuteButton><CuteButton href={whatsappUrl()} variant="mint"><MessageCircle className="h-4 w-4" />Chat on WhatsApp</CuteButton><CuteButton href={SCHOOL.mapsDirections} variant="primary">Get Directions</CuteButton></div></div><iframe className="h-80 w-full rounded-2xl border-0 lg:h-full lg:min-h-80" src={SCHOOL.mapsEmbed} title="Map search for Sibling Garden School & Creche in Sonarpur" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></section>
    <section className="bg-secondary/70 px-4 py-12 sm:px-6 lg:py-16"><div className="mx-auto max-w-3xl"><SectionHeading eyebrow="A little note" title="Send a General Enquiry" subtitle="Your details will be prepared in a WhatsApp message for you to review and send." /><div className="mt-8"><GeneralEnquiryForm /></div></div></section>
  </>;
}