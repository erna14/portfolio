import type { Metadata } from "next";
import { Geist_Mono, Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import { Header, Footer } from "@/components/layout";
import { ClickSpark, CustomCursor, PageIntro } from "@/components/ui";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const display = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
  metadataBase: new URL("https://ernaberbic.com"),
  openGraph: {
    title: "Erna Berbić | Frontend Developer",
    description:
      "Frontend developer focused on interactive interfaces, React, and modern web experiences.",
    url: "https://ernaberbic.com",
    siteName: "Erna Berbić Portfolio",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Erna Berbić – Frontend Developer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Erna Berbić | Frontend Developer",
    description:
      "Frontend developer building modern, interactive web applications with React and TypeScript.",
    images: ["/og.png"],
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
        <CustomCursor />
        <ClickSpark sparkCount={6}>
          <Header />
          {children}
          <Footer />
        </ClickSpark>
      </body>
    </html>
  );
}
