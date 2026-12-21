import { Briefcase, Code, Mail, Phone } from "lucide-react";
import type { Profile } from "@/lib/schema";
import { ButtonLink } from "./ui";

export function ContactButtons({ profile }: { profile: Profile }) {
  return (
    <div className="flex flex-wrap gap-3">
      {profile.email && <ButtonLink href={`mailto:${profile.email}`} variant="secondary"><Mail size={16} aria-hidden />Email</ButtonLink>}
      {profile.linkedin && <ButtonLink href={profile.linkedin} external variant="secondary"><Briefcase size={16} aria-hidden />LinkedIn</ButtonLink>}
      {profile.github && <ButtonLink href={profile.github} external variant="secondary"><Code size={16} aria-hidden />GitHub</ButtonLink>}
      {profile.phone && <ButtonLink href={`tel:${profile.phone}`} variant="secondary"><Phone size={16} aria-hidden />Call</ButtonLink>}
    </div>
  );
}
