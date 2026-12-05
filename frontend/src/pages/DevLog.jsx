import { useEffect, useState } from "react";
import { ArrowRight, Terminal } from "lucide-react";
import { PageMeta } from "../components/PageMeta";
import { SectionHeader } from "../components/ui/SectionHeader";
import { Panel } from "../components/ui/Panel";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Reveal } from "../animations/Reveal";
import { api } from "../services/api";
import { devlog as fallbackLog } from "../data/devlog";

function sortSections(sections) {
  return [...(sections || [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

function formatDate(value) {
  if (!value) return "";
  const date = new Date(`${value}-01T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric" }).format(date);
}

export default function DevLog() {
  const [content, setContent] = useState(fallbackLog);

  useEffect(() => {
    let alive = true;
    api.get("/api/devlog")
      .then((res) => {
        const data = res?.data?.data;
        if (alive && data && ((data.sections?.length ?? 0) > 0 || (data.entries?.length ?? 0) > 0)) {
          setContent(data);
        }
      })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  const sections = sortSections(content.sections);
  const entries = content.entries || [];

  return (
    <div className="mx-auto max-w-6xl">
      <PageMeta
        title="Developer Log"
        description="What Harsh is learning, building and planning next."
      />

      <Reveal>
        <SectionHeader
          index="06"
          eyebrow="Developer log"
          title={
            <span className="inline-flex flex-wrap items-center gap-3">
              <Terminal size={30} className="text-accent" aria-hidden="true" /> Currently building.
            </span>
          }
          description="A running record of what I am learning, shipping and planning next. No streaks, no invented milestones — just the current state of the work."
        />
      </Reveal>

      {content.intro ? (
        <Reveal className="mt-8">
          <Panel className="flex flex-wrap items-start justify-between gap-4 p-5">
            <p className="max-w-2xl text-sm leading-7 text-muted">{content.intro}</p>
            <Badge tone="accent" dot>
              Live document
            </Badge>
          </Panel>
        </Reveal>
      ) : null}

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {sections.map((section, i) => (
          <Reveal key={`${section.title}-${i}`} delay={Math.min(i * 0.05, 0.2)}>
            <Panel hover className="h-full p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="mono-label text-accent">{section.title}</p>
                  {section.body ? (
                    <p className="mt-2 text-xs leading-5 text-dim">{section.body}</p>
                  ) : null}
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <ul className="mt-6 space-y-3">
                {(section.items || []).map((item, idx) => (
                  <li key={idx} className="flex gap-3 border-t border-hair pt-3 first:border-t-0 first:pt-0">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/70" aria-hidden="true" />
                    <p className="text-sm leading-6 text-muted">{item}</p>
                  </li>
                ))}
                {(section.items || []).length === 0 ? (
                  <li className="border border-dashed border-hair p-4 text-xs text-dim">
                    No items in this section yet.
                  </li>
                ) : null}
              </ul>
            </Panel>
          </Reveal>
        ))}
      </div>

      {entries.length > 0 ? (
        <Reveal className="mt-8">
          <Panel className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="mono-label text-accent">Dated updates</p>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
                {entries.length} entries
              </span>
            </div>

            <ol className="mt-6">
              {entries.map((entry, index) => (
                <li
                  key={`${entry.title}-${index}`}
                  className="grid gap-2 border-t border-hair py-5 first:border-t-0 first:pt-0 sm:grid-cols-[110px_1fr] sm:gap-6"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                      {formatDate(entry.date)}
                    </p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-dim">
                      #{String(entries.length - index).padStart(2, "0")}
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-lg font-semibold tracking-[-0.02em]">
                      {entry.title}
                    </p>
                    {entry.summary ? (
                      <p className="mt-1 text-sm leading-6 text-muted">{entry.summary}</p>
                    ) : null}
                    {entry.tags?.length ? (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {entry.tags.map((tag) => (
                          <Badge key={tag}>{tag}</Badge>
                        ))}
                      </div>
                    ) : null}
                    {entry.link ? (
                      <a
                        href={entry.link}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="ink-link mt-3 inline-flex text-xs text-accent"
                      >
                        Open link <ArrowRight size={12} aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </Panel>
        </Reveal>
      ) : (
        <Reveal className="mt-8">
          <Panel className="p-5">
            <p className="text-sm text-muted">
              No dated updates have been published yet. Nothing is implied by their absence.
            </p>
          </Panel>
        </Reveal>
      )}

      <Reveal className="mt-8">
        <Panel className="flex flex-wrap items-center justify-between gap-5 p-6">
          <div>
            <p className="mono-label text-accent">Follow the work</p>
            <p className="mt-2 max-w-lg text-sm leading-6 text-muted">
              The Project Lab is where builds become case studies. The skills page is where each
              tool is tied back to evidence.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button to="/projects" size="sm">
              Project Lab <ArrowRight size={14} aria-hidden="true" />
            </Button>
            <Button to="/skills" variant="ghost" size="sm">
              Skills
            </Button>
          </div>
        </Panel>
      </Reveal>
    </div>
  );
}
