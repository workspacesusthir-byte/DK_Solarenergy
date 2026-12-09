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
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/hero/hero-solar-estate.jpg",
        alt: "Solar panels on a suburban rooftop with tree-lined homes in the distance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/images/hero/hero-solar-estate.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${notoSansOriya.variable}`}
    >
      <body className="min-h-screen bg-offwhite font-sans text-charcoal antialiased selection:bg-solar-yellow/35 selection:text-forest">
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              "<style>.motion-reveal,.motion-image-reveal,.motion-image-reveal-content,.motion-gallery-card,.motion-testimonial{clip-path:none!important;opacity:1!important;transform:none!important}</style>",
          }}
        />
        {children}
      </body>
    </html>
  );
}
