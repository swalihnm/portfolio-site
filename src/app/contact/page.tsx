import type { Metadata } from "next";
import { Briefcase, Code, Mail, MapPin, Phone } from "lucide-react";
import { getProfile } from "@/lib/content";
import { Card, Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Contact", description: "Contact details and availability for professional opportunities.", alternates: { canonical: "/contact" } };

export default function Contact() {
  const p = getProfile();
  const rows = [
    p.email && { icon: Mail, label: "Email", text: p.email, href: `mailto:${p.email}` },
    p.phone && { icon: Phone, label: "Phone", text: p.phone.replace(/^(\+971)(\d{2})(\d{3})(\d+)$/, "$1 $2 $3 $4"), href: `tel:${p.phone}` },
    p.linkedin && { icon: Briefcase, label: "LinkedIn", text: p.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: p.linkedin, external: true },
    p.github && { icon: Code, label: "GitHub", text: p.github.replace(/^https?:\/\/(www\.)?/, ""), href: p.github, external: true },
  ].filter(Boolean) as { icon: typeof Mail; label: string; text: string; href: string; external?: boolean }[];
  return (
    <>
      <PageHeader title="Contact" intro={p.availability} />
      <Container className="py-10">
        <div className="grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
          {rows.map(({ icon: Icon, label, text, href, external }) => (
            <Card key={label}>
              <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex items-center gap-3 hover:text-accent">
                <Icon size={20} aria-hidden className="shrink-0" /><span className="min-w-0 break-all"><span className="block text-xs text-muted">{label}</span>{text}</span>
              </a>
            </Card>
          ))}
          <Card><p className="flex items-center gap-3"><MapPin size={20} aria-hidden /><span><span className="block text-xs text-muted">Location</span>{p.location}</span></p></Card>
        </div>
        <p className="mt-8 max-w-2xl text-sm text-muted">The fastest way to reach me is by email or LinkedIn. This site intentionally has no contact form, so no message can appear delivered when it was not.</p>
      </Container>
    </>
  );
}
