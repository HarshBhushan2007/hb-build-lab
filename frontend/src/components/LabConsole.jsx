import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, CornerDownLeft, Terminal } from "lucide-react";
import { cn } from "../utils/cn";

const welcome = [
  { kind: "accent", text: "HB BUILD LAB // console v1.0" },
  { kind: "text", text: "Session ready. This is a real interface — type help or pick a command." },
];

const commands = [
  { key: "help", hint: "list every command" },
  { key: "whoami", hint: "short profile" },
  { key: "stack", hint: "tools I actually use" },
  { key: "projects", hint: "shipped work + links" },
  { key: "education", hint: "KIIT / CGPA" },
  { key: "contact", hint: "how to reach me" },
  { key: "resume", hint: "open the PDF" },
  { key: "clear", hint: "reset this buffer" },
];

function helpLines() {
  return [
    { kind: "accent", text: "available commands" },
    ...commands.map((command) => ({
      kind: "text",
      text: `${command.key.padEnd(10, " ")}  ${command.hint}`,
    })),
    { kind: "muted", text: "tip: aliases work too — try 'work', 'me', 'cv'." },
  ];
}

function responseFor(raw) {
  const input = raw.trim().toLowerCase().replace(/^[$>]\s*/, "");

  switch (input) {
    case "":
      return [];
    case "help":
    case "?":
      return helpLines();
    case "whoami":
    case "me":
    case "about":
      return [
        { kind: "accent", text: "identity" },
        { kind: "text", text: "Harsh Bhushan — full stack developer and CSE (Core) undergraduate at KIIT." },
        { kind: "text", text: "I build interfaces, wire APIs and document what I ship. Based in Bhubaneswar, from Patna." },
        { kind: "muted", text: "Currently: building this lab, sharpening DSA and full-stack fundamentals." },
      ];
    case "stack":
    case "skills":
      return [
        { kind: "accent", text: "working stack" },
        { kind: "text", text: "languages   C · C++ · JavaScript" },
        { kind: "text", text: "frontend    HTML · CSS · React · Tailwind CSS" },
        { kind: "text", text: "backend     Node.js · Express.js" },
        { kind: "text", text: "data        MongoDB" },
        { kind: "text", text: "tooling     Git · GitHub · VS Code · Vite · GSAP" },
        { kind: "muted", text: "No proficiency bars — open the Skills page for the evidence behind each tool." },
      ];
    case "projects":
    case "work":
    case "project":
      return [
        { kind: "accent", text: "shipped work" },
        {
          kind: "links",
          links: [
            { label: "MusicWave — live audio player", href: "https://musicwave-one.vercel.app" },
            { label: "Portfolio v1 — GSAP experience", href: "https://harshportfolio-peach.vercel.app" },
            { label: "Project Calculator — source", href: "https://github.com/HarshBhushan2007/Project-Calculator" },
          ],
        },
        {
          kind: "links",
          links: [
            { label: "MusicWave case study", to: "/projects/musicwave" },
            { label: "Portfolio case study", to: "/projects/portfolio-v1" },
            { label: "All projects", to: "/projects" },
          ],
        },
      ];
    case "education":
    case "study":
      return [
        { kind: "accent", text: "education" },
        { kind: "text", text: "KIIT University — B.Tech, Computer Science and Engineering (Core)" },
        { kind: "text", text: "Jul 2025 → Jun 2029 · CGPA 8.51 / 10" },
        { kind: "muted", text: "Class XII — DAV Public School, Patna (2023–2025)." },
      ];
    case "contact":
    case "email":
    case "hire":
      return [
        { kind: "accent", text: "direct channels" },
        { kind: "text", text: "email      harshbhushan55@gmail.com" },
        { kind: "links", links: [{ label: "Open the contact form", to: "/contact" }] },
        { kind: "muted", text: "Open to internships and collaborations. Messages land in the site's own API." },
      ];
    case "resume":
    case "cv":
      return [
        { kind: "accent", text: "curriculum vitae" },
        { kind: "links", links: [{ label: "Open the resume page", to: "/resume" }, { label: "Download the PDF", href: "/resume.pdf" }] },
      ];
    case "social":
    case "links":
      return [
        { kind: "accent", text: "profiles" },
        {
          kind: "links",
          links: [
            { label: "GitHub", href: "https://github.com/HarshBhushan2007" },
            { label: "LinkedIn", href: "https://www.linkedin.com/in/harsh-bhushan-02b797324/" },
          ],
        },
      ];
    case "sudo":
    case "sudo rm -rf /":
      return [{ kind: "signal", text: "Permission denied. Nice try." }];
    case "clear":
    case "cls":
      return [{ kind: "muted", text: "Buffer cleared. Type help to start again." }];
    default:
      return [
        { kind: "signal", text: `command not found: ${input}` },
        { kind: "muted", text: "Type help to see what this console understands." },
      ];
  }
}

