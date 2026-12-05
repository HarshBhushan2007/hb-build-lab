import { useEffect, useState } from "react";
import { Check, ChevronRight, ClipboardList, Code2, FileJson, Inbox, Loader2, LogOut, Pencil, Plus, RefreshCw, Shield, Trash2, X } from "lucide-react";
import { PageMeta } from "../components/PageMeta";
import { Panel } from "../components/ui/Panel";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { errorMessage } from "../services/api";
import {
  adminLogin,
  adminLogout,
  adminMe,
  createProject,
  deleteMessage,
  deleteProject,
  getDevLog,
  listAdminProjects,
  listMessages,
  saveDevLog,
  updateMessage,
  updateProject,
} from "../services/admin";
import { cn } from "../utils/cn";

const tabs = [
  { id: "messages", label: "Messages", icon: Inbox },
  { id: "projects", label: "Projects", icon: Code2 },
  { id: "devlog", label: "Dev Log", icon: FileJson },
];

const blankProject = {
  title: "",
  slug: "",
  category: "fullstack",
  shortDescription: "",
  description: "",
  problem: "",
  whyBuilt: "",
  stack: "",
  features: "",
  repoUrl: "",
  liveUrl: "",
  screenshots: "",
  architecture: "",
  frontendImplementation: "",
  backendImplementation: "",
  databaseDesign: "",
  challenges: "",
  solutions: "",
  learnings: "",
  featured: false,
  order: "0",
};

function normalizeAdmin(data) {
  if (!data) return null;
  if (typeof data === "string") return { email: data };
  return { email: data.email || data.admin?.email || "Administrator" };
}

function getId(item) {
  return item?.id || item?._id || "";
}

function asArray(data, ...keys) {
  if (Array.isArray(data)) return data;
  for (const key of keys) {
    if (Array.isArray(data?.[key])) return data[key];
  }
  return [];
}

function toList(value, separator = "\n") {
  return String(value || "")
    .split(separator)
    .map((part) => part.trim())
    .filter(Boolean);
}

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString();
}

function StateLine({ error, loading, empty }) {
  if (loading) return <p className="py-8 text-center font-mono text-xs text-dim">Loading...</p>;
  if (error) return <p className="py-8 text-center text-sm text-signal" role="alert">{error}</p>;
  if (empty) return <p className="py-8 text-center text-sm text-dim">Nothing here yet.</p>;
  return null;
}

function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const data = await adminLogin(email.trim(), password);
      onLogin(normalizeAdmin(data));
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto flex max-w-md items-center justify-center py-16">
      <Panel className="w-full p-7">
        <div className="grid h-11 w-11 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
          <Shield size={20} />
        </div>
        <h1 className="mt-6 font-display text-3xl font-semibold tracking-[-0.04em]">Admin access</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Sign in to manage messages, projects and the developer log. Credentials come from the backend environment.
        </p>

        <form onSubmit={submit} className="mt-7 space-y-4">
          <div>
            <label htmlFor="admin-email" className="mono-label">Email</label>
            <input
              id="admin-email"
              type="email"
              className="field mt-2"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="admin-password" className="mono-label">Password</label>
            <input
              id="admin-password"
              type="password"
              className="field mt-2"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error ? <p className="rounded-lg border border-signal/30 bg-signal/10 px-3 py-2 text-sm text-signal" role="alert">{error}</p> : null}
          <Button type="submit" className="w-full" disabled={busy}>
            {busy ? <Loader2 size={16} className="animate-spin" /> : <Shield size={16} />} Sign in
          </Button>
        </form>
      </Panel>
    </div>
  );
}

