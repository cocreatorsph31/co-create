import { CalendarClock, CheckCircle2 } from "lucide-react";
import { Reveal } from "./Reveal";
import { CalendlyInlineWidget } from "./Calendly";

const expectations = [
  "A discussion about your current workflow and business challenges.",
  "Identify opportunities where automation can save you time and reduce manual work.",
  "Recommendations for the best tools and technologies for your business.",
  "A chance to ask questions about your project or ideas.",
  "Clear next steps after the meeting.",
];

export function Booking() {
  return (
    <section id="booking" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-28">
      <Reveal>
        <div className="card-elevated relative overflow-hidden rounded-3xl border border-border bg-card p-6 md:p-10">
          <div className="bg-glow pointer-events-none absolute inset-0 opacity-70" />
          <div className="relative">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <span className="size-2 rounded-full bg-primary shadow-glow" />
              Schedule a Meeting
            </div>

            <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start">
              <div>
                <h2 className="text-3xl font-bold md:text-5xl">Book Your Meeting</h2>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                  <p>
                    Thank you for your interest in working with Co•Create! This meeting is a
                    chance for us to understand your business, discuss your goals, and explore
                    how automation and AI can help streamline your workflows.
                  </p>
                  <p>
                    Whether you're looking to automate repetitive tasks, integrate your existing
                    tools, or build custom AI solutions, we'll discuss the best approach for your
                    needs.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-secondary/40 p-5">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                    <CalendarClock className="size-5" />
                  </div>
                  <h3 className="text-lg font-semibold">What to Expect</h3>
                </div>

                <div className="mt-5 space-y-3">
                  {expectations.map((item) => (
                    <div
                      key={item}
                      className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-primary/20 bg-primary/10 p-5 text-sm leading-relaxed text-foreground/85">
              <p>
                We're looking forward to learning more about your business and helping you build
                smarter, more efficient workflows.
              </p>
              <p className="mt-3">
                Once you've reviewed the information above, simply choose a date and time below
                that works best for you.
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={120} className="mt-6">
        <div className="card-elevated overflow-hidden rounded-3xl border border-border bg-card shadow-2xl">
          <CalendlyInlineWidget />
        </div>
      </Reveal>
    </section>
  );
}
