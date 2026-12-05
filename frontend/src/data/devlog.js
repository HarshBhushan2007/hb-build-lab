/**
 * Structured, editable developer log.
 *
 * This is the local fallback used when the API has no saved dev-log content.
 * Every update below has a real date and a link that can be checked.
 */
export const devlog = {
  intro:
    "A running record of what I am learning, building and planning next. No streaks, no invented milestones — just the current state of the work.",
  sections: [
    {
      title: "Currently Learning",
      body: "The work behind the work.",
      items: [
        "Data Structures and Algorithms — moving from solved examples to recognising patterns.",
        "Full-stack integration: how React, Express and MongoDB fit together in one request.",
        "Motion systems: building reusable GSAP timelines instead of one-off animations.",
      ],
      order: 1,
    },
    {
      title: "Currently Building",
      body: "Active work in the lab.",
      items: [
        "HB — The Build Lab, this portfolio: real case studies, verified content and a sharper motion system.",
        "A cleaner MusicWave: better catalogue structure and a more robust player.",
        "Smaller practice builds to keep the fundamentals sharp.",
      ],
      order: 2,
    },
    {
      title: "Future Goals",
      body: "Concrete technical goals, not promises.",
      items: [
        "Ship at least two full-stack projects with documented APIs and databases.",
        "Replace shortcut patterns — like eval in the calculator — with proper parsers and tests.",
        "Contribute to an open-source project and learn a real review workflow.",
      ],
      order: 3,
    },
    {
      title: "Recent Updates",
      body: "Dated milestones that can be checked.",
      items: [
        "Aug 2026 — Published the first GSAP-driven personal portfolio.",
        "Oct 2025 — Built and deployed MusicWave.",
        "Jul 2025 — Started B.Tech in CSE (Core) at KIIT.",
      ],
      order: 4,
    },
  ],
  entries: [
    {
      date: "2026-08",
      title: "Personal portfolio v1 published",
      summary:
        "Shipped a React + Vite portfolio with GSAP scroll animation, Lenis smooth scrolling, a custom cursor and responsive project sections.",
      tags: ["React", "GSAP", "Vite"],
      link: "https://harshportfolio-peach.vercel.app",
    },
    {
      date: "2025-10",
      title: "MusicWave deployed",
      summary:
        "Built a working Spotify-inspired player in vanilla JavaScript and deployed it on Vercel.",
      tags: ["HTML", "CSS", "JavaScript"],
      link: "https://musicwave-one.vercel.app",
    },
    {
      date: "2025-07",
      title: "Started B.Tech CSE at KIIT",
      summary:
        "Began a four-year Computer Science and Engineering (Core) degree at KIIT, Bhubaneswar.",
      tags: ["KIIT", "CSE"],
      link: "",
    },
  ],
};
