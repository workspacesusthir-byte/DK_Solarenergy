import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { brand } from "@/config/brand";
import { homeContent } from "@/data/home";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/shared/Container/Container";

const brandPalette = [
  { name: "Deep Earth Brown", hex: brand.colors.earthBrown, swatchClass: "bg-brand-brown" },
  { name: "Nature Green", hex: brand.colors.natureGreen, swatchClass: "bg-brand-green" },
  { name: "Charcoal", hex: brand.colors.charcoal, swatchClass: "bg-brand-charcoal" },
  { name: "Clean White", hex: brand.colors.white, swatchClass: "bg-brand-white border border-brand-charcoal/15" },
  { name: "Soft Ivory", hex: brand.colors.softIvory, swatchClass: "bg-brand-ivory border border-brand-charcoal/15" },
];

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      <header className="border-b border-brand-brown/10 bg-brand-white">
        <Container className="flex items-center justify-between gap-8 py-5">
          <Link href="/" className="shrink-0">
            <Image
              src={brand.logo.dark}
              alt={brand.logo.alt}
              width={200}
              height={40}
              priority
              className="h-9 w-auto"
            />
          </Link>

          <Link
            href="/cms"
            className="inline-flex items-center gap-2 rounded-md border border-brand-brown/20 px-4 py-2 text-sm font-medium text-brand-brown transition-colors hover:bg-brand-ivory whitespace-nowrap shrink-0"
          >
            CMS Portal
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Container>
      </header>

      <section className="flex flex-1 items-center py-20 sm:py-28">
        <Container>
          <div className="max-w-3xl space-y-8">
            <p className="text-sm font-medium tracking-wide text-brand-green">
              {siteConfig.name} · Foundation Ready
            </p>

            <h1 className="font-serif text-4xl font-semibold leading-tight text-brand-brown sm:text-5xl lg:text-6xl">
              {homeContent.hero.headline}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-brand-charcoal/80 sm:text-lg">
              {homeContent.hero.supportingText}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/cms"
                className="inline-flex items-center gap-2 rounded-md bg-brand-brown px-6 py-3 text-sm font-medium text-brand-white transition-colors hover:bg-brand-brown/90 whitespace-nowrap shrink-0"
              >
                Open CMS Placeholder
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <span className="text-sm text-brand-charcoal/65">
                Next.js App Router · TypeScript · Tailwind CSS
              </span>
            </div>
          </div>

          <div className="mt-16 border-t border-brand-brown/10 pt-10">
            <p className="mb-5 text-sm font-medium text-brand-charcoal/75">
              Configured Brand Palette
            </p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {brandPalette.map((token) => (
                <div
                  key={token.name}
                  className="rounded-lg border border-brand-brown/10 bg-brand-white p-4"
                >
                  <div className={`h-10 w-full rounded-md ${token.swatchClass}`} />
                  <p className="mt-3 text-sm font-medium text-brand-charcoal">
                    {token.name}
                  </p>
                  <p className="mt-0.5 text-xs tabular-nums text-brand-charcoal/60">
                    {token.hex}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <footer className="border-t border-brand-brown/10 bg-brand-brown py-6 text-brand-ivory">
        <Container className="flex flex-col items-start justify-between gap-4 text-sm sm:flex-row sm:items-center">
          <p className="text-brand-ivory/85">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-brand-ivory/65">{siteConfig.contact.email}</p>
        </Container>
      </footer>
    </main>
  );
}
