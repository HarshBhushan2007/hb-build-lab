import { useState } from "react";
import { ArrowRight, Award, ChevronDown, ExternalLink, ShieldCheck } from "lucide-react";
import { PageMeta } from "../components/PageMeta";
import { SectionHeader } from "../components/ui/SectionHeader";
import { Panel } from "../components/ui/Panel";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Reveal } from "../animations/Reveal";
import { experience } from "../data/experience";
import { site } from "../data/site";
import { cn } from "../utils/cn";

export default function Experience() {
  const [open, setOpen] = useState(experience[0]?.id);

  return (
    <div className="mx-auto max-w-5xl">
      <PageMeta
        title="Experience"
        description={`Education, community and project milestones for ${site.name}.`}
      />

      <Reveal>
        <SectionHeader
          index="05"
          eyebrow="Experience & milestones"
          title="Proof over claims."
          description="Education, community and the builds behind the Project Lab. Every entry here can be checked against a document, a repository or a live deployment."
        />
      </Reveal>

      <Reveal className="mt-8">
        <div className="grid grid-cols-3 divide-x divide-hair border-y border-hair">
          <div className="py-4 pr-4">
            <p className="mono-label">Degree</p>
            <p className="mt-1 text-sm font-medium text-warm">B.Tech CSE</p>
          </div>
          <div className="px-4 py-4">
            <p className="mono-label">CGPA</p>
            <p className="mt-1 text-sm font-medium text-accent">{site.cgpa} / 10</p>
          </div>
          <div className="py-4 pl-4">
            <p className="mono-label">Batch</p>
            <p className="mt-1 text-sm font-medium text-warm">{site.batch}</p>
          </div>
        </div>
      </Reveal>

      <div className="relative mt-12">
        <div className="absolute bottom-4 left-[11px] top-4 w-px bg-hair" aria-hidden="true" />
        <ol className="space-y-5">
          {experience.map((item, i) => {
            const isOpen = open === item.id;
            return (
              <Reveal as="li" key={item.id} delay={Math.min(i * 0.05, 0.2)} className="relative pl-10">
                <span
                  className={cn(
                    "absolute left-0 top-5 grid h-6 w-6 place-items-center border bg-obsidian",
                    item.status === "verified" ? "border-accent/50" : "border-hair",
                  )}
                  aria-hidden="true"
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      item.status === "verified" ? "bg-accent" : "bg-dim",
                    )}
                  />
                </span>

                <Panel className={cn("overflow-hidden", isOpen && "border-accent/25")}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 p-5 text-left"
                  >
                    <span className="min-w-0">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-lg font-semibold tracking-[-0.02em]">
                          {item.title}
                        </span>
                        <Badge tone={item.status === "verified" ? "accent" : "default"}>
                          {item.status}
                        </Badge>
                      </span>
                      <span className="mt-1 block text-sm text-muted">{item.subtitle}</span>
                      <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
                        <span className="text-warm/70">{item.type}</span>
                        {item.period ? <span>{item.period}</span> : null}
                        {item.meta ? <span>{item.meta}</span> : null}
                      </span>
                    </span>
                    <ChevronDown
                      size={16}
                      className={cn("mt-1 shrink-0 text-dim transition-transform", isOpen && "rotate-180 text-accent")}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen ? (
                    <div className="border-t border-hair px-5 py-4">
                      <ul className="space-y-2">
                        {item.points.map((point, idx) => (
                          <li key={idx} className="flex gap-3 text-sm leading-6 text-muted">
                            <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent/70" aria-hidden="true" />
                            {point}
                          </li>
                        ))}
                      </ul>

                      {item.link ? (
                        <Button to={item.link.to} variant="ghost" size="sm" className="mt-4">
                          {item.link.label} <ArrowRight size={14} aria-hidden="true" />
                        </Button>
                      ) : null}
                    </div>
                  ) : null}
                </Panel>
              </Reveal>
            );
          })}
        </ol>
      </div>

      <Reveal className="mt-10">
        <Panel brackets className="flex flex-wrap items-center justify-between gap-5 p-6">
          <div className="flex items-start gap-4">
            <ShieldCheck size={22} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <p className="font-display text-lg font-semibold tracking-[-0.02em]">
                Achievements are published only when they can be verified.
              </p>
              <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
                No hackathon wins, certifications or rankings are listed here yet. When there is
                a certificate or public result to point to, it will be added — not invented.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button to="/resume" variant="ghost" size="sm">
              View resume
            </Button>
            <Button href={site.links.linkedin} target="_blank" rel="noreferrer noopener" variant="subtle" size="sm">
              LinkedIn <ExternalLink size={13} aria-hidden="true" />
            </Button>
          </div>
        </Panel>
      </Reveal>

      <Reveal className="mt-8">
        <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
          <Award size={11} className="text-accent" aria-hidden="true" />
          Verified against the supplied resume and public repositories
        </p>
      </Reveal>
    </div>
  );
}
