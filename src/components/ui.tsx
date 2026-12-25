import Link from "next/link";
import clsx from "clsx";
import type { ComponentProps, ReactNode } from "react";

export function Container({ className, ...p }: ComponentProps<"div">) {
  return <div className={clsx("mx-auto w-full max-w-6xl px-5 sm:px-8", className)} {...p} />;
}

export function Section({ title, eyebrow, action, children, id, className }: { title: string; eyebrow?: string; action?: ReactNode; children: ReactNode; id?: string; className?: string }) {
  return (
    <section id={id} className={clsx("py-12 sm:py-16", className)} aria-labelledby={id ? `${id}-h` : undefined}>
      <Container>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            {eyebrow && <p className="mb-2 text-sm font-medium uppercase tracking-wider text-accent">{eyebrow}</p>}
            <h2 id={id ? `${id}-h` : undefined} className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
          </div>
          {action}
        </div>
        {children}
      </Container>
    </section>
  );
}

export function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="border-b border-line bg-surface-2/40 py-12 sm:py-16">
      <Container>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        {intro && <p className="mt-3 max-w-2xl text-lg text-muted">{intro}</p>}
      </Container>
    </header>
  );
}

export function Badge({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "accent" }) {
  return (
    <span className={clsx("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium", tone === "accent" ? "border-accent/40 text-accent" : "border-line bg-surface-2 text-muted")}>
      {children}
    </span>
  );
}

const btn = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors";
const variants = {
  primary: "bg-accent text-accent-fg hover:opacity-90",
  secondary: "border border-line bg-surface hover:bg-surface-2",
} as const;

export function ButtonLink({ href, variant = "primary", external, children, className, ...rest }: { href: string; variant?: keyof typeof variants; external?: boolean; children: ReactNode; className?: string } & Omit<ComponentProps<"a">, "href">) {
  const cls = clsx(btn, variants[variant], className);
  if (external) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>{children}</a>;
  if (href.startsWith("mailto:") || href.startsWith("tel:") || href.endsWith(".pdf")) return <a href={href} className={cls} {...rest}>{children}</a>;
  return <Link href={href} className={cls} {...rest}>{children}</Link>;
}

export function Card({ className, ...p }: ComponentProps<"div">) {
  return <div className={clsx("rounded-xl border border-line bg-surface p-5", className)} {...p} />;
}

export function Empty({ children }: { children: ReactNode }) {
  return <div className="rounded-xl border border-dashed border-line p-8 text-center text-muted">{children}</div>;
}
