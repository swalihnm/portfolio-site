"use client";
import { useState } from "react";

export function ResumeViewer({ resumes }: { resumes: { id: string; label: string; src: string }[] }) {
  const [id, setId] = useState(resumes[0].id);
  const current = resumes.find((r) => r.id === id) ?? resumes[0];
  return (
    <div>
      {resumes.length > 1 && (
        <div role="tablist" aria-label="Resume versions" className="mb-4 flex flex-wrap gap-2">
          {resumes.map((r) => (
            <button key={r.id} role="tab" aria-selected={r.id === id} onClick={() => setId(r.id)} className={`rounded-lg border px-3 py-1.5 text-sm ${r.id === id ? "border-accent text-accent" : "border-line text-muted"}`}>{r.label}</button>
          ))}
        </div>
      )}
      <object data={`${current.src}#view=FitH`} type="application/pdf" className="h-[80vh] w-full rounded-lg border border-line" aria-label={`${current.label} resume preview`}>
        <p className="p-6 text-muted">Your browser cannot preview PDFs here. Use the download button above.</p>
      </object>
    </div>
  );
}
