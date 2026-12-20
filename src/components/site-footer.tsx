import { Container } from "@/components/container";
import { SecretsMark } from "@/components/eggs/footer-eggs";
import { Horse } from "@/components/eggs/horse";
import { NoteReactor } from "@/components/hand-notes";
import { contact, links, profile } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-10 text-sm text-muted-foreground">
      <Container className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <p>
            © {profile.name}. {profile.location}.
          </p>
          <Horse />
          <SecretsMark />
          <NoteReactor />
        </div>
        <ul role="list" className="flex flex-wrap gap-5">
          <li>
            <a className="hover:text-foreground" href={`mailto:${contact.email}`}>
              Email
            </a>
          </li>
          <li>
            <a className="hover:text-foreground" href={links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a className="hover:text-foreground" href={links.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
        </ul>
      </Container>
    </footer>
  );
}
