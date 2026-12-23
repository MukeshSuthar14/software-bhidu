import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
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
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "software.bhidu" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "software.bhidu — Backend made simple",
    description: "Backend tips in reels and shorts.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="flex min-h-screen flex-col bg-[#0B0B0B] text-zinc-100 antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
