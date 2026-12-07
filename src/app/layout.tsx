import type { Metadata } from "next";
import { Manrope, Noto_Sans_Oriya, Space_Grotesk } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const notoSansOriya = Noto_Sans_Oriya({
  subsets: ["oriya"],
  variable: "--font-noto-sans-oriya",
  display: "swap",
});

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    type: "website",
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
      className={`${spaceGrotesk.variable} ${manrope.variable} ${notoSansOriya.variable}`}
    >
      <body className="min-h-screen bg-offwhite font-sans text-charcoal antialiased selection:bg-solar-yellow/35 selection:text-forest">
        {children}
      </body>
    </html>
  );
}
