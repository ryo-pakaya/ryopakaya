import { ThemeProvider } from "@/components/providers/theme-provider";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { StructuredData } from "@/components/seo/structured-data";

import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteTitle = "Ryo Pakaya — Software Engineer & Content Creator";
const siteDescription =
  "The personal portfolio of Ryo Pakaya, a software engineer and content creator exploring technology, creativity, and digital experiences.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ryopakaya.com"),
  applicationName: "Ryo Pakaya",
  title: {
    default: siteTitle,
    template: "%s | Ryo Pakaya",
  },
  description: siteDescription,
  authors: [{ name: "Ryo Pakaya", url: "https://ryopakaya.com" }],
  creator: "Ryo Pakaya",
  publisher: "Ryo Pakaya",
  keywords: [
    "Ryo Pakaya",
    "Software Engineer",
    "Content Creator",
    "Personal Portfolio",
    "Technology",
    "Creativity",
    "Digital Experiences",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "Ryo Pakaya",
    locale: "en_US",
    url: "/",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Ryo Pakaya — Software Engineer and Content Creator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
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
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${geistSans.variable} ${geistMono.variable}`}
    >
      <body>
        <ThemeProvider>
          <StructuredData />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
