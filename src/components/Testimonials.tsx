import { Quote } from "lucide-react";
import { SectionHeading } from "./Services";
import { Reveal } from "./Reveal";

const testimonials = [
  {
    quote:
      "Our team was drowning in manual data entry. Co-Create rebuilt our lead flow in Zapier and we instantly got hours back every week. Reliable, clear, and genuinely fast.",
    name: "Marketing Agency Owner",
    role: "GoHighLevel client",
  },
  {
    quote:
      "The n8n AI agent handles our social content end to end now. What used to take a full day happens automatically. Communication was smooth and the system just works.",
    name: "SaaS Founder",
    role: "n8n automation client",
  },
  {
    quote:
      "Xero reports now land in Asana on schedule without anyone lifting a finger. The Make scenario was documented so well we can maintain it ourselves. Highly recommend.",
    name: "Operations Manager",
    role: "Make automation client",
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-24 border-y border-border bg-card/30 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading eyebrow="Testimonials" title="What clients say" />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 80}>
              <figure className="card-elevated flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 motion-safe:active:scale-[0.98]">
                <Quote className="size-8 text-primary/60" />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">
                  "{t.quote}"
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-4">
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-muted-foreground">{t.role}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
