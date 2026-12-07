import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { brand } from "@/config/brand";
import { Container } from "@/components/shared/Container/Container";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "CMS Portal | DK Solar & Energy",
  description: "Content management workspace placeholder for DK Solar & Energy.",
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "CMS Portal | DK Solar & Energy",
    description: "Content management workspace placeholder for DK Solar & Energy.",
    siteName: siteConfig.name,
    type: "website",
  },
};

export default function CmsPlaceholderPage() {
  return (
    <main className="flex min-h-screen flex-col justify-center bg-brand-ivory py-16">
      <Container className="max-w-xl">
        <div className="rounded-xl border border-brand-brown/12 bg-brand-white p-8 sm:p-10">
          <Image
            src={brand.logo.dark}
            alt={brand.logo.alt}
            width={180}
            height={36}
            className="h-8 w-auto"
          />

          <h1 className="mt-8 font-serif text-3xl font-semibold text-brand-brown">
            DK Solar &amp; Energy CMS
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-brand-charcoal/75 sm:text-base">
            This administrative workspace is reserved for managing website sections,
            solutions, project showcases, and site metadata. Full CMS functionality
            will be developed in a subsequent phase.
          </p>

          <div className="mt-8 border-t border-brand-brown/10 pt-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-md bg-brand-green px-5 py-2.5 text-sm font-medium text-brand-white transition-colors hover:bg-brand-green/90 whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Return to Website
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
}
