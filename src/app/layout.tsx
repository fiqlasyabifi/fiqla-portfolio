import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import {
  Anton,
  Caveat,
  DM_Sans,
  Space_Mono,
} from "next/font/google";

import "./globals.css";
import { SiteShell } from "@/components/site-shell";
import { siteConfig } from "@/lib/site";

const displayFont = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const handwritingFont = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-handwriting",
  display: "swap",
});

const bodyFont = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const monoFont = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fiqlasyabifi.vercel.app"),
  title: {
    default: "Fiqla Syabifi — Software Development & System Integration",
    template: "%s | Fiqla Syabifi",
  },
  description: siteConfig.description,
  applicationName: "Fiqla Syabifi Portfolio",
  keywords: [
    "Fiqla Syabifi",
    "Software Development",
    "System Integration",
    "Information Systems",
    "Portfolio",
    "React",
    "Next.js",
    "Android",
    "AI",
  ],
  openGraph: {
    title: "Fiqla Syabifi — Portfolio",
    description: siteConfig.description,
    type: "website",
    locale: "en_US",
    siteName: "Fiqla Syabifi Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fiqla Syabifi — Portfolio",
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f5ef",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`
        ${displayFont.variable}
        ${handwritingFont.variable}
        ${bodyFont.variable}
        ${monoFont.variable}
      `}
    >
      <body>
        <div className="site-wrap">
          <SiteShell>{children}</SiteShell>
        </div>
      </body>
    </html>
  );
}