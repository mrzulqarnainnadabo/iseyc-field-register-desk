import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./brand-overrides.css";
import "./reflection.css";
import "./follow-up.css";
import { GTG, getPublicSiteUrl } from "@/lib/gtg-config";

const siteUrl = getPublicSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "The Reflection Room · From Girlhood to Greatness", template: "%s · From Girlhood to Greatness" },
  description: "Her experience. Her growth. Her voice. Revisit the memories and reflect on From Girlhood to Greatness — Second Edition.",
  applicationName: GTG.title,
  authors: [{ name: GTG.organiser }],
  creator: GTG.organiser,
  publisher: GTG.organiser,
  icons: { icon: "/brand/empower-with-hafsat.jpg" },
  robots: process.env.VERCEL_ENV === "production" ? { index: true, follow: true } : { index: false, follow: false },
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_NG", url: siteUrl, siteName: "The Reflection Room", title: "The Reflection Room · From Girlhood to Greatness", description: "Her experience. Her growth. Her voice." },
  twitter: { card: "summary", title: "The Reflection Room · From Girlhood to Greatness", description: "Her experience. Her growth. Her voice." },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, maximumScale: 5, themeColor: "#FFF9F7" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-NG"><body>{children}</body></html>;
}
