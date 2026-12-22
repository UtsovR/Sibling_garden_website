import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <img
      src="/school-logo.png"
      alt="Sibling Garden School & Creche logo"
      className={cn("object-contain", className)}
    />
  );
}
