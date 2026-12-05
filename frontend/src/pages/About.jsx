import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  GraduationCap,
  Layers,
  Lightbulb,
  MapPin,
  Users,
} from "lucide-react";
import { PageMeta } from "../components/PageMeta";
import { SectionHeader } from "../components/ui/SectionHeader";
import { Panel } from "../components/ui/Panel";
import { Badge } from "../components/ui/Badge";
import { Reveal } from "../animations/Reveal";
import { Parallax } from "../animations/Parallax";
import { Button } from "../components/ui/Button";
import { site } from "../data/site";
import { cn } from "../utils/cn";

const journey = [
  {
    title: "Fundamentals",
    detail: "Started with programming logic in C and C++, then data structures and algorithmic thinking.",
  },
  {
    title: "The browser",
    detail: "Moved into HTML, CSS and JavaScript — learning layout, events and the DOM by building small interfaces.",
  },
  {
    title: "React",
    detail: "Started composing interfaces from components, managing state and shipping interactive single-page apps.",
  },
  {
    title: "Motion",
    detail: "Added GSAP and Lenis to build scroll-driven timelines, magnetic controls and purposeful transitions.",
  },
  {
    title: "The server",
    detail: "Explored Node.js, Express and MongoDB — routing requests, validating input and modelling data.",
  },
  {
    title: "The full loop",
    detail: "Now connecting interface, API and database into one product, and documenting each build as a case study.",
  },
];

const facts = [
  { icon: GraduationCap, label: "Education", value: `${site.degree} · ${site.batch}` },
  { icon: Code2, label: "Focus", value: "Full-stack development, DSA and interface engineering" },
  { icon: Users, label: "Community", value: "Member, KIIT Web Society — Konnexion" },
  { icon: MapPin, label: "Base", value: `${site.location} · originally ${site.hometown}` },
];

export default function About() {
  const [active, setActive] = useState(0);

  return (
    <div className="mx-auto max-w-6xl">
      <PageMeta
        title="About"
        description={`About ${site.name}, full stack developer and CSE student at KIIT.`}
      />

      <Reveal>
        <SectionHeader
          index="01"
          eyebrow="Behind the developer"
          title="A builder, still building."
          description={site.objective}
        />
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <Panel brackets className="overflow-hidden">
            <div className="relative h-80 overflow-hidden sm:h-[420px]">
              <Parallax speed={0.07} className="absolute inset-[-6%]">
                <img
                  src={site.portraitUrl}
                  alt={`${site.name}, full stack developer`}
                  className="h-full w-full object-cover object-center"
                  loading="lazy"
                />
              </Parallax>
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/10 to-transparent" />
              <div className="scanlines pointer-events-none absolute inset-0 opacity-25 mix-blend-overlay" />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                <div>
                  <p className="mono-label text-accent">The operator</p>
                  <p className="mt-1 font-display text-2xl font-semibold tracking-[-0.03em]">
                    {site.name}
                  </p>
                  <p className="mt-1 text-xs text-muted">{site.title}</p>
                </div>
                <Badge tone="accent" dot>
                  {site.batch}
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-3 divide-x divide-hair border-t border-hair">
              <div className="p-4">
                <p className="mono-label">CGPA</p>
                <p className="mt-1 font-display text-xl font-semibold text-accent">{site.cgpa}</p>
              </div>
              <div className="p-4">
                <p className="mono-label">Degree</p>
                <p className="mt-1 text-sm font-medium">CSE Core</p>
              </div>
              <div className="p-4">
                <p className="mono-label">Batch</p>
                <p className="mt-1 text-sm font-medium">2029</p>
              </div>
            </div>
          </Panel>
        </Reveal>

        <div className="space-y-4">
          <Reveal delay={0.05}>
            <Panel className="p-6">
              <p className="mono-label text-accent">Introduction</p>
              <p className="mt-4 text-[15px] leading-7 text-muted">{site.shortIntro}</p>
              <p className="mt-4 text-[15px] leading-7 text-muted">
                I study Computer Science and Engineering at KIIT, Bhubaneswar, and spend the rest
                of my time turning what I learn into working software — a browser audio player, a
                calculator, and two generations of this portfolio. I care about the parts users
                never see: state that stays in sync, APIs that behave, and code that can be
                explained later.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {["Full stack", "Frontend motion", "Problem solving"].map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
            </Panel>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {facts.map((item) => (
              <Reveal key={item.label}>
                <Panel hover className="h-full p-5">
                  <item.icon size={18} className="text-accent" aria-hidden="true" />
                  <p className="mono-label mt-4">{item.label}</p>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.value}</p>
                </Panel>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <Reveal className="mt-14">
        <Panel className="p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="mono-label text-accent">Interactive development journey</p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em]">
                How the path is taking shape
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-dim">
                Select a stage to read more. These are learning stages, not dated job titles.
              </p>
            </div>
            <Badge>6 stages</Badge>
          </div>

          <div className="mt-8 grid gap-3 md:grid-cols-3 lg:grid-cols-6">
            {journey.map((stage, i) => (
              <button
                key={stage.title}
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                className={cn(
                  "relative border p-4 text-left transition-all duration-200",
                  active === i
                    ? "border-accent/40 bg-accent/[0.08] text-warm shadow-[0_18px_50px_-25px_rgba(255,212,59,0.5)]"
                    : "border-hair bg-warm/[0.02] text-muted hover:border-warm/20",
                )}
              >
                <span className={cn("font-mono text-[10px]", active === i ? "text-accent" : "text-dim")}>
                  0{i + 1}
                </span>
                <span className="mt-3 block text-sm font-medium leading-5">{stage.title}</span>
                {i < journey.length - 1 ? (
                  <ArrowRight
                    size={12}
                    className="absolute -right-2.5 top-1/2 z-10 text-dim max-md:hidden"
                    aria-hidden="true"
                  />
                ) : null}
              </button>
            ))}
          </div>

          <div className="mt-6 border border-hair bg-obsidian/50 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="mono-label text-accent">Selected stage</p>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
                0{active + 1} / 06
              </span>
            </div>
            <p className="mt-2 font-display text-xl font-semibold">{journey[active].title}</p>
            <p className="mt-2 text-sm leading-6 text-muted">{journey[active].detail}</p>
          </div>
        </Panel>
      </Reveal>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          {
            icon: Layers,
            title: "The work",
            copy: "Three shipped projects with public source, screenshots and honest case studies.",
            label: "Open the Project Lab",
            to: "/projects",
          },
          {
            icon: Lightbulb,
            title: "The stack",
            copy: "Every tool on the skills page is tied to something I have actually built with it.",
            label: "See the arsenal",
            to: "/skills",
          },
          {
            icon: ArrowUpRight,
            title: "The log",
            copy: "A running record of what I am learning, building and planning next.",
            label: "Read the Dev Log",
            to: "/dev-log",
          },
        ].map((card) => (
          <Reveal key={card.title}>
            <Panel hover className="flex h-full flex-col p-5">
              <card.icon size={17} className="text-accent" aria-hidden="true" />
              <h2 className="mt-4 font-display text-lg font-semibold tracking-[-0.02em]">
                {card.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted">{card.copy}</p>
              <Button to={card.to} variant="ghost" size="sm" className="mt-5 w-fit">
                {card.label} <ArrowRight size={14} aria-hidden="true" />
              </Button>
            </Panel>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8 flex flex-wrap gap-3">
        <Button to="/contact">
          Get in touch <ArrowRight size={16} aria-hidden="true" />
        </Button>
        <Button to="/resume" variant="ghost">
          View the resume
        </Button>
      </Reveal>
    </div>
  );
}
