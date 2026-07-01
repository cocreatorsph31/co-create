import { SectionHeading } from "./Services";
import { Reveal } from "./Reveal";

const experience = [
  {
    role: "Workflow & AI Automation Specialist",
    company: "Freelance / Remote",
    points: [
      "Designed and implemented automated workflows using Zapier, Make (Integromat), and n8n to streamline business operations.",
      "Integrated Google Sheets, Airtable, Slack, Gmail, Notion, HubSpot, and Trello for seamless data synchronization.",
      "Built AI-powered automations using the OpenAI API, webhooks, and REST APIs for content generation, support, and lead management.",
      "Configured multi-step workflows with conditional logic, filters, routers, and error handling for reliable automation.",
      "Automated lead capture, CRM updates, email sequences, appointment scheduling, and client onboarding.",
      "Monitored, tested, and optimized systems to ensure consistent performance and scalability.",
    ],
  },
  {
    role: "Zapier, Make & n8n Automation Specialist",
    company: "Freelance",
    points: [
      "Automated lead generation, CRM management, and email workflows using Zapier, Make, and n8n.",
      "Integrated Google Sheets, Airtable, Slack, Gmail, Notion, and HubSpot into unified automated workflows.",
      "Configured conditional logic, routers, filters, and webhooks to trigger real-time business processes.",
      "Developed AI-powered automations with the OpenAI API to streamline customer support and content creation.",
      "Reduced manual data entry and repetitive tasks through intelligent workflow automation.",
      "Optimized existing systems to improve speed, reliability, and operational efficiency.",
    ],
  },
];

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 border-y border-border bg-card/30 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading eyebrow="Experience" title="Where I've made an impact" />
        </Reveal>

        <div className="mt-12 space-y-6">
          {experience.map((job, i) => (
            <Reveal key={job.role} delay={i * 100}>
              <div className="relative rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/40 md:p-8">
                <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
                  <h3 className="text-xl font-semibold">{job.role}</h3>
                  <span className="text-sm font-medium text-primary">{job.company}</span>
                </div>
                <ul className="mt-5 grid gap-3 md:grid-cols-2">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm text-muted-foreground">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                      <span className="leading-relaxed">{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
