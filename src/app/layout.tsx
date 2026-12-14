import type { Metadata } from "next";
import { Manrope, Noto_Sans_Oriya, Space_Grotesk } from "next/font/google";
import { siteConfig } from "@/config/site";
import { readPublicSiteSettings } from "@/lib/site-settings";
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

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await readPublicSiteSettings();
  return {
    metadataBase: new URL(siteConfig.url),
    title: settings.seoTitle || settings.siteTitle,
    description: settings.seoDescription || settings.siteDescription,
    icons: settings.siteIcon ? { icon: settings.siteIcon } : undefined,
    robots: { index: true, follow: true },
    openGraph: {
      title: settings.ogTitle || settings.seoTitle,
      description: settings.ogDescription || settings.seoDescription,
      siteName: settings.siteName,
      locale: "en_IN",
      type: "website",
      images: settings.ogImage
        ? [{ url: settings.ogImage, alt: settings.ogTitle || settings.siteName }]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: settings.ogTitle || settings.seoTitle,
      description: settings.ogDescription || settings.seoDescription,
      images: settings.ogImage ? [settings.ogImage] : [],
    },
  };
}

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
