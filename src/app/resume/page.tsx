import type { Metadata } from "next";
import { Download } from "lucide-react";
import { getResumes } from "@/lib/content";
import { ButtonLink, Container, Empty, PageHeader } from "@/components/ui";
import { ResumeViewer } from "@/components/resume-viewer";

export const metadata: Metadata = { title: "Resume", description: "View and download role-specific resumes.", alternates: { canonical: "/resume" } };

export default function Resume() {
  const resumes = getResumes();
  return (
    <>
      <PageHeader title="Resume" intro="Choose the version closest to the role you are hiring for." />
      <Container className="py-10">
        {resumes.length === 0 ? (
          <Empty>
            <p>No resume has been published yet.</p>
            <div className="mt-4"><ButtonLink href="/contact" variant="secondary">Request a resume</ButtonLink></div>
          </Empty>
        ) : (
          <>
            <ul className="mb-6 flex flex-wrap gap-3">
              {resumes.map((r) => <li key={r.id}><ButtonLink href={`/resumes/${r.file}`} download variant="secondary"><Download size={16} aria-hidden />{r.label} (PDF)</ButtonLink></li>)}
            </ul>
            <ResumeViewer resumes={resumes.map((r) => ({ id: r.id, label: r.label, src: `/resumes/${r.file}` }))} />
          </>
        )}
      </Container>
    </>
  );
}
