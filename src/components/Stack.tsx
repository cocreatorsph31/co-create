const tools = [
  "Zapier",
  "Make",
  "n8n",
  "GoHighLevel",
  "Pabbly Connect",
  "OpenAI API",
  "HubSpot",
  "ActiveCampaign",
  "Airtable",
  "Google Sheets",
  "Notion",
  "Slack",
  "Trello",
  "ClickUp",
  "Google Apps Script",
  "JavaScript",
  "SQL",
  "Webhooks",
  "REST APIs",
];

export function Stack() {
  return (
    <section className="border-y border-border py-8">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Tools & platforms I build with
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {tools.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border bg-card px-4 py-1.5 text-sm text-foreground/80 transition-colors hover:border-primary/40 hover:text-primary"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
