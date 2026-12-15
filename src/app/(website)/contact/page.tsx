import Link from "next/link";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ContactCtaSection } from "@/components/home/ContactCTA/ContactCtaSection";
import { Container } from "@/components/shared/Container/Container";
import { homeContent } from "@/data/home";
import { createPageMetadata } from "@/lib/metadata";
import { readPublicSiteSettings } from "@/lib/site-settings";

export async function generateMetadata() {
  return createPageMetadata({
    title: "Contact DK Solar | Solar Consultation in Odisha",
    description:
      "Discuss rooftop solar for your Odisha home, business, or facility. Email DK Solar or prepare an enquiry through the simple contact form.",
    path: "/contact",
    image: homeContent.cta.backgroundImage.src,
    imageAlt: homeContent.cta.backgroundImage.alt,
  });
}

export default async function ContactPage() {
  const { cta } = homeContent;
  const settings = await readPublicSiteSettings();

  return (
    <>
      <section className="site-page-hero relative overflow-hidden bg-offwhite">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 right-[-8rem] h-[22rem] w-[22rem] rounded-full bg-solar-yellow/20 blur-[100px] sm:h-[30rem] sm:w-[30rem] sm:blur-[120px]"
        />
        <Container>
          <div className="relative z-10 grid items-end gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-forest uppercase sm:text-xs">
                Contact DK Solar &amp; Energy · Odisha
              </p>
              <h1 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-[1.05] tracking-tight text-charcoal sm:mt-5 sm:text-5xl lg:text-6xl">
                Let’s talk solar for{" "}
                <span className="text-forest-mid">your property.</span>
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:mt-6 sm:text-lg">
                Tell us whether you’re planning residential, commercial, or
                industrial solar. Start with your site, electricity use, and
                questions.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4 sm:mt-9 sm:gap-5">
                <Link
                  href="#quote"
                  className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-mid active:scale-[0.98] sm:w-auto"
                >
                  <span>Prepare an enquiry</span>
                  <ArrowDown
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
              <p lang="or" className="odia-text mt-5 text-sm text-forest sm:mt-6">
                ଆସନ୍ତୁ, ସୌର ଶକ୍ତି ଆପଣାନ୍ତୁ।
              </p>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="rounded-2xl bg-forest-deep p-6 text-white sm:rounded-3xl sm:p-8">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-solar-lime uppercase sm:text-xs">
                  Prefer email?
                </p>
                <p className="mt-2.5 font-display text-lg font-semibold sm:mt-3 sm:text-xl">
                  Write to DK Solar directly.
                </p>
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="group mt-4 inline-flex min-h-11 items-center gap-2 break-all text-sm font-semibold text-solar-yellow transition-colors hover:text-white sm:mt-5"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{settings.contactEmail}</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <ContactCtaSection content={cta} source="contact" contactEmail={settings.contactEmail} />
    </>
  );
}
