import { Mail, Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons";
import { contact, links, phoneDigits, whatsappUrl } from "@/content/profile";
import { cn } from "@/lib/utils";

const isDev = process.env.NODE_ENV === "development";

export function ContactBlock() {
  const wa = whatsappUrl();
  const hasPhone = phoneDigits().length > 0;

  return (
    <div className="grid gap-10">
      <dl className="grid gap-6 sm:grid-cols-2">
        <ContactItem label="Email">
          <a href={`mailto:${contact.email}`} className="break-all underline-offset-4 hover:text-accent hover:underline">
            {contact.email}
          </a>
        </ContactItem>
        {hasPhone ? (
          <ContactItem label="Phone / WhatsApp">
            <a href={`tel:+${phoneDigits()}`} className="underline-offset-4 hover:text-accent hover:underline">
              {contact.phone}
            </a>
          </ContactItem>
        ) : isDev ? (
          <ContactItem label="Phone / WhatsApp">
            <span className="text-base text-muted-foreground italic">
              Add your number in src/content/profile.ts (shown only in development)
            </span>
          </ContactItem>
        ) : null}
        <ContactItem label="LinkedIn">
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-accent hover:underline">
            dhruv-vaishnav
          </a>
        </ContactItem>
        <ContactItem label="GitHub">
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-accent hover:underline">
            Dhruv-O1
          </a>
        </ContactItem>
      </dl>

      <div className="flex flex-wrap gap-3">
        {wa ? (
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ size: "lg" }), "h-11 bg-[#1f9e4f] px-5 text-white hover:bg-[#1a8a45]")}
          >
            <WhatsAppIcon className="size-5" /> Chat on WhatsApp
          </a>
        ) : null}
        {hasPhone ? (
          <a href={`tel:+${phoneDigits()}`} className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-5")}>
            <Phone /> Call
          </a>
        ) : null}
        <a href={`mailto:${contact.email}`} className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-5")}>
          <Mail /> Send an email
        </a>
      </div>
    </div>
  );
}

function ContactItem({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="mb-1 font-mono text-xs tracking-wide text-muted-foreground uppercase">{label}</dt>
      <dd className="font-heading text-xl sm:text-2xl">{children}</dd>
    </div>
  );
}
