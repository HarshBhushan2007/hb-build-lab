import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "../components/ui/BrandIcons";
import { PageMeta } from "../components/PageMeta";
import { SectionHeader } from "../components/ui/SectionHeader";
import { Panel } from "../components/ui/Panel";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Reveal } from "../animations/Reveal";
import { useMotionPreferences } from "../hooks/useMotionPreferences";
import { useSpotlight } from "../hooks/useSpotlight";
import {
  projects as localProjects,
  projectCategories,
  categoryLabels,
} from "../data/projects";
import { api, unwrap } from "../services/api";
import { cn } from "../utils/cn";

function EmptyLab({ onReset }) {
  return (
    <Panel brackets className="mt-8 p-8 text-center sm:p-12">
      <p className="mono-label text-accent">Nothing filed here</p>
      <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em]">
        No projects in this category.
      </h2>
      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">
        The lab only lists work that is backed by a repository, a deployment or a captured
        screenshot. Try another category, or see everything at once.
      </p>
      <Button onClick={onReset} variant="ghost" className="mt-6">
        Show all projects
      </Button>
    </Panel>
  );
}

function ProjectCard({ project, index }) {
  const { motionOn } = useMotionPreferences();
  const reduced = useReducedMotion();
  const navigate = useNavigate();
  const spotlight = useSpotlight();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function onMove(e) {
    if (!motionOn || reduced || window.matchMedia("(hover: none)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({
      x: -((e.clientY - r.top) / r.height - 0.5) * 4,
      y: ((e.clientX - r.left) / r.width - 0.5) * 4,
    });
  }

  return (
    <motion.article
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      animate={{ rotateX: tilt.x, rotateY: tilt.y }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="group cursor-pointer"
      onClick={() => navigate(`/projects/${project.slug}`)}
      style={{ perspective: 900 }}
    >
      <Panel
        hover
        className="panel-spotlight flex h-full flex-col overflow-hidden"
        {...spotlight}
      >
        <div className="relative aspect-[16/10] overflow-hidden border-b border-hair">
          <img
            src={project.screenshots?.[0] || "/screenshots/project-placeholder.svg"}
            alt={`${project.title} screenshot`}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.045]"
            loading="lazy"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/75 via-transparent to-obsidian/15" />

          <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
            <Badge tone="accent">{categoryLabels[project.category] || project.category}</Badge>
            {project.liveUrl ? (
              <span className="inline-flex items-center gap-1.5 rounded-sm border border-warm/15 bg-obsidian/70 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-warm/80 backdrop-blur">
                <span className="h-1 w-1 rounded-full bg-accent" />
                Live
              </span>
            ) : null}
          </div>

          <div className="absolute right-4 top-4 font-mono text-[10px] tracking-[0.12em] text-warm/70">
            #{String(index + 1).padStart(2, "0")}
          </div>

          <div className="absolute inset-x-4 bottom-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-warm/70">
            <span>{project.year}</span>
            <span>{project.role}</span>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.03em]">
            <Link
              to={`/projects/${project.slug}`}
              onClick={(event) => event.stopPropagation()}
              className="transition-colors after:absolute after:inset-0 after:z-0 after:content-[''] hover:text-accent"
            >
              {project.title}
            </Link>
          </h2>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">
            {project.shortDescription}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.stack?.slice(0, 5).map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-hair pt-5 lg:mt-auto">
            <div className="relative z-10 flex items-center gap-1">
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  onClick={(e) => e.stopPropagation()}
                  className="grid h-8 w-8 place-items-center border border-transparent text-muted transition-colors hover:border-hair hover:text-warm"
                  aria-label={`${project.title} repository`}
                >
                  <GithubIcon size={15} />
                </a>
              ) : null}
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  onClick={(e) => e.stopPropagation()}
                  className="grid h-8 w-8 place-items-center border border-transparent text-muted transition-colors hover:border-hair hover:text-warm"
                  aria-label={`${project.title} live demo`}
                >
                  <ExternalLink size={15} />
                </a>
              ) : null}
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-accent">
              Case study <ArrowUpRight size={12} aria-hidden="true" />
            </span>
          </div>
        </div>
      </Panel>
    </motion.article>
  );
}

export default function Projects() {
  const [category, setCategory] = useState("all");
  const [items, setItems] = useState(localProjects);

  useEffect(() => {
    let alive = true;
    api.get("/api/projects")
      .then((response) => {
        const data = unwrap(response);
        if (alive && Array.isArray(data) && data.length > 0) setItems(data);
      })
      .catch(() => {
        // The local project data is the source of truth when the API is offline.
      });
    return () => {
      alive = false;
    };
  }, []);

  const counts = useMemo(() => {
    const result = { all: items.length };
    for (const project of items) {
      result[project.category] = (result[project.category] || 0) + 1;
    }
    return result;
  }, [items]);

  const visible = useMemo(
    () => (category === "all" ? items : items.filter((project) => project.category === category)),
    [category, items],
  );

  return (
    <div className="mx-auto max-w-6xl">
      <PageMeta
        title="Project Lab"
        description="Verified projects, code repositories and honest case studies."
      />

      <Reveal>
        <SectionHeader
          index="03"
          eyebrow="Project lab"
          title="Evidence, not decoration."
          description="Every project here is backed by a real repository, a deployment or a captured screenshot. Open a case study to see the problem, architecture, decisions and limitations."
        />
      </Reveal>

      <Reveal className="mt-8">
        <div
          className="flex flex-wrap items-center gap-2 border-y border-hair py-4"
          role="group"
          aria-label="Filter projects"
        >
          {projectCategories
            .filter((item) => item.value === "all" || (counts[item.value] || 0) > 0)
            .map((item) => (
              <button
                key={item.value}
                onClick={() => setCategory(item.value)}
                aria-pressed={category === item.value}
                className={cn(
                  "rounded-sm border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors",
                  category === item.value
                    ? "border-accent/35 bg-accent/10 text-accent"
                    : "border-transparent text-dim hover:border-hair hover:text-warm",
                )}
              >
                {item.label}
                <span className="ml-2 text-[9px] text-dim">
                  {String(counts[item.value] || 0).padStart(2, "0")}
                </span>
              </button>
            ))}
          <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.12em] text-dim">
            {String(visible.length).padStart(2, "0")} shown
          </span>
        </div>
      </Reveal>

      {visible.length === 0 ? (
        <EmptyLab onReset={() => setCategory("all")} />
      ) : (
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          {visible.map((project, index) => (
            <Reveal key={project.slug || project.id} delay={Math.min(index * 0.04, 0.2)}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      )}

      <Reveal className="mt-8">
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
          {items.length} verified {items.length === 1 ? "project" : "projects"} · local data with
          optional live API
        </p>
      </Reveal>
    </div>
  );
}
