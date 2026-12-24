import type { Metadata } from "next";
import { Anek_Devanagari, JetBrains_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { THEME_SCRIPT } from "@/lib/theme";
import "./globals.css";

const anek = Anek_Devanagari({
  subsets: ["latin", "devanagari"],
  axes: ["wdth"],
  variable: "--font-anek",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "software.bhidu — Backend & System Design, bina boring theory",
    template: "%s | software.bhidu",
  },
  description:
    "Desi backend engineering, system design, protocols, and AI engineering explained in Hinglish reels and shorts — bina boring theory.",
  openGraph: {
    title: "software.bhidu — Backend & System Design, bina boring theory",
    description:
      "Desi backend engineering, system design, protocols, and AI engineering explained in Hinglish reels and shorts — bina boring theory.",
    url: siteUrl,
    siteName: "software.bhidu",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "software.bhidu — Backend & System Design, bina boring theory",
    description:
      "Desi backend engineering, system design, and protocols in Hinglish reels and shorts.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anek.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
