import { useEffect, useState } from "react";
import { ArrowDown, Info } from "lucide-react";
import { Panel } from "./ui/Panel";
import { Badge } from "./ui/Badge";
import { cn } from "../utils/cn";

const typeColors = {
  input: "text-warm border-warm/25",
  client: "text-accent border-accent/30",
  network: "text-accent border-accent/20",
  server: "text-signal border-signal/30",
  data: "text-warm border-warm/20",
};

export function SystemDiagram({ topic }) {
  const [selected, setSelected] = useState(topic.nodes[0]?.id);
  useEffect(() => setSelected(topic.nodes[0]?.id), [topic]);

  const active = topic.nodes.find((n) => n.id === selected) || topic.nodes[0];

  return (
    <Panel className="overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-hair p-6">
        <div>
          <p className="mono-label text-accent">{topic.eyebrow}</p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em]">{topic.title}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{topic.summary}</p>
        </div>
        <Badge tone="signal">{topic.nodes.length} nodes</Badge>
      </div>

      <div className="grid gap-8 p-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative flex flex-col items-center">
          {topic.nodes.map((node, i) => (
            <div key={node.id} className="flex w-full flex-col items-center">
              <button
                type="button"
                onClick={() => setSelected(node.id)}
                aria-pressed={selected === node.id}
                className={cn(
                  "relative z-10 w-full max-w-md rounded-xl border bg-obsidian/60 px-5 py-4 text-left transition-all duration-200",
                  typeColors[node.type] || typeColors.client,
                  selected === node.id ? "shadow-[0_18px_50px_-25px_rgba(255,212,59,0.6)] ring-1 ring-accent/30" : "hover:bg-warm/[0.04]",
                )}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] tracking-[0.16em]">{node.label}</span>
                  <span className="font-mono text-[9px] text-dim">0{i + 1}</span>
                </span>
              </button>
              {i < topic.nodes.length - 1 ? (
                <span className="relative my-1 flex h-10 w-px items-center justify-center bg-hair">
                  <span className="absolute inset-y-0 w-px bg-gradient-to-b from-accent/60 to-signal/40 flow-line" />
                  <ArrowDown size={10} className="absolute text-dim" />
                </span>
              ) : null}
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-between gap-4">
          <div className="rounded-2xl border border-hair bg-obsidian/50 p-5">
            <p className="mono-label flex items-center gap-2 text-accent"><Info size={12} /> Component detail</p>
            <h3 className="mt-3 font-display text-xl font-semibold text-warm">{active?.label}</h3>
            <p className="mt-3 text-sm leading-7 text-muted">{active?.detail}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {topic.edges.filter((e) => e.startsWith(`${active?.id}>`)).map((edge) => (
                <Badge key={edge} tone="accent">→ {edge.split(">")[1]}</Badge>
              ))}
            </div>
          </div>
          <p className="text-xs leading-6 text-dim">
            Diagrams are maintained as plain data in <code className="font-mono text-accent/80">src/data/engineering.js</code>, so a real architecture can be added without touching the diagram component.
          </p>
        </div>
      </div>
    </Panel>
  );
}
