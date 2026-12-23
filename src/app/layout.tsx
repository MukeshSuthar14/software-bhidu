import type { Metadata } from "next";
import { Anek_Devanagari, Doto } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const anek = Anek_Devanagari({
  subsets: ["latin", "devanagari"],
  axes: ["wdth"],
  variable: "--font-anek",
});

const doto = Doto({
  subsets: ["latin"],
  variable: "--font-doto",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "software.bhidu — Backend made simple",
    template: "%s | software.bhidu",
  },
  description:
    "Backend tips in reels and shorts. Databases, APIs, caching, and system design made simple.",
  openGraph: {
    title: "software.bhidu — Backend made simple",
    description:
      "Backend tips in reels and shorts. Databases, APIs, caching, and system design made simple.",
    url: siteUrl,
    siteName: "software.bhidu",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "software.bhidu — Backend made simple",
    description: "Backend tips in reels and shorts.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${anek.variable} ${doto.variable}`}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
