export function JsonLd({ data }: { data: object }) {
  // Content is first-party JSON; "<" escaped to prevent script-tag breakout.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
