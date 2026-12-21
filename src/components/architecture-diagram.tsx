/** Accessible flow diagram rendered as an ordered list with connectors (no client JS, works in print). */
export function ArchitectureDiagram({ steps }: { steps: { label: string; detail?: string }[] }) {
  return (
    <ol className="flex flex-col gap-2 md:flex-row md:items-stretch md:gap-0" aria-label="Architecture flow">
      {steps.map((s, i) => (
        <li key={s.label + i} className="flex flex-col items-center md:flex-1 md:flex-row">
          <div className="w-full flex-1 rounded-lg border border-line bg-surface-2 p-4 md:h-full">
            <p className="text-xs text-accent">Step {i + 1}</p>
            <p className="font-medium">{s.label}</p>
            {s.detail && <p className="mt-1 text-sm text-muted">{s.detail}</p>}
          </div>
          {i < steps.length - 1 && <span aria-hidden className="py-1 text-accent md:px-2 md:py-0"><span className="md:hidden">↓</span><span className="hidden md:inline">→</span></span>}
        </li>
      ))}
    </ol>
  );
}
