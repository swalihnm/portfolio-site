"use client";
import { Container } from "@/components/ui";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <Container className="py-24 text-center">
      <h1 className="text-3xl font-semibold">Something went wrong</h1>
      <p className="mt-3 text-muted">An unexpected error occurred while loading this page.</p>
      <button onClick={reset} className="mt-6 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-accent-fg">Try again</button>
    </Container>
  );
}
