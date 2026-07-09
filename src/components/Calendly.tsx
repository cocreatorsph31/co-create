import { useEffect, useRef, useState } from "react";
import { CalendarCheck } from "lucide-react";
import { Button, type buttonVariants } from "@/components/ui/button";
import type { VariantProps } from "class-variance-authority";

export const CALENDLY_URL = "https://calendly.com/cocreatorsph/30-minutes-meeting";

const CALENDLY_WIDGET_CSS = "https://assets.calendly.com/assets/external/widget.css";
const CALENDLY_WIDGET_JS = "https://assets.calendly.com/assets/external/widget.js";
const CALENDLY_CSS_ID = "calendly-widget-css";
const CALENDLY_SCRIPT_ID = "calendly-widget-js";

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: { url: string; parentElement: HTMLElement }) => void;
    };
  }
}

let calendlyScriptPromise: Promise<void> | null = null;

function loadCalendlyCss() {
  if (typeof document === "undefined" || document.getElementById(CALENDLY_CSS_ID)) {
    return;
  }

  const link = document.createElement("link");
  link.id = CALENDLY_CSS_ID;
  link.rel = "stylesheet";
  link.href = CALENDLY_WIDGET_CSS;
  document.head.appendChild(link);
}

function loadCalendlyScript() {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return Promise.reject(new Error("Calendly is only available in the browser."));
  }

  loadCalendlyCss();

  if (window.Calendly?.initInlineWidget) {
    return Promise.resolve();
  }

  if (calendlyScriptPromise) {
    return calendlyScriptPromise;
  }

  calendlyScriptPromise = new Promise((resolve, reject) => {
    document.getElementById(CALENDLY_SCRIPT_ID)?.remove();

    const script = document.createElement("script");
    script.id = CALENDLY_SCRIPT_ID;
    script.src = CALENDLY_WIDGET_JS;
    script.async = true;
    script.addEventListener(
      "load",
      () => {
        if (window.Calendly?.initInlineWidget) {
          resolve();
          return;
        }

        calendlyScriptPromise = null;
        reject(new Error("Calendly loaded without the inline widget."));
      },
      { once: true },
    );
    script.addEventListener(
      "error",
      () => {
        calendlyScriptPromise = null;
        script.remove();
        reject(new Error("Calendly could not be loaded."));
      },
      { once: true },
    );
    document.body.appendChild(script);
  });

  return calendlyScriptPromise;
}

type BookingButtonProps = VariantProps<typeof buttonVariants> & {
  className?: string;
  label?: string;
};

/** CTA button that takes visitors to the on-page Calendly scheduler. */
export function BookingButton({
  variant = "default",
  size = "lg",
  className,
  label = "Book a Meeting",
}: BookingButtonProps) {
  return (
    <div className="inline-flex flex-col items-start gap-2">
      <Button asChild variant={variant} size={size} className={className}>
        <a href="#booking">
          <CalendarCheck /> {label}
        </a>
      </Button>
    </div>
  );
}

export function CalendlyInlineWidget({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    loadCalendlyScript()
      .then(() => {
        if (!mounted || !containerRef.current) return;

        containerRef.current.innerHTML = "";
        window.Calendly?.initInlineWidget({
          url: CALENDLY_URL,
          parentElement: containerRef.current,
        });
        setLoading(false);
      })
      .catch(() => {
        if (!mounted) return;
        setError("Sorry, the scheduler could not load right now. Please try again in a moment.");
        setLoading(false);
      });

    return () => {
      mounted = false;
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, []);

  return (
    <div className={className}>
      {loading && (
        <div className="flex min-h-[620px] items-center justify-center bg-background/45 px-6 text-center text-sm text-muted-foreground">
          Loading scheduler...
        </div>
      )}
      {error && (
        <div className="flex min-h-[420px] items-center justify-center bg-background/45 px-6 text-center text-sm text-muted-foreground">
          {error}
        </div>
      )}
      <div
        ref={containerRef}
        className={loading || error ? "hidden" : "min-h-[720px] w-full"}
      />
    </div>
  );
}
