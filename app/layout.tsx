import type { Metadata } from "next";
import { Geist_Mono, Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ClientEffects from "@/components/ui/ClientEffects";
import PageIntro from "@/components/ui/PageIntro";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const display = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Erna Berbić — Frontend Developer",
  description:
    "Portfolio of Erna Berbić, a frontend developer building interactive web experiences with React, TypeScript, and careful motion.",
  keywords: [
    "Erna Berbić",
    "Frontend Developer",
    "Software Engineer",
    "React",
    "Next.js",
    "TypeScript",
    "Web Developer",
  ],
  authors: [{ name: "Erna Berbić" }],
  creator: "Erna Berbić",
  metadataBase: new URL("https://erna-berbic.vercel.app"),
  openGraph: {
    title: "Erna Berbić | Software Engineer",
    description:
      "Software engineer and full-stack developer building scalable applications and meaningful digital experiences.",
    url: "https://erna-berbic.vercel.app",
    siteName: "Erna Berbić Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Erna Berbić – Software Engineer and Full-Stack Developer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Erna Berbić | Software Engineer",
    description:
      "Software engineer and full-stack developer building scalable applications and meaningful digital experiences.",
    images: ["/og-image.png"],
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
    <html lang="en">
      <body
        className={`${inter.variable} ${inter.className} ${display.variable} ${geistMono.variable} antialiased`}
      >
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <PageIntro />
        <ClientEffects />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
