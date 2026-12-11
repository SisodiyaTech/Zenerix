import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import ClientShell from "@/components/ClientShell";
import StructuredData from "@/components/StructuredData";
import { SITE_CONFIG } from "@/lib/siteConfig";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif-garamond",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#070A09",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "Zenerix | Web Development & Digital Solutions",
    template: "%s",
  },
  description:
    "Zenerix provides website development, video editing, branding, digital marketing and AI automation solutions for businesses.",
  keywords: [
    "Zenerix",
    "Web Development",
    "Digital Solutions Agency",
    "E-commerce Development",
    "Web Application Development",
    "Video Production and Editing",
    "Creative Branding",
    "Digital Marketing",
    "AI Automation",
    "AI UGC Ads",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.siteUrl }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.name,
    title: "Zenerix | Web Development & Digital Solutions",
    description:
      "Zenerix provides website development, video editing, branding, digital marketing and AI automation solutions for businesses.",
    images: [
      {
        url: "/brand/hero-poster.png",
        width: 1200,
        height: 630,
        alt: "Zenerix digital agency — Technology. Creativity. Possibilities.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zenerix | Web Development & Digital Solutions",
    description:
      "Zenerix provides website development, video editing, branding, digital marketing and AI automation solutions for businesses.",
    images: ["/brand/hero-poster.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/brand/logo-mark.png", type: "image/png" },
    ],
    apple: [{ url: "/brand/logo-mark.png" }],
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
      className={`${cormorantGaramond.variable} ${inter.variable} dark`}
    >
      <body className="font-sans antialiased bg-[#070A09] text-[#E6FBF6] overflow-x-clip selection:bg-[#06D6A0]/30 selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-[#06D6A0] focus:text-[#070A09] focus:rounded-full focus:text-xs focus:font-medium"
        >
          Skip to main content
        </a>
        <StructuredData />
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
