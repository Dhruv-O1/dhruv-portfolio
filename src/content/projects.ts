import type { StaticImageData } from "next/image";
import shreeUmiyaHome from "@/assets/screens/shree-umiya-home.jpg";

// Case studies from ABOUT-ME §5. Employer work: describe it, never link to or show its code.

export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
  /** One line for cards. */
  summary: string;
  where: string;
  when?: string;
  kind: "Employer" | "Client" | "Freelance" | "Personal" | "Internship";
  status?: string;
  stack: string[];
  problem?: string;
  /** "What I did" lines. Wrap the most important words in **double stars** to set them in bold. */
  actions: string[];
  result?: string;
  /** Key numbers for the detail page. Only numbers from ABOUT-ME §7. */
  metrics?: { value: string; label: string }[];
  links?: ProjectLink[];
  /** What the visitor can see of the code. */
  codeNote: string;
  featured?: boolean;
  /** Home-page tile: a drawn screen, a short title, one outcome line, 1–3 chips that differ per project. */
  tile?: ProjectTile;
};

export type ProjectScreen = "chat" | "pip" | "website" | "test-run";

export type ProjectTile = {
  title: string;
  outcome: string;
  chips: string[];
  /** Drawn screen, used when there is no real screenshot. */
  screen: ProjectScreen;
  /** Real screenshot (only what is already public). Shown inside the same frame as the drawing. */
  shot?: { src: StaticImageData; alt: string };
};

