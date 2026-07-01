import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-28">
      <img
        src={heroBg}
        alt=""
        aria-hidden
        width={1536}
        height={1024}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
      <div className="bg-glow pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
          <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
          Available for automation projects
        </div>

        <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.05] md:text-6xl lg:text-7xl">
          Workflow & AI automation that makes your business{" "}
          <span className="text-gradient">run itself.</span>
        </h1>

        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          I design smart automation systems with Zapier, Make, and n8n — connecting your
          tools, eliminating repetitive work, and helping teams scale faster.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button asChild size="lg">
            <a href="#contact">
              Start automating <ArrowRight />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href="#work">View projects</a>
          </Button>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <MapPin className="size-4 text-primary" /> Manila, Philippines
          </span>
          <span>Zapier Certified Expert</span>
          <span>Make Advanced Certified</span>
        </div>
      </div>
    </section>
  );
}
