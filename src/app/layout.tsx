import type { Metadata, Viewport } from "next";
import { Anek_Devanagari, Doto } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PageScrollbar } from "@/components/PageScrollbar";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { THEME_SCRIPT } from "@/lib/theme";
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "software.bhidu — Backend & System Design, bina boring theory",
    template: "%s | software.bhidu",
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
  themeColor: "#F59E0B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${anek.variable} ${doto.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <PageScrollbar />
      </body>
    </html>
  );
}
