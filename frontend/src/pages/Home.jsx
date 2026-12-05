import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { Button } from "../components/ui/Button";
import { Panel } from "../components/ui/Panel";
import { Badge } from "../components/ui/Badge";
import { GithubIcon, LinkedinIcon } from "../components/ui/BrandIcons";
import { PageMeta } from "../components/PageMeta";
import { Reveal } from "../animations/Reveal";
import { Magnetic } from "../animations/Magnetic";
import { CountUp } from "../animations/CountUp";
import { LabConsole } from "../components/LabConsole";
import { gsap } from "../animations/gsap";
import { useMotionPreferences } from "../hooks/useMotionPreferences";
import { useSpotlight } from "../hooks/useSpotlight";
import { site } from "../data/site";
import { projects, categoryLabels } from "../data/projects";
import { cn } from "../utils/cn";

const stats = [
  { label: "Current CGPA", value: 8.51, decimals: 2, suffix: "/ 10" },
  { label: "Shipped projects", value: 3, decimals: 0, suffix: "in the lab" },
  { label: "Live deployments", value: 2, decimals: 0, suffix: "on Vercel" },
  { label: "Graduating", value: 2029, decimals: 0, suffix: "B.Tech CSE" },
];

const manifesto = [
  { text: "Good" },
  { text: "software" },
  { text: "is" },
  { text: "quiet:", tone: "accent" },
  { text: "clear" },
  { text: "structure," },
  { text: "fast" },
  { text: "feedback," },
  { text: "honest", tone: "accent" },
  { text: "edges." },
  { text: "I" },
  { text: "design" },
  { text: "interfaces" },
  { text: "that" },
  { text: "behave" },
  { text: "like" },
  { text: "systems", tone: "serif" },
  { text: "—" },
  { text: "then" },
  { text: "document" },
  { text: "the" },
  { text: "proof.", tone: "accent" },
];

const principles = [
  { index: "01", title: "Truth first", detail: "Projects, scores and titles here are backed by a repository, a deployment or a document." },
  { index: "02", title: "Motion with meaning", detail: "Animation explains hierarchy and state. It never blocks reading, focus or the scroll." },
  { index: "03", title: "Ship, then sharpen", detail: "Small working releases beat large unfinished plans. Every build gets a case study." },
];

const marqueeItems = [
  "Think",
  "Engineer",
  "Build",
  "Repeat",
  "MusicWave",
  "Portfolio v1",
  "KIIT CSE '29",
  "Open to internships",
  "React",
  "Node.js",
  "GSAP",
  "MongoDB",
];

function formatTime() {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());
}

function LocalClock() {
  const [time, setTime] = useState(formatTime);

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatTime()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="tabular-nums" title="Current time in Bhubaneswar">
      {time} IST
    </span>
  );
}

function WorkCard({ project, index, lead = false }) {
  const spotlight = useSpotlight();

  return (
    <Panel
      hover
      brackets={lead}
      className={cn(
        "panel-spotlight group relative h-full overflow-hidden",
        lead && "grid lg:grid-cols-[1.08fr_0.92fr]",
      )}
      {...spotlight}
    >
      <div
        className={cn(
          "relative overflow-hidden border-b border-hair",
          lead ? "min-h-[260px] lg:border-b-0 lg:border-r" : "aspect-[16/10]",
        )}
      >
        <img
          src={project.screenshots?.[0] || "/screenshots/project-placeholder.svg"}
          alt={`${project.title} interface`}
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          loading={lead ? "eager" : "lazy"}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-obsidian/20" />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <Badge tone="accent">{categoryLabels[project.category] || project.category}</Badge>
          {project.liveUrl ? (
            <span className="inline-flex items-center gap-1.5 rounded-sm border border-warm/15 bg-obsidian/70 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-warm/80 backdrop-blur">
              <span className="h-1 w-1 rounded-full bg-accent shadow-[0_0_8px_rgba(255,212,59,0.9)]" />
              Live
            </span>
          ) : null}
        </div>
        <span className="absolute right-4 top-4 font-mono text-[10px] tracking-[0.12em] text-warm/60">
          / {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
          <span className="text-accent">{project.year}</span>
          <span aria-hidden="true">/</span>
          <span>{project.role}</span>
        </div>

        <h3
          className={cn(
            "mt-3 font-display font-semibold tracking-[-0.035em] text-warm",
            lead ? "text-3xl sm:text-4xl" : "text-2xl",
          )}
        >
          <Link
            to={`/projects/${project.slug}`}
            className="transition-colors after:absolute after:inset-0 after:z-0 after:content-[''] hover:text-accent"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-3 text-sm leading-6 text-muted">{project.shortDescription}</p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack?.slice(0, lead ? 5 : 4).map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-hair pt-5 lg:mt-auto">
          <div className="relative z-10 flex items-center gap-1">
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer noopener"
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
                className="grid h-8 w-8 place-items-center border border-transparent text-muted transition-colors hover:border-hair hover:text-warm"
                aria-label={`${project.title} live demo`}
              >
                <ExternalLink size={15} />
              </a>
            ) : null}
          </div>
          <span className="relative z-10 inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-accent">
            Case study <ArrowUpRight size={12} aria-hidden="true" />
          </span>
        </div>
      </div>
    </Panel>
  );
}