function MessagesPanel() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const data = await listMessages();
      setMessages(asArray(data, "messages", "data"));
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  const unread = messages.filter((m) => m.status !== "read").length;

  async function changeStatus(message, status) {
    const id = getId(message);
    setBusyId(id);
    try {
      await updateMessage(id, status);
      setMessages((prev) => prev.map((m) => (getId(m) === id ? { ...m, status } : m)));
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusyId("");
    }
  }

  async function remove(message) {
    const id = getId(message);
    if (!window.confirm(`Delete the message from ${message.email || "this sender"}?`)) return;
    setBusyId(id);
    try {
      await deleteMessage(id);
      setMessages((prev) => prev.filter((m) => getId(m) !== id));
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusyId("");
    }
  }

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-[-0.03em]">Contact messages</h2>
          <p className="mt-1 text-sm text-muted">{messages.length} total · {unread} unread</p>
        </div>
        <Button variant="ghost" size="sm" onClick={load} disabled={loading}><RefreshCw size={14} /> Refresh</Button>
      </div>

      {error ? <p className="mb-5 rounded-lg border border-signal/30 bg-signal/10 px-4 py-3 text-sm text-signal" role="alert">{error}</p> : null}

      <StateLine loading={loading} empty={!loading && !error && messages.length === 0} />

      <div className="space-y-3">
        {messages.map((message) => {
          const id = getId(message);
          const isRead = message.status === "read";
          return (
            <Panel key={id} className={cn("p-5", !isRead && "border-accent/25")}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-lg font-semibold tracking-[-0.02em]">{message.subject || "(no subject)"}</h3>
                    <Badge tone={isRead ? "default" : "accent"}>{isRead ? "read" : "unread"}</Badge>
                  </div>
                  <p className="mono-label mt-2">{message.name || "Unknown"} · {message.email || "No email"} · {formatDate(message.createdAt)}</p>
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-muted">{message.message}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {!isRead ? (
                    <Button variant="subtle" size="sm" onClick={() => changeStatus(message, "read")} disabled={busyId === id}>
                      <Check size={14} /> Mark read
                    </Button>
                  ) : (
                    <Button variant="subtle" size="sm" onClick={() => changeStatus(message, "unread")} disabled={busyId === id}>
                      <X size={14} /> Mark unread
                    </Button>
                  )}
                  <Button variant="danger" size="sm" onClick={() => remove(message)} disabled={busyId === id}>
                    <Trash2 size={14} /> Delete
                  </Button>
                </div>
              </div>
            </Panel>
          );
        })}
      </div>
    </section>
  );
}

