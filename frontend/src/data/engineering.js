/**
 * Educational explanations of systems, with the first topic drawn from the
 * verified MusicWave build. The rest are general models used across the lab.
 */
export const engineeringTopics = [
  {
    id: "musicwave-playback",
    title: "MusicWave playback state",
    eyebrow: "Real project · vanilla JavaScript",
    summary:
      "How one function keeps the audio element, hero artwork, player panel and playlist row in sync when a track changes.",
    nodes: [
      { id: "user", label: "USER ACTION", type: "input", detail: "A click on play, next, previous or a playlist row creates the intent." },
      { id: "handler", label: "EVENT HANDLER", type: "client", detail: "The button handler updates the track index, wrapping around at both ends of the list." },
      { id: "load", label: "loadSong()", type: "client", detail: "A single function sets the audio source, swaps artwork, updates both now-playing panels and re-renders the playlist." },
      { id: "audio", label: "AUDIO ELEMENT", type: "data", detail: "The browser's HTMLAudioElement owns playback state and emits timeupdate, loadedmetadata and ended events." },
      { id: "sync", label: "UI SYNC", type: "client", detail: "Event listeners write the seek position, current time and duration back into the interface — no duplicated state." },
    ],
    edges: ["user>handler", "handler>load", "load>audio", "audio>sync", "sync>user"],
  },
  {
    id: "request-lifecycle",
    title: "The request lifecycle",
    eyebrow: "Frontend → API → Database",
    summary: "Follow one request from a click in the interface to persisted data and back.",
    nodes: [
      { id: "user", label: "USER", type: "input", detail: "A click or form submission creates an intent in the browser." },
      { id: "ui", label: "REACT UI", type: "client", detail: "An event handler validates input and calls a service function — never the database directly." },
      { id: "request", label: "API REQUEST", type: "network", detail: "The client sends an HTTP request with a JSON body and the appropriate headers." },
      { id: "server", label: "EXPRESS SERVER", type: "server", detail: "Middleware parses the body, checks authentication, validates input and routes to a controller." },
      { id: "database", label: "DATABASE", type: "data", detail: "The controller uses a model or repository to read/write persistent data." },
      { id: "response", label: "JSON RESPONSE", type: "network", detail: "The server returns a structured success or error envelope and the UI updates." },
    ],
    edges: ["user>ui", "ui>request", "request>server", "server>database", "database>server", "server>response", "response>ui"],
  },
  {
    id: "component-architecture",
    title: "React component architecture",
    eyebrow: "UI composition",
    summary: "Split an interface into pages, reusable sections and small components with clear data flow.",
    nodes: [
      { id: "app", label: "APP SHELL", type: "client", detail: "Owns routing, persistent background and global providers." },
      { id: "page", label: "PAGE", type: "client", detail: "Fetches or imports page-level data and composes sections." },
      { id: "section", label: "SECTION", type: "client", detail: "Groups related UI and local state for one concern." },
      { id: "component", label: "COMPONENT", type: "client", detail: "A reusable, focused unit with props in and events out." },
      { id: "state", label: "STATE", type: "data", detail: "Local state stays close to its use; shared state moves up or into context." },
    ],
    edges: ["app>page", "page>section", "section>component", "component>state", "state>component"],
  },
  {
    id: "auth-flow",
    title: "Authentication workflow",
    eyebrow: " Protected routes",
    summary: "Understand the difference between proving identity and authorising an action.",
    nodes: [
      { id: "login", label: "LOGIN", type: "input", detail: "Credentials are sent over HTTPS to an authentication endpoint." },
      { id: "verify", label: "VERIFY", type: "server", detail: "The server compares a password hash and signs a short-lived token." },
      { id: "cookie", label: "HTTP-ONLY COOKIE", type: "data", detail: "Storing the token in an httpOnly cookie keeps it away from page JavaScript." },
      { id: "guard", label: "ROUTE GUARD", type: "server", detail: "Protected APIs verify the token before touching data." },
      { id: "admin", label: "ADMIN UI", type: "client", detail: "The frontend only reflects authorisation — the backend remains the source of truth." },
    ],
    edges: ["login>verify", "verify>cookie", "cookie>guard", "guard>admin", "admin>guard"],
  },
  {
    id: "data-model",
    title: "Database interactions",
    eyebrow: "Persistence",
    summary: "Model data close to how the product thinks about it, then validate at the boundary.",
    nodes: [
      { id: "schema", label: "SCHEMA", type: "data", detail: "Define fields, types, indexes and relationships before writing queries." },
      { id: "validate", label: "VALIDATION", type: "server", detail: "Never trust client input; parse it with a schema on the server." },
      { id: "query", label: "QUERY", type: "server", detail: "Read and write through models or a repository layer." },
      { id: "index", label: "INDEX", type: "data", detail: "Indexes make common lookups fast at the cost of extra write work." },
    ],
    edges: ["schema>validate", "validate>query", "query>index", "index>query"],
  },
  {
    id: "errors",
    title: "Error handling & debugging",
    eyebrow: "Reliability",
    summary: "Make failures visible, reproducible and safe to report to the user.",
    nodes: [
      { id: "try", label: "TRY", type: "client", detail: "Wrap operations that can fail and preserve the original error." },
      { id: "log", label: "LOG", type: "server", detail: "Log context server-side; never leak secrets or stack traces to clients." },
      { id: "envelope", label: "ERROR ENVELOPE", type: "network", detail: "Return a consistent code, message and optional field errors." },
      { id: "ui", label: "UI STATE", type: "client", detail: "Show a clear retry path and keep the form data intact." },
    ],
    edges: ["try>log", "log>envelope", "envelope>ui", "ui>try"],
  },
  {
    id: "performance",
    title: "Performance optimisation",
    eyebrow: "Speed & restraint",
    summary: "Measure first. Spend complexity where it produces a visible improvement.",
    nodes: [
      { id: "measure", label: "MEASURE", type: "input", detail: "Use profiling and network timing before changing code." },
      { id: "split", label: "CODE SPLIT", type: "client", detail: "Load heavy routes and 3D scenes only when they are needed." },
      { id: "transform", label: "TRANSFORMS", type: "client", detail: "Prefer transform and opacity for animation; avoid layout thrash." },
      { id: "cache", label: "CACHE", type: "server", detail: "Cache stable data and avoid repeated work on the server." },
    ],
    edges: ["measure>split", "split>transform", "transform>cache", "cache>measure"],
  },
];
