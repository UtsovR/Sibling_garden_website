import { createFileRoute } from "@tanstack/react-router";
import { VALUES, WHY_CHOOSE } from "@/config/school";
import { CuteButton, PageHero, SectionHeading } from "@/components/shared";
import { pageMeta } from "@/lib/seo";
import aboutStory from "@/assets/about-story.png";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({ meta: pageMeta("About Sibling Garden | Our Little Garden in Sonarpur", "Meet the child-centred spirit of Sibling Garden School & Creche in Sonarpur, with a focus on kindness, creativity and joyful early learning.") }),
});

function AboutPage() {
  return (
    <>
      <PageHero emoji="🌱" title="Our Little Garden, Full of Big Dreams!" subtitle="A warm place to play, wonder and grow together." pastel="mint" />
      <section className="mx-auto grid max-w-6xl items-center gap-9 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
        <div><SectionHeading eyebrow="Our story" title="Every little beginning matters" align="left" />
          <p className="mt-5 leading-relaxed text-muted-foreground">Sibling Garden School &amp; Creche welcomes families in Sonarpur. Our story is made one day at a time—with little learners discovering new things, making friends and finding joy in everyday moments.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">We believe children deserve patience, encouragement and room to grow at their own pace. We’re happy to share more about the school when you visit or get in touch.</p>
          <CuteButton to="/contact" variant="primary" className="mt-6">Say hello to us 💌</CuteButton>
        </div>
        <figure><img src={aboutStory} alt="Illustration of children reading a picture book together in a garden" loading="lazy" decoding="async" className="aspect-square w-full rounded-[2rem] object-cover" /><figcaption className="mt-2 text-center text-xs text-muted-foreground">A storybook illustration—not a photograph of enrolled children.</figcaption></figure>
      </section>
      <section className="bg-pink/30 px-4 py-14 sm:px-6 lg:py-20"><div className="mx-auto max-w-6xl"><SectionHeading eyebrow="Our mission" title="Learning Is a Beautiful Adventure!" subtitle="To offer a caring, joyful space where little ones can play, discover, express themselves and grow with confidence." /><div className="mt-8 text-center"><span className="text-5xl" aria-hidden="true">🪁</span></div></div></section>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20"><SectionHeading eyebrow="The things we treasure" title="Little Garden Values" subtitle="A gentle reminder of what we hope every child feels as they learn and play." /><div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">{VALUES.map((item) => <article key={item.title} className="border-b border-border px-3 py-5 text-center"><span className="text-4xl" aria-hidden="true">{item.emoji}</span><h3 className="mt-3 font-display font-semibold">{item.title}</h3></article>)}</div></section>
      <section className="bg-sky/35 px-4 py-14 sm:px-6 lg:py-20"><div className="mx-auto max-w-6xl"><SectionHeading eyebrow="A place to grow" title="Big Love for Little Learners" /><div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{WHY_CHOOSE.map((item) => <article key={item.title} className="border-b border-border/70 p-5"><span className="text-3xl" aria-hidden="true">{item.emoji}</span><h3 className="mt-3 font-display text-lg font-semibold">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p></article>)}</div></div></section>
      <section className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6 lg:py-20"><span className="text-5xl" aria-hidden="true">👩‍🏫</span><h2 className="mt-4 font-display text-3xl font-semibold">Meet Our Educators</h2><p className="mx-auto mt-3 max-w-xl text-muted-foreground">We look forward to sharing more about our educators. Names, portraits and qualifications will be added when the school provides approved details.</p></section>
    </>
  );
}