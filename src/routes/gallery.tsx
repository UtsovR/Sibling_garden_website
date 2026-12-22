import { createFileRoute } from "@tanstack/react-router";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHero } from "@/components/shared";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/gallery")({
  component: GalleryPage,
  head: () => ({ meta: pageMeta("School Gallery | Sibling Garden School & Creche", "Browse the storybook gallery for Sibling Garden School & Creche in Sonarpur. Real school photographs will appear when provided by the school.") }),
});

function GalleryPage() {
  return <><PageHero emoji="📸" title="A Gallery Full of Giggles!" subtitle="A little illustrated album while we wait for the school’s own photographs." pastel="sunshine" /><section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14"><p className="mb-7 text-center text-sm text-muted-foreground">These tiles are playful illustrations, not photographs of real school events or children.</p><GalleryGrid /></section></>;
}