export type SkillGroup = { group: string; items: string[] };

/** Shown first and in larger type (ABOUT-ME §9). */
export const coreSkills = ["React Native", "Swift", "Next.js", "Node.js", "TypeScript"];

export const skillGroups: SkillGroup[] = [
  {
    group: "Languages",
    items: ["TypeScript", "JavaScript", "Swift (native iOS modules)", "Kotlin", "Python", "Java", "HTML", "CSS"],
  },
  {
    group: "Frontend & Mobile",
    items: [
      "Next.js (App Router, SSR/ISR)",
      "React.js",
      "React Native",
      "TanStack Query",
      "Redux Toolkit",
      "Redux-Saga",
      "Context API",
      "Tailwind CSS",
      "Bootstrap",
      "ShadCN UI",
    ],
  },
  {
    group: "iOS & Native",
    items: [
      "React Native native modules (Swift)",
      "Picture-in-Picture",
      "Bluetooth",
      "Video calling",
      "iOS build & setup",
      "Xcode",
      "Android Studio (Gradle, NDK)",
      "Kotlin + Jetpack Compose",
      "Android foreground services",
      "App Store & Google Play releases and signing",
    ],
  },
  {
    group: "Backend & Databases",
    items: [
      "Node.js",
      "Express.js",
      "Next.js API routes",
      "REST APIs",
      "WebSockets",
      "Firebase Cloud Messaging",
      "python-telegram-bot",
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "SQLite",
      "Resend",
    ],
  },
  {
    group: "AI-assisted development",
    items: [
      "Claude Code",
      "Cursor",
      "Agentic development",
      "RAG (Qdrant, OpenAI embeddings)",
      "LLM tool-calling agents",
      "Multi-provider routing with fallback (Gemini, Groq, OpenAI)",
      "A human confirming each AI action",
    ],
  },
  {
    group: "Testing",
    items: [
      "Jest",
      "React Native Testing Library",
      "Detox (mobile E2E)",
      "Playwright (E2E, OQ/PQ validation)",
      "Python unittest",
    ],
  },
  {
    group: "DevOps & Cloud",
    // ABOUT-ME §6: Docker, Kubernetes, Firebase and CI/CD are basic. Keep the label.
    items: [
      "Git",
      "GitHub",
      "TortoiseSVN",
      "Vercel",
      "Nginx",
      "Deploying to VMs over SSH",
      "Appwrite",
      "Firebase (basic)",
      "CI/CD (basic)",
      "Docker (basic)",
      "Kubernetes (basic)",
    ],
  },
  {
    group: "Specialized",
    items: [
      "Technical SEO (JSON-LD, Core Web Vitals LCP/CLS/INP, sitemap/robots, CSR/ISR/SSR)",
      "Hybrid E2E encryption (RSA + AES-GCM)",
      "Android Keystore",
      "Responsive design",
    ],
  },
];
