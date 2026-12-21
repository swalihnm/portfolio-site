/** Canonical production URL — the single source for canonical links, sitemap, OG tags and the QR code. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");

/** True only for a stable public URL (not localhost, not a Vercel preview/deployment URL). */
export function isProductionUrl(url: string): boolean {
  try {
    const { hostname, protocol } = new URL(url);
    if (protocol !== "https:") return false;
    if (hostname === "localhost" || hostname.endsWith(".local") || /^[\d.]+$/.test(hostname)) return false;
    // Permanent project alias (name.vercel.app) is fine; per-deployment/preview URLs are not.
    if (hostname.endsWith(".vercel.app") && /(-git-|-[a-z0-9]{9}-)/.test(hostname)) return false;
    if (hostname === "www.example.com" || hostname === "example.com") return false;
    return true;
  } catch {
    return false;
  }
}

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/certifications", label: "Certifications" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
] as const;

export const absoluteUrl = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
