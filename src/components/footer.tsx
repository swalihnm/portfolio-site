import Link from "next/link";
import type { Profile } from "@/lib/schema";
import { Container } from "./ui";

export function Footer({ profile }: { profile: Profile }) {
  return (
    <footer className="mt-12 border-t border-line py-10 text-sm text-muted">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-medium text-fg">{profile.name}</p>
          <p>{profile.headline}</p>
          <p>{profile.location}</p>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {profile.linkedin && <li><a className="hover:text-fg" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>}
          {profile.github && <li><a className="hover:text-fg" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>}
          <li><Link className="hover:text-fg" href="/resume">Resume</Link></li>
          <li><Link className="hover:text-fg" href="/qr">QR code</Link></li>
          <li><Link className="hover:text-fg" href="/contact">Contact</Link></li>
        </ul>
      </Container>
      <Container className="mt-6">© {new Date().getFullYear()} {profile.name}</Container>
    </footer>
  );
}
