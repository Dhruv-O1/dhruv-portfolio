import type { Metadata, Viewport } from "next";
import { Caveat, Hubot_Sans, Martian_Mono, Mona_Sans } from "next/font/google";
import { IconoirProvider } from "iconoir-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { Packet } from "@/components/packet/packet";
import { Eggs } from "@/components/eggs/eggs";
import { links, profile, site } from "@/content/profile";
import "./globals.css";

// Mona Sans for text, Hubot Sans (wide) for headings, Martian Mono for code and numbers.
// The wdth axis lets headings run wide (device nameplate) and the mono run narrow.
const mona = Mona_Sans({ variable: "--font-mona", subsets: ["latin"] });
const hubot = Hubot_Sans({ variable: "--font-hubot", subsets: ["latin"], axes: ["wdth"] });
const martian = Martian_Mono({ variable: "--font-martian", subsets: ["latin"], axes: ["wdth"] });
// Caveat: only for the hand-drawn margin notes, which show on wide screens only. Not preloaded,
// so phones do not download it. Modern Web Guidance: performance (don't preload all fonts).
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"], weight: "500", preload: false });

// The site is light only for now: tell the browser, so its own UI (scrollbars, controls) and
// "auto dark" features match the page. Modern Web Guidance: dark-mode, browser-ui-theming.
export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#fbfdff",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // Follow the phone's text-size setting (Dynamic Type, Android font scale). All type is in rem,
  // and the root font size is never set. Modern Web Guidance: respect-os-text-scale.
  other: { "text-scale": "scale" },
  title: { default: site.title, template: `%s | ${profile.name}` },
  description: site.description,
  keywords: [...site.keywords],
  authors: [{ name: profile.name, url: site.url }],
  openGraph: {
    type: "website",
    title: site.title,
    description: site.description,
    url: "/",
    siteName: profile.name,
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  alternates: { canonical: "/" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  url: site.url,
  address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressRegion: "Gujarat", addressCountry: "IN" },
  sameAs: [links.github, links.linkedin],
};

const SOURCE_NOTE = `<!--
   .------.
   | ▒▒▒▒ |   UI
   | ▒▒▒▒ |   JavaScript
   | ▒▒▒▒ |   Bridge
   '------'   Swift

   Hello, source reader. This site was built by hand, down to the last layer.
   Password: layers   (press \` to open the terminal, then type it)
-->`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${mona.variable} ${hubot.variable} ${martian.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {/* For people who read page sources. React cannot write an HTML comment, so it goes in as HTML. */}
        <div hidden dangerouslySetInnerHTML={{ __html: SOURCE_NOTE }} />
        <link rel="author" href="/humans.txt" />
        {/* Every icon sits next to a text label, so icons are hidden from screen readers. One stroke for all. */}
        <IconoirProvider iconProps={{ "aria-hidden": true, strokeWidth: 1.5 }}>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-foreground focus:px-3 focus:py-2 focus:text-background"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <WhatsAppFab />
          <Packet />
          <Eggs />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
          />
        </IconoirProvider>
      </body>
    </html>
  );
}
