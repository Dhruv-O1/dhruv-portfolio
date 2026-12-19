// Every value in this file comes from ABOUT-ME.md. Do not invent text or numbers.

export const profile = {
  name: "Dhruv Vaishnav",
  firstName: "Dhruv",
  title: "Full Stack & Mobile Engineer",
  headline:
    "Full Stack & Mobile Engineer: React Native, Next.js, Node.js, native iOS modules",
  location: "Ahmedabad, Gujarat, India",
  locationNote: "moving to Pune",
  availability: "Open to roles from Feb 2027",
  availabilityLong:
    "Open to full-time roles from February 2027. Remote preferred; Ahmedabad/Gandhinagar or Pune also fine.",

  tagline: "I build React Native apps, down to the native Swift layer.",
  positioning: "A React Native developer who doesn't stop at the JavaScript layer.",

  shortBio:
    "Full Stack & Mobile Engineer from Ahmedabad, India. I build React Native apps down to the native Swift layer, Next.js sites that load fast and rank well, and the Node.js APIs behind them.",

  mediumBio:
    "I'm Dhruv, a full stack and mobile engineer working mainly in React Native, Next.js, Node.js and TypeScript. At work I own the Android client of an end-to-end encrypted chat app, have written native Swift modules for Picture-in-Picture and Bluetooth, and brought two Android-only apps onto iOS. On my own, I built and run a Next.js site for a manufacturing business that brings it regular customers. I like owning a feature from the UI to the endpoint, and I'm comfortable going below the JavaScript layer when a feature needs native code.",

  longBio: [
    "I'm Dhruv Vaishnav, a Full Stack & Mobile Engineer based in Ahmedabad, India, with a B.E. in Computer Engineering from Gandhinagar Institute of Technology.",
    "I started on the MERN stack as an intern at Grownited, building REST APIs and a real-estate listing app. I moved on to React and Node work at Reveation, and since September 2025 I've been a React / React Native developer at Soinsys LLP.",
    "At Soinsys I own the Android client of a real-time, end-to-end encrypted chat app on Google Play. I moved it to hybrid encryption, which made group chat possible, and cut message delay from 2–3 seconds to under one. I wrote native Swift modules for Picture-in-Picture and Bluetooth, brought two apps onto iOS that had only run on Android, and run their releases to the App Store and Google Play. I also built a Playwright + TypeScript validation suite that replaced a manual, outsourced QA process for a regulated eSign platform.",
    "Outside work, I built and run shreeumiyatimbers.com, a Next.js site for a timber manufacturer, and I build small tools in Kotlin and Python. I'm looking for a remote-first role from February 2027.",
  ],

  strengths: [
    "Writing the native Swift layer that React Native developers usually hand to someone else: PiP, Bluetooth, video calling",
    "Shipping encrypted real-time systems: key exchange, per-conversation encryption, WebSockets plus FCM delivery, SQLite on the device",
    "Building end-to-end test architecture from scratch: Playwright + TypeScript, regulated OQ/PQ validation",
    "Owning a product alone, from first commit to production domain, DNS and Core Web Vitals",
  ],

  targetRoles: [
    "React Native / Mobile Developer",
    "Full Stack Developer: React + Node + TypeScript",
    "Frontend Developer: React / Next.js",
    "SDET / Test Automation: Playwright + TypeScript",
  ],
} as const;

/**
 * Contact details.
 * The owner decided (2026-12-13) to show the phone number and a WhatsApp button.
 * Shown as written; links use the digits only (phoneDigits). If it is emptied, the site shows a
 * placeholder and no working phone link.
 */
export const contact = {
  email: "dhruvvaishnav5762@gmail.com",
  phone: "+91 84015 99777",
  whatsappMessage: "Hi Dhruv, I saw your portfolio and would like to talk.",
} as const;

export const links = {
  github: "https://github.com/Dhruv-O1",
  linkedin: "https://www.linkedin.com/in/dhruv-vaishnav-565793228",
} as const;

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  title: "Dhruv Vaishnav | Full Stack & Mobile Engineer (React Native, Next.js)",
  description: profile.shortBio,
  keywords: [
    "React Native developer",
    "React Native native modules",
    "Swift",
    "iOS",
    "Next.js developer",
    "full stack developer",
    "Node.js",
    "TypeScript",
    "Playwright",
    "Ahmedabad",
    "Pune",
    "remote",
  ],
} as const;

/** Digits only, for tel: and wa.me links. */
export function phoneDigits(): string {
  return contact.phone.replace(/\D/g, "");
}

export function whatsappUrl(): string | null {
  const digits = phoneDigits();
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(contact.whatsappMessage)}`;
}
