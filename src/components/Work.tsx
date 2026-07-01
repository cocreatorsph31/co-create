import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./Services";
import { Reveal } from "./Reveal";

const projects = [
  {
    platform: "Zapier",
    title: "AI Content Repurposing",
    desc: "Turns a single long-form piece into platform-ready content across channels automatically using AI.",
  },
  {
    platform: "Zapier",
    title: "Asana CRM Automation",
    desc: "Transformed Asana into a lightweight CRM with automated task creation, status syncing, and follow-ups.",
  },
  {
    platform: "Zapier",
    title: "Automated Leads Enrichment",
    desc: "Enriches inbound leads with company and contact data before routing them to the right pipeline.",
  },
  {
    platform: "n8n",
    title: "Social Media AI Agent",
    desc: "An autonomous AI agent that drafts, schedules, and manages social media content end to end.",
  },
  {
    platform: "Make",
    title: "Xero → Asana Report Delivery",
    desc: "Automated the generation and delivery of Xero financial reports straight into Asana on schedule.",
  },
];

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-28">
      <SectionHeading eyebrow="Selected Work" title="Automation project highlights" />

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article
            key={p.title}
            className="card-elevated group relative flex flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {p.platform}
              </span>
              <ArrowUpRight className="size-5 text-muted-foreground transition-colors group-hover:text-primary" />
            </div>
            <h3 className="mt-6 text-lg font-semibold">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
