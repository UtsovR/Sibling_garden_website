import { PROGRAMMES, type Programme } from "@/config/school";
import { Link } from "@tanstack/react-router";
import { CuteButton, PASTEL_BG } from "./shared";
import { Balloon, Blocks, Book, Butterfly, Cloud, Star, Teddy, Train } from "./decorations";

const PROGRAMME_ART: Record<string, typeof Teddy> = {
  playgroup: Teddy,
  nursery: Blocks,
  kindergarten: Book,
  creche: Balloon,
};

export function ProgrammeCard({ programme, delay = 0 }: { programme: Programme; delay?: number }) {
  return (
    <article
      className={`sticker group relative flex flex-col overflow-hidden p-6 transition-transform duration-300 hover:-translate-y-1.5 ${PASTEL_BG[programme.pastel]}`}
    >
      <Cloud className="absolute -top-3 right-2 w-14 opacity-40" />
      <Star className="animate-twinkle absolute top-4 right-6 w-3.5" />

      <div className="mx-auto mb-4 w-fit rounded-full bg-card p-5 shadow-sticker">
        {(() => {
          const Art = PROGRAMME_ART[programme.id] ?? Train;
          return <Art className="h-16 w-16 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3" />;
        })()}
      </div>

      <h3 className="text-center font-display text-xl font-semibold text-foreground">
        {programme.emoji} {programme.name}
      </h3>
      <p className="mt-1 text-center text-xs font-medium tracking-wide text-muted-foreground">
        {programme.ageGroup}
      </p>
      <p className="mt-3 grow text-sm leading-relaxed text-muted-foreground">{programme.short}</p>

      <div className="mt-5 flex flex-col gap-2">
        <Link
          to="/programmes"
          className="btn-lift inline-flex items-center justify-center gap-2 rounded-full bg-card px-5 py-2.5 font-display text-sm font-semibold text-foreground shadow-sticker"
        >
          Learn More
        </Link>
        <Link
          to="/admissions"
          search={{ programme: programme.id }}
          className="btn-lift inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 font-display text-sm font-semibold text-primary-foreground shadow-sticker"
        >
          Enquire Now 🌈
        </Link>
      </div>
    </article>
  );
}

export function ProgrammeGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {PROGRAMMES.map((p, i) => (
        <ProgrammeCard key={p.id} programme={p} delay={i * 80} />
      ))}
    </div>
  );
}

export function ProgrammeDetailCard({ programme }: { programme: Programme }) {
  return (
    <article className={`sticker overflow-hidden ${PASTEL_BG[programme.pastel]}`}>
      <div className="flex items-center gap-4 border-b-2 border-card/60 bg-card/70 p-5">
        <div className="w-fit rounded-full bg-card p-4 shadow-sticker">
          {(() => {
            const Art = PROGRAMME_ART[programme.id] ?? Train;
            return <Art className="h-14 w-14" />;
          })()}
        </div>
        <div>
          <h3 className="font-display text-2xl font-semibold text-foreground">
            {programme.emoji} {programme.name}
          </h3>
          <p className="text-sm text-muted-foreground">{programme.ageGroup}</p>
        </div>
      </div>
      <div className="bg-card/80 p-6">
        <p className="text-sm leading-relaxed text-muted-foreground">{programme.description}</p>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <h4 className="font-display text-sm font-semibold text-foreground">🌟 Learning Objectives</h4>
            <ul className="mt-2 space-y-1.5">
              {programme.objectives.map((o) => (
                <li key={o} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-0.5 text-primary" aria-hidden="true">
                    ✿
                  </span>
                  {o}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold text-foreground">🎨 Daily Activities</h4>
            <ul className="mt-2 space-y-1.5">
              {programme.activities.map((a) => (
                <li key={a} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-0.5 text-primary" aria-hidden="true">
                    ✿
                  </span>
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-5 rounded-2xl bg-secondary px-4 py-3 text-sm text-muted-foreground">
          🕒 <strong className="text-foreground">Class schedule:</strong> {programme.schedule}
        </div>

        <div className="mt-5 text-center">
          <CuteButton to="/admissions" search={{ programme: programme.id }} variant="primary">
            Enquire About This Programme 🌈
          </CuteButton>
        </div>
      </div>
    </article>
  );
}
