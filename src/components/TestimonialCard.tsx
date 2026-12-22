import type { Testimonial } from "@/config/school";
import { CuteButton } from "./shared";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 text-sunshine" aria-label={`${rating} out of 5 stars`} role="img">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} aria-hidden="true" className={i < rating ? "" : "opacity-30"}>
          ⭐
        </span>
      ))}
    </div>
  );
}

export function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="sticker relative p-6">
      <span
        className="absolute -top-4 left-6 font-display text-6xl leading-none text-primary"
        aria-hidden="true"
      >
        &ldquo;
      </span>
      <Stars rating={t.rating} />
      <blockquote className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.quote}</blockquote>
      <figcaption className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-3">
        <div>
          <p className="font-display text-sm font-semibold text-foreground">{t.parentName}</p>
          {t.childName && <p className="text-xs text-muted-foreground">Parent of {t.childName}</p>}
        </div>
        <div className="text-right text-xs text-muted-foreground">
          <p className="rounded-full bg-secondary px-2.5 py-1">{t.source}</p>
          {t.date && <p className="mt-1">{t.date}</p>}
        </div>
      </figcaption>
    </figure>
  );
}

/**
 * Honest empty state shown while no verified parent reviews have been
 * supplied — no reviews are ever invented.
 */
export function TestimonialsEmpty({ googleUrl }: { googleUrl: string }) {
  return (
    <div className="sticker mx-auto max-w-xl p-8 text-center">
      <div className="mx-auto mb-3 w-fit rounded-full bg-sunshine/60 p-4 text-4xl">💌</div>
      <h3 className="font-display text-xl font-semibold text-foreground">
        Our Review Scrapbook is Being Lovingly Put Together!
      </h3>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
        We only publish genuine, verified words from our school family — never made-up ones. As real
        parent reviews are collected (with permission), they'll appear right here.
      </p>
      <p className="mt-3 text-sm text-muted-foreground">
        Meanwhile, you can read what families say about us on Google:
      </p>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <CuteButton href={googleUrl} variant="outline">
          ⭐ View Reviews on Google
        </CuteButton>
      </div>
    </div>
  );
}
