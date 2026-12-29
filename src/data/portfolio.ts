// ---------------------------------------------------------------------------
// Single source of truth for portfolio content.
// Edit this file to update copy, projects, links, and stats — no need to
// touch component code for routine changes.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Battu Narayana",
  firstName: "Narayana",
  role: "Backend Developer",
  tagline: "Developer Tools & Systems",
  summary:
    "I build developer tools and backend systems that simplify everyday engineering workflows, from local demos to software change analysis.",
  location: "Hyderabad, India",
  email: "battunarayana27@gmail.com",
  resumeUrl: "/resume.pdf", // TODO: drop your real resume PDF into /public/resume.pdf
  socials: {
    github: "https://github.com/BattuNarayana",
    leetcode: "https://leetcode.com/Battu_Narayana",
    linkedin: "https://www.linkedin.com/in/battu-narayana-ab8122294/", // TODO: confirm handle
    // TODO: add if you use X/Twitter
  },
  education: {
    degree: "B.Tech, CSE (AI & ML)",
    college: "ACE Engineering College, Hyderabad",
    cgpa: "8.99",
    batch: "2027",
  },
} as const;

export const about = {
  paragraphs: [
    "I'm a final-year Computer Science and Engineering (AI & ML) student at ACE Engineering College, Hyderabad, focused on backend engineering and practical developer tools.",
    "I work with Java, Spring Boot, PostgreSQL and web technologies to build software that addresses recurring engineering problems. My interests include static analysis, dependency graphs, automation and API design.",
    "My projects explore secure local demos, browser workflow automation, microservice change impact analysis, GitHub analytics and file organization. I am strengthening my data structures, algorithms and system design fundamentals while preparing for software engineering roles.",
  ],
  focusAreas: ["Backend Engineering", "Developer Tooling", "System Design", "Problem Solving"],
} as const;

export type SkillCategory = {
  title: string;
  items: string[];
};

export const skills: SkillCategory[] = [
  { title: "Languages", items: ["Java", "Python", "TypeScript", "JavaScript", "SQL"] },
  { title: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "HTML / CSS"] },
  { title: "Backend", items: ["Spring Boot", "REST APIs", "NestJS", "JavaParser"] },
  { title: "Data", items: ["PostgreSQL", "SQLite", "Redis"] },
  { title: "Tools", items: ["Git", "GitHub", "Docker", "Cloudflare Tunnel"] },
  { title: "Engineering", items: ["Data Structures", "Algorithms", "Static Analysis", "Browser Extensions"] },
];

