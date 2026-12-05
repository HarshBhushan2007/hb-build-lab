import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "../components/ui/BrandIcons";
import { PageMeta } from "../components/PageMeta";
import { Panel } from "../components/ui/Panel";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Reveal } from "../animations/Reveal";
import { api, errorMessage, unwrap } from "../services/api";
import { projects, categoryLabels } from "../data/projects";

function Section({ title, children, index }) {
  if (!children) return null;
  const list = Array.isArray(children) ? children : [children];
  if (list.length === 0) return null;
  return (
    <Reveal>
      <Panel className="p-6">
        <p className="mono-label text-accent">{index} / {title}</p>
        <div className="mt-4 space-y-3">
          {list.map((item, i) => (
            <p key={i} className="text-[14px] leading-7 text-muted">{item}</p>
          ))}
        </div>
      </Panel>
    </Reveal>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState(() => projects.find((p) => p.slug === slug) || null);
  const [loading, setLoading] = useState(!project);
  const [error, setError] = useState("");

  useEffect(() => {
    if (project) return;
    let alive = true;
    setLoading(true);
    api.get(`/api/projects/${slug}`)
      .then((res) => { if (alive) setProject(unwrap(res)); })
      .catch((err) => { if (alive) setError(errorMessage(err)); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [slug, project]);

  if (loading) {
    return <div className="flex min-h-[60vh] items-center justify-center font-mono text-sm text-dim">Loading case study...</div>;
  }

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl py-20 text-center">
        <PageMeta title="Project not found" />
        <p className="mono-label text-signal">404 / Unknown project</p>
        <h1 className="mt-4 font-display text-4xl font-semibold">No verified project with this slug.</h1>
        <p className="mt-3 text-sm text-muted">
          {error || "The address may be outdated or mistyped. Head back to the lab to browse every case study."}
        </p>
        <Button to="/projects" className="mt-6"><ArrowLeft size={16} /> Back to Project Lab</Button>
      </div>
    );
  }

  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = projects.length
    ? index > 0
      ? projects[index - 1]
      : projects[projects.length - 1]
    : null;
  const next = projects.length
    ? index >= 0
      ? projects[(index + 1) % projects.length]
      : projects[0]
    : null;

  return (
    <article className="mx-auto max-w-5xl">
      <PageMeta title={project.title} description={project.shortDescription} />
      <Button to="/projects" variant="ghost" size="sm"><ArrowLeft size={14} /> Project Lab</Button>

      <Reveal className="mt-8">
        <div className="flex flex-wrap items-center gap-3">
          <Badge tone="accent">{categoryLabels[project.category] || project.category}</Badge>
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
            {project.year || "Undated"} · {project.role || "Build"}
          </span>
        </div>
        <h1 className="mt-5 font-display text-5xl font-semibold tracking-[-0.05em] sm:text-6xl">{project.title}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">{project.shortDescription}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {project.repoUrl ? <Button href={project.repoUrl} variant="ghost" size="sm"><GithubIcon size={15} /> Repository <ArrowUpRight size={13} /></Button> : null}
          {project.liveUrl ? <Button href={project.liveUrl} size="sm"><ExternalLink size={15} /> Live demo <ArrowUpRight size={13} /></Button> : null}
        </div>
      </Reveal>

      <Reveal className="mt-10">
        <Panel brackets className="overflow-hidden">
          <img
            src={project.screenshots?.[0] || "/screenshots/project-placeholder.svg"}
            alt={`${project.title} screenshot`}
            className="w-full object-cover"
            loading="eager"
          />
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hair px-5 py-3">
            <p className="mono-label">Interface capture</p>
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
              {project.liveUrl ? "Live deployment" : "Source build"} / {project.year || "—"}
            </p>
          </div>
        </Panel>
      </Reveal>

      <Reveal className="mt-8">
        <Panel className="p-6">
          <p className="mono-label text-accent">Project introduction</p>
          <p className="mt-4 text-[15px] leading-7 text-muted">{project.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack?.map((tech) => <Badge key={tech}>{tech}</Badge>)}
          </div>
        </Panel>
      </Reveal>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Section index="01" title="Problem statement">{project.problem}</Section>
        <Section index="02" title="Why I built it">{project.whyBuilt}</Section>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Section index="03" title="Main features">{project.features}</Section>
        <Section index="04" title="Architecture">{project.architecture}</Section>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Section index="05" title="Frontend implementation">{project.frontendImplementation}</Section>
        <Section index="06" title="Backend implementation">{project.backendImplementation}</Section>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Section index="07" title="Database design">{project.databaseDesign}</Section>
        <Section index="08" title="Technical challenges">{project.challenges}</Section>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Section index="09" title="Solutions implemented">{project.solutions}</Section>
        <Section index="10" title="What I learned">{project.learnings}</Section>
      </div>

      {project.screenshots?.length > 1 ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {project.screenshots.slice(1).map((shot, i) => (
            <Reveal key={shot}>
              <Panel className="overflow-hidden"><img src={shot} alt={`${project.title} screenshot ${i + 2}`} className="w-full" loading="lazy" /></Panel>
            </Reveal>
          ))}
        </div>
      ) : null}

      <div className="mt-10 grid gap-4 border-t border-hair pt-8 sm:grid-cols-2">
        {previous ? (
          <Link
            to={`/projects/${previous.slug}`}
            className="group border border-hair p-5 transition-colors hover:border-accent/30"
          >
            <span className="mono-label">Previous</span>
            <span className="mt-2 flex items-center gap-2 font-display text-lg font-semibold text-warm transition-colors group-hover:text-accent">
              <ArrowLeft size={15} aria-hidden="true" /> {previous.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            to={`/projects/${next.slug}`}
            className="group border border-hair p-5 text-right transition-colors hover:border-accent/30"
          >
            <span className="mono-label">Next</span>
            <span className="mt-2 flex items-center justify-end gap-2 font-display text-lg font-semibold text-warm transition-colors group-hover:text-accent">
              {next.title} <ArrowUpRight size={15} aria-hidden="true" />
            </span>
          </Link>
        ) : null}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/projects" className="text-sm text-muted hover:text-warm">← All projects</Link>
        <Link to="/engineering" className="ml-auto text-sm text-accent hover:text-warm">Engineering Room →</Link>
      </div>
    </article>
  );
}
