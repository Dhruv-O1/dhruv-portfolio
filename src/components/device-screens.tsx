import Image from "next/image";
import type { ProjectTile } from "@/content/projects";

// Drawn stand-ins for real app screens. They use only theme tokens, so they follow light and dark.
// Replace one with a real screenshot when it is ready (employer apps: only what is already public).
// All of it is decoration: the tile's text says the same thing, so screen readers skip it.
// Sizes inside the frames use cqw (percent of the frame width), so the drawing scales as one picture.

export function ProjectScreenArt({ screen, shot }: Pick<ProjectTile, "screen" | "shot">) {
  if (shot) {
    // Same flat outline as the drawn phones; the frame takes the screenshot's own shape.
    return (
      <div
        className="h-[84%] overflow-hidden rounded-[13%/6.5%] border-2 border-control bg-background"
        style={{ aspectRatio: `${shot.src.width} / ${shot.src.height}` }}
      >
        <Image src={shot.src} alt={shot.alt} placeholder="blur" sizes="(min-width: 640px) 200px, 160px" className="size-full object-cover" />
      </div>
    );
  }
  switch (screen) {
    case "chat":
      return (
        <PhoneFrame label="Encrypted chat">
          <ChatScreen />
        </PhoneFrame>
      );
    case "pip":
      return (
        <PhoneFrame label="Video call">
          <PipScreen />
        </PhoneFrame>
      );
    case "website":
      return (
        <BrowserFrame url="shreeumiyatimbers.com">
          <WebsiteScreen />
        </BrowserFrame>
      );
    case "test-run":
      return (
        <BrowserFrame url="validation report">
          <TestRunScreen />
        </BrowserFrame>
      );
  }
}

/** Flat outline phone. Corner radius is about 13% of the width, so it reads as a phone, not a card. */
function PhoneFrame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div aria-hidden="true" className="@container flex aspect-[9/19.5] h-[84%] flex-col overflow-hidden rounded-[13%/6%] border-2 border-control bg-background">
      <div className="flex items-center gap-[3cqw] border-b border-border px-[8cqw] pt-[10cqw] pb-[4cqw] text-[8cqw] font-semibold whitespace-nowrap">
        <span className="size-[4cqw] shrink-0 rounded-full bg-success" />
        {label}
      </div>
      {children}
    </div>
  );
}

function BrowserFrame({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div aria-hidden="true" className="@container flex h-[78%] w-[86%] flex-col overflow-hidden rounded-md border-2 border-control bg-background">
      <div className="flex items-center border-b border-border px-[4cqw] py-[2.5cqw]">
        <span className="truncate rounded-sm bg-muted px-[2.5cqw] py-[0.5cqw] font-mono text-[3.2cqw] text-muted-foreground">{url}</span>
      </div>
      {children}
    </div>
  );
}

function ChatScreen() {
  const bubble = "max-w-[82%] rounded-[4cqw] px-[5cqw] py-[3cqw] text-[7.5cqw] leading-snug";
  return (
    <div className="flex flex-1 flex-col gap-[4cqw] px-[6cqw] py-[7cqw]">
      <span className={`${bubble} self-start bg-muted`}>Is the build out?</span>
      <span className={`${bubble} self-end bg-highlight text-highlight-foreground`}>Yes, on Play now</span>
      <span className={`${bubble} self-start bg-muted`}>Group chat works?</span>
      <span className={`${bubble} self-end bg-highlight text-highlight-foreground`}>One key per chat</span>
      <span className="mt-auto self-center font-mono text-[6cqw] text-muted-foreground">delivered &lt; 1 s</span>
    </div>
  );
}

function PipScreen() {
  return (
    <div className="relative flex flex-1 flex-col gap-[5cqw] px-[7cqw] py-[8cqw]">
      <span className="h-[5cqw] w-3/4 rounded-[2cqw] bg-muted" />
      <span className="h-[5cqw] w-1/2 rounded-[2cqw] bg-muted" />
      <span className="h-[5cqw] w-2/3 rounded-[2cqw] bg-muted" />
      <span className="h-[5cqw] w-2/5 rounded-[2cqw] bg-muted" />
      {/* The floating Picture-in-Picture window, written in Swift. */}
      <span className="absolute right-[6cqw] bottom-[8cqw] flex aspect-[2/3] w-[48%] items-end justify-center rounded-[5cqw] bg-foreground pb-[4cqw] font-mono text-[6cqw] whitespace-nowrap text-background shadow-float">
        PiP · Swift
      </span>
    </div>
  );
}

function WebsiteScreen() {
  return (
    <div className="flex flex-1 flex-col gap-[2.5cqw] p-[4cqw]">
      <span className="h-[3cqw] w-2/3 rounded-[1cqw] bg-foreground" />
      <span className="h-[2.5cqw] w-1/2 rounded-[1cqw] bg-muted" />
      <span className="mt-[1cqw] h-[5cqw] w-[20cqw] rounded-[1cqw] bg-highlight" />
      <div className="mt-auto grid grid-cols-3 gap-[2cqw]">
        <span className="aspect-[4/3] rounded-[1cqw] bg-muted" />
        <span className="aspect-[4/3] rounded-[1cqw] bg-muted" />
        <span className="aspect-[4/3] rounded-[1cqw] bg-muted" />
      </div>
    </div>
  );
}

function TestRunScreen() {
  const steps = ["login", "upload document", "sign", "approve", "audit trail"];
  return (
    <div className="flex flex-1 flex-col gap-[1cqw] p-[4cqw] font-mono text-[3.2cqw] leading-relaxed">
      {steps.map((s) => (
        <span key={s} className="flex items-center gap-[2cqw]">
          <span className="text-success">✓</span>
          {s}
        </span>
      ))}
      <span className="mt-auto self-start rounded-[1cqw] bg-highlight px-[2cqw] text-highlight-foreground">report.pdf generated</span>
    </div>
  );
}
