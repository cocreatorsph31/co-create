import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const FULL = "Co·Create";

export function Hero() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      setCount(FULL.length);
      setDone(true);
      return;
    }

    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setCount(i);
      if (i >= FULL.length) {
        window.clearInterval(id);
        window.setTimeout(() => setDone(true), 300);
      }
    }, 140);

    return () => window.clearInterval(id);
  }, []);

  const typed = FULL.slice(0, count);

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      <div className="bg-glow pointer-events-none absolute inset-0" />

      <div className="relative">
        <h1 className="font-display text-5xl font-bold tracking-tight sm:text-7xl md:text-8xl">
          <span className="logo-gradient">{typed}</span>
          {!done && (
            <span
              aria-hidden
              className="typing-cursor ml-1 inline-block h-[0.82em] w-[4px] translate-y-[0.08em] rounded-sm bg-primary align-middle"
            />
          )}
        </h1>

        <p
          className={`mx-auto mt-8 max-w-xl text-lg text-muted-foreground transition-all duration-700 ease-out sm:text-2xl ${
            done ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          We are created to create
        </p>

        <div
          className={`mt-10 flex flex-wrap items-center justify-center gap-4 transition-all delay-150 duration-700 ease-out ${
            done ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <Button asChild size="lg">
            <a href="#portfolio">
              Explore my work <ArrowRight />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href="#about">Learn more</a>
          </Button>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about"
        className={`absolute bottom-10 text-muted-foreground transition-all duration-700 hover:text-foreground motion-safe:animate-bounce ${
          done ? "opacity-100" : "opacity-0"
        }`}
      >
        <ChevronDown className="size-6" />
      </a>
    </section>
  );
}
