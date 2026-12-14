import { Header } from "@/components/shared/Header/Header";
import { Footer } from "@/components/shared/Footer/Footer";
import { WebsiteScrollMotion } from "@/components/animations/WebsiteScrollMotion";
import { ChatAssistant } from "@/components/shared/ChatAssistant/ChatAssistant";
import { brand } from "@/config/brand";
import { siteConfig } from "@/config/site";

const organizationJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  logo: new URL(brand.logo.dark, siteConfig.url).toString(),
  email: siteConfig.contact.email,
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Odisha, India",
  },
  description: siteConfig.description,
}).replace(/</g, "\\u003c");

export default function WebsiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: organizationJsonLd }}
      />
      <Header />
      <main className="flex-1">
        <WebsiteScrollMotion>{children}</WebsiteScrollMotion>
      </main>
      <Footer />
      <ChatAssistant />
    </div>
  );
}
