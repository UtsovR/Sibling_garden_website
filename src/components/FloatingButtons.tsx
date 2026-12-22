import { whatsappUrl, GENERAL_GREETING } from "@/lib/whatsapp";

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="currentColor">
      <path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.1.6 4.1 1.6 5.9L4 29l8.4-1.6c1.7.9 3.6 1.4 5.6 1.4h.1c6.6 0 11.9-5.3 11.9-11.9C29.9 8.3 22.6 3 16 3zm0 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-5 1 1.1-4.8-.3-.4c-1.1-1.6-1.7-3.5-1.7-5.4C4.7 9 9.8 4.9 16 4.9S27.3 9 27.3 14.9 22.2 24.8 16 24.8zm5.5-7.3c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6-.1-.2-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.1 1.3 3.4c.2.2 2.3 3.5 5.6 4.9.8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.7 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.1-.3-.2-.6-.3z" />
    </svg>
  );
}

/**
 * Compact WhatsApp shortcut; admission links remain in the navigation and footer.
 */
export function FloatingButtons() {
  return (
    <div className="fixed right-3 bottom-3 z-40 sm:right-5 sm:bottom-5">
      <a
        href={whatsappUrl(GENERAL_GREETING)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-whatsapp text-card shadow-soft transition-transform hover:scale-105 active:scale-95"
      >
        <WhatsAppGlyph className="h-7 w-7" />
      </a>
    </div>
  );
}
