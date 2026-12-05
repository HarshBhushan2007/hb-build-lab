import { Link } from "react-router-dom";
import {
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { PageMeta } from "../components/PageMeta";
import { SectionHeader } from "../components/ui/SectionHeader";
import { Panel } from "../components/ui/Panel";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Reveal } from "../animations/Reveal";
import { site } from "../data/site";
import { skillDepartments } from "../data/skills";
import { experience } from "../data/experience";
import { projects } from "../data/projects";

function SummaryCard({ icon: Icon, title, action, children }) {
  return (
    <Panel className="h-full p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Icon size={16} className="text-accent" aria-hidden="true" />
          <h2 className="font-display text-base font-semibold tracking-[-0.02em]">{title}</h2>
        </div>
        {action}
      </div>
      <div className="mt-3 text-sm leading-6 text-muted">{children}</div>
    </Panel>
  );
}

export default function Resume() {
  const education = experience.filter((entry) => entry.type === "Education");
  const community = experience.filter((entry) => entry.type === "Community");

  return (
    <div className="mx-auto max-w-6xl">
      <PageMeta
        title="Resume"
        description={`Resume, education, skills and contact details for ${site.name}.`}
      />

      <Reveal>
        <SectionHeader
          index="07"
          eyebrow="Resume"
          title="Curriculum vitae."
          description="The current PDF, plus the verified facts behind it: education, scores, stack and contact details. Download the file or read the summary below."
        />
      </Reveal>

      <Reveal className="mt-8">
        <Panel className="flex flex-wrap items-center justify-between gap-4 p-5">
          <div className="flex flex-wrap items-center gap-3">
            <Badge tone="accent" dot>
              Current resume
            </Badge>
            <p className="text-sm text-muted">Current resume · PDF · A4</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={site.resumeUrl} download size="sm">
              <Download size={15} aria-hidden="true" /> Download PDF
            </Button>
            <Button
              href={site.resumeUrl}
              variant="ghost"
              size="sm"
              target="_blank"
              rel="noreferrer noopener"
            >
              Open <ExternalLink size={14} aria-hidden="true" />
            </Button>
          </div>
        </Panel>
      </Reveal>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <Reveal>
          <Panel className="overflow-hidden">
            <div className="flex items-center justify-between border-b border-hair px-5 py-3">
              <p className="mono-label">Document preview</p>
              <p className="font-mono text-[10px] text-dim">PDF / A4</p>
            </div>
            <div className="h-[62vh] min-h-[440px] bg-[#15181d]">
              <object
                data={site.resumeUrl}
                type="application/pdf"
                className="h-full w-full"
                aria-label={`Resume preview for ${site.name}`}
              >
                <iframe src={site.resumeUrl} title={`Resume preview for ${site.name}`} className="h-full w-full">
                  <div className="grid h-full place-items-center p-8 text-center text-sm text-muted">
                    Your browser cannot display the PDF inline. Use the download button above.
                  </div>
                </iframe>
              </object>
            </div>
          </Panel>
        </Reveal>

        <div className="space-y-4">
          <Reveal delay={0.05}>
            <SummaryCard icon={GraduationCap} title="Education" action={<Badge tone="accent">Verified</Badge>}>
              <p className="font-medium text-warm">{site.university}</p>
              <p>{site.degree}</p>
              <div className="mt-3 grid grid-cols-2 gap-3 border-t border-hair pt-3">
                <div>
                  <p className="mono-label">Period</p>
                  <p className="mt-1 text-xs text-warm">{site.batch}</p>
                </div>
                <div>
                  <p className="mono-label">CGPA</p>
                  <p className="mt-1 text-xs text-warm">{site.cgpa} / 10</p>
                </div>
              </div>
              {education[1] ? (
                <p className="mt-3 text-xs leading-5 text-dim">
                  {education[1].title} · Class XII · {education[1].meta}
                </p>
              ) : null}
            </SummaryCard>
          </Reveal>

          <Reveal delay={0.1}>
            <SummaryCard
              icon={Layers}
              title="Technical skills"
              action={<Badge>{skillDepartments.length} groups</Badge>}
            >
              <div className="space-y-2">
                {skillDepartments.map((department) => (
                  <div key={department.id} className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-dim">
                      {department.name}
                    </span>
                    <span className="text-xs text-warm">
                      {department.items.map((item) => item.name).join(" · ")}
                    </span>
                  </div>
                ))}
              </div>
            </SummaryCard>
          </Reveal>

          <Reveal delay={0.15}>
            <SummaryCard icon={ShieldCheck} title="Verified record">
              <ul className="space-y-2">
                {community.map((entry) => (
                  <li key={entry.id} className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-accent" aria-hidden="true" />
                    <span className="text-xs leading-5">
                      {entry.title} — {entry.subtitle}
                    </span>
                  </li>
                ))}
                {projects.map((project) => (
                  <li key={project.slug} className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-accent" aria-hidden="true" />
                    <span className="text-xs leading-5">
                      {project.title} — {project.year}
                      {project.liveUrl ? " · live" : " · source"}
                    </span>
                  </li>
                ))}
              </ul>
            </SummaryCard>
          </Reveal>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Reveal>
          <SummaryCard icon={FileText} title="Projects">
            <ul className="space-y-2">
              {projects.map((project) => (
                <li key={project.slug} className="flex items-baseline justify-between gap-3">
                  <Link to={`/projects/${project.slug}`} className="text-warm hover:text-accent">
                    {project.title}
                  </Link>
                  <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.12em] text-dim">
                    {project.year}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-dim">
              Every entry links to a full case study with the problem, architecture and limits.
            </p>
          </SummaryCard>
        </Reveal>

        <Reveal delay={0.05}>
          <SummaryCard icon={Mail} title="Contact">
            <a
              href={`mailto:${site.email}`}
              className="block font-display text-lg font-semibold text-warm hover:text-accent"
            >
              {site.email}
            </a>
            <p className="mt-2 text-xs leading-5 text-dim">
              {site.location} · open to internships and collaborations.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button to="/contact" variant="ghost" size="sm">
                Contact page
              </Button>
              <Button href={site.links.github} target="_blank" rel="noreferrer noopener" variant="subtle" size="sm">
                GitHub
              </Button>
              <Button href={site.links.linkedin} target="_blank" rel="noreferrer noopener" variant="subtle" size="sm">
                LinkedIn
              </Button>
            </div>
          </SummaryCard>
        </Reveal>
      </div>
    </div>
  );
}
