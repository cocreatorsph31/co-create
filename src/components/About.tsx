import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "./Reveal";
import heroBg from "@/assets/hero-bg.jpg";

const highlights = [
  "Workflow Automation",
  "AI Solutions",
  "API Integrations",
  "Process Optimization",
];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-28">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <Reveal>
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
              <Sparkles className="size-3.5 text-primary" />
              Personal brand
            </div>

            <div className="mt-6">
              <span className="logo-glow font-display text-4xl font-bold tracking-tight md:text-5xl">
                <span className="logo-gradient">Co·Create</span>
                <span className="ml-1 inline-block h-2 w-2 rounded-full bg-primary align-middle shadow-glow" />
              </span>
            </div>

            <p className="mt-3 text-lg font-medium text-primary">
              We are created to create.
            </p>

            <p className="mt-6 text-muted-foreground">
              Co-Create is a personal brand specializing in automation, AI
              solutions, workflow optimization, API integrations, and business
              process improvement. I help teams connect their tools, remove
              repetitive work, and build systems that run themselves.
            </p>

            <p className="mt-4 text-muted-foreground">
              <span className="font-semibold text-foreground">Mission:</span>{" "}
              to give people back their time — designing intelligent, reliable
              automations that let businesses focus on the work that truly
              matters.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {highlights.map((h) => (
                <span
                  key={h}
                  className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-medium text-foreground/80"
                >
                  {h}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild size="lg">
                <a href="#portfolio">
                  View Portfolio <ArrowRight />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#services">Explore my work</a>
              </Button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="card-elevated relative overflow-hidden rounded-3xl border border-border">
            <img
              src={heroBg}
              alt="Co-Create automation systems"
              width={1536}
              height={1024}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="size-4 text-primary" /> Manila, Philippines
                </span>
                <span>Zapier Certified Expert</span>
                <span>Make Advanced Certified</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
