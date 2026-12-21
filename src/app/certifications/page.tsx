import type { Metadata } from "next";
import Image from "next/image";
import { getCertifications } from "@/lib/content";
import { ButtonLink, Card, Container, Empty, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Certifications", description: "Professional certifications and credentials.", alternates: { canonical: "/certifications" } };

export default function Certifications() {
  const certs = getCertifications();
  return (
    <>
      <PageHeader title="Certifications" />
      <Container className="py-10">
        {certs.length === 0 ? <Empty>Certifications will be listed here once verified.</Empty> : (
          <ul className="grid gap-5 md:grid-cols-2">
            {certs.map((c) => (
              <li key={c.name + c.issued}>
                <Card>
                  {c.preview && <Image src={c.preview} alt={`${c.name} certificate preview`} width={600} height={420} className="mb-4 h-auto w-full rounded-lg border border-line" />}
                  <h2 className="font-semibold">{c.name}</h2>
                  <p className="text-sm text-muted">{c.issuer} · {c.issued}</p>
                  {c.credentialUrl && <ButtonLink className="mt-4" variant="secondary" href={c.credentialUrl} external>Verify credential</ButtonLink>}
                </Card>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </>
  );
}
