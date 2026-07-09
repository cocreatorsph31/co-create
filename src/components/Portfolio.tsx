import { useCallback, useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight,
  Bot,
  Cloud,
  Code,
  Clock,
  Database,
  FileAudio2,
  FileSpreadsheet,
  FileText,
  Filter,
  FolderPlus,
  Instagram,
  Linkedin,
  Mail,
  MessageSquare,
  Route,
  Send,
  Workflow,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "./Services";
import { Reveal } from "./Reveal";
import { Button } from "@/components/ui/button";
import aiContentRepurposingZapier from "@/assets/portfolio/ai-content-repurposing-zapier.jpg";
import asanaCrmAutomationZapier from "@/assets/portfolio/asana-crm-automation-zapier.jpg";
import automatedLeadsEnrichmentZapier from "@/assets/portfolio/automated-leads-enrichment-zapier.jpg";
import automatedLeadsEnrichmentWebhookMapping from "@/assets/portfolio/automated-leads-enrichment-webhook-mapping.png";
import xeroAsanaMakeScenario from "@/assets/portfolio/xero-asana-make-scenario.png";
import xeroAsanaMakeAttachment from "@/assets/portfolio/xero-asana-make-asana-attachment.png";
import basicN8nWorkflow from "@/assets/portfolio/basic-n8n-workflow.png";

const projectTabs = ["Zapier", "Make", "n8n"] as const;

type ProjectCategory = (typeof projectTabs)[number];

type Project = {
  title: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  image?: string;
  imageAlt?: string;
  supportingImages?: SupportingImage[];
  techStack: IconItem[];
  features: IconItem[];
  flow: string[];
  overview: string;
  businessValue?: string[];
};

type SupportingImage = {
  src: string;
  alt: string;
  caption: string;
};

type IconItem = {
  icon: LucideIcon;
  label: string;
};

function categoryIcon(category: ProjectCategory) {
  if (category === "Zapier") return Zap;
  if (category === "Make") return Workflow;
  return Route;
}

const projectsByCategory: Record<ProjectCategory, Project[]> = {
  Zapier: [
    {
      title: "AI Content Repurposing Automation",
      description:
        "Transform a single uploaded audio or video into AI-generated blogs, social media content, and organized records through an automated workflow built with Zapier and Make.",
      category: "Zapier",
      tags: ["Zapier", "Google Drive", "OpenAI", "Gmail", "LinkedIn", "Instagram"],
      image: aiContentRepurposingZapier,
      imageAlt: "AI Content Repurposing Automation Zapier workflow screenshot",
      techStack: [
        { icon: Zap, label: "Zapier" },
        { icon: Workflow, label: "Make" },
        { icon: Bot, label: "OpenAI" },
        { icon: Cloud, label: "Google Drive" },
        { icon: FileSpreadsheet, label: "Google Sheets" },
      ],
      features: [
        { icon: FileAudio2, label: "AI Transcription" },
        { icon: FileText, label: "Two AI-Generated Blog Posts" },
        { icon: Instagram, label: "Instagram Content" },
        { icon: Linkedin, label: "LinkedIn Content" },
        { icon: FileSpreadsheet, label: "Google Sheets Activity Logging" },
        { icon: Filter, label: "Smart Filters" },
        { icon: Route, label: "Dynamic Paths" },
      ],
      flow: [
        "Upload File",
        "AI Transcript",
        "Blog Posts",
        "Social Media Content",
        "Google Sheets",
      ],
      overview:
        "This automation takes one uploaded media file and turns it into a repeatable content pipeline. It handles transcription, blog generation, social content creation, path-based routing, and structured activity logging.",
    },
    {
      title: "Asana CRM Automation Suite",
      description:
        "Automated lead management in Asana using Zapier, reducing manual work by handling follow-ups, onboarding, document management, and client communications.",
      category: "Zapier",
      tags: ["Zapier", "Asana", "Google Drive", "Gmail", "PDF", "Email Automation"],
      image: asanaCrmAutomationZapier,
      imageAlt: "Asana CRM Automation Suite Zapier workflow screenshot",
      techStack: [
        { icon: Zap, label: "Zapier" },
        { icon: Workflow, label: "Asana" },
        { icon: Cloud, label: "Google Drive" },
        { icon: Mail, label: "Gmail" },
        { icon: FileText, label: "PDF" },
        { icon: Send, label: "Email Automation" },
      ],
      features: [
        { icon: FolderPlus, label: "Automatic Google Drive Folder Creation" },
        { icon: Workflow, label: "Asana Subtask Automation" },
        { icon: Mail, label: "Automated Follow-up Sequences" },
        { icon: Clock, label: "Weekly Quote Reminder Automation" },
        { icon: FileText, label: "Welcome Email with PDF Attachment" },
        { icon: Send, label: "Personalized Service Recommendation Emails" },
      ],
      flow: [
        "Lead Ready",
        "Drive Folder",
        "Asana Subtask",
        "Follow-ups",
        "Quote Reminders",
        "Welcome PDF",
        "Recommendation Emails",
      ],
      overview:
        "This automation turns Asana into a lightweight CRM command center. It creates a dedicated Google Drive folder when a lead is ready to start, generates an Asana subtask linked to the client folder, follows up with unresponsive leads, sends weekly quote reminders, delivers a welcome email with a PDF after approval, and sends tailored maintenance recommendation emails after completion.",
    },
    {
      title: "Automated Lead Enrichment & Qualification",
      description:
        "An intelligent Zapier workflow that captures new leads, enriches company data, prioritizes prospects, and routes high-value leads to sales.",
      category: "Zapier",
      tags: ["Zapier", "Youform", "Webhooks", "Apollo API", "Google Sheets", "Slack", "Gmail", "AI by Zapier"],
      image: automatedLeadsEnrichmentZapier,
      imageAlt: "Automated Lead Enrichment and Qualification Zapier workflow screenshot",
      supportingImages: [
        {
          src: automatedLeadsEnrichmentWebhookMapping,
          alt: "Webhook payload and lead data mapping screenshot",
          caption: "Webhook payload and lead data mapping.",
        },
      ],
      techStack: [
        { icon: Zap, label: "Zapier" },
        { icon: FileText, label: "Youform" },
        { icon: Code, label: "Webhooks" },
        { icon: Database, label: "Apollo API" },
        { icon: FileSpreadsheet, label: "Google Sheets" },
        { icon: MessageSquare, label: "Slack" },
        { icon: Mail, label: "Gmail" },
        { icon: Bot, label: "AI by Zapier" },
      ],
      features: [
        { icon: Code, label: "Receives leads from a webhook in real time" },
        { icon: Database, label: "Enriches company information using Apollo API" },
        { icon: Filter, label: "Automatically prioritizes leads based on business rules" },
        { icon: Route, label: "Routes leads using Zapier Paths" },
        { icon: FileSpreadsheet, label: "Saves qualified leads to Google Sheets" },
        { icon: MessageSquare, label: "Sends Slack notifications for high-priority prospects" },
        { icon: Bot, label: "Generates AI-powered lead insights" },
        { icon: Mail, label: "Emails personalized responses automatically" },
      ],
      flow: [
        "Youform Lead",
        "Format Data",
        "Apollo Enrichment",
        "Priority Paths",
        "Google Sheets",
        "Slack Alert",
        "AI Insights",
        "Email Response",
      ],
      overview:
        "This automation streamlines the lead qualification process by receiving submissions from a web form, enriching company information through an external API, scoring each lead, and automatically routing them based on priority. High-priority leads are instantly logged, analyzed with AI, and shared with the sales team, while lower-priority leads follow a separate notification path.",
    },
  ],
  Make: [
    {
      title: "Xero Report Automation for Asana",
      description:
        "Automatically generates a Xero Account Transactions CSV when an Asana task is completed and uploads the report back into Asana, eliminating manual reporting.",
      category: "Make",
      tags: ["Make", "Asana", "Xero", "CSV", "Automation"],
      image: xeroAsanaMakeScenario,
      imageAlt: "Xero Report Automation for Asana Make scenario screenshot",
      supportingImages: [
        {
          src: xeroAsanaMakeAttachment,
          alt: "CSV report attached to a completed Asana task",
          caption: "Generated CSV report attached to the completed Asana task.",
        },
      ],
      techStack: [
        { icon: Workflow, label: "Make" },
        { icon: Workflow, label: "Asana" },
        { icon: Database, label: "Xero" },
        { icon: FileSpreadsheet, label: "Google Sheets" },
        { icon: FileText, label: "CSV" },
        { icon: Zap, label: "Automation" },
      ],
      features: [
        { icon: FileSpreadsheet, label: "Automated report generation" },
        { icon: Database, label: "Xero API integration" },
        { icon: Workflow, label: "Asana workflow automation" },
        { icon: FileText, label: "CSV generation" },
        { icon: Cloud, label: "Automatic file attachment" },
        { icon: Zap, label: "End-to-end no-code workflow" },
      ],
      flow: [
        "Asana Task Completed",
        "Connect to Xero",
        "Retrieve Transactions",
        "Format CSV",
        "Upload to Asana",
      ],
      overview:
        "This project automates financial reporting between Asana and Xero. When a task is marked as completed in Asana, the workflow connects to Xero, retrieves the Account Transactions report, formats it into a CSV, and automatically uploads the finished report back to the completed task. This removes the need for manual exports while keeping project documentation organized.",
      businessValue: [
        "Eliminates manual reporting",
        "Saves time for finance teams",
        "Improves reporting consistency",
        "Keeps project records automatically updated",
      ],
    },
  ],
  n8n: [
    {
      title: "AI Customer Support Chatbot",
      description:
        "An AI-powered customer support assistant that answers Facebook Messenger inquiries using a Google Docs knowledge base and Gemini AI.",
      category: "n8n",
      tags: ["n8n", "Facebook Messenger", "Gemini AI", "Google Docs", "Webhooks"],
      image: basicN8nWorkflow,
      imageAlt: "AI Customer Support Chatbot n8n workflow screenshot",
      techStack: [
        { icon: Route, label: "n8n" },
        { icon: MessageSquare, label: "Facebook Messenger" },
        { icon: Bot, label: "Gemini AI" },
        { icon: FileText, label: "Google Docs" },
        { icon: Code, label: "HTTP Request" },
        { icon: Code, label: "Webhooks" },
      ],
      features: [
        { icon: Bot, label: "AI-powered customer support" },
        { icon: MessageSquare, label: "Facebook Messenger automation" },
        { icon: FileText, label: "Google Docs knowledge base" },
        { icon: Bot, label: "Gemini AI integration" },
        { icon: Code, label: "Webhook processing" },
        { icon: Send, label: "Automated responses" },
        { icon: Filter, label: "Production-ready webhook verification" },
      ],
      flow: [
        "Receive Messenger Webhook",
        "Retrieve Google Docs",
        "Process with Gemini AI",
        "Generate Response",
        "Send Messenger Reply",
        "Verify Webhook",
      ],
      overview:
        "This workflow creates an AI-powered customer support chatbot using n8n. Incoming Facebook Messenger messages are received through a webhook, enriched with information from a Google Docs knowledge base, processed by Gemini AI, and automatically replied to through the Facebook Messenger API. The workflow also handles Facebook's webhook verification process, making it production-ready for Messenger integration.",
      businessValue: [
        "Provides instant customer support 24/7",
        "Reduces repetitive support inquiries",
        "Ensures consistent responses",
        "Makes updating AI knowledge simple through Google Docs",
        "Eliminates manual customer replies",
      ],
    },
  ],
};

export function Portfolio() {
  return <ProjectGallery />;
}

function ProjectGallery() {
  const [activeTab, setActiveTab] = useState<ProjectCategory>("Zapier");
  const projects = projectsByCategory[activeTab];

  return (
    <section id="portfolio" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-28">
      <Reveal>
        <SectionHeading eyebrow="Portfolio" title="Project gallery" />
      </Reveal>

      <ProjectTabs activeTab={activeTab} onTabChange={setActiveTab} />
      <ProjectGrid activeTab={activeTab} projects={projects} />
    </section>
  );
}

function ProjectTabs({
  activeTab,
  onTabChange,
}: {
  activeTab: ProjectCategory;
  onTabChange: (tab: ProjectCategory) => void;
}) {
  return (
    <div
      role="tablist"
      aria-label="Project categories"
      className="mt-10 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap"
    >
      {projectTabs.map((tab) => {
        const isActive = activeTab === tab;

        return (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={`project-panel-${tab}`}
            id={`project-tab-${tab}`}
            onClick={() => onTabChange(tab)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-safe:active:scale-95 ${
              isActive
                ? "border-primary/50 bg-primary/10 text-primary shadow-glow"
                : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
            }`}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}

function ProjectGrid({
  activeTab,
  projects,
}: {
  activeTab: ProjectCategory;
  projects: Project[];
}) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const closeCaseStudy = useCallback(() => setSelectedProject(null), []);

  return (
    <>
      <div
        key={activeTab}
        id={`project-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`project-tab-${activeTab}`}
        className="mt-8 grid gap-6 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-3 motion-safe:duration-300 sm:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project, index) => (
          <ProjectCard
            key={`${project.category}-${project.title}`}
            project={project}
            index={index}
            onOpen={() => setSelectedProject(project)}
          />
        ))}
      </div>

      {selectedProject && (
        <ProjectCaseStudyModal project={selectedProject} onClose={closeCaseStudy} />
      )}
    </>
  );
}

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  return (
    <Reveal delay={index * 80}>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open ${project.title} case study`}
        className="card-elevated group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-border bg-card p-3 text-left transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-safe:active:scale-[0.98]"
      >
        <ProjectMedia project={project} />

        <div className="flex flex-1 flex-col p-3 pt-4 md:p-4">
          <ProjectBadges tags={project.tags} />
          <h3 className="mt-4 text-lg font-semibold">{project.title}</h3>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>
        </div>
      </button>
    </Reveal>
  );
}

function ProjectMedia({
  project,
  large = false,
  onImageClick,
}: {
  project: Project;
  large?: boolean;
  onImageClick?: (image: SupportingImage) => void;
}) {
  if (project.image) {
    const image = {
      src: project.image,
      alt: project.imageAlt ?? project.title,
      caption: project.title,
    };

    return (
      <div
        className={`overflow-hidden rounded-xl border border-border bg-background/50 shadow-lg transition-all duration-500 group-hover:border-primary/30 group-hover:shadow-glow ${
          large ? "mx-auto max-w-4xl p-3" : "aspect-[16/10] p-3"
        }`}
        role={onImageClick ? "button" : undefined}
        tabIndex={onImageClick ? 0 : undefined}
        onClick={onImageClick ? () => onImageClick(image) : undefined}
        onKeyDown={
          onImageClick
            ? (event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onImageClick(image);
                }
              }
            : undefined
        }
      >
        <img
          src={image.src}
          alt={image.alt}
          loading={large ? "eager" : "lazy"}
          className={`mx-auto object-contain transition-transform duration-700 ease-out group-hover:scale-[1.015] ${
            large
              ? "max-h-[58vh] w-auto max-w-full cursor-zoom-in rounded-lg"
              : "h-full w-full rounded-lg"
          }`}
        />
      </div>
    );
  }

  return <WorkflowPlaceholder category={project.category} large={large} />;
}

function WorkflowPlaceholder({
  category,
  large = false,
}: {
  category: ProjectCategory;
  large?: boolean;
}) {
  const Icon = categoryIcon(category);
  const steps = ["Trigger", "Logic", "Route", "Output"];

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-border bg-secondary/40 shadow-lg transition-all duration-500 group-hover:border-primary/30 group-hover:shadow-glow ${
        large ? "mx-auto max-w-4xl p-6" : "aspect-[16/10] p-5"
      }`}
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-accent to-primary" />
      <div className="flex h-full min-h-[210px] flex-col justify-center gap-4">
        <div className="flex items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
            <Icon className="size-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Workflow Screenshot
            </p>
            <p className="mt-1 text-sm text-muted-foreground">Placeholder preview</p>
          </div>
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {steps.map((step, index) => (
            <div
              key={step}
              className="rounded-xl border border-border bg-background/45 px-3 py-2 text-sm font-medium"
            >
              <span className="mr-2 text-primary">{index + 1}</span>
              {step}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectCaseStudyModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const [previewImage, setPreviewImage] = useState<SupportingImage | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (previewImage) {
        setPreviewImage(null);
        return;
      }
      onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, previewImage]);

  return (
    <div
      className="lightbox-overlay fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-background/85 p-4 backdrop-blur-md sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
      onClick={onClose}
    >
      <div
        className="lightbox-panel relative my-4 w-full max-w-6xl rounded-3xl border border-border bg-card p-4 shadow-2xl md:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute right-3 top-3 z-10 flex size-10 items-center justify-center rounded-full border border-border bg-background/80 text-foreground shadow-lg backdrop-blur transition-all hover:border-primary/50 hover:text-primary motion-safe:active:scale-90 md:right-4 md:top-4"
        >
          <X className="size-5" />
        </button>

        <div className="pr-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Case Study
          </span>
          <h2 className="mt-3 text-3xl font-bold md:text-5xl">{project.title}</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground md:text-base">
            {project.description}
          </p>
        </div>

        <div className="mt-8">
          <ProjectMedia project={project} large onImageClick={setPreviewImage} />
        </div>

        {project.supportingImages && (
          <div className="mt-6 space-y-5">
            {project.supportingImages.map((image) => (
              <figure
                key={image.caption}
                className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-border bg-background/50 p-3 shadow-lg"
              >
                <button
                  type="button"
                  className="block w-full cursor-zoom-in"
                  onClick={() => setPreviewImage(image)}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="mx-auto h-auto max-h-[52vh] w-auto max-w-full rounded-lg object-contain"
                    loading="lazy"
                  />
                </button>
                <figcaption className="px-2 pt-3 text-center text-sm text-muted-foreground">
                  {image.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <CaseStudyPanel title="Overview">
            <p className="text-sm leading-relaxed text-muted-foreground">{project.overview}</p>
          </CaseStudyPanel>

          <CaseStudyPanel title="Automation Workflow">
            <div className="flex flex-wrap items-center gap-2">
              {project.flow.map((step, stepIndex) => (
                <div key={step} className="flex items-center gap-2">
                  <span className="inline-flex min-h-10 items-center rounded-full border border-primary/25 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                    {step}
                  </span>
                  {stepIndex < project.flow.length - 1 && (
                    <ArrowRight className="size-4 text-muted-foreground" />
                  )}
                </div>
              ))}
            </div>
          </CaseStudyPanel>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <CaseStudyPanel title="Technologies Used">
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((item) => (
                <IconPill key={item.label} item={item} />
              ))}
            </div>
          </CaseStudyPanel>

          <CaseStudyPanel title="Key Features" className="lg:col-span-2">
            <div className="grid gap-2 sm:grid-cols-2">
              {project.features.map((item) => (
                <FeatureItem key={item.label} item={item} />
              ))}
            </div>
          </CaseStudyPanel>
        </div>

        {project.businessValue && (
          <CaseStudyPanel title="Business Value" className="mt-6">
            <div className="grid gap-2 sm:grid-cols-2">
              {project.businessValue.map((value) => (
                <div
                  key={value}
                  className="flex items-start gap-2 rounded-xl bg-secondary/50 px-3 py-2 text-sm text-foreground/85"
                >
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{value}</span>
                </div>
              ))}
            </div>
          </CaseStudyPanel>
        )}

        <div className="mt-10 flex justify-center">
          <Button asChild variant="default" size="sm">
            <a href="#booking" onClick={onClose}>
              Book a Meeting
            </a>
          </Button>
        </div>
      </div>
      {previewImage && (
        <ImageLightbox image={previewImage} onClose={() => setPreviewImage(null)} />
      )}
    </div>
  );
}

function ImageLightbox({
  image,
  onClose,
}: {
  image: SupportingImage;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-background/90 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={image.caption}
      onClick={(event) => {
        event.stopPropagation();
        onClose();
      }}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-5xl rounded-2xl border border-border bg-card p-3 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image preview"
          className="absolute right-3 top-3 z-10 flex size-9 items-center justify-center rounded-full border border-border bg-background/85 text-foreground shadow-lg backdrop-blur transition-all hover:border-primary/50 hover:text-primary motion-safe:active:scale-90"
        >
          <X className="size-4" />
        </button>
        <img
          src={image.src}
          alt={image.alt}
          className="mx-auto max-h-[76vh] w-auto max-w-full rounded-xl object-contain"
        />
        <p className="px-3 pt-3 text-center text-sm text-muted-foreground">{image.caption}</p>
      </div>
    </div>
  );
}

function ProjectBadges({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

function CaseStudyPanel({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-xl border border-border bg-secondary/40 p-5 ${className}`.trim()}>
      <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
        {title}
      </h4>
      {children}
    </div>
  );
}

function IconPill({ item }: { item: IconItem }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-xs font-medium text-foreground/80">
      <item.icon className="size-3.5 text-primary" />
      {item.label}
    </span>
  );
}

function FeatureItem({ item }: { item: IconItem }) {
  return (
    <div className="flex items-center gap-2 rounded-xl bg-secondary/50 px-3 py-2 text-sm text-foreground/85 transition-colors hover:bg-secondary">
      <item.icon className="size-4 shrink-0 text-primary" />
      <span>{item.label}</span>
    </div>
  );
}
