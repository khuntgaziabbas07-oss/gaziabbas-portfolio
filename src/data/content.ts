import type {
  Degree,
  ExperienceEntry,
  LearningTrack,
  ProcessStep,
  Service,
  Technology,
} from "@/types";

export const strengths = [
  { title: "Frontend craftsmanship", detail: "Interfaces that feel precise on every screen." },
  { title: "Backend understanding", detail: "APIs and data shaped around what the product needs." },
  { title: "Thoughtful architecture", detail: "Structure that stays clear as a project grows." },
  { title: "Attention to detail", detail: "Spacing, states and edge cases, all accounted for." },
];

export const services: Service[] = [
  {
    id: "full-stack",
    title: "Full Stack Web Development",
    description:
      "Complete web applications built as one coherent system, from the database and server logic to the interface people use.",
    includes: ["Web applications", "Admin panels"],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description:
      "Fast, accessible interfaces in React and Next.js, with reusable components and motion that supports the content.",
    includes: ["React and Next.js", "Component systems"],
  },
  {
    id: "backend",
    title: "Backend & API Integration",
    description:
      "Well-structured REST APIs, sensible data models and dependable connections to the services your product relies on.",
    includes: ["REST APIs", "Third-party services"],
  },
  {
    id: "ui-ux",
    title: "UI/UX Implementation",
    description:
      "Designs carried faithfully into the browser, with the spacing, states and responsive behaviour worked out in full.",
    includes: ["Responsive layouts", "Interaction and motion"],
  },
  {
    id: "business",
    title: "Business Website Development",
    description:
      "Professional websites that explain what a business does, earn trust quickly and make it easy to get in touch.",
    includes: ["Company websites", "Enquiry journeys"],
  },
  {
    id: "performance",
    title: "Performance & SEO Optimization",
    description:
      "Lighter pages, optimized images and clean semantic markup, so a site loads quickly and search engines can read it.",
    includes: ["Core Web Vitals", "Technical SEO"],
  },
];

export const experience: ExperienceEntry[] = [
  {
    id: "infigrity",
    organisation: "Infigrity IT Services",
    role: "Full Stack Developer",
    kind: "employment",
    status: "Current role",
    description:
      "Contributing to modern web development projects, implementing frontend interfaces, integrating backend functionality and developing scalable web solutions.",
    focus: ["Frontend interfaces", "Backend integration", "Scalable web solutions"],
  },
  {
    id: "zoreno",
    organisation: "ZORENO",
    role: "Independent Developer",
    kind: "independent",
    status: "Freelance",
    description:
      "Building independent digital experiences, developing websites and working on custom web solutions for business requirements.",
    focus: ["Digital experiences", "Website development", "Custom web solutions"],
  },
];

export const technologies: Technology[] = [
  { id: "html", name: "HTML5", category: "Frontend", usage: "Semantic structure that browsers and assistive tools understand." },
  { id: "css", name: "CSS3", category: "Frontend", usage: "Layout, type and motion in the browser." },
  { id: "javascript", name: "JavaScript", category: "Frontend", usage: "The language of the web, from browser to server." },
  { id: "typescript", name: "TypeScript", category: "Frontend", usage: "Typed contracts between data, API and interface." },
  { id: "react", name: "React.js", category: "Frontend", usage: "Component-driven interfaces and shared UI." },
  { id: "nextjs", name: "Next.js", category: "Frontend", usage: "Server-rendered sites and applications." },
  { id: "tailwind", name: "Tailwind CSS", category: "Frontend", usage: "Consistent styling from a shared set of tokens." },
  { id: "nodejs", name: "Node.js", category: "Backend", usage: "Server-side runtime for APIs and tooling." },
  { id: "express", name: "Express.js", category: "Backend", usage: "Routing and middleware for REST APIs." },
  { id: "python", name: "Python", category: "Backend", usage: "A readable language for scripting and services." },
  { id: "flask", name: "Flask", category: "Backend", usage: "A lightweight Python framework for web services." },
  { id: "cpp", name: "C++", category: "Backend", usage: "Programming fundamentals, close to the machine." },
  { id: "java", name: "Java", category: "Backend", usage: "Object-oriented programming and its principles." },
  { id: "mongodb", name: "MongoDB", category: "Database", usage: "Document storage for application data." },
  { id: "mysql", name: "MySQL", category: "Database", usage: "Relational storage for structured data." },
  { id: "sql", name: "SQL", category: "Database", usage: "Querying and shaping relational data." },
  { id: "git", name: "Git", category: "Tools & DevOps", usage: "Version history for every change." },
  { id: "github", name: "GitHub", category: "Tools & DevOps", usage: "Repositories, reviews and collaboration." },
  { id: "docker", name: "Docker", category: "Tools & DevOps", usage: "Repeatable environments for running services." },
  { id: "postman", name: "Postman", category: "Tools & DevOps", usage: "Sending and testing API requests." },
  { id: "vscode", name: "VS Code", category: "Tools & DevOps", usage: "The editor where the work happens." },
  { id: "figma", name: "Figma", category: "Tools & DevOps", usage: "Reading and working from interface designs." },
];

export const degree: Degree = {
  institution: "Swami Sahjanand College of Commerce and Management",
  shortName: "SSCCM",
  location: "Bhavnagar, Gujarat",
  title: "Bachelor of Computer Applications",
  abbreviation: "BCA",
  status: "Completed",
};

export const zorenoServices = [
  { id: "websites", title: "Website Development", description: "Fast, responsive sites with a clear purpose." },
  { id: "custom", title: "Custom Digital Solutions", description: "Tools shaped to the way you already work." },
  { id: "interfaces", title: "UI/UX Implementation", description: "Designs carried faithfully into the browser." },
  { id: "performance", title: "Performance Optimization", description: "Lighter pages that respond quickly." },
  { id: "seo", title: "SEO-Friendly Development", description: "Clean markup that search engines can read." },
];

export const learning: LearningTrack[] = [
  { id: "ai", title: "Artificial Intelligence (AI)", description: "How intelligent systems reason, plan and support decisions." },
  { id: "ml", title: "Machine Learning (ML)", description: "How models learn from data, and how to judge their results." },
  { id: "genai", title: "Generative AI (GenAI)", description: "Bringing language and image models into useful products." },
  { id: "agentic-ai", title: "Agentic AI", description: "AI that uses tools and works through tasks in several steps." },
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description: "Understand the requirements and business goals.",
    outcomes: ["Goals and users", "Scope", "Constraints"],
  },
  {
    number: "02",
    title: "Plan",
    description: "Plan the architecture, technology and experience.",
    outcomes: ["Architecture", "Data model", "Milestones"],
  },
  {
    number: "03",
    title: "Build",
    description: "Build scalable, responsive and secure solutions.",
    outcomes: ["Working previews", "Typed, readable code", "Regular updates"],
  },
  {
    number: "04",
    title: "Deliver",
    description: "Test, optimize and deliver the final product.",
    outcomes: ["Tested release", "Optimization", "Handover"],
  },
];
