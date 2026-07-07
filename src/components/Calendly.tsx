import { useCallback, useEffect, useState } from "react";
import { X, CalendarCheck } from "lucide-react";
import { Button, type buttonVariants } from "@/components/ui/button";
import { useTheme } from "./ThemeProvider";
import type { VariantProps } from "class-variance-authority";

/**
 * Calendly scheduling link.
 * 👉 Replace this with your personal Calendly URL, e.g.
 *    "https://calendly.com/your-name/30min"
 */
export const CALENDLY_URL = "https://calendly.com/cocreatorsph/consultation";

function buildEmbedUrl(url: string, theme: "light" | "dark") {
  const u = new URL(url);
  u.searchParams.set("hide_gdpr_banner", "1");
  u.searchParams.set("hide_landing_page_details", "1");
  u.searchParams.set("primary_color", "22c55e");
  if (theme === "dark") {
    u.searchParams.set("background_color", "0b0f0d");
    u.searchParams.set("text_color", "e8faef");
  } else {
    u.searchParams.set("background_color", "ffffff");
    u.searchParams.set("text_color", "1a2b22");
  }
  return u.toString();
}

/** Full-width inline Calendly embed used inside a page section. */
export function CalendlyInline() {
  const { theme } = useTheme();
  return (
    <div className="card-elevated overflow-hidden rounded-3xl border border-border bg-card">
      <iframe
        title="Schedule a meeting with Co-Create"
        src={buildEmbedUrl(CALENDLY_URL, theme)}
        className="h-[70vh] min-h-[560px] w-full"
        loading="lazy"
      />
    </div>
  );
}

type BookingButtonProps = VariantProps<typeof buttonVariants> & {
  className?: string;
  label?: string;
};

/** CTA button that opens the Calendly scheduler in a responsive modal. */
export function BookingButton({
  variant = "default",
  size = "lg",
  className,
  label = "Book a Free Consultation",
}: BookingButtonProps) {
  const [open, setOpen] = useState(false);
  const { theme } = useTheme();

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, close]);

  return (
    <>
      <Button
        type="button"
        variant={variant}
        size={size}
        className={className}
        onClick={() => setOpen(true)}
      >
        <CalendarCheck /> {label}
      </Button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Schedule a meeting"
          onClick={close}
        >
          <div
            className="lightbox-panel relative flex h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border/60 px-5 py-3">
              <span className="flex items-center gap-2 text-sm font-semibold">
                <CalendarCheck className="size-4 text-primary" /> Book a Free Consultation
              </span>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="flex size-9 items-center justify-center rounded-full border border-border text-foreground transition-all hover:border-primary/50 hover:text-primary motion-safe:active:scale-90"
              >
                <X className="size-4.5" />
              </button>
            </div>
            <iframe
              title="Schedule a meeting with Co-Create"
              src={buildEmbedUrl(CALENDLY_URL, theme)}
              className="w-full flex-1"
            />
          </div>
        </div>
      )}
    </>
  );
}
