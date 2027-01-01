export const GITHUB_URL = "https://github.com/Jeya-Jothi";

export const SITE = {
  name: "Jeya Jothi",
  role: "Frontend Developer",
  email: "jeyajothi108@gmail.com",
  location: "Tenkasi, Tamil Nadu",
  // Set NEXT_PUBLIC_SITE_URL in Vercel once you have your final domain
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://jeya-jothi.vercel.app",
  description:
    "Jeya Jothi S is a Frontend Developer from Tamil Nadu, India, with 15 months of professional experience building responsive websites, dashboards and web applications using React.js, Next.js, TypeScript and Tailwind CSS.",
  // Put your PDF in /public with exactly this file name
  resume: "/Jeya_Jothi_Resume.pdf",
} as const;

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
] as const;

export const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/Jeya-Jothi" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jeya-jothi-841277211",
  },
  { label: "Email", href: `mailto:${SITE.email}` },
] as const;

/* Skills section content */
export const SKILL_GROUPS = [
  {
    id: "frontend",
    title: "Frontend Development",
    blurb: "Building responsive web applications and reusable interfaces.",
    skills: [
      "Next.js",
      "React.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "Redux",
      "RTK Query",
      "shadcn/ui",
      "Radix UI",
      "Motion",
      "Three.js",
      "SEO",
      "pnpm",
    ],
  },
  {
    id: "state",
    title: "State Management & Data Fetching",
    blurb: "Managing application state and synchronising server data.",
    skills: [
      "Zustand",
      "TanStack Query",
      "Redux",
      "RTK Query",
      "REST API Integration",
    ],
  },
  {
    id: "design",
    title: "UI/UX Design",
    blurb: "Turning design ideas into polished and consistent interfaces.",
    skills: [
      "Figma",
      "Canva",
      "UI Design",
      "Responsive Design",
      "Layout Design",
      "Typography",
      "Component Design",
      "Visual Hierarchy",
      "Design-to-Code Implementation",
    ],
  },
  {
    id: "ai",
    title: "AI-Assisted Tools",
    blurb: "Using AI tools to support design and development workflows.",
    skills: ["Stitch AI", "ChatGPT", "Claude", "GitHub Copilot", "Kimi"],
  },
  {
    id: "tools",
    title: "Development Tools",
    blurb: "Everyday tools for development, collaboration and deployment.",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Vercel", "pnpm", "Canva"],
  },
  {
    id: "backend",
    title: "Backend & Database",
    blurb: "Working with APIs, authentication and database technologies.",
    note: "Python: Working knowledge",
    skills: [
      "Supabase",
      "Supabase Auth",
      "SQL",
      "Node.js",
      "Express.js",
      "FastAPI",
      "Python",
    ],
  },
] as const;

export type ProjectKind = "production" | "personal";

export type Project = {
  slug: string;
  title: string;
  /** Short mark shown on the placeholder (falls back to the title) */
  short?: string;
  kind: ProjectKind;
  /** Small label above the title */
  context: string;
  summary: string;
  tags: readonly string[];
  live?: string;
  repo?: string;
  status: "live" | "private";
  /** Grid size on desktop: lg = 4 of 6 columns, md = 3, sm = 2 */
  size: "lg" | "md" | "sm";
  image: string;
};

