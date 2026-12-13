export type Role = {
  company: string;
  url?: string;
  place: string;
  role: string;
  period: string;
  highlights: string[];
};

export const experience: Role[] = [
  {
    company: "Soinsys LLP",
    url: "https://soinsys.com/",
    place: "Ahmedabad",
    role: "React / React Native Developer",
    period: "Sep 2025 – present",
    highlights: [
      "Owned the React Native Android client of an end-to-end encrypted chat app (PostApp, on Google Play)",
      "Native Swift modules (PiP, Bluetooth); brought two Android-only apps onto iOS; own both apps' store releases",
      "Playwright + TypeScript OQ/PQ validation suite for an eSign platform used in India, the US and the UK",
      "Upgraded 4–5 production React Native apps from 0.74 to 0.78 (React 19) for Android 15's 16 KB page-size requirement",
      "Built a RAG chatbot (beta) for a company web panel",
    ],
  },
  {
    company: "Reveation",
    url: "https://www.reveation.com/",
    place: "Ahmedabad",
    role: "React / Node.js Developer",
    period: "May 2025 – Sep 2025",
    highlights: [
      "React Native screens with a focus on smooth UI/UX; React frontends wired to Node.js backends; MySQL data modelling",
      "Feature specs, code reviews, API documentation, bug fixing",
    ],
  },
  {
    company: "Grownited Private Limited",
    url: "https://grownited.com/",
    place: "Ahmedabad",
    role: "MERN Stack Developer Intern",
    period: "Jan 2025 – Apr 2025",
    highlights: ["REST APIs and the “Real Estate Finder” MERN application"],
  },
];

export const education = {
  school: "Gandhinagar Institute of Technology",
  degree: "B.E., Computer Engineering",
  period: "2021 – 2025",
};
