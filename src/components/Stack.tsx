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

// Split the tools into 3 balanced rows for the marquee.
function chunk<T>(arr: T[], rows: number): T[][] {
  const out: T[][] = Array.from({ length: rows }, () => []);
  arr.forEach((item, i) => out[i % rows].push(item));
  return out;
}

const rows = chunk(tools, 3);

function Pill({ label }: { label: string }) {
  return (
    <span className="shrink-0 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-foreground/80 transition-colors hover:border-primary/40 hover:text-primary">
      {label}
    </span>
  );
}

function MarqueeRow({
  items,
  direction,
  duration,
}: {
  items: string[];
  direction: "left" | "right";
  duration: number;
}) {
  return (
    <div className="marquee">
      <div
        className="marquee-track"
        data-direction={direction}
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        {/* Duplicate the set so the -50% loop is seamless */}
        {[...items, ...items].map((t, i) => (
          <Pill key={`${t}-${i}`} label={t} />
        ))}
      </div>
    </div>
  );
}

export function Stack() {
  return (
    <section className="border-y border-border py-8">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Tools & platforms I build with
        </p>
        <div className="space-y-3">
          {rows.map((items, i) => (
            <MarqueeRow
              key={i}
              items={items}
              direction={i % 2 === 0 ? "left" : "right"}
              duration={38 + i * 6}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