function OutputLine({ line }) {
  if (line.kind === "links") {
    return (
      <div className="console-line mt-1 flex flex-col gap-1.5">
        {line.links.map((link) =>
          link.to ? (
            <Link key={link.label} to={link.to} className="console-link inline-flex w-fit items-center gap-1.5">
              {link.label} <ArrowUpRight size={11} aria-hidden="true" />
            </Link>
          ) : (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("/") ? undefined : "_blank"}
              rel={link.href.startsWith("/") ? undefined : "noreferrer noopener"}
              className="console-link inline-flex w-fit items-center gap-1.5"
            >
              {link.label} <ArrowUpRight size={11} aria-hidden="true" />
            </a>
          ),
        )}
      </div>
    );
  }

  return (
    <p
      className={cn(
        "console-line whitespace-pre-wrap break-words",
        line.kind === "accent" && "console-prompt",
        line.kind === "muted" && "console-muted",
        line.kind === "signal" && "console-signal",
      )}
    >
      {line.text}
    </p>
  );
}

export function LabConsole() {
  const [lines, setLines] = useState(welcome);
  const [value, setValue] = useState("");
  const inputRef = useRef(null);
  const bodyRef = useRef(null);
  const history = useRef([]);

  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;
    body.scrollTop = body.scrollHeight;
  }, [lines]);

  function runCommand(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return;

    if (trimmed.toLowerCase() === "clear" || trimmed.toLowerCase() === "cls") {
      setLines([{ kind: "muted", text: "Buffer cleared. Type help to start again." }]);
    } else {
      history.current = [...history.current, trimmed].slice(-20);
      setLines((prev) => [
        ...prev,
        { kind: "echo", text: trimmed },
        ...responseFor(trimmed),
      ]);
    }

    setValue("");
    inputRef.current?.focus();
  }

  function onSubmit(event) {
    event.preventDefault();
    if (!value.trim()) return;
    runCommand(value);
  }

  return (
    <div className="console-shell">
      <div className="console-header">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-signal/80" />
          <span className="h-2 w-2 rounded-full bg-accent/60" />
          <span className="h-2 w-2 rounded-full bg-warm/25" />
        </div>
        <div className="flex min-w-0 flex-1 items-center justify-center gap-2">
          <Terminal size={12} className="text-accent" aria-hidden="true" />
          <p className="truncate font-mono text-[9px] uppercase tracking-[0.18em] text-dim">
            harsh@buildlab — interactive shell
          </p>
        </div>
        <span className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-dim sm:block">local</span>
      </div>

      <div
        ref={bodyRef}
        className="console-body"
        role="log"
        aria-live="polite"
        aria-label="Console output"
        tabIndex={0}
      >
        {lines.map((line, index) =>
          line.kind === "echo" ? (
            <p key={`${line.text}-${index}`} className="console-line mt-3 first:mt-0">
              <span className="console-prompt">harsh@buildlab</span>
              <span className="console-muted">:~$ </span>
              <span className="console-command">{line.text}</span>
            </p>
          ) : (
            <OutputLine key={`${line.kind}-${index}-${line.text}`} line={line} />
          ),
        )}
      </div>

      <form className="console-form" onSubmit={onSubmit}>
        <label htmlFor="lab-console-command" className="sr-only">
          Console command
        </label>
        <span className="console-prompt shrink-0 font-mono text-[11px]" aria-hidden="true">
          $
        </span>
        <input
          ref={inputRef}
          id="lab-console-command"
          className="console-input"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="whoami"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-describedby="lab-console-hint"
        />
        <button
          type="submit"
          className="grid h-8 w-8 shrink-0 place-items-center border border-hair text-dim transition-colors hover:border-accent/40 hover:text-accent"
          aria-label="Run command"
        >
          <CornerDownLeft size={13} aria-hidden="true" />
        </button>
      </form>

      <div className="flex flex-wrap items-center gap-1.5 border-t border-hair bg-obsidian/40 px-4 py-3">
        <span id="lab-console-hint" className="mr-1 font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
          Try
        </span>
        {["whoami", "stack", "projects", "contact", "sudo"].map((command) => (
          <button key={command} type="button" className="console-chip" onClick={() => runCommand(command)}>
            {command}
          </button>
        ))}
      </div>
    </div>
  );
}
