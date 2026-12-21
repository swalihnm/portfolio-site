import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { getProfile } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const profile = getProfile();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${profile.name} — ${profile.positioning.join(" | ")}`, template: `%s | ${profile.name}` },
  description: profile.intro,
  alternates: { canonical: "/" },
  authors: [{ name: profile.name }],
  openGraph: { type: "profile", siteName: profile.name, title: profile.name, description: profile.headline, url: SITE_URL, locale: "en_AE" },
  twitter: { card: "summary_large_image", title: profile.name, description: profile.headline },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#0a0f1c" }, { media: "(prefers-color-scheme: light)", color: "#f7f8fb" }] };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <Header name={profile.name} />
          <main id="main">{children}</main>
          <Footer profile={profile} />
        </ThemeProvider>
      </body>
    </html>
  );
}