export const PROJECTS: readonly Project[] = [
  /* ---- Production: built at Growify India (Mar 2026 - Nov 2026) ---- */
  {
    slug: "gbc",
    title: "Growify Business Consultancy",
    short: "GBC",
    kind: "production",
    context: "Growify India · Full website",
    summary:
      "Independently designed and developed the complete website, from UI design and layout planning to frontend implementation. Built responsive pages with consistent branding, clear visual hierarchy and a focus on user experience.",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "UI Design",
      "Branding",
      "Responsive Design",
    ],
    live: "https://growify-business-consultancy.vercel.app",
    status: "live",
    size: "lg",
    image: "/projects/gbc.png",
  },
  {
    slug: "growify-india",
    title: "Growify India",
    kind: "production",
    context: "Company website",
    summary:
      "Designed and developed website sections and responsive frontend interfaces, maintaining consistent visual styling, content hierarchy and layouts across screen sizes.",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Responsive Design",
      "Frontend Development",
    ],
    live: "https://growifyindia.com",
    status: "live",
    size: "sm",
    image: "/projects/growify-india.png",
  },
  {
    slug: "school-sanchalak",
    title: "School Sanchalak",
    kind: "production",
    context: "School management platform",
    summary:
      "Contributed to a school management platform with responsive product and dashboard interfaces supporting Admin, Teacher, Student and Parent workflows. Used Zustand for shared application state and TanStack Query for server data, with lazy loading and code splitting.",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "TanStack Query",
      "shadcn/ui",
      "SaaS Dashboard",
      "Performance Optimization",
    ],
    live: "https://academiaflow.growifyindia.com",
    status: "live",
    size: "md",
    image: "/projects/school-sanchalak.png",
  },
  {
    slug: "v-fixer",
    title: "V-Fixer",
    kind: "production",
    context: "Business website",
    summary:
      "Designed and developed a responsive business landing page with structured service sections, clear content hierarchy and consistent presentation across screen sizes.",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Business Website",
      "Responsive Design",
    ],
    live: "https://vfixerchemical.com",
    status: "live",
    size: "md",
    image: "/projects/v-fixer.png",
  },
  {
    slug: "hrm-growify",
    title: "HRM Growify",
    kind: "production",
    context: "HR management platform",
    summary:
      "Worked on an HR management product by designing its landing page, contributing to dashboard interfaces and implementing additional frontend features. Also worked on API development and integration.",
    tags: [
      "SaaS",
      "HR Platform",
      "Dashboard UI",
      "Frontend Development",
      "API Development",
      "API Integration",
    ],
    status: "private",
    size: "md",
    image: "/projects/hrm-growify.webp",
  },
  {
    slug: "founders-portfolio",
    title: "Founder's Portfolio",
    kind: "production",
    context: "Growify India · Portfolio",
    summary:
      "Designed and developed the founder's portfolio, translating visual direction into a polished website with responsive layouts, consistent styling and a clear presentation of professional information.",
    tags: ["Portfolio Website", "Responsive UI", "Frontend Development"],
    live: "https://www.harfoolgurjar.dev",
    status: "live",
    size: "md",
    image: "/projects/founders-portfolio.png",
  },

  /* ---- Personal projects ---- */
  {
    slug: "bricks-dashboard",
    title: "Bricks Dashboard",
    kind: "personal",
    context: "Role-based dashboard application",
    summary:
      "Built a dashboard application with Supabase authentication for sign-up, login and logout. Stored Admin and Employee roles in the database and implemented role-based dashboards that display the appropriate interface for each authenticated user.",
    tags: [
      "Next.js",
      "Tailwind CSS",
      "Supabase",
      "Supabase Auth",
      "SQL",
      "Role-Based Access",
      "Vercel",
    ],
    live: "https://sms-bricks.vercel.app",
    status: "live",
    size: "md",
    image: "/projects/bricks-dashboard.png",
  },
  {
    slug: "play-nft",
    title: "Play NFT",
    kind: "personal",
    context: "NFT marketplace UI",
    summary:
      "Independently developed a responsive NFT marketplace interface using React.js and Tailwind CSS. Built the UI component by component through hands-on coding, focusing on reusable components, structured layouts and responsive styling.",
    tags: [
      "React.js",
      "Tailwind CSS",
      "Component-Based Development",
      "Responsive Design",
      "NFT Marketplace",
    ],
    live: "https://play-nft-e07i.onrender.com",
    repo: "https://github.com/Jeya-Jothi/Play-NFT",
    status: "live",
    size: "md",
    image: "/projects/play-nft.png",
  },
  {
    slug: "eostre-hospitality",
    title: "Eostre Hospitality",
    kind: "personal",
    context: "Redesign concept",
    summary:
      "A homepage redesign concept for a boutique hotel group, featuring side-by-side hotel comparisons, a WhatsApp trip inquiry form, a time-of-day hero section and scroll-based animations.",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Motion",
      "UI/UX Design",
      "Responsive Design",
    ],
    live: "https://eostrehospitality-iota.vercel.app",
    repo: "https://github.com/Jeya-Jothi/eostrehospitality",
    status: "live",
    size: "md",
    image: "/projects/eostre-hospitality.png",
  },
];
