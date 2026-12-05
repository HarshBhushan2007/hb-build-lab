/**
 * PROJECT LAB DATA SOURCE.
 *
 * Every entry below is backed by a public repository, a live deployment or a
 * screenshot captured from the running project. Keep it that way: no invented
 * projects, features or technology claims.
 */

/** Verified projects only. */
export const projects = [
  {
    slug: "musicwave",
    title: "MusicWave",
    category: "frontend",
    year: "2025",
    role: "Solo build",
    shortDescription:
      "A Spotify-inspired music player with a searchable catalogue, real audio transport controls and a responsive now-playing experience.",
    description:
      "MusicWave is a Spotify-inspired music player built as a single-page front end. It keeps a small track catalogue, renders the active artwork across the hero and player, and exposes real transport controls instead of a static mock-up.",
    problem:
      "Most beginner music-player builds stop at a static hero. I wanted to understand the browser audio API end to end: loading a track, wiring play and pause, seeking, formatting time and keeping every part of the interface in sync.",
    whyBuilt:
      "Built in October 2025 as a focused front-end exercise. The constraint was no framework and no player library — just HTML, CSS and the browser's Audio element.",
    stack: ["HTML", "CSS", "JavaScript"],
    features: [
      "Three-track catalogue with cover art, title and artist",
      "Play, pause, previous and next controls with wraparound",
      "Seek bar with live current-time and duration labels",
      "Instant client-side search across the catalogue",
      "Active-track highlighting in the playlist",
      "Automatic advance when a track ends",
    ],
    repoUrl: "https://github.com/HarshBhushan2007/music_wave",
    liveUrl: "https://musicwave-one.vercel.app",
    screenshots: ["/screenshots/musicwave.jpg"],
    architecture:
      "script.js owns one HTMLAudioElement and a songs array. A single loadSong(index) function is the source of truth: it sets the audio source, swaps the artwork, updates both now-playing panels and re-renders the playlist. Playback events then update the progress bar and timestamps.",
    frontendImplementation:
      "Semantic HTML sections for the hero, collection and now-playing panel. CSS handles the responsive two-column layout and the fixed player bar. Vanilla JavaScript drives every state transition without a framework.",
    backendImplementation:
      "No backend. The three audio files and cover images are static assets deployed on Vercel.",
    databaseDesign:
      "Not applicable. The catalogue is a literal array in script.js, which keeps the project small but means adding a song requires a code change.",
    challenges: [
      "Keeping the hero artwork, player artwork, track title, artist and playlist highlight in sync on every track change.",
      "Updating the seek bar and duration without drift by relying on the audio element's own timeupdate and loadedmetadata events.",
      "Handling next and previous at the ends of the list with wraparound instead of dead buttons.",
    ],
    solutions: [
      "Centralised every track change in loadSong(), so the interface can only update through one path.",
      "Used the audio element's events as the source of truth and formatted seconds into m:ss for display.",
      "Wrapped the index with modulo logic for next and a bounds check for previous.",
    ],
    learnings: [
      "How the HTML audio element exposes state and events.",
      "Why a single update function prevents UI drift as a project grows.",
      "The difference between a visual clone and a working interaction.",
    ],
    featured: true,
    order: 1,
  },
  {
    slug: "portfolio-v1",
    title: "Personal Portfolio v1",
    category: "frontend",
    year: "2026",
    role: "Design & build",
    shortDescription:
      "A GSAP-driven single-page portfolio with smooth scrolling, a custom cursor, magnetic controls and scroll-triggered project reveals.",
    description:
      "The first version of my personal portfolio: a React experience built around a motion-led hero, a persistent navigation rail and scroll-triggered sections for about, work, skills, journey and contact.",
    problem:
      "My work was scattered across repositories and screenshots. I needed one place that presented the projects, skills and story as a coherent experience rather than a list of links.",
    whyBuilt:
      "I wanted the portfolio itself to be evidence of the front-end skills it claimed to demonstrate — motion, layout, performance and restraint.",
    stack: ["React", "Vite", "GSAP", "Tailwind CSS", "Lenis", "Lucide React"],
    features: [
      "GSAP scroll-triggered section reveals and image parallax",
      "Custom cursor and magnetic button interactions",
      "Smooth scrolling with Lenis",
      "Responsive navigation and mobile layout",
      "Project cards with hover-scale imagery",
      "Single-page section navigation with a persistent visual system",
    ],
    repoUrl: "https://github.com/HarshBhushan2007/harsh-portfolio",
    liveUrl: "https://harshportfolio-peach.vercel.app",
    screenshots: ["/screenshots/portfolio-v1.jpg"],
    architecture:
      "React composes a fixed navigation, section components and a smooth-scroll provider. GSAP and ScrollTrigger own the entrance and parallax timelines, Lenis drives scroll position, and Tailwind utilities plus a small set of custom CSS primitives provide the visual layer.",
    frontendImplementation:
      "Each section is a focused React component. Animation setup lives beside the component that owns it, using GSAP contexts so timelines are cleaned up on unmount. The layout is built with Tailwind utilities and a small custom layer for typography, grain and section transitions.",
    backendImplementation:
      "No backend. The site is a static Vite build deployed on Vercel.",
    databaseDesign:
      "Not applicable. Project and profile content live in the repository as source files.",
    challenges: [
      "Coordinating Lenis with ScrollTrigger so parallax animations stayed in sync with the smoothed scroll position.",
      "Keeping pointer-driven effects from interfering with normal links, focus states and touch devices.",
      "Tuning a heavy visual direction without hurting legibility on smaller screens.",
    ],
    solutions: [
      "Connected Lenis to ScrollTrigger's update loop and refreshed triggers after layout changes.",
      "Gated pointer effects behind pointer capability checks and kept the underlying links as normal anchors.",
      "Used responsive type and spacing so the hierarchy still works when motion is unavailable.",
    ],
    learnings: [
      "How to structure reusable GSAP timelines in React without leaking triggers.",
      "Why scroll smoothing and scroll-triggered animation need to share one update loop.",
      "How much restraint a visual system needs to stay usable.",
    ],
    featured: true,
    order: 2,
  },
  {
    slug: "calculator",
    title: "Project Calculator",
    category: "other",
    year: "2025",
    role: "Learning build",
    shortDescription:
      "A compact browser calculator for the four basic operations, percentage, delete and clear, built to practise DOM events and input handling.",
    description:
      "A dark, glass-style calculator built while learning how browser events and simple application state fit together. It is deliberately small: one HTML file, one stylesheet and one script.",
    problem:
      "I wanted a complete interaction to practise event handling, string-based state and edge cases without reaching for a framework.",
    whyBuilt:
      "It was an early build and remains useful as a record of how I reason about input handling — including a limitation I would fix today.",
    stack: ["HTML", "CSS", "JavaScript"],
    features: [
      "Four basic operations",
      "Percentage, decimal and double-zero keys",
      "AC to clear and DEL to remove the last character",
      "Responsive centred keypad",
    ],
    repoUrl: "https://github.com/HarshBhushan2007/Project-Calculator",
    liveUrl: "",
    screenshots: ["/screenshots/calculator.jpg"],
    architecture:
      "Each button appends its label to an expression string. '=' evaluates the expression with JavaScript's eval and writes the result back to the display; AC resets the string and DEL slices the last character.",
    frontendImplementation:
      "One HTML file, one stylesheet and one script. Buttons are collected with querySelectorAll, and a single click listener dispatches based on the label pressed.",
    backendImplementation: "No backend.",
    databaseDesign: "Not applicable.",
    challenges: [
      "The original implementation uses eval, which is unsafe for arbitrary input and difficult to extend.",
      "Handling invalid expressions and division by zero cleanly.",
    ],
    solutions: [
      "Restricted input to the calculator's own buttons and reset state with AC.",
      "Documented the eval limitation and the intended fix: a tokenizer plus a shunting-yard parser with explicit operator precedence.",
    ],
    learnings: [
      "Event handling and DOM state.",
      "Why eval is a shortcut, not an architecture.",
      "How quickly input handling grows once edge cases are considered.",
    ],
    featured: false,
    order: 3,
  },
];

export const projectCategories = [
  { value: "all", label: "All Projects" },
  { value: "frontend", label: "Frontend" },
  { value: "backend", label: "Backend" },
  { value: "fullstack", label: "Full Stack" },
  { value: "other", label: "Other" },
];

export const categoryLabels = {
  frontend: "Frontend",
  backend: "Backend",
  fullstack: "Full Stack",
  other: "Other",
};