export const projects: Project[] = [
  {
    slug: "encrypted-chat",
    title: "End-to-end encrypted chat: hybrid encryption and faster delivery",
    summary:
      "Moved a production chat app to per-conversation AES-GCM keys, which made group chat possible, and cut message delay from 2–3 s to under 1 s.",
    where: "PostApp, at Soinsys LLP",
    kind: "Employer",
    stack: ["React Native (Android)", "WebSockets", "Laravel backend", "SQLite on device", "Android Keystore", "FCM"],
    problem:
      "Messages were encrypted separately for each device with RSA, which made group chat impractical.",
    actions: [
      "Switched the app to **hybrid encryption**: each conversation gets **its own AES-GCM key**, which is shared with each member encrypted under their RSA public key.",
      "Kept private keys in the **Android Keystore**, so the server and FCM **only ever carry encrypted data**.",
      "Sent messages over a **WebSocket** while the app is open and over **FCM** when it is in the background or closed.",
      "**Dropped duplicates by message ID** in SQLite; on reconnect, the app catches up from the last message ID it has.",
    ],
    result: "Group chat became possible. Message delay went down from 2–3 seconds to under 1 second.",
    metrics: [{ value: "2–3 s → <1 s", label: "message delay" }],
    links: [{ label: "PostApp on Google Play", href: "https://play.google.com/store/apps/details?id=com.postappavandroid" }],
    codeNote: "Private (employer). The work is described here; the code is not shown.",
    featured: true,
    tile: { title: "End-to-end encrypted chat", outcome: "Message delay: 2–3 s → under 1 s", chips: ["Android", "AES-GCM"], screen: "chat" },
  },
  {
    slug: "native-swift-ios",
    title: "Native Swift modules and taking two apps to iOS",
    summary:
      "Wrote native Swift modules for Picture-in-Picture and Bluetooth, and got two Android-only React Native apps running on iOS for the first time.",
    where: "HiliCare and Hili PMS, at Soinsys LLP",
    kind: "Employer",
    stack: ["React Native", "Swift", "Xcode", "iOS capabilities", "App Store Connect", "Google Play Console"],
    actions: [
      "Built **native Swift modules** for **Picture-in-Picture and Bluetooth**, and contributed to the video-call module.",
      "Got **both apps running on iOS for the first time**; they had been Android-only.",
      "Fixed a **camera freeze during PiP video calls** by turning on the iOS capability that lets video-calling apps keep using the camera while multitasking.",
      "Own the **release process** for both apps: build, sign and publish to the App Store and Google Play.",
    ],
    metrics: [{ value: "2 apps", label: "brought from Android-only to iOS" }],
    links: [
      { label: "HiliCare on Google Play", href: "https://play.google.com/store/apps/details?id=com.healthvision.patient" },
      { label: "HiliCare on the App Store", href: "https://apps.apple.com/in/app/hilicare/id6479695546" },
      { label: "Hili PMS on Google Play", href: "https://play.google.com/store/apps/details?id=com.healthvision.doc" },
      { label: "Hili PMS on the App Store", href: "https://apps.apple.com/in/app/hili-pms/id6474726735" },
    ],
    codeNote: "Private (employer). The store links are public.",
    featured: true,
    tile: { title: "Native Swift modules", outcome: "Two Android-only apps now run on iOS", chips: ["Swift", "PiP", "Bluetooth"], screen: "pip" },
  },
  {
    slug: "shree-umiya-timbers",
    title: "Shree Umiya Timbers: an SEO-optimized manufacturing website",
    summary:
      "Built and run a Next.js site for a timber manufacturer, solo, from first commit to production domain. The client reports regular new customers from it.",
    where: "Shree Umiya Timbers",
    when: "Apr–May 2026, redesign live Dec 2026",
    kind: "Client",
    stack: ["Next.js App Router", "ShadCN UI", "Resend API", "Vercel"],
    actions: [
      "Built the **whole Next.js app**: inquiry, product and contact flows, from development to production.",
      "Made the **component library and design-system** decisions for reusable UI.",
      "Built inquiry handling with **Next.js API routes and Resend** email.",
      "Set up the **custom domain and DNS**, and deployed on Vercel.",
      "Optimized **SEO, metadata and Core Web Vitals**; set up the **Google Business Profile** and a blog section.",
    ],
    result:
      "Reported by the client: 3 regular wooden-pallet clients and 6–7 regular clients for a new construction-material product line came through the website.",
    metrics: [
      { value: "3", label: "regular wooden-pallet clients (client-reported)" },
      { value: "6–7", label: "regular clients for a new product line (client-reported)" },
    ],
    links: [{ label: "Live site", href: "https://www.shreeumiyatimbers.com/" }],
    // The CV's repo link is 404. Do not link it until it is public.
    codeNote: "Paid client project. The live site is public; the repository is not.",
    featured: true,
    tile: { title: "Shree Umiya Timbers", outcome: "9–10 regular clients came through the site (client-reported)", chips: ["Next.js", "SEO"], screen: "website",
      shot: { src: shreeUmiyaHome, alt: "Shree Umiya Timbers home page: stacked wooden pallets under the headline Premium Wooden Packaging Solutions" } },
  },
  {
    slug: "oq-pq-validation",
    title: "OQ/PQ validation automation for a regulated eSign platform",
    summary:
      "Built a Playwright + TypeScript validation suite from scratch that replaced a manual, outsourced process for an international eSign platform.",
    where: "Soinsys LLP",
    kind: "Employer",
    stack: ["Playwright", "TypeScript", "React"],
    problem: "Validation was done by hand and outsourced.",
    actions: [
      "Learned **Playwright + TypeScript from scratch**, owned the work end to end and built the **whole test setup**: unit, integration and E2E tests.",
      "Tests run module by module, **from login through signing and approval**, capturing screenshots and **the audit trail**.",
      "A naming scheme lets the **DOCX/PDF validation reports generate themselves**.",
      "Also helped build the platform's React web panel.",
    ],
    result: "Replaced the manual, outsourced validation process.",
    metrics: [{ value: "International", label: "eSign platform it validates" }],
    codeNote: "Private (employer).",
    featured: true,
    tile: { title: "OQ/PQ validation automation", outcome: "Replaced a manual, outsourced process", chips: ["Playwright", "TypeScript"], screen: "test-run" },
  },
  {
    slug: "wristping",
    title: "WristPing: phone-free location tracking on Wear OS",
    summary:
      "A Kotlin test app that records a walk on the watch alone, with the screen off, uploads it when Wi-Fi returns and shows the route on a web map.",
    where: "Personal project",
    when: "Dec 2026",
    kind: "Personal",
    status: "Test app",
    stack: ["Kotlin", "Jetpack Compose for Wear OS", "Room", "WorkManager", "Convex", "React", "Leaflet"],
    problem:
      "On a real Galaxy Watch 4 Classic, the watch's software rejected its own GPS positions: all 849 found in one balcony test were dropped before any app could see them.",
    actions: [
      "Set the scope, made the decisions and **tested on a real watch**. Built with **Claude Code**, which wrote most of the code under my direction.",
      "Keeps recording with the **screen off** through a location **foreground service**.",
      "Reads positions **straight from the GPS chip's raw messages** (NMEA), which skip the check that rejected them. Android's own location is the backup.",
      "Saves every point **on the watch first**, then uploads in batches. The server **ignores duplicates**, so a retry is safe.",
      "Wrote a **findings report** that also lists what is not tested yet.",
    ],
    result: "On a 5-minute outdoor walk, all 34 points were saved on the watch and reached the server once it was back online.",
    metrics: [
      { value: "34 of 34", label: "points uploaded after an offline walk" },
      { value: "~10 s", label: "between points" },
    ],
    links: [
      { label: "Code on GitHub", href: "https://github.com/Dhruv-O1/WristPing" },
      { label: "Findings report", href: "https://github.com/Dhruv-O1/WristPing/blob/main/docs/findings.md" },
    ],
    codeNote: "Public on GitHub.",
  },
  {
    slug: "chat-screen-refactor",
    title: "Splitting up an 11,000-line chat screen",
    summary:
      "Split an 11,000-line chat screen into 13–14 focused components, so typing no longer re-renders the message list.",
    where: "Soinsys LLP",
    kind: "Employer",
    stack: ["React Native", "React.memo", "useCallback", "Refs"],
    actions: [
      "Split an **11,000-line chat screen** into **13–14 focused components** (about 3,000 lines).",
      "Used **React.memo, useCallback** and a text input backed by a ref, so **typing no longer re-renders the message list**.",
      "Checked the result with render logs.",
    ],
    metrics: [{ value: "11,000 → ~3,000", label: "lines, in 13–14 components" }],
    codeNote: "Private (employer).",
  },
  {
    slug: "react-native-upgrades",
    title: "React Native 0.74 → 0.78 (React 19) upgrades",
    summary:
      "Upgraded 4–5 production apps so they meet Google Play's 16 KB memory-page requirement for Android 15+.",
    where: "Soinsys LLP",
    kind: "Employer",
    stack: ["React Native", "Gradle", "Android NDK", "Kotlin", "Firebase"],
    problem: "Google Play now requires 16 KB memory-page support for apps on Android 15+.",
    actions: [
      "Updated **Gradle, the NDK and compileSdk**.",
      "Fixed the native libraries that broke: **Firebase, maps, and a Kotlin video-calling module**.",
    ],
    metrics: [{ value: "4–5 apps", label: "upgraded from 0.74 to 0.78" }],
    codeNote: "Private (employer).",
  },
  {
    slug: "rag-chatbot",
    title: "RAG chatbot for a company web panel",
    summary:
      "A retrieval chatbot with a SQL tool-calling agent and a switchable LLM provider. In beta.",
    where: "Soinsys LLP",
    kind: "Employer",
    status: "Beta",
    stack: ["Qdrant", "OpenAI embeddings", "LLM tool-calling agent", "SQL"],
    actions: [
      "Used a **Qdrant vector database** with **OpenAI embeddings** for retrieval.",
      "Connected an agent to the site's **SQL database through tools**.",
      "Made the LLM provider for answers switchable.",
      "Added safeguards against **prompt injection**, using extra context.",
    ],
    codeNote: "Private (employer). This project is in beta.",
  },
  {
    slug: "seo-audit",
    title: "Technical SEO audit for a restaurant chain",
    summary:
      "Audited a live site for a 10+ location restaurant chain and gave the owner a prioritized list of fixes.",
    where: "Freelance",
    when: "July 2026",
    kind: "Freelance",
    stack: ["Core Web Vitals", "Structured data", "Crawlability", "Indexability"],
    actions: [
      "Audited a live site for **Core Web Vitals, structured data and crawlability/indexability**.",
      "Gave the owner a prioritized list of fixes.",
    ],
    metrics: [{ value: "10+", label: "restaurant locations" }],
    codeNote: "No code: this was an audit. The client is not named.",
  },
  {
    slug: "gps-mock",
    title: "GPS Mock: a native Android location simulator",
    summary:
      "A Kotlin + Jetpack Compose app that holds a fixed location or travels a route at a set speed, through Android's official mock-location APIs.",
    where: "Personal project",
    kind: "Personal",
    stack: ["Kotlin", "Jetpack Compose", "Material 3", "Coroutines / StateFlow", "MapLibre", "OpenFreeMap", "DataStore"],
    actions: [
      "Reports a chosen location through Android's **official mock-location APIs**: hold a fixed point, or **travel a route at a set speed**.",
      "Works out the position along the route from elapsed time on the **great-circle path**, and pushes it to both LocationManager test providers and the Fused Location client.",
      "Runs as a location foreground service with a Stop notification; a setup checklist jumps straight to any missing settings.",
    ],
    codeNote: "Not public yet.",
  },
  {
    slug: "dsa-prep-coach",
    title: "DSA Prep Coach: a self-hosted, AI-assisted Telegram bot",
    summary:
      "Turns a DSA sheet into one problem a day, with reminders, streaks and an AI router that suggests actions the user confirms.",
    where: "Personal project",
    kind: "Personal",
    stack: ["Python", "python-telegram-bot", "SQLite", "Google Gemini", "Groq", "Termux"],
    actions: [
      "Turns Striver's A2Z DSA sheet into **one problem a day**, with reminders, a 25-minute timer, streaks, re-planning around off-days, and a weekly summary to an accountability partner.",
      "Sends plain-text messages through an **AI router** (Google Gemini with Groq fallback, a daily limit, logging), which suggests an action **the user confirms** with a button.",
      "Runs on an **Android phone in Termux** (Termux:Boot), using long polling. SQLite with numbered migrations; unittest per module.",
    ],
    codeNote: "Not public yet.",
  },
  {
    slug: "real-estate-finder",
    title: "Real Estate Finder (MERN)",
    summary:
      "A property-listing app with owner dashboards, favourites, inquiries and an admin panel. My internship project.",
    where: "Grownited (internship)",
    kind: "Internship",
    stack: ["React 19", "Vite", "React Router 7", "Node.js", "Express", "MongoDB", "JWT", "Cloudinary"],
    actions: [
      "Sign up and log in, plus a forgot/reset-password email.",
      "Property listings, favourites, and inquiries to property owners.",
      "A dashboard where owners add properties, and an admin panel for users, properties and inquiries.",
      "Role-based users; state → city → area location data.",
    ],
    // Do not link the repos until they are cleaned up.
    codeNote: "Code links will be added after a repository clean-up.",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured);
export const moreProjects = projects.filter((p) => !p.featured);
