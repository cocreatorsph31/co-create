import { useCallback, useEffect, useState } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  Clock,
  CalendarClock,
  DollarSign,
  Boxes,
  Workflow,
  Bot,
  Cloud,
  FileSpreadsheet,
  Video,
  Target,
  CheckCircle2,
  Circle,
  ArrowUpRight,
} from "lucide-react";
import { SectionHeading } from "./Services";
import { Reveal } from "./Reveal";
import xeroAsana from "@/assets/portfolio/xero-asana-make.jpg";
import contentRepurposing from "@/assets/portfolio/content-repurposing.jpg";

type CaseStudy = {
  meta: { icon: React.ElementType; label: string; value: string }[];
  overview: string[];
  objectives?: string[];
  workflow: { title: string; body: string }[];
  deliverable?: string;
  focus?: string;
  progressDone?: string[];
  progressUpcoming?: string[];
  technologies: string[];
};

type Project = {
  title: string;
  description: string;
  tags: string[];
  image: string;
  width: number;
  height: number;
  caseStudy?: CaseStudy;
};

const projects: Project[] = [
  {
    title: "Content Repurposing Automation using Zapier & Make",
    description:
      "Turns a single uploaded audio or video file into blog articles and social posts with AI, logging, filters and routing.",
    tags: ["Zapier", "Make.com", "OpenAI", "AI"],
    image: contentRepurposing,
    width: 1600,
    height: 1008,
    caseStudy: {
      meta: [
        { icon: Workflow, label: "Category", value: "Workflow Automation" },
        { icon: Boxes, label: "Platforms", value: "Zapier · Make.com" },
        { icon: Bot, label: "AI Model", value: "OpenAI" },
        { icon: Cloud, label: "Source", value: "Google Drive / OneDrive" },
        { icon: FileSpreadsheet, label: "Logging", value: "Google Sheets / Excel" },
        { icon: Video, label: "Deliverable", value: "Loom Walkthrough" },
      ],
      overview: [
        "This automation streamlines content repurposing by automatically converting uploaded audio or video files into multiple content formats for different platforms.",
        "The workflow demonstrates advanced automation using both Zapier and Make while integrating AI-powered content generation and social media preparation.",
      ],
      objectives: [
        "Monitor a Google Drive or Microsoft OneDrive folder for newly uploaded audio or video files.",
        "Automatically trigger the workflow when a new file is detected.",
        "Generate a transcript from the uploaded media.",
        "Use AI (OpenAI) to create two different blog articles, plus an Instagram post and a LinkedIn post for each article.",
        "Log every automation step into a Google Sheet or Microsoft Excel spreadsheet.",
        "Include at least one Filter step to control the workflow based on chosen conditions.",
        "Include at least one Path/Router that directs the workflow depending on specific criteria before publishing.",
      ],
      workflow: [
        {
          title: "Step 1 — Trigger",
          body: "Detect when a new audio or video file is uploaded to Google Drive or Microsoft OneDrive.",
        },
        {
          title: "Step 2 — Generate Transcript",
          body: "Convert the uploaded media into text using an AI transcription service.",
        },
        {
          title: "Step 3 — AI Content Generation",
          body: "Generate Blog Article #1 and Blog Article #2 using OpenAI or an equivalent AI model.",
        },
        {
          title: "Step 4 — Social Media Content",
          body: "For each generated blog article, create an Instagram caption and a LinkedIn post.",
        },
        {
          title: "Step 5 — Logging",
          body: "Record every completed step into Google Sheets or Microsoft Excel, including timestamp, file name, current step, processing status, and generated outputs.",
        },
        {
          title: "Step 6 — Filter",
          body: "Continue only when predefined conditions are met — for example, the transcript exceeds a minimum word count or a required keyword exists.",
        },
        {
          title: "Step 7 — Path / Router",
          body: "Route the workflow across multiple paths: if the generated content contains a specific keyword, continue to social media posts; otherwise stop or follow an alternate processing path.",
        },
      ],
      deliverable:
        "The project includes a Loom recording demonstrating the complete automation built in both Zapier and Make — showcasing the workflow from file upload through AI-powered content creation, logging, filtering, routing, and content preparation.",
      technologies: [
        "Zapier",
        "Make.com",
        "OpenAI",
        "Google Drive",
        "Microsoft OneDrive",
        "Google Sheets",
        "Microsoft Excel",
        "Instagram",
        "LinkedIn",
        "Automation",
        "AI",
        "Workflow Integration",
      ],
    },
  },
  {
    title: "Trial Project: Automating Xero Report Delivery to Asana",
    description:
      "A Make (Integromat) automation that generates a Xero Account Transactions CSV and attaches it to a completed Asana task.",
    tags: ["Make.com", "Xero API", "Asana API", "CSV"],
    image: xeroAsana,
    width: 1600,
    height: 1008,
    caseStudy: {
      meta: [
        { icon: Clock, label: "Estimated Time", value: "4–5 hours" },
        { icon: CalendarClock, label: "Due Date", value: "Within 5 business days of acceptance" },
        { icon: DollarSign, label: "Compensation", value: "$100 Flat Fee" },
        { icon: Workflow, label: "Platform", value: "Make (Integromat)" },
        { icon: Boxes, label: "Integrations", value: "Make · Xero · Asana" },
      ],
      overview: [
        "One of the client's requirements is to automate the generation and delivery of the Account Transactions report from Xero whenever an Asana task is marked as complete.",
        "Although the Xero API does not provide direct access to the General Ledger Detail report, the Account Transactions report serves as an equivalent alternative. The automation retrieves the transaction data, generates a CSV file that closely matches the report downloaded manually from Xero, and uploads it as an attachment to the completed Asana task.",
      ],
      workflow: [
        {
          title: "Step 1 — Trigger",
          body: "Detect when an Asana task is marked as Completed.",
        },
        {
          title: "Step 2 — Query Xero",
          body: "Authenticate with a Xero organization and retrieve Account Transactions for the previous calendar year (January 1 through December 31). Generate a CSV file that closely matches the formatting of the downloadable Account Transactions report available in Xero.",
        },
        {
          title: "Step 3 — Upload to Asana",
          body: "Attach the generated CSV file to the completed Asana task automatically.",
        },
      ],
      focus:
        "For this portfolio project, the current implementation focuses only on the Make.com automation. Future phases (Xero configuration, advanced formatting, and production deployment) will be completed separately.",
      progressDone: ["Make Automation"],
      progressUpcoming: ["Xero API", "CSV Formatting", "Asana Attachment Upload"],
      technologies: [
        "Make.com",
        "Xero API",
        "Asana API",
        "CSV",
        "OAuth 2.0",
        "Automation",
        "API Integration",
      ],
    },
  },
];