export type Project = {
  slug: string;
  title: string;
  tag: string;
  description: string;
  longDescription: string;
  stack: string[];
  features: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    "slug": "easedemo",
    "title": "easeDemo",
    "tag": "Dev Tooling",
    "description": "Share a locally running application through a secure browser-accessible link without deploying it.",
    "longDescription": "easeDemo simplifies local application demonstrations. A local agent detects running applications and uses a Cloudflare tunnel to expose the selected application through a shareable URL. Password-protected access helps control who can view the demo, reducing the friction of sharing work in progress.",
    "stack": [
      "Cloudflare Tunnel",
      "Local Agent",
      "HTTP",
      "Web Security"
    ],
    "features": [
      "Local application detection",
      "Shareable browser-accessible demo links",
      "Password-protected access",
      "No application deployment required"
    ],
    "github" : "https://github.com/BattuNarayana/easeDemo",
    "featured": true
  },
  {
    "slug": "copylinker",
    "title": "CopyLinker",
    "tag": "Browser Extension",
    "description": "An intent-based Chrome extension that transfers selected text across tabs without repetitive copy-paste shortcuts.",
    "longDescription": "CopyLinker uses a persistent transfer session to capture selected text, detect a destination tab and insert the captured content when the user clicks an editable field. Its background service worker coordinates content scripts and session state, allowing repeated transfers and queued selections.",
    "stack": [
      "JavaScript",
      "Chrome Extensions API",
      "Manifest V3",
      "HTML",
      "CSS"
    ],
    "features": [
      "Automatic source and destination detection",
      "Single-click insertion into editable fields",
      "Queued selections and persistent transfer sessions",
      "Keyboard cancellation and queue management"
    ],
    "github": "https://github.com/BattuNarayana/CopyLinker",
    "featured": true
  },
  {
    "slug": "impactgraph",
    "title": "ImpactGraph",
    "tag": "Major Project",
    "description": "Reconstructs Java software dependencies and identifies the potential impact of changes across microservice-based systems.",
    "longDescription": "ImpactGraph is a team capstone focused on dependency graph reconstruction and change impact analysis for microservice-based software evolution. It uses static source analysis to construct dependency relationships, compare Git revisions and trace direct and indirect impact. Explainable risk intelligence and test prioritization support review decisions without claiming to guarantee runtime behavior.",
    "stack": [
      "Java",
      "Spring Boot",
      "JavaParser",
      "PostgreSQL",
      "Git",
      "TypeScript"
    ],
    "features": [
      "Java source dependency graph reconstruction",
      "Direct and indirect change impact analysis",
      "Git revision comparison and evidence paths",
      "Explainable risk ranking and test prioritization"
    ],
    "github": "https://github.com/BattuNarayana/ImpactGraph",
    "featured": true
  },
  {
    "slug": "gitglance",
    "title": "GitGlance",
    "tag": "Full-Stack",
    "description": "A GitHub profile analytics dashboard that makes repository activity and developer information easier to explore.",
    "longDescription": "GitGlance retrieves GitHub profile and repository information, including pinned repositories through GraphQL. It combines contribution insights, language statistics and AI-assisted README summaries in a dashboard, with caching to reduce repeated requests.",
    "stack": [
      "GitHub GraphQL API",
      "Gemini API",
      "Chart.js",
      "Docker"
    ],
    "features": [
      "GitHub profile and pinned repository insights",
      "Contribution and language analytics",
      "AI-assisted README summaries",
      "Cached API responses"
    ],
    "github" : "https://github.com/BattuNarayana/git-glance",
    // "demo" : "https://git-glance.vercel.app/"
  },
  {
    "slug": "intellisort",
    "title": "IntelliSort",
    "tag": "Automation",
    "description": "A Python file organizer that automatically routes incoming files using configurable rules.",
    "longDescription": "IntelliSort monitors directories with Watchdog and applies YAML-based organization rules to incoming files. A local SQLite history supports undo operations, making automated file management easier to control and reverse.",
    "stack": [
      "Python",
      "Watchdog",
      "YAML",
      "SQLite",
      "PyInstaller"
    ],
    "features": [
      "Real-time directory monitoring",
      "Configurable file organization rules",
      "SQLite-backed operation history",
      "Undo support for file moves"
    ],
    "github" : "https://github.com/BattuNarayana/intelli-sort",
  }
];

export const featuredProjects = projects.filter((p) => p.featured);

export type ExperienceItem = {
  date: string;
  title: string;
  org: string;
  description: string;
  type: "internship" | "training" | "academic";
};

export const experience: ExperienceItem[] = [
  { date: "2026 – Present", title: "Major Project — ImpactGraph", org: "ACE Engineering College", description: "Collaborating on a team capstone for dependency graph reconstruction and change impact analysis.", type: "academic" },
  ];

export const achievements = [
  { label: "LeetCode Problems Solved", value: "250+" },
  { label: "TCS NQT Programming Score", value: "91.46%" },
  { label: "Selected Projects", value: String(projects.length) },
  { label: "Batch", value: profile.education.batch },
];

export const testimonials = [
  { quote: "Build tools that reduce repetitive work and make everyday engineering workflows simpler.", name: "Developer tooling", title: "Engineering focus" },
  { quote: "Make software behavior easier to understand through evidence, clear interfaces and practical automation.", name: "Software engineering", title: "Engineering focus" },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Achievements", href: "#achievements" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
