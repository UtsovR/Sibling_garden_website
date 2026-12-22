import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { GALLERY_CATEGORIES, GALLERY_ITEMS, type GalleryItem } from "@/config/school";
import { STICKERS } from "./decorations";
import { PASTEL_BG } from "./shared";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

/** Homepage preview: a playful collage of a few moments + gallery link. */
export function GalleryPreview() {
  return (
    <div>
      <div className="columns-2 gap-3 sm:columns-4">
        {GALLERY_ITEMS.slice(0, 8).map((item, i) => (
          <div key={item.id} className="mb-3 break-inside-avoid sm:mb-4">
            <Tile item={item} tall={i % 3 === 1} />
          </div>
        ))}
      </div>
      <div className="mt-6 text-center">
        <Link
          to="/gallery"
          className="btn-lift inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-3 font-display text-sm font-semibold text-cream shadow-soft"
        >
          📸 View Our Gallery
        </Link>
      </div>
    </div>
  );
}

function Tile({ item, onOpen, tall }: { item: GalleryItem; onOpen?: (() => void) | undefined; tall?: boolean }) {
  const Art = STICKERS[item.sticker]!;
  const tileClass = cn(
    "group relative block w-full cursor-pointer overflow-hidden rounded-3xl border-2 border-card shadow-sticker transition-transform duration-300 hover:-translate-y-1 hover:rotate-1 focus-visible:-translate-y-1",
    tall ? "aspect-[3/4]" : "aspect-square",
  );
  const tileContent = (
    <>
      {item.src ? (
        <img
          src={item.src}
          alt={item.caption}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className={cn("flex h-full w-full flex-col items-center justify-center gap-3", PASTEL_BG[item.pastel])}>
          <Art className="h-1/3 w-1/3 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3" />
          <span className="px-3 text-center text-xs font-medium text-navy/60">{item.category}</span>
        </div>
      )}
      <span className="absolute inset-x-2 bottom-2 truncate rounded-full bg-card/90 px-3 py-1.5 text-center text-xs font-medium text-foreground opacity-0 shadow-sticker transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
        {item.caption}
      </span>
    </>
  );

  if (!onOpen) {
    return (
      <Link
        to="/gallery"
        className={tileClass}
        aria-label={`View in gallery: ${item.caption} (${item.category})`}
      >
        {tileContent}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onOpen}
      className={tileClass}
      aria-label={`Open photo: ${item.caption} (${item.category})`}
    >
      {tileContent}
    </button>
  );
}

export function GalleryGrid() {
  const [category, setCategory] = useState<(typeof GALLERY_CATEGORIES)[number]>("All Moments");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const items = GALLERY_ITEMS.filter((i) => category === "All Moments" || i.category === category);

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir: 1 | -1) => {
      setLightbox((cur) => (cur === null ? null : (cur + dir + items.length) % items.length));
    },
    [items.length],
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, close, step]);

  const touchX = useRef<number | null>(null);

  return (
    <div>
      {/* Category filter */}
      <div className="mb-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Gallery categories">
        {GALLERY_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={category === c}
            onClick={() => {
              setCategory(c);
              setLightbox(null);
            }}
            className={cn(
              "btn-lift cursor-pointer rounded-full px-4 py-2 font-display text-sm font-medium",
              category === c
                ? "bg-primary text-primary-foreground shadow-sticker"
                : "bg-card text-foreground/80 shadow-sticker hover:bg-secondary",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Staggered collage grid */}
      <div className="columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4">
        {items.map((item, i) => (
          <div key={item.id} className="mb-3 break-inside-avoid sm:mb-4">
            <Tile item={item} tall={i % 3 === 1} onOpen={() => setLightbox(i)} />
          </div>
        ))}
      </div>

      {items.length === 0 && (
        <p className="py-12 text-center text-muted-foreground">
          No photos in this little album yet 🌼
        </p>
      )}

      {/* Lightbox */}
      {lightbox !== null && items[lightbox] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo: ${items[lightbox].caption}`}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-navy/80 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <div
            className="relative max-h-full w-full max-w-3xl"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => (touchX.current = e.touches[0]?.clientX ?? null)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = (e.changedTouches[0]?.clientX ?? 0) - touchX.current;
              if (Math.abs(dx) > 48) step(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            {(() => {
              const item = items[lightbox];
              const Art = STICKERS[item.sticker]!;
              return (
                <div className={cn("flex aspect-[4/3] w-full flex-col items-center justify-center gap-4 rounded-3xl border-4 border-card", PASTEL_BG[item.pastel])}>
                  {item.src ? (
                    <img src={item.src} alt={item.caption} className="h-full w-full rounded-3xl object-cover" />
                  ) : (
                    <>
                      <Art className="w-1/3 max-w-40" />
                      <p className="px-6 text-center text-sm text-navy/60">
                        School photo coming soon — this little tile is waiting for its picture! 📸
                      </p>
                    </>
                  )}
                </div>
              );
            })()}

            <div className="mt-3 flex items-center justify-between gap-3 rounded-full bg-card px-4 py-2.5 shadow-lift">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous photo"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-secondary hover:bg-primary/40"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <p className="text-center text-sm font-medium text-foreground">
                {items[lightbox].caption}
                <span className="block text-xs font-normal text-muted-foreground">
                  {lightbox + 1} of {items.length} · {items[lightbox].category}
                </span>
              </p>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next photo"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-secondary hover:bg-primary/40"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <button
              type="button"
              onClick={close}
              aria-label="Close photo viewer"
              className="absolute -top-3 -right-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-card shadow-lift hover:bg-secondary"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
