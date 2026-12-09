import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.SITE_URL ||
  process.env.VERCEL_PROJECT_PRODUCTION_URL ||
  process.env.VERCEL_URL ||
  process.env.URL ||
  process.env.CF_PAGES_URL ||
  "http://localhost:3000";

const siteUrl = rawSiteUrl.startsWith("http")
  ? rawSiteUrl
  : `https://${rawSiteUrl}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Yash Goyal — CS'27 @ DTU",
  description: "Portfolio of Yash Goyal — CS student at Delhi Technological University, developer, and researcher at the intersection of neurology and deep learning.",
  keywords: ["Yash Goyal", "DTU", "portfolio", "CS student", "web developer", "deep learning"],
  authors: [{ name: "Yash Goyal" }],
  icons: {
    icon: "/me.ico",
    shortcut: "/me.ico",
  },
  openGraph: {
    title: "Yash Goyal — CS'27 @ DTU",
    description: "Portfolio of Yash Goyal — developer and researcher.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yash Goyal — CS'27 @ DTU",
    description: "Portfolio of Yash Goyal — developer and researcher.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ background: '#111a12', color: '#e8e4d8' }}>
        {children}
      </body>
    </html>
  );
}
