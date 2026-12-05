/**
 * EDIT FIRST — all identity content lives here.
 * Everything below is taken from the supplied resume, GitHub profile and
 * published project links. Update it here when anything changes.
 */
export const site = {
  name: "Harsh Bhushan",
  brand: "HB — THE BUILD LAB",
  initials: "HB",
  tagline: "Think. Engineer. Build. Repeat.",
  title: "Full Stack Developer | CSE Student at KIIT",
  university: "KIIT University",
  degree: "B.Tech, Computer Science and Engineering (Core)",
  batch: "2025 — 2029",
  graduateYear: 2029,
  cgpa: "8.51",
  location: "Bhubaneswar, Odisha",
  hometown: "Patna, Bihar",
  objective:
    "Developing practical software applications, exploring new technologies, and building scalable web experiences.",
  intro:
    "I build digital experiences by combining creativity, engineering, and technology — from a browser audio player to a GSAP-driven portfolio.",
  shortIntro:
    "Full stack developer and CSE student at KIIT. I like understanding how things work, then building something useful with that understanding.",
  roles: ["Full Stack Developer", "CSE Student @ KIIT", "Problem Solver"],

  email: "harshbhushan55@gmail.com",
  links: {
    github: "https://github.com/HarshBhushan2007",
    linkedin: "https://www.linkedin.com/in/harsh-bhushan-02b797324/",
    calendly: import.meta.env.VITE_CALENDLY_URL || "",
  },

  portraitUrl: "/portrait.jpg",
  resumeUrl: "/resume.pdf",

  availability: {
    enabled: true,
    label: "Open to internships & collaborations",
    note: "Based in Bhubaneswar · open to remote work and project conversations.",
  },
};

export const socialLinks = [
  { label: "GitHub", href: site.links.github, key: "github" },
  { label: "LinkedIn", href: site.links.linkedin, key: "linkedin" },
  { label: "Email", href: `mailto:${site.email}`, key: "email" },
];
