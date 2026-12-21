import type { Metadata } from "next";
import { getProjects } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import { Container, PageHeader } from "@/components/ui";
import { QrGenerator } from "@/components/qr-generator";

export const metadata: Metadata = { title: "QR code", description: "Download a print-ready QR code linking to this portfolio.", alternates: { canonical: "/qr" } };

export default function Qr() {
  const targets = [
    { label: "Projects", path: "/projects" },
    { label: "Resume", path: "/resume" },
    { label: "Contact", path: "/contact" },
    ...getProjects().map((p) => ({ label: `Project: ${p.title}`, path: `/projects/${p.slug}` })),
  ];
  return (
    <>
      <PageHeader title="QR code" intro="A permanent QR code for resumes and business cards. It always points to the canonical production URL." />
      <Container className="py-10"><QrGenerator siteUrl={SITE_URL} targets={targets} /></Container>
    </>
  );
}