export default function Home() {
  const heroRef = useRef(null);
  const manifestoRef = useRef(null);
  const { motionOn } = useMotionPreferences();

  const leadProject = projects[0];
  const otherProjects = projects.slice(1, 3);

  useLayoutEffect(() => {
    const hero = heroRef.current;
    if (!motionOn || !hero) return undefined;

    let bootPending = false;
    try {
      bootPending = window.sessionStorage.getItem("hb.booted") !== "1";
    } catch {
      bootPending = false;
    }

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: "power4.out" },
        delay: bootPending ? 2 : 0.12,
      });

      timeline
        .fromTo(
          "[data-hero-line]",
          { yPercent: 118, rotate: 2.6 },
          { yPercent: 0, rotate: 0, duration: 1.15, stagger: 0.1 },
          0,
        )
        .fromTo(
          "[data-hero-fade]",
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.065 },
          0.3,
        )
        .fromTo(
          "[data-portrait-wrap]",
          { autoAlpha: 0, y: 28, scale: 0.985 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 1.1 },
          0.28,
        )
        .set("[data-portrait-curtain]", { display: "block" }, 0.42)
        .fromTo(
          "[data-portrait-curtain]",
          { scaleY: 1 },
          { scaleY: 0, duration: 1.15, ease: "expo.inOut" },
          0.42,
        )
        .fromTo(
          "[data-portrait-chip]",
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.12 },
          0.95,
        );

      gsap.to("[data-portrait-img]", {
        yPercent: 7,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      gsap.fromTo(
        "[data-hero-stat]",
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.07,
          scrollTrigger: { trigger: "[data-hero-stats]", start: "top 96%", once: true },
        },
      );
    }, hero);

    return () => context.revert();
  }, [motionOn]);

  useLayoutEffect(() => {
    const section = manifestoRef.current;
    if (!motionOn || !section) return undefined;

    const context = gsap.context(() => {
      gsap.fromTo(
        "[data-manifesto-word]",
        { opacity: 0.45 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.35,
          scrollTrigger: {
            trigger: section,
            start: "top 76%",
            end: "bottom 64%",
            scrub: 0.9,
          },
        },
      );

      gsap.fromTo(
        "[data-manifesto-rule]",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.3,
          ease: "power3.inOut",
          scrollTrigger: { trigger: section, start: "top 82%", once: true },
        },
      );
    }, section);

    return () => context.revert();
  }, [motionOn]);

  return (
    <div className="relative">
      <PageMeta title="Home" description={site.intro} />

      {/* HERO */}
      <section
        ref={heroRef}
        className="hero-shell relative overflow-hidden px-5 pb-10 pt-8 sm:px-8 lg:px-12"
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="ambient-aurora absolute inset-0 opacity-70" />
          <div className="cinematic-noise absolute inset-0 opacity-[0.05]" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-obsidian to-transparent" />
        </div>

        <div className="relative mx-auto flex min-h-[calc(100svh-5rem)] max-w-[1400px] flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-hair pb-4">
            <p data-hero-fade className="hero-index">
              Portfolio <span className="text-warm">/ 2026</span>
            </p>
            <p data-hero-fade className="hero-index hidden items-center gap-2 md:flex">
              <MapPin size={9} className="text-accent" aria-hidden="true" />
              {site.location} · <LocalClock />
            </p>
            <p data-hero-fade className="hero-index flex items-center gap-2">
              <span className="status-pulse h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span className="text-warm/90">{site.availability.label}</span>
            </p>
          </div>

          <div className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14 lg:py-12">
            <div className="relative z-10">
              <p data-hero-fade className="editorial-kicker">
                Full stack developer / CSE at KIIT
              </p>

              <h1 className="hero-title mt-6 text-warm">
                <span className="hero-line">
                  <span data-hero-line className="hero-line-inner">
                    HARSH
                  </span>
                </span>
                <span className="hero-line">
                  <span data-hero-line className="hero-line-inner text-outline-accent text-glow">
                    BHUSHAN
                  </span>
                </span>
              </h1>

              <p data-hero-fade className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="serif-accent text-2xl sm:text-3xl">builds with intent.</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
                  {site.tagline}
                </span>
              </p>

              <p data-hero-fade className="mt-5 max-w-xl text-[15px] leading-7 text-muted">
                {site.intro}
              </p>

              <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <Button to="/projects" size="lg">
                    Enter the Project Lab <ArrowRight size={16} aria-hidden="true" />
                  </Button>
                </Magnetic>
                <Magnetic strength={0.16}>
                  <Button href={site.resumeUrl} variant="ghost" size="lg" download>
                    <Download size={16} aria-hidden="true" /> Download Resume
                  </Button>
                </Magnetic>
              </div>

              <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="ink-link text-xs text-muted transition-colors hover:text-warm"
                >
                  <GithubIcon size={14} /> GitHub
                </a>
                <a
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="ink-link text-xs text-muted transition-colors hover:text-warm"
                >
                  <LinkedinIcon size={14} /> LinkedIn
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="ink-link text-xs text-muted transition-colors hover:text-warm"
                >
                  <Mail size={14} /> {site.email}
                </a>
              </div>
            </div>

            {/* PORTRAIT */}
            <div data-portrait-wrap className="relative z-10 mx-auto w-full max-w-[380px] lg:max-w-[440px]">
              <div
                className="pointer-events-none absolute -inset-3 border border-hair/70 sm:-inset-4"
                aria-hidden="true"
              >
                <span className="absolute -left-px -top-px h-5 w-5 border-l border-t border-accent/60" />
                <span className="absolute -bottom-px -right-px h-5 w-5 border-b border-r border-signal/60" />
              </div>

              <div className="hero-portrait relative aspect-[4/5] overflow-hidden bg-graphite">
                <img
                  data-portrait-img
                  src={site.portraitUrl}
                  alt={`${site.name}, full stack developer`}
                  className="h-full w-full scale-[1.06] object-cover object-center"
                  loading="eager"
                  fetchPriority="high"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/10 to-transparent" />
                <div className="scanlines pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay" />
                <div className="portrait-curtain" data-portrait-curtain aria-hidden="true" />

                <div className="absolute left-4 top-4 flex items-center gap-2 rounded-sm border border-warm/15 bg-obsidian/60 px-2.5 py-1.5 backdrop-blur">
                  <span className="status-pulse h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-warm/85">
                    Available
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="mono-label text-accent">The operator</p>
                  <p className="mt-1 font-display text-2xl font-semibold tracking-[-0.03em] text-warm sm:text-3xl">
                    {site.name}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    B.Tech CSE &apos;29 · {site.university}
                  </p>
                </div>
              </div>

              <div
                data-portrait-chip
                className="absolute -right-2 top-[16%] border border-hair bg-obsidian/90 px-4 py-3 shadow-[0_20px_60px_-30px_rgba(0,0,0,1)] backdrop-blur sm:-right-5"
              >
                <p className="mono-label">CGPA</p>
                <p className="mt-1 font-display text-2xl font-semibold text-accent">
                  <CountUp to={8.51} decimals={2} />
                </p>
                <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-dim">of 10.00</p>
              </div>

              <div
                data-portrait-chip
                className="absolute -left-2 bottom-[14%] hidden max-w-[190px] border border-hair bg-obsidian/90 p-4 shadow-[0_20px_60px_-30px_rgba(0,0,0,1)] backdrop-blur sm:block sm:-left-6"
              >
                <p className="mono-label flex items-center gap-1.5 text-accent">
                  <Sparkles size={10} aria-hidden="true" /> Currently
                </p>
                <p className="mt-2 text-xs leading-5 text-warm">
                  Building this lab and studying full-stack systems.
                </p>
              </div>

              <p
                className="vertical-copy absolute -left-8 top-1/2 hidden -translate-y-1/2 font-mono text-[8px] uppercase tracking-[0.28em] text-dim xl:block"
                aria-hidden="true"
              >
                Open to internships — Bhubaneswar / remote
              </p>
            </div>
          </div>

          <div data-hero-stats className="mt-2">
            <div className="grid grid-cols-2 border-y border-hair sm:grid-cols-4">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  data-hero-stat
                  className={cn(
                    "border-hair px-4 py-5 sm:px-5",
                    index % 2 === 1 && "border-l",
                    index >= 2 && "max-sm:border-t",
                    index === 2 && "sm:border-l",
                  )}
                >
                  <p className="mono-label">{stat.label}</p>
                  <p className="mt-2 flex items-baseline gap-2">
                    <span className="font-display text-3xl font-semibold tracking-[-0.04em] text-warm">
                      <CountUp to={stat.value} decimals={stat.decimals} />
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-dim">
                      {stat.suffix}
                    </span>
                  </p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-4 pt-5">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-dim">
                <span className="text-accent">HB</span> — The Build Lab
              </p>
              <span className="scroll-cue" aria-hidden="true">
                Scroll to explore
                <span className="scroll-cue-line" />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-band" aria-hidden="true">
        <div className="marquee-band-track">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={`${item}-${index}`} className="marquee-band-item">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* MANIFESTO */}
      <section
        ref={manifestoRef}
        className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
      >
        <div className="flex items-start gap-6">
          <span className="hidden pt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-dim sm:block">
            01 / Principles
          </span>
          <div>
            <p className="sr-only">
              Good software is quiet: clear structure, fast feedback, honest edges. I design
              interfaces that behave like systems — then document the proof.
            </p>
            <p className="manifesto-line max-w-5xl text-warm" aria-hidden="true">
              {manifesto.map((word, index) => (
                <span
                  key={`${word.text}-${index}`}
                  data-manifesto-word
                  className={cn(
                    "manifesto-word",
                    word.tone === "accent" && "text-accent",
                    word.tone === "serif" && "font-editorial text-warm",
                  )}
                >
                  {word.text}
                </span>
              ))}
            </p>

            <div data-manifesto-rule className="chapter-rule mt-12 h-px w-full origin-left" aria-hidden="true" />

            <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-3">
              {principles.map((item) => (
                <div key={item.index}>
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent">
                    {item.index}
                  </p>
                  <h2 className="mt-3 font-display text-lg font-semibold tracking-[-0.02em] text-warm">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="relative border-t border-hair bg-obsidian/40">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="editorial-kicker">02 / Selected work</p>
                <h2 className="mt-5 font-display text-[clamp(2.2rem,5vw,3.8rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-warm">
                  Shipped, not imagined.
                </h2>
              </div>
              <Link to="/projects" className="ink-link text-xs font-medium text-accent">
                All {projects.length} projects <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
              Three builds with public source and, where available, a live deployment. Each
              one opens into the problem, the architecture and the honest limitations.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <Reveal className="lg:col-span-2">
              <WorkCard project={leadProject} index={0} lead />
            </Reveal>
            {otherProjects.map((project, index) => (
              <Reveal key={project.slug} delay={0.05}>
                <WorkCard project={project} index={index + 1} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONSOLE */}
      <section className="relative border-t border-hair">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-14">
            <Reveal>
              <p className="editorial-kicker">03 / Original build</p>
              <h2 className="mt-5 font-display text-[clamp(2.2rem,5vw,3.8rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-warm">
                Ask the lab
                <span className="serif-accent"> anything.</span>
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-7 text-muted">
                This portfolio has an API — so it also has a shell. Type a command or use a
                chip to query the profile, the stack and the work without leaving the page.
              </p>

              <ul className="mt-8 space-y-3">
                {[
                  "Real commands, real links. No fake loading.",
                  "Keyboard-first: Tab, type, Enter.",
                  "Runs entirely in your browser — nothing is sent.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-8 font-mono text-[9px] uppercase tracking-[0.18em] text-dim">
                Original interface / built for this site
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <LabConsole />
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden border-t border-hair">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="ambient-aurora absolute inset-0 opacity-40" />
          <div className="cinematic-noise absolute inset-0 opacity-[0.04]" />
        </div>
        <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <Reveal>
            <p className="editorial-kicker">04 / Next build</p>
            <h2 className="mt-5 max-w-3xl font-display text-[clamp(2.4rem,6vw,4.6rem)] font-semibold leading-[0.95] tracking-[-0.055em] text-warm">
              Let&apos;s ship the <span className="serif-accent">next thing.</span>
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-7 text-muted">
              I&apos;m open to internships, collaborations and honest feedback on the work in
              this lab. The fastest way in is email — or the contact form, which writes to the
              site&apos;s own Express API.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <Button to="/contact" size="lg">
                  Start a conversation <ArrowRight size={16} aria-hidden="true" />
                </Button>
              </Magnetic>
              <Button href={`mailto:${site.email}`} variant="ghost" size="lg">
                <Mail size={16} aria-hidden="true" /> {site.email}
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-hair pt-6">
              <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
                <span className="status-pulse h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                {site.availability.label}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
                {site.location}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
                {site.batch}
              </span>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
