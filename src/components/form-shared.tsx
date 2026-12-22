/**
 * Shared form atoms and the WhatsApp "ready to send" confirmation state.
 * Forms never store data anywhere — they prepare a message and open WhatsApp.
 */
import { useState, type ReactNode } from "react";
import { Check, Copy, RotateCcw } from "lucide-react";
import { SCHOOL } from "@/config/school";
import { cn } from "@/lib/utils";

export const INPUT_CLS =
  "w-full rounded-2xl border-2 border-border bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 outline-none transition-all focus:border-primary focus:ring-4 focus:ring-pink/25";

export function Field({
  label,
  required,
  error,
  hint,
  children,
  className,
}: {
  label: string;
  required?: boolean | undefined;
  error?: string | undefined;
  hint?: string | undefined;
  children: ReactNode;
  className?: string | undefined;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label className="flex flex-col gap-1.5 font-display text-sm font-medium text-foreground">
        {label}
        {required && (
          <span className="text-destructive" aria-hidden="true">
            {" "}
            *
          </span>
        )}
        {children}
      </label>
      {hint && !error && <p className="text-xs text-muted-foreground">{hint}</p>}
      {error && (
        <p role="alert" className="text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export function ConsentBox({
  checked,
  onChange,
  error,
  children,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  error?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl bg-secondary p-4">
      <label className="flex cursor-pointer items-start gap-3 text-sm text-muted-foreground">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[oklch(0.85_0.07_350)]"
        />
        <span>{children}</span>
      </label>
      {error && (
        <p role="alert" className="mt-2 pl-8 text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Shown after a form opens WhatsApp: an honest state — WhatsApp was opened,
 * the parent still presses Send. Includes a copy-message fallback.
 */
export function WhatsAppReady({
  message,
  onBack,
  heading,
}: {
  message: string;
  onBack: () => void;
  heading: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = message;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
    }
  };

  return (
    <div className="sticker mx-auto max-w-xl p-6 text-center sm:p-8">
      <div className="mx-auto mb-3 w-fit animate-bounce-soft rounded-full bg-mint/60 p-4 text-4xl">🌈</div>
      <h3 className="font-display text-xl font-semibold text-foreground">{heading}</h3>
      <p className="mt-2 text-sm text-muted-foreground">
        Your message is ready in WhatsApp with all your details typed in. Please press{" "}
        <strong className="text-foreground">Send</strong> there to share it with our school team.
      </p>
      <p className="mt-3 text-sm text-muted-foreground">
        Didn't open? Copy the message below and paste it into a WhatsApp chat with{" "}
        <strong className="text-foreground">{SCHOOL.phoneDisplay}</strong>.
      </p>
      <pre className="mt-4 max-h-56 overflow-auto rounded-2xl bg-secondary p-4 text-left text-xs leading-relaxed whitespace-pre-wrap text-foreground">
        {message}
      </pre>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={copy}
          className="btn-lift inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 font-display text-sm font-semibold text-cream"
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? "Copied!" : "Copy Message"}
        </button>
        <button
          type="button"
          onClick={onBack}
          className="btn-lift inline-flex items-center gap-2 rounded-full border-2 border-navy/15 bg-card px-5 py-2.5 font-display text-sm font-semibold text-foreground"
        >
          <RotateCcw className="h-4 w-4" />
          Edit My Details
        </button>
      </div>
      <p className="mt-4 text-xs text-muted-foreground">
        Nothing you typed is saved on this website — once you close this page, it's gone.
      </p>
    </div>
  );
}

export function isPhoneValid(v: string): boolean {
  return /^[+()\-0-9\s]{8,15}$/.test(v.trim());
}
