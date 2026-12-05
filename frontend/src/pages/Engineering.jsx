import { useRef, useState } from "react";
import { Cpu } from "lucide-react";
import { PageMeta } from "../components/PageMeta";
import { SectionHeader } from "../components/ui/SectionHeader";
import { Reveal } from "../animations/Reveal";
import { SystemDiagram } from "../components/SystemDiagram";
import { cn } from "../utils/cn";
import { engineeringTopics } from "../data/engineering";

export default function Engineering() {
  const [active, setActive] = useState(engineeringTopics[0].id);
  const tabsRef = useRef(null);
  const topic = engineeringTopics.find((t) => t.id === active) || engineeringTopics[0];

  function onTabKeyDown(event) {
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const current = engineeringTopics.findIndex((item) => item.id === active);
    let next = current;
    if (event.key === "ArrowRight") next = (current + 1) % engineeringTopics.length;
    if (event.key === "ArrowLeft") next = (current - 1 + engineeringTopics.length) % engineeringTopics.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = engineeringTopics.length - 1;
    setActive(engineeringTopics[next].id);
    tabsRef.current?.querySelectorAll('[role="tab"]')[next]?.focus();
  }

  return (
    <div className="mx-auto max-w-6xl">
      <PageMeta title="Engineering Room" description="Interactive explanations of the systems behind software." />
      <Reveal>
        <SectionHeader
          index="04"
          eyebrow="Engineering room"
          title={<span className="inline-flex flex-wrap items-center gap-3"><Cpu size={32} className="text-accent" /> Understanding the systems behind the software.</span>}
          description="Pick a topic, then click any component in the diagram to see what it does. The first diagram is the real playback state from MusicWave; the rest are general models used across the lab."
        />
      </Reveal>

      <Reveal className="mt-8">
        <div
          ref={tabsRef}
          className="hide-scrollbar flex gap-2 overflow-x-auto border-b border-hair pb-4"
          role="tablist"
          aria-label="Engineering topics"
          onKeyDown={onTabKeyDown}
        >
          {engineeringTopics.map((item) => (
            <button
              key={item.id}
              id={`engineering-tab-${item.id}`}
              role="tab"
              aria-selected={active === item.id}
              aria-controls={`engineering-panel-${item.id}`}
              tabIndex={active === item.id ? 0 : -1}
              onClick={() => setActive(item.id)}
              className={cn(
                "shrink-0 rounded-lg border px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors",
                active === item.id ? "border-accent/30 bg-accent/10 text-accent" : "border-hair text-dim hover:text-warm",
              )}
            >
              {item.title}
            </button>
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-6">
        <div
          role="tabpanel"
          id={`engineering-panel-${topic.id}`}
          aria-labelledby={`engineering-tab-${topic.id}`}
          tabIndex={0}
        >
          <SystemDiagram topic={topic} />
        </div>
      </Reveal>
    </div>
  );
}
