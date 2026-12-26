import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import JsonLd from "@/components/JsonLd";
import { getRootJsonLdGraph } from "@/lib/schema-org";
import { SITE_URL } from "@/lib/site-config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const seoKeywords = [
  "IT Support Winterthur",
  "Karriereberatung Winterthur",
  "Bewerbungsservice Winterthur",
  "Lehrstellenbegleitung Winterthur",
  "IT Hilfe Winterthur",
  "Informatik Support Winterthur",
  "Bewerbungscoaching Winterthur",
  "Lehrstelle Schweiz",
  "Bewerbungsunterlagen Schweiz",
  "IT Beratung Winterthur",
  "Karrierecoaching Schweiz",
  "Laufbahnberatung Winterthur",
  "PC Hilfe Winterthur",
  "Digitale Kompetenz Winterthur",
  "IT Support KMU Winterthur",
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Karvio | IT Support & Karriereberatung Winterthur",
  description:
    "Persönliche IT-Hilfe, Karriereberatung und Bewerbungsservice in Winterthur. Karvio begleitet Sie vom Erstgespräch bis zum Ziel.",
  keywords: seoKeywords,
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    // "./" resolves to the current page, so every page points to itself
    canonical: "./",
  },
  openGraph: {
    title: "Karvio | IT Support & Karriereberatung Winterthur",
    description:
      "Persönliche IT-Hilfe, Karriereberatung und Bewerbungsservice in Winterthur. Karvio begleitet Sie vom Erstgespräch bis zum Ziel.",
    url: "./",
    type: "website",
    locale: "de_CH",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-YL51RXTY6P"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-YL51RXTY6P');
          `}
        </Script>
        <JsonLd data={getRootJsonLdGraph()} />
        {children}
      </body>
    </html>
  );
}
