import { CalendarClock, Clock, Video } from "lucide-react";
import { SectionHeading } from "./Services";
import { Reveal } from "./Reveal";
import { CalendlyInline } from "./Calendly";

const perks = [
  { icon: Clock, label: "30-minute call" },
  { icon: Video, label: "Google Meet / Zoom" },
  { icon: CalendarClock, label: "Pick a time that suits you" },
];

export function Booking() {
  return (
    <section id="booking" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="Schedule a Meeting"
          title="Book a free consultation"
        />
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Pick a time that works for you and let's map out the automations that
          will save your team hours every week — no commitment, just a friendly chat.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {perks.map((p) => (
            <span
              key={p.label}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-medium text-foreground/80"
            >
              <p.icon className="size-3.5 text-primary" /> {p.label}
            </span>
          ))}
        </div>
      </Reveal>

      <Reveal delay={120} className="mt-10">
        <CalendlyInline />
      </Reveal>
    </section>
  );
}
