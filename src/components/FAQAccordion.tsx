import { useState } from "react";
import type { Faq } from "@/config/school";
import { cn } from "@/lib/utils";

export function FAQAccordion({ faqs, pastel = "pink" }: { faqs: Faq[]; pastel?: "pink" | "mint" | "sky" }) {
  const [open, setOpen] = useState<number | null>(0);
  const badge: Record<string, string> = {
    pink: "bg-pink/50",
    mint: "bg-mint/50",
    sky: "bg-sky/50",
  };

  return (
    <div className="mx-auto grid max-w-3xl gap-3">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.question} className={cn("sticker overflow-hidden", isOpen && "shadow-lift")}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left"
            >
              <span className="font-display text-base font-semibold text-foreground">{f.question}</span>
              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-display text-lg font-bold text-foreground transition-transform duration-300",
                  badge[pastel],
                  isOpen && "rotate-45",
                )}
                aria-hidden="true"
              >
                +
              </span>
            </button>
            <div
              className={cn(
                "grid transition-all duration-300 ease-out",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{f.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
