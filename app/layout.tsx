import type { Metadata, Viewport } from "next";
import { person, site } from "@/content/site";
import "./globals.css";

const shareTitle = `${person.name}, ${person.positioning}`;
const title = `${shareTitle} | mustari.my`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: person.description,
  applicationName: "mustari.my",
  authors: [{ name: person.name, url: site.url }],
  creator: person.name,
  formatDetection: { telephone: false, address: false, email: false },
  alternates: { canonical: "/" },
  robots: site.launched ? { index: true, follow: true, googleBot: { "max-image-preview": "large" } } : { index: false, follow: false },
  openGraph: { type: "website", url: "/", siteName: "mustari.my", title: shareTitle, description: person.shareDescription, locale: "en_MY" },
  twitter: { card: "summary_large_image", title: shareTitle, description: person.shareDescription },
};

export const viewport: Viewport = { themeColor: "#0a1a35" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
