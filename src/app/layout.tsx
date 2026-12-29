import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import { Suspense } from "react";
import { BhiduBuddy } from "@/components/bhidu/BhiduBuddy";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PageScrollbar } from "@/components/PageScrollbar";
import { CityBackdrop } from "@/components/sky/CityBackdrop";
import { CityMap, HOME_ROUTE } from "@/components/sky/CityMap";
import { SkyClock } from "@/components/sky/SkyClock";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { SKY_SCRIPT } from "@/lib/sky";
import "./globals.css";
import "./bhidu.css";

const outfit = Outfit({
  subsets: ["latin", "latin-ext"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Software Bhidu — Backend & System Design, bina boring theory",
    template: "%s | Software Bhidu",
  },
  description:
    "Desi backend engineering, system design, protocols, and AI engineering explained in Hinglish reels and shorts — bina boring theory.",
  alternates: { canonical: "./" },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  openGraph: {
    url: "./",
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  themeColor: "#17131F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={outfit.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: SKY_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <SkyClock />
        <Suspense fallback={<div className="city-backdrop" />}>
          <CityBackdrop>
            <CityMap route={HOME_ROUTE} hasCar />
          </CityBackdrop>
        </Suspense>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Suspense>
          <BhiduBuddy />
        </Suspense>
        <PageScrollbar />
      </body>
    </html>
  );
}
