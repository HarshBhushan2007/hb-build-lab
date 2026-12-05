import { ArrowRight, Boxes } from "lucide-react";
import { PageMeta } from "../components/PageMeta";
import { SectionHeader } from "../components/ui/SectionHeader";
import { Panel } from "../components/ui/Panel";
import { SkillCard } from "../components/SkillCard";
import { Button } from "../components/ui/Button";
import { Reveal } from "../animations/Reveal";
import { skillDepartments } from "../data/skills";
import { site } from "../data/site";

export default function Skills() {
  const total = skillDepartments.reduce((count, department) => count + department.items.length, 0);

  return (
    <div className="mx-auto max-w-6xl">
      <PageMeta
        title="Technical Skills"
        description={`The tools and concepts ${site.name} has actually built with.`}
      />

      <Reveal>
        <SectionHeader
          index="02"
          eyebrow="Technical arsenal"
          title={
            <span className="inline-flex flex-wrap items-center gap-3">
              <Boxes size={32} className="text-accent" aria-hidden="true" /> My technical arsenal
            </span>
          }
          description="Every tool here is tied to something I have actually used — no proficiency meters, no invented certifications. Open a card to see where it shows up in the work."
        />
      </Reveal>

      <Reveal className="mt-8">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-hair py-4">
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
            {String(skillDepartments.length).padStart(2, "0")} departments
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
            {String(total).padStart(2, "0")} tools & concepts
          </span>
          <span className="ml-auto inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
            <span className="h-1 w-1 rotate-45 bg-accent" aria-hidden="true" />
            Evidence on every card
          </span>
        </div>
      </Reveal>

      <div className="mt-12 space-y-12">
        {skillDepartments.map((department, index) => (
          <section key={department.id} aria-labelledby={`dept-${department.id}`}>
            <Reveal>
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="mono-label text-accent">
                    Department {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2
                    id={`dept-${department.id}`}
                    className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em]"
                  >
                    {department.name}
                  </h2>
                  <p className="mt-1 text-sm text-dim">{department.caption}</p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">
                  {department.items.length} modules
                </span>
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {department.items.map((item, i) => (
                <Reveal key={item.name} delay={Math.min(i * 0.04, 0.2)}>
                  <SkillCard item={item} department={department.name} />
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>

      <Reveal className="mt-12">
        <Panel className="flex flex-wrap items-center justify-between gap-5 p-6">
          <div>
            <p className="mono-label text-accent">Where it all connects</p>
            <p className="mt-2 max-w-lg text-sm leading-6 text-muted">
              The Project Lab shows these tools in context — with the problem, the architecture
              and the parts that still need work.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button to="/projects" size="sm">
              Open the Project Lab <ArrowRight size={14} aria-hidden="true" />
            </Button>
            <Button to="/resume" variant="ghost" size="sm">
              View resume
            </Button>
          </div>
        </Panel>
      </Reveal>
    </div>
  );
}
