import type { Metadata, Viewport } from "next";
import { Anek_Devanagari, Doto } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PageScrollbar } from "@/components/PageScrollbar";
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

export const viewport: Viewport = {
  themeColor: "#F59E0B",
};

// Runs before first paint so the page never flashes the wrong theme.
const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.dataset.theme=t})()`;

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
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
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
