import { Header } from "@/components/shared/Header/Header";
import { Footer } from "@/components/shared/Footer/Footer";
import { WebsiteScrollMotion } from "@/components/animations/WebsiteScrollMotion";
import { ChatAssistant } from "@/components/shared/ChatAssistant/ChatAssistant";
import { readPublicSiteSettings } from "@/lib/site-settings";

export default async function WebsiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await readPublicSiteSettings();
  const organizationJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.siteName,
    url: "https://dksolarenergy.in",
    logo: new URL("/images/brand/dk-logo.svg", "https://dksolarenergy.in").toString(),
    email: settings.contactEmail,
    telephone: settings.contactPhone || undefined,
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Odisha, India",
    },
    description: settings.siteDescription,
  }).replace(/</g, "\\u003c");
  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: organizationJsonLd }}
      />
      <Header settings={settings} />
      <main className="flex-1">
        <WebsiteScrollMotion>{children}</WebsiteScrollMotion>
      </main>
      <Footer settings={settings} />
      <ChatAssistant />
    </div>
  );
}
