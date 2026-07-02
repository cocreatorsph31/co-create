import zapier from "@/assets/logos/zapier.svg";
import make from "@/assets/logos/make.svg";
import n8n from "@/assets/logos/n8n.svg";
import xero from "@/assets/logos/xero.svg";
import asana from "@/assets/logos/asana.svg";
import openai from "@/assets/logos/openai.svg";
import claude from "@/assets/logos/claude.svg";
import googleWorkspace from "@/assets/logos/google-workspace.svg";
import gmail from "@/assets/logos/gmail.svg";
import googleSheets from "@/assets/logos/google-sheets.svg";
import microsoftExcel from "@/assets/logos/microsoft-excel.svg";
import meta from "@/assets/logos/meta.svg";
import facebook from "@/assets/logos/facebook.svg";
import instagram from "@/assets/logos/instagram.svg";
import whatsapp from "@/assets/logos/whatsapp.svg";
import github from "@/assets/logos/github.svg";

type Tool = { name: string; logo: string };

const tools: Tool[] = [
  { name: "Make.com", logo: make },
  { name: "n8n", logo: n8n },
  { name: "Zapier", logo: zapier },
  { name: "Xero", logo: xero },
  { name: "Asana", logo: asana },
  { name: "OpenAI", logo: openai },
  { name: "Claude AI", logo: claude },
  { name: "Google Workspace", logo: googleWorkspace },
  { name: "Gmail", logo: gmail },
  { name: "Google Sheets", logo: googleSheets },
  { name: "Microsoft Excel", logo: microsoftExcel },
  { name: "Meta", logo: meta },
  { name: "Facebook", logo: facebook },
  { name: "Instagram", logo: instagram },
  { name: "WhatsApp", logo: whatsapp },
  { name: "GitHub", logo: github },
];

// Split the tools into 3 balanced rows for the marquee.
function chunk<T>(arr: T[], rows: number): T[][] {
  const out: T[][] = Array.from({ length: rows }, () => []);
  arr.forEach((item, i) => out[i % rows].push(item));
  return out;
}

const rows = chunk(tools, 3);

function Pill({ tool }: { tool: Tool }) {
  return (
    <span className="shrink-0 flex items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground/80 transition-colors hover:border-primary/40 hover:text-primary">
      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white shadow-sm">
        <img
          src={tool.logo}
          alt={`${tool.name} logo`}
          loading="lazy"
          className="h-4 w-4 object-contain"
        />
      </span>
      <span className="whitespace-nowrap font-medium">{tool.name}</span>
    </span>
  );
}

function MarqueeRow({
  items,
  direction,
  duration,
}: {
  items: Tool[];
  direction: "left" | "right";
  duration: number;
}) {
  // Repeat items so a single group always overflows the viewport, then render
  // two identical groups. Animating the track by -50% loops seamlessly with no
  // visible gap or reset.
  const group = [...items, ...items, ...items];
  return (
    <div className="marquee">
      <div
        className="marquee-track"
        data-direction={direction}
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        {[...group, ...group].map((t, i) => (
          <Pill key={`${t.name}-${i}`} tool={t} />
        ))}
      </div>
    </div>
  );
}

export function Stack() {
  // Row 1 → Left to Right, Row 2 → Right to Left, Row 3 → Left to Right.
  const directions: Array<"left" | "right"> = ["right", "left", "right"];
  return (
    <section id="tools" className="scroll-mt-24 py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Tools & platforms I build with
        </p>
        <div className="space-y-3">
          {rows.map((items, i) => (
            <MarqueeRow
              key={i}
              items={items}
              direction={directions[i]}
              duration={38 + i * 6}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