export function Portfolio() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i + 1) % projects.length)),
    [],
  );
  const prev = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i - 1 + projects.length) % projects.length)),
    [],
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [openIndex, close, next, prev]);

  return (
    <section id="portfolio" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-28">
      <Reveal>
        <SectionHeading eyebrow="Portfolio" title="Project gallery" />
      </Reveal>

      <div className="mt-12 grid gap-8 sm:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 80}>
            <button
              type="button"
              onClick={() => setOpenIndex(i)}
              aria-label={`View ${p.title} case study`}
              className="card-elevated group relative block w-full overflow-hidden rounded-2xl border border-border bg-card text-left transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow motion-safe:active:scale-[0.99]"
            >
              <img
                src={p.image}
                alt={p.title}
                loading="lazy"
                width={p.width}
                height={p.height}
                className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-background/70 px-3 py-1 text-xs font-medium text-foreground opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                <ZoomIn className="size-3.5" /> View case study
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {openIndex !== null && (
        <Lightbox
          project={projects[openIndex]}
          onClose={close}
          onNext={projects.length > 1 ? next : undefined}
          onPrev={projects.length > 1 ? prev : undefined}
        />
      )}
    </section>
  );
}

function Lightbox({
  project,
  onClose,
  onNext,
  onPrev,
}: {
  project: Project;
  onClose: () => void;
  onNext?: () => void;
  onPrev?: () => void;
}) {
  const [zoomed, setZoomed] = useState(false);
  const cs = project.caseStudy;

  return (
    <div
      className="lightbox-overlay fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-background/80 p-4 backdrop-blur-md sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
    >
      <div
        className="lightbox-panel relative my-4 w-full max-w-5xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute -top-2 right-0 z-10 flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-lg transition-all hover:border-primary/50 hover:text-primary motion-safe:active:scale-90 sm:-right-2"
        >
          <X className="size-5" />
        </button>

        {/* Image */}
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
          {onPrev && (
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous project"
              className="absolute left-3 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/70 text-foreground backdrop-blur transition-all hover:border-primary/50 hover:text-primary motion-safe:active:scale-90"
            >
              <ChevronLeft className="size-5" />
            </button>
          )}
          {onNext && (
            <button
              type="button"
              onClick={onNext}
              aria-label="Next project"
              className="absolute right-3 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/70 text-foreground backdrop-blur transition-all hover:border-primary/50 hover:text-primary motion-safe:active:scale-90"
            >
              <ChevronRight className="size-5" />
            </button>
          )}
          <div className={zoomed ? "max-h-[85vh] overflow-auto" : ""}>
            <img
              src={project.image}
              alt={project.title}
              width={project.width}
              height={project.height}
              onClick={() => setZoomed((z) => !z)}
              className={`w-full transition-transform duration-500 ease-out ${
                zoomed ? "scale-125 cursor-zoom-out" : "cursor-zoom-in"
              }`}
              style={{ transformOrigin: "top center" }}
            />
          </div>
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-background/70 px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur transition-colors hover:text-primary"
          >
            <ZoomIn className="size-3.5" /> {zoomed ? "Reset" : "Zoom in"}
          </button>
        </div>

        {/* Case study panel */}
        {cs && (
          <div className="mt-6 space-y-6">
            <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Project Information
              </span>
              <h2 className="mt-2 text-2xl font-bold md:text-3xl">{project.title}</h2>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {cs.meta.map((m) => (
                  <div
                    key={m.label}
                    className="flex items-start gap-3 rounded-xl border border-border bg-secondary/40 p-4"
                  >
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                      <m.icon className="size-4.5" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wide text-muted-foreground">
                        {m.label}
                      </div>
                      <div className="mt-0.5 text-sm font-medium">{m.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Overview */}
            <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
              <h3 className="flex items-center gap-2 text-lg font-semibold">
                <ArrowUpRight className="size-5 text-primary" /> Project Overview
              </h3>
              <div className="mt-4 space-y-3">
                {cs.overview.map((p, i) => (
                  <p key={i} className="text-sm leading-relaxed text-muted-foreground">
                    {p}
                  </p>
                ))}
              </div>
            </div>

            {/* Objectives */}
            {cs.objectives && (
              <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
                <h3 className="flex items-center gap-2 text-lg font-semibold">
                  <Target className="size-5 text-primary" /> Project Objectives
                </h3>
                <ul className="mt-4 space-y-3">
                  {cs.objectives.map((o, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm leading-relaxed">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span className="text-muted-foreground">{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Workflow */}
            <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
              <h3 className="flex items-center gap-2 text-lg font-semibold">
                <Workflow className="size-5 text-primary" /> Workflow
              </h3>
              <div className="mt-5 space-y-4">
                {cs.workflow.map((step, i) => (
                  <div key={i} className="rounded-xl border border-border bg-secondary/40 p-4">
                    <div className="flex items-center gap-3">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                        {i + 1}
                      </span>
                      <h4 className="text-sm font-semibold">{step.title}</h4>
                    </div>
                    <p className="mt-2 pl-10 text-sm leading-relaxed text-muted-foreground">
                      {step.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Deliverable */}
            {cs.deliverable && (
              <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
                <h3 className="flex items-center gap-2 text-lg font-semibold">
                  <Video className="size-5 text-primary" /> Deliverable
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {cs.deliverable}
                </p>
              </div>
            )}

            {/* Current focus + progress */}
            {cs.focus && (
              <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
                <h3 className="text-lg font-semibold">Current Focus</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{cs.focus}</p>

                {(cs.progressDone || cs.progressUpcoming) && (
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-primary/30 bg-primary/5 p-4">
                      <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                        <span className="inline-block size-2 rounded-full bg-primary" /> Current
                        Progress
                      </div>
                      <ul className="mt-3 space-y-2">
                        {(cs.progressDone ?? []).map((item) => (
                          <li key={item} className="flex items-center gap-2 text-sm">
                            <CheckCircle2 className="size-4 text-primary" /> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-border bg-secondary/40 p-4">
                      <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                        <span className="inline-block size-2 rounded-full bg-muted-foreground/50" />{" "}
                        Upcoming
                      </div>
                      <ul className="mt-3 space-y-2">
                        {(cs.progressUpcoming ?? []).map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-sm text-muted-foreground"
                          >
                            <Circle className="size-4" /> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Technologies */}
            <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
              <h3 className="text-lg font-semibold">Technologies</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {cs.technologies.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