function ProjectField({ label, name, value, onChange, multiline = false, placeholder = "" }) {
  const id = `project-${name}`;
  return (
    <div className={multiline ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="mono-label">{label}</label>
      {multiline ? (
        <textarea id={id} name={name} rows={3} className="field mt-2 resize-y" value={value} placeholder={placeholder} onChange={onChange} />
      ) : (
        <input id={id} name={name} className="field mt-2" value={value} placeholder={placeholder} onChange={onChange} />
      )}
    </div>
  );
}

function ProjectsPanel() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(blankProject);
  const [editingId, setEditingId] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const data = await listAdminProjects();
      setProjects(asArray(data, "projects", "data"));
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  function setField(event) {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  }

  function edit(project) {
    setEditingId(getId(project));
    setForm({
      title: project.title || "",
      slug: project.slug || "",
      category: project.category || "fullstack",
      shortDescription: project.shortDescription || "",
      description: project.description || "",
      problem: project.problem || "",
      whyBuilt: project.whyBuilt || "",
      stack: (project.stack || []).join(", "),
      features: (project.features || []).join("\n"),
      repoUrl: project.repoUrl || "",
      liveUrl: project.liveUrl || "",
      screenshots: (project.screenshots || []).join("\n"),
      architecture: project.architecture || "",
      frontendImplementation: project.frontendImplementation || "",
      backendImplementation: project.backendImplementation || "",
      databaseDesign: project.databaseDesign || "",
      challenges: (project.challenges || []).join("\n"),
      solutions: (project.solutions || []).join("\n"),
      learnings: (project.learnings || []).join("\n"),
      featured: Boolean(project.featured),
      order: String(project.order ?? 0),
    });
    setNotice("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function reset() {
    setEditingId("");
    setForm(blankProject);
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    setSaving(true);
    const payload = {
      title: form.title.trim(),
      category: form.category,
      shortDescription: form.shortDescription.trim(),
      description: form.description.trim(),
      problem: form.problem.trim(),
      whyBuilt: form.whyBuilt.trim(),
      stack: toList(form.stack, ","),
      features: toList(form.features),
      repoUrl: form.repoUrl.trim(),
      liveUrl: form.liveUrl.trim(),
      screenshots: toList(form.screenshots),
      architecture: form.architecture.trim(),
      frontendImplementation: form.frontendImplementation.trim(),
      backendImplementation: form.backendImplementation.trim(),
      databaseDesign: form.databaseDesign.trim(),
      challenges: toList(form.challenges),
      solutions: toList(form.solutions),
      learnings: toList(form.learnings),
      featured: form.featured,
      order: Number(form.order) || 0,
    };
    if (form.slug.trim()) payload.slug = form.slug.trim();

    try {
      if (editingId) await updateProject(editingId, payload);
      else await createProject(payload);
      setNotice(editingId ? "Project updated." : "Project created.");
      reset();
      await load();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  async function remove(project) {
    if (!window.confirm(`Delete "${project.title}"? This cannot be undone.`)) return;
    setError("");
    try {
      await deleteProject(getId(project));
      setProjects((prev) => prev.filter((p) => getId(p) !== getId(project)));
      if (editingId === getId(project)) reset();
      setNotice("Project deleted.");
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-[-0.03em]">Project Lab</h2>
          <p className="mt-1 text-sm text-muted">Create and edit case studies. Only publish details you can verify.</p>
        </div>
        <Button variant="ghost" size="sm" onClick={load} disabled={loading}><RefreshCw size={14} /> Refresh</Button>
      </div>

      {error ? <p className="mb-5 rounded-lg border border-signal/30 bg-signal/10 px-4 py-3 text-sm text-signal" role="alert">{error}</p> : null}
      {notice ? <p className="mb-5 rounded-lg border border-accent/30 bg-accent/10 px-4 py-3 text-sm text-accent" role="status">{notice}</p> : null}

      <Panel className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-lg font-semibold">{editingId ? "Edit project" : "Add a project"}</h3>
          {editingId ? <Button variant="subtle" size="sm" onClick={reset}><X size={14} /> Cancel edit</Button> : null}
        </div>

        <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
          <ProjectField label="Title" name="title" value={form.title} onChange={setField} placeholder="Real project title" />
          <ProjectField label="Slug (optional)" name="slug" value={form.slug} onChange={setField} placeholder="generated-from-title" />
          <div>
            <label htmlFor="project-category" className="mono-label">Category</label>
            <select id="project-category" name="category" className="field mt-2" value={form.category} onChange={setField}>
              <option value="frontend">Frontend</option>
              <option value="backend">Backend</option>
              <option value="fullstack">Full Stack</option>
              <option value="other">Other</option>
            </select>
          </div>
          <ProjectField label="Order" name="order" value={form.order} onChange={setField} placeholder="0" />
          <ProjectField label="Short description" name="shortDescription" value={form.shortDescription} onChange={setField} multiline placeholder="One sentence." />
          <ProjectField label="Description" name="description" value={form.description} onChange={setField} multiline />
          <ProjectField label="Problem" name="problem" value={form.problem} onChange={setField} multiline />
          <ProjectField label="Why I built it" name="whyBuilt" value={form.whyBuilt} onChange={setField} multiline />
          <ProjectField label="Stack (comma separated)" name="stack" value={form.stack} onChange={setField} placeholder="React, Node.js, MongoDB" />
          <ProjectField label="Features (one per line)" name="features" value={form.features} onChange={setField} multiline />
          <ProjectField label="Repository URL" name="repoUrl" value={form.repoUrl} onChange={setField} placeholder="https://github.com/..." />
          <ProjectField label="Live URL" name="liveUrl" value={form.liveUrl} onChange={setField} placeholder="https://..." />
          <ProjectField label="Screenshots (one path or URL per line)" name="screenshots" value={form.screenshots} onChange={setField} multiline placeholder="/screenshots/example.png" />
          <ProjectField label="Architecture" name="architecture" value={form.architecture} onChange={setField} multiline />
          <ProjectField label="Frontend implementation" name="frontendImplementation" value={form.frontendImplementation} onChange={setField} multiline />
          <ProjectField label="Backend implementation" name="backendImplementation" value={form.backendImplementation} onChange={setField} multiline />
          <ProjectField label="Database design" name="databaseDesign" value={form.databaseDesign} onChange={setField} multiline />
          <ProjectField label="Challenges (one per line)" name="challenges" value={form.challenges} onChange={setField} multiline />
          <ProjectField label="Solutions (one per line)" name="solutions" value={form.solutions} onChange={setField} multiline />
          <ProjectField label="Learnings (one per line)" name="learnings" value={form.learnings} onChange={setField} multiline />

          <label className="flex items-center gap-3 sm:col-span-2">
            <input type="checkbox" name="featured" checked={form.featured} onChange={setField} className="h-4 w-4 accent-[#FFD43B]" />
            <span className="mono-label">Featured project</span>
          </label>

          <div className="flex flex-wrap gap-3 sm:col-span-2">
            <Button type="submit" disabled={saving}>
              {saving ? <Loader2 size={15} className="animate-spin" /> : editingId ? <Pencil size={15} /> : <Plus size={15} />}
              {editingId ? "Update project" : "Create project"}
            </Button>
            <Button type="button" variant="ghost" onClick={reset}>Clear</Button>
          </div>
        </form>
      </Panel>

      <div className="mt-8">
        <StateLine loading={loading} empty={!loading && !error && projects.length === 0} />
        <div className="space-y-3">
          {projects.map((project) => (
            <Panel key={getId(project)} className="flex flex-wrap items-start justify-between gap-4 p-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-lg font-semibold">{project.title}</h3>
                  <Badge>{project.category}</Badge>
                  {project.featured ? <Badge tone="accent">featured</Badge> : null}
                </div>
                <p className="mono-label mt-2">/{project.slug}</p>
                <p className="mt-2 max-w-xl text-sm text-muted">{project.shortDescription}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="subtle" size="sm" onClick={() => edit(project)}><Pencil size={14} /> Edit</Button>
                <Button variant="danger" size="sm" onClick={() => remove(project)}><Trash2 size={14} /> Delete</Button>
              </div>
            </Panel>
          ))}
        </div>
      </div>
    </section>
  );
}

function DevLogPanel() {
  const [value, setValue] = useState(JSON.stringify({ intro: "", sections: [], entries: [] }, null, 2));
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const data = await getDevLog();
      const content = {
        intro: data?.intro || "",
        sections: asArray(data, "sections", "data"),
        entries: asArray(data, "entries", "data"),
      };
      setValue(JSON.stringify(content, null, 2));
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function save(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    let content;
    try {
      content = JSON.parse(value);
      if (!content || typeof content !== "object" || Array.isArray(content)) {
        throw new Error("The structure must be a JSON object.");
      }
      if (content.sections && !Array.isArray(content.sections)) {
        throw new Error("sections must be an array.");
      }
      if (content.entries && !Array.isArray(content.entries)) {
        throw new Error("entries must be an array.");
      }
    } catch (err) {
      setError(err.message || "Invalid JSON.");
      return;
    }

    setSaving(true);
    try {
      await saveDevLog({ intro: content.intro || "", sections: content.sections || [], entries: content.entries || [] });
      setNotice("Developer log saved.");
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-[-0.03em]">Developer log</h2>
          <p className="mt-1 text-sm text-muted">Replace the JSON with real, verified learning, building and update entries.</p>
        </div>
        <Button variant="ghost" size="sm" onClick={load} disabled={loading}><RefreshCw size={14} /> Reload</Button>
      </div>

      {error ? <p className="mb-5 rounded-lg border border-signal/30 bg-signal/10 px-4 py-3 text-sm text-signal" role="alert">{error}</p> : null}
      {notice ? <p className="mb-5 rounded-lg border border-accent/30 bg-accent/10 px-4 py-3 text-sm text-accent" role="status">{notice}</p> : null}

      <Panel className="p-6">
        <form onSubmit={save}>
          <label htmlFor="devlog-json" className="mono-label">Dev log JSON</label>
          <textarea
            id="devlog-json"
            className="field mt-2 h-[420px] font-mono text-xs leading-6"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            spellCheck={false}
            aria-invalid={Boolean(error)}
          />
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <p className="max-w-xl text-xs leading-5 text-dim">
              Shape: <code className="font-mono text-accent/80">intro</code>, <code className="font-mono text-accent/80">sections[]</code> with <code className="font-mono text-accent/80">title/body/items/order</code>, and dated <code className="font-mono text-accent/80">entries[]</code>. Empty sections publish no claims.
            </p>
            <Button type="submit" disabled={saving || loading}>
              {saving ? <Loader2 size={15} className="animate-spin" /> : <ClipboardList size={15} />} Save dev log
            </Button>
          </div>
        </form>
      </Panel>
    </section>
  );
}

export default function Admin() {
  const [checking, setChecking] = useState(true);
  const [admin, setAdmin] = useState(null);
  const [tab, setTab] = useState("messages");
  const [logoutError, setLogoutError] = useState("");

  useEffect(() => {
    let alive = true;
    adminMe()
      .then((data) => { if (alive) setAdmin(normalizeAdmin(data)); })
      .catch(() => { if (alive) setAdmin(null); })
      .finally(() => { if (alive) setChecking(false); });
    return () => { alive = false; };
  }, []);

  async function logout() {
    setLogoutError("");
    try {
      await adminLogout();
      setAdmin(null);
    } catch (err) {
      setLogoutError(errorMessage(err));
    }
  }

  if (checking) {
    return <div className="flex min-h-[60vh] items-center justify-center font-mono text-sm text-dim">Checking session...</div>;
  }

  if (!admin) {
    return (
      <div className="mx-auto max-w-6xl">
        <PageMeta title="Admin" description="Protected content management dashboard." />
        <AdminLogin onLogin={setAdmin} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl">
      <PageMeta title="Admin Dashboard" description="Manage messages, projects and the developer log." />

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hair pb-6">
        <div>
          <p className="mono-label flex items-center gap-2 text-accent"><Shield size={12} /> Protected session</p>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em]">Build Lab console</h1>
          <p className="mt-2 text-sm text-muted">Signed in as {admin.email}</p>
        </div>
        <Button variant="ghost" size="sm" onClick={logout}><LogOut size={14} /> Sign out</Button>
      </div>

      {logoutError ? <p className="mt-5 rounded-lg border border-signal/30 bg-signal/10 px-4 py-3 text-sm text-signal" role="alert">{logoutError}</p> : null}

      <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Admin sections">
        {tabs.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors",
                tab === item.id ? "border-accent/30 bg-accent/10 text-accent" : "border-hair text-dim hover:text-warm",
              )}
            >
              <Icon size={14} /> {item.label} <ChevronRight size={12} className="opacity-50" />
            </button>
          );
        })}
      </div>

      <div className="mt-8" role="tabpanel" aria-label={tabs.find((t) => t.id === tab)?.label}>
        {tab === "messages" ? <MessagesPanel /> : null}
        {tab === "projects" ? <ProjectsPanel /> : null}
        {tab === "devlog" ? <DevLogPanel /> : null}
      </div>
    </div>
  );
}
