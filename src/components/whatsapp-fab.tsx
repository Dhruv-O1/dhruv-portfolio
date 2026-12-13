import { whatsappUrl } from "@/content/profile";
import { WhatsAppIcon } from "@/components/icons";

/** Floating "chat on WhatsApp" button. Hidden until a phone number is set in content/profile.ts. */
export function WhatsAppFab() {
  const href = whatsappUrl();
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Dhruv on WhatsApp"
      className="fixed right-5 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/15 transition-transform hover:scale-105 focus-visible:ring-4 focus-visible:ring-ring/40 focus-visible:outline-none active:scale-95 motion-reduce:transition-none"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
