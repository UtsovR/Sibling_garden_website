import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, MapPin, Phone } from "lucide-react";
import { SCHOOL, PROGRAMMES, TESTIMONIALS, LEARNING_CATEGORIES, WHY_CHOOSE } from "@/config/school";
import { GalleryPreview } from "@/components/GalleryGrid";
import { ProgrammeGrid } from "@/components/ProgrammeCard";
import { TestimonialsEmpty, TestimonialCard } from "@/components/TestimonialCard";
import { CuteButton, SectionHeading } from "@/components/shared";
import { pageMeta } from "@/lib/seo";
import heroGarden from "@/assets/hero-garden.png";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: pageMeta(
      "Sibling Garden School & Creche | Sonarpur",
      "Discover Sibling Garden School & Creche in Sonarpur: playful early learning, programmes, admissions and WhatsApp enquiries.",
    ),
  }),
});

function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-secondary/70">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pb-16 pt-10 sm:px-6 sm:pb-20 lg:grid-cols-[1fr_1.05fr] lg:gap-10 lg:py-16">
          <div className="relative z-10 text-center lg:text-left">
            <p className="font-display text-sm font-semibold uppercase text-muted-foreground">A little school in Sonarpur</p>
            <h1 className="mt-3 font-display text-5xl font-semibold leading-tight text-foreground sm:text-6xl">Little Steps,<br className="hidden sm:block" /> Big Dreams!</h1>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground lg:mx-0">
              A happy little world where children learn, play, discover and bloom with love.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
              <CuteButton to="/admissions" variant="primary">Explore Admissions <ArrowRight className="h-4 w-4" /></CuteButton>
              <CuteButton to="/admissions" hash="visit" variant="outline">Book a School Visit <span aria-hidden="true">🏫</span></CuteButton>
            </div>
            <a href="#welcome" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground">
              Take a little look <ArrowDown className="h-4 w-4" />
            </a>
          </div>
          <figure className="relative mx-auto w-full max-w-[550px]">
            <div className="absolute inset-5 rotate-3 rounded-[2.5rem] bg-mint/70" aria-hidden="true" />
            <img src={heroGarden} alt="Whimsical storybook illustration of a teddy bear, rainbow and alphabet blocks" className="relative aspect-square w-full rounded-[2rem] border-4 border-card object-cover shadow-lift" fetchPriority="high" />
            <figcaption className="absolute bottom-3 right-3 rounded-full bg-card/95 px-3 py-1.5 text-xs font-semibold text-muted-foreground shadow-soft">A little garden of imagination · Illustration</figcaption>
          </figure>
        </div>
      </section>

      <section id="welcome" className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:py-20">
        <div className="relative mx-auto max-w-md">
          <div className="absolute -bottom-3 -left-3 h-24 w-24 rounded-full bg-sunshine/70" aria-hidden="true" />
          <img src={heroGarden} alt="Storybook teddy bear surrounded by flowers and learning toys" loading="lazy" decoding="async" className="relative aspect-square rounded-[2rem] object-cover" />
        </div>
        <div>
          <SectionHeading eyebrow="A warm hello" title="Welcome to Our Little Garden! 🌼" align="left" />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            Sibling Garden School &amp; Creche is a welcoming place for little learners in Sonarpur. We believe early days can be full of play, stories, new discoveries and kind encouragement—one small step at a time.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Have a question about our programmes or what a school day looks like? We’d love to hear from your family.
          </p>
          <CuteButton to="/about" variant="outline" className="mt-6">A little more about us <ArrowRight className="h-4 w-4" /></CuteButton>
        </div>
      </section>

      <section className="bg-blush/80 px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Our little learners" title="Tiny Steps, Wonderful Discoveries!" subtitle="Find a programme to ask us about. We’ll be happy to share current age groups and timings." />
          <div className="mt-10"><ProgrammeGrid /></div>
          <div className="mt-6 text-center"><Link to="/programmes" className="inline-flex items-center gap-2 font-display font-semibold text-foreground hover:text-muted-foreground">Explore all programmes <ArrowRight className="h-4 w-4" /></Link></div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <SectionHeading eyebrow="Little discoveries" title="Because Every Little Adventure Teaches Something!" subtitle="Play can open up a whole world of trying, imagining and learning together." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LEARNING_CATEGORIES.map((item) => (
            <article key={item.title} className="flex items-start gap-4 border-b border-border/70 p-5 transition-transform hover:-translate-y-1">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-secondary text-3xl" aria-hidden="true">{item.emoji}</span>
              <div><h3 className="font-display text-lg font-semibold">{item.title}</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-sky/40 px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Growing together" title="Big Love for Little Learners 💗" subtitle="Every child is wonderfully their own. We want each little learner to feel welcome, encouraged and ready to explore." />
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE.map((item) => (
              <article key={item.title} className="border-b border-navy/10 p-5">
                <span className="text-3xl" aria-hidden="true">{item.emoji}</span>
                <h3 className="mt-3 font-display text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <SectionHeading eyebrow="Our happy moments" title="Giggles, Smiles & Little Memories 📸" subtitle="A storybook peek while we wait for school photographs to be shared." />
        <div className="mt-9"><GalleryPreview /></div>
      </section>

      <section className="bg-secondary/70 px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="From our school family" title="Sweet Words from Parents 💕" subtitle="We only share genuine parent reviews with permission." />
          <div className="mt-10">{TESTIMONIALS.length ? <div className="grid gap-5 md:grid-cols-2">{TESTIMONIALS.slice(0, 2).map((t) => <TestimonialCard key={`${t.parentName}-${t.quote}`} t={t} />)}</div> : <TestimonialsEmpty googleUrl={SCHOOL.googleReviewsUrl} />}</div>
          <div className="mt-5 text-center"><Link to="/testimonials" className="font-display font-semibold text-foreground hover:text-muted-foreground">Visit our review page <ArrowRight className="inline h-4 w-4" /></Link></div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-pink/40 px-6 py-12 text-center sm:px-10">
          <p className="text-4xl" aria-hidden="true">🌈</p>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">A Beautiful Beginning Awaits!</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">Give your little one a joyful beginning filled with learning, friendship and discovery.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <CuteButton to="/admissions" variant="primary">Admission Enquiry</CuteButton>
            <CuteButton to="/admissions" hash="visit" variant="outline">Book a School Visit</CuteButton>
          </div>
        </div>
      </section>

      <section className="bg-mint/40 px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading eyebrow="Come say hello" title="Find Our Little Garden" align="left" />
            <p className="mt-5 flex items-start gap-3 text-muted-foreground"><MapPin className="mt-1 h-5 w-5 shrink-0 text-foreground" />{SCHOOL.address.full}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CuteButton href={SCHOOL.phoneTel} variant="outline"><Phone className="h-4 w-4" />Call the School</CuteButton>
              <CuteButton href={SCHOOL.mapsDirections} variant="primary">Get Directions</CuteButton>
            </div>
          </div>
          <iframe className="h-72 w-full rounded-2xl border-0 sm:h-80" src={SCHOOL.mapsEmbed} title="Map search for Sibling Garden School & Creche in Sonarpur" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>

      <div className="sr-only">{PROGRAMMES.length} programmes available to explore.</div>
    </>
  );
}