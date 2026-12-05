import { useState } from "react";
import { z } from "zod";
import { ArrowUpRight, CalendarDays, CheckCircle2, Mail, Send, ShieldCheck } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/ui/BrandIcons";
import { PageMeta } from "../components/PageMeta";
import { SectionHeader } from "../components/ui/SectionHeader";
import { Panel } from "../components/ui/Panel";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Reveal } from "../animations/Reveal";
import { site } from "../data/site";
import { api, errorMessage } from "../services/api";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name (at least 2 characters).").max(100, "Name is too long."),
  email: z.string().trim().min(5, "Enter your email address.").max(150, "Email is too long.").regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email address."),
  subject: z.string().trim().min(3, "Add a short subject.").max(150, "Subject is too long."),
  message: z.string().trim().min(20, "Please write at least 20 characters.").max(2000, "Message must be under 2000 characters."),
  website: z.string().max(200).optional(),
});

const initialForm = { name: "", email: "", subject: "", message: "", website: "" };

function FieldError({ children }) {
  if (!children) return null;
  return <p className="mt-1.5 text-xs text-signal" role="alert">{children}</p>;
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [serverError, setServerError] = useState("");
  const [receipt, setReceipt] = useState(null);
  const calendly = site.links.calendly?.trim();

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setServerError("");
  }

  async function onSubmit(event) {
    event.preventDefault();
    setServerError("");

    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      const next = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }

    setErrors({});
    setStatus("sending");
    try {
      const response = await api.post("/api/contact", parsed.data);
      setReceipt(response?.data?.data || null);
      setStatus("success");
      setForm(initialForm);
    } catch (error) {
      const offline = !error?.response;
      setServerError(
        offline
          ? `Could not reach the message API. Check your connection and try again, or email ${site.email} directly.`
          : errorMessage(error),
      );
      setStatus("error");
    }
  }

  return (
    <div className="mx-auto max-w-6xl">
      <PageMeta title="Contact" description="Get in touch with Harsh Bhushan. Send a message or book a call." />
      <Reveal>
        <SectionHeader
          index="08"
          eyebrow="Contact"
          title="Let's build something real."
          description="Send a message about a project, collaboration or opportunity. The form posts to this site's Express API and stores the message so I can reply."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <Panel className="p-6 sm:p-8">
            {status === "success" ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <CheckCircle2 size={44} className="text-accent" aria-hidden="true" />
                <h2 className="mt-5 font-display text-2xl font-semibold tracking-[-0.03em]">Message received.</h2>
                <p className="mt-3 max-w-md text-sm leading-7 text-muted">
                  Thanks for reaching out. I'll respond when I can. A copy has been saved by the API.
                </p>
                {receipt?.receivedAt ? (
                  <p className="mono-label mt-4">Received {new Date(receipt.receivedAt).toLocaleString()}</p>
                ) : null}
                <Button variant="ghost" className="mt-7" onClick={() => { setStatus("idle"); setReceipt(null); }}>
                  Send another message
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="mono-label text-accent">New transmission</p>
                    <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em]">Send a message</h2>
                  </div>
                  <Badge tone="accent"><ShieldCheck size={11} className="mr-1 inline" /> Spam protected</Badge>
                </div>

                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mono-label">Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      className="field mt-2"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      autoComplete="name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                    />
                    <div id="name-error"><FieldError>{errors.name}</FieldError></div>
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="mono-label">Email</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      className="field mt-2"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                    />
                    <div id="email-error"><FieldError>{errors.email}</FieldError></div>
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="contact-subject" className="mono-label">Subject</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    className="field mt-2"
                    placeholder="What is this about?"
                    value={form.subject}
                    onChange={(e) => update("subject", e.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? "subject-error" : undefined}
                  />
                  <div id="subject-error"><FieldError>{errors.subject}</FieldError></div>
                </div>

                <div className="mt-5">
                  <label htmlFor="contact-message" className="mono-label">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={7}
                    className="field mt-2 resize-y"
                    placeholder="Tell me what you have in mind..."
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                  />
                  <div className="flex justify-between gap-3">
                    <div id="message-error"><FieldError>{errors.message}</FieldError></div>
                    <p className="mono-label mt-1.5 shrink-0">{form.message.length}/2000</p>
                  </div>
                </div>

                <div className="absolute -left-[9999px]" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => update("website", e.target.value)}
                  />
                </div>

                {serverError ? (
                  <p className="mt-5 rounded-lg border border-signal/30 bg-signal/10 px-4 py-3 text-sm text-signal" role="alert">
                    {serverError}
                  </p>
                ) : null}

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-hair pt-6">
                  <p className="max-w-xs text-xs leading-5 text-dim">
                    By sending, you agree that your message is stored so I can reply. No newsletter, no spam.
                  </p>
                  <Button type="submit" disabled={status === "sending"}>
                    <Send size={15} /> {status === "sending" ? "Sending..." : "Send message"}
                  </Button>
                </div>
              </form>
            )}
          </Panel>
        </Reveal>

        <div className="space-y-5">
          <Reveal delay={0.05}>
            <Panel className="p-6">
              <p className="mono-label text-accent">Direct channels</p>
              <div className="mt-5 space-y-3">
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 rounded-xl border border-hair bg-warm/[0.02] p-4 transition-colors hover:border-accent/30 hover:bg-accent/[0.04]">
                  <Mail size={17} className="text-accent" />
                  <span><span className="block text-sm font-medium">{site.email}</span><span className="mono-label">Email</span></span>
                  <ArrowUpRight size={14} className="ml-auto text-dim" />
                </a>
                <a href={site.links.github} target="_blank" rel="noreferrer noopener" className="flex items-center gap-3 rounded-xl border border-hair bg-warm/[0.02] p-4 transition-colors hover:border-accent/30 hover:bg-accent/[0.04]">
                  <GithubIcon size={17} className="text-accent" />
                  <span><span className="block text-sm font-medium">GitHub</span><span className="mono-label">Repositories</span></span>
                  <ArrowUpRight size={14} className="ml-auto text-dim" />
                </a>
                <a href={site.links.linkedin} target="_blank" rel="noreferrer noopener" className="flex items-center gap-3 rounded-xl border border-hair bg-warm/[0.02] p-4 transition-colors hover:border-accent/30 hover:bg-accent/[0.04]">
                  <LinkedinIcon size={17} className="text-accent" />
                  <span><span className="block text-sm font-medium">LinkedIn</span><span className="mono-label">Professional profile</span></span>
                  <ArrowUpRight size={14} className="ml-auto text-dim" />
                </a>
              </div>
            </Panel>
          </Reveal>

          <Reveal delay={0.1}>
            <Panel className="p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="mono-label text-accent">{calendly ? "Option B / Scheduling" : "Prefer email?"}</p>
                  <h2 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em]">
                    {calendly ? "Book a call" : "Skip the form."}
                  </h2>
                </div>
                <CalendarDays size={20} className="text-dim" aria-hidden="true" />
              </div>

              {calendly ? (
                <>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    Pick a time that works for both of us. The scheduler opens in a new tab.
                  </p>
                  <Button
                    href={calendly}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-5 w-full"
                    size="sm"
                  >
                    Open scheduler <ArrowUpRight size={14} aria-hidden="true" />
                  </Button>
                </>
              ) : (
                <>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    You can write directly to my inbox. I read everything, and a clear subject
                    line helps.
                  </p>
                  <Button
                    href={`mailto:${site.email}?subject=Project%20conversation`}
                    variant="ghost"
                    className="mt-5 w-full"
                    size="sm"
                  >
                    <Mail size={14} aria-hidden="true" /> Email directly
                  </Button>
                </>
              )}
            </Panel>
          </Reveal>

          <Reveal delay={0.15}>
            <Panel className="p-6">
              <p className="mono-label text-accent">Availability</p>
              {site.availability.enabled ? (
                <div className="mt-4 flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_rgba(255,212,59,0.8)]" />
                  <div><p className="text-sm font-medium">{site.availability.label}</p><p className="mt-1 text-xs text-muted">{site.availability.note}</p></div>
                </div>
              ) : (
                <p className="mt-4 text-sm leading-6 text-muted">
                  Availability is hidden by default so the site never claims an open role or internship incorrectly.
                </p>
              )}
            </Panel>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
