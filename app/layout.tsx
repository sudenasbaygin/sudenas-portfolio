import React from "react";
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import { siteUrl } from "@/data/siteConfig";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
  preload: true,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  themeColor: "#1a102e",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sudenas Baygın | Computer Engineering Student & Software Developer",
    template: "%s | Sudenas Baygın",
  },
  description:
    "3rd-year Computer Engineering student at Sivas Cumhuriyet University focused on full-stack web development, backend systems, image analysis, dataset preparation, and intelligent systems.",
  keywords: [
    "Sudenas Baygın",
    "Computer Engineering",
    "Sivas Cumhuriyet University",
    "Software Developer",
    "Full-Stack Developer",
    "Next.js",
    "FastAPI",
    "React",
    "Image Analysis",
    "Data Preprocessing",
    "Portfolio",
  ],
  authors: [{ name: "Sudenas Baygın", url: siteUrl }],
  creator: "Sudenas Baygın",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Sudenas Baygın Portfolio",
    title: "Sudenas Baygın | Computer Engineering Student & Software Developer",
    description:
      "Full-stack web development, backend systems, image analysis, research, and IoT projects by Sudenas Baygın.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sudenas Baygın | Computer Engineering Student & Software Developer",
    description:
      "Full-stack web development, backend systems, image analysis, research, and IoT projects by Sudenas Baygın.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="relative min-h-screen font-sans antialiased">
        {/* NAVBAR */}
        <Navbar />

        {/*
          IMPORTANT:
          Burada ekstra background YOK.
          Body'nin atmosferi bütün site boyunca devam ediyor.
        */}
        <div className="relative z-10 min-h-screen">
          <main id="main-content" className="w-full">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
