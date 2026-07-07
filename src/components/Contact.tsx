import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";
import { Reveal } from "./Reveal";
import { BookingButton } from "./Calendly";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-28">
      <Reveal className="card-elevated relative overflow-hidden rounded-3xl border border-border bg-card p-8 md:p-14">
        <div className="bg-glow pointer-events-none absolute inset-0" />
        <div className="relative grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Contact
            </span>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Let's automate what's slowing you down.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Tell me about the repetitive tasks eating your team's time. I'll map out an
              automation plan that saves hours and scales with you.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <BookingButton size="lg" />
              <Button asChild variant="outline" size="lg">
                <a href="mailto:cocreatorsph@gmail.com">
                  Send a message <ArrowRight />
                </a>
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <ContactRow
              icon={Mail}
              label="Email"
              value="cocreatorsph@gmail.com"
              href="mailto:cocreatorsph@gmail.com"
            />
            <ContactRow
              icon={Phone}
              label="Phone"
              value="+63 977 640 3297"
              href="tel:+639776403297"
            />
            <ContactRow icon={MapPin} label="Location" value="Manila, Philippines" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-center gap-4 rounded-2xl border border-border bg-secondary/50 p-4 transition-all duration-300 hover:border-primary/40 motion-safe:active:scale-[0.98]">
      <div className="flex size-11 items-center justify-center rounded-xl bg-secondary text-primary">
        <Icon className="size-5" />
      </div>
      <div>
        <div className="text-xs uppercase tracking-wide text-muted-foreground">{label}</div>
        <div className="font-medium">{value}</div>
      </div>
    </div>
  );
  return href ? (
    <a href={href} className="block">
      {content}
    </a>
  ) : (
    content
  );
}

export function Footer() {
  return (
    <footer className="py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <Logo />
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Co-Create — Workflow & AI Automation Specialist.
        </p>
      </div>
    </footer>
  );
}
