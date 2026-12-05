/**
 * Verified technical arsenal from the resume, grouped into departments.
 * `evidence` describes where the tool has actually been used, so the page
 * stays useful without turning into a proficiency-rating gimmick.
 */
export const skillDepartments = [
  {
    id: "programming",
    name: "Programming",
    caption: "Languages and ways of thinking",
    items: [
      {
        name: "C",
        overview: "A foundational compiled language used to learn memory, pointers and control flow.",
        evidence: "Core programming coursework during the B.Tech CSE programme.",
      },
      {
        name: "C++",
        overview: "An extension of C with object-oriented and generic programming support.",
        evidence: "Used for data-structures and algorithm practice.",
      },
      {
        name: "JavaScript",
        overview: "The language of the browser and a common choice for Node.js services.",
        evidence: "Powers MusicWave, the calculator and every interaction on this site.",
        related: { label: "MusicWave", to: "/projects/musicwave" },
      },
    ],
  },
  {
    id: "frontend",
    name: "Frontend",
    caption: "Interfaces people actually use",
    items: [
      {
        name: "HTML",
        overview: "The semantic structure layer of the web.",
        evidence: "MusicWave, the calculator and the Netflix landing-page build.",
        related: { label: "MusicWave", to: "/projects/musicwave" },
      },
      {
        name: "CSS",
        overview: "The styling language for layout, colour and responsive design.",
        evidence: "Responsive layouts and the fixed player UI in MusicWave.",
        related: { label: "MusicWave", to: "/projects/musicwave" },
      },
      {
        name: "React.js",
        overview: "A component-based library for building interactive interfaces.",
        evidence: "Both portfolio generations are React applications.",
        related: { label: "Portfolio v1", to: "/projects/portfolio-v1" },
      },
      {
        name: "Tailwind CSS",
        overview: "A utility-first CSS framework for composing design systems.",
        evidence: "The layout and design system for this portfolio.",
        related: { label: "Portfolio v1", to: "/projects/portfolio-v1" },
      },
      {
        name: "GSAP",
        overview: "A high-performance animation library for timelines and scroll-driven motion.",
        evidence: "Hero timelines, scroll reveals and magnetic hover states on this site.",
        related: { label: "Portfolio v1", to: "/projects/portfolio-v1" },
      },
    ],
  },
  {
    id: "backend",
    name: "Backend",
    caption: "Servers, routes and business logic",
    items: [
      {
        name: "Node.js",
        overview: "A JavaScript runtime often used for APIs and tooling.",
        evidence: "The Express API in this repository runs on Node.js.",
        related: { label: "Engineering Room", to: "/engineering" },
      },
      {
        name: "Express.js",
        overview: "A minimal Node.js framework for HTTP servers and APIs.",
        evidence: "Serves the contact, project and admin endpoints behind this portfolio.",
        related: { label: "Engineering Room", to: "/engineering" },
      },
    ],
  },
  {
    id: "database",
    name: "Database",
    caption: "Persistence and data modelling",
    items: [
      {
        name: "MongoDB",
        overview: "A document database commonly paired with Node.js and Mongoose.",
        evidence: "Supported by the backend with an in-memory fallback for local development.",
        related: { label: "Engineering Room", to: "/engineering" },
      },
    ],
  },
  {
    id: "tools",
    name: "Tools",
    caption: "The everyday workbench",
    items: [
      {
        name: "Git",
        overview: "Distributed version control for tracking changes and collaborating.",
        evidence: "Every project is versioned in Git.",
      },
      {
        name: "GitHub",
        overview: "Hosting, code review and automation around Git repositories.",
        evidence: "Public source for MusicWave, the calculator and both portfolios.",
      },
      {
        name: "VS Code",
        overview: "A code editor with extensions, debugging and an integrated terminal.",
        evidence: "Primary editor for all of the work shown here.",
      },
      {
        name: "Vite",
        overview: "A fast front-end build tool and development server.",
        evidence: "Build tool for both portfolio generations.",
        related: { label: "Portfolio v1", to: "/projects/portfolio-v1" },
      },
    ],
  },
  {
    id: "core",
    name: "Core Concepts",
    caption: "The fundamentals underneath the stack",
    items: [
      {
        name: "Data Structures & Algorithms",
        overview: "Choosing the right representation and reasoning about time and space complexity.",
        evidence: "Core focus of the B.Tech CSE programme and ongoing practice.",
      },
    ],
  },
];
