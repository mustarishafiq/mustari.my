import type { Metadata, Viewport } from "next";
import { person, site } from "@/content/site";
import "./globals.css";

const title = `${person.name}, ${person.positioning} | mustari.my`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: person.description,
  alternates: { canonical: "/" },
  robots: site.launched ? undefined : { index: false, follow: false },
  openGraph: { type: "website", url: "/", siteName: "mustari.my", title, description: person.description, locale: "en_MY" },
  twitter: { card: "summary_large_image", title, description: person.description },
};

export const viewport: Viewport = { themeColor: "#0a1a35" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
