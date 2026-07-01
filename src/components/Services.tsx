import { Workflow, Bot, Plug, Database, Mail, Gauge } from "lucide-react";
import { Reveal } from "./Reveal";

const services = [
  {
    icon: Workflow,
    title: "Workflow Automation",
    desc: "Multi-step automations in Zapier, Make, n8n, GoHighLevel and Pabbly with conditional logic, routers, filters and error handling.",
  },
  {
    icon: Bot,
    title: "AI-Powered Automation",
    desc: "AI agents and workflows built on the OpenAI API for content generation, customer support, and intelligent lead management.",
  },
  {
    icon: Plug,
    title: "API & App Integration",
    desc: "Seamless connections between Google Sheets, Airtable, Slack, Gmail, Notion, HubSpot, Trello and REST APIs via webhooks.",
  },
  {
    icon: Mail,
    title: "CRM & Marketing Automation",
    desc: "Lead capture, CRM updates, email sequences, appointment scheduling and client onboarding on HubSpot, GoHighLevel & ActiveCampaign.",
  },
  {
    icon: Database,
    title: "Data Synchronization",
    desc: "Keep your business apps in sync with reliable, real-time data flows and structured management in Sheets, Airtable and Notion.",
  },
  {
    icon: Gauge,
    title: "Process Optimization",
    desc: "Audit, test and optimize existing systems to improve speed, reliability, and scalability while cutting manual workload.",
  },
];

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-28">
      <Reveal>
        <SectionHeading eyebrow="Services" title="What I automate for you" />
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 80}>
            <div className="card-elevated group h-full rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 motion-safe:active:scale-[0.98]">
              <div className="flex size-12 items-center justify-center rounded-xl border border-border bg-secondary text-primary transition-colors group-hover:border-primary/40">
                <s.icon className="size-6" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="max-w-2xl">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
        {eyebrow}
      </span>
      <h2 className="mt-3 text-3xl font-bold md:text-4xl">{title}</h2>
    </div>
  );
}
