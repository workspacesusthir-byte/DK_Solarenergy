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
      "Discuss rooftop solar for your Odisha home, business, or facility across TPCODL, TPNODL, TPSODL, and TPWODL. Email DK Solar or prepare an enquiry.",
    path: "/contact",
    image: "/images/home/odisha-consultation-solar.jpg",
    imageAlt: "Golden-hour rooftop solar array in Odisha",
  });
}

const DISCOM_COVERAGE = [
  { code: "TPCODL", area: "Central Odisha" },
  { code: "TPNODL", area: "North Odisha" },
  { code: "TPSODL", area: "South Odisha" },
  { code: "TPWODL", area: "West Odisha" },
];

export default async function ContactPage() {
  const settings = await readPublicSiteSettings();
  const contactCtaContent = {
    ...homeContent.cta,
    backgroundImage: {
      src: "/images/home/odisha-consultation-solar.jpg",
      alt: "Golden-hour rooftop solar array in Odisha",
    },
  };

  return (
    <>
      {/* Light Section 1 — Crisp Contact Hero */}
      <section className="site-page-hero relative overflow-hidden bg-offwhite text-charcoal">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 right-[-8rem] h-[22rem] w-[22rem] rounded-full bg-solar-yellow/20 blur-[100px] sm:h-[30rem] sm:w-[30rem] sm:blur-[120px]"
        />
        <Container>
          <div className="relative z-10 grid items-end gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-7">
              <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] text-forest uppercase sm:text-xs">
                <span className="h-px w-5 bg-solar-yellow sm:w-7" aria-hidden="true" />
                <span>Contact DK Solar &amp; Energy · Odisha</span>
              </div>

              <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.15rem,4.7vw,4.1rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-charcoal sm:mt-5">
                Let’s talk solar for{" "}
                <span className="text-forest-mid">your property.</span>
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:mt-5 sm:text-base lg:text-lg">
                Tell us whether you’re planning residential PM Surya Ghar,
                commercial, or industrial rooftop solar. Start with your roof,
                monthly bill, and district — no obligation.
              </p>

              <div className="mt-7 flex flex-col items-stretch gap-3.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                <Link
                  href="#quote"
                  className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-forest-mid active:scale-[0.98] sm:w-auto"
                >
                  <span>Prepare an enquiry</span>
                  <ArrowDown
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/government-schemes"
                  className="group inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-forest-mid sm:justify-start"
                >
                  <span>Check PM Surya Ghar tiers</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <p lang="or" className="odia-text mt-5 text-sm text-forest sm:mt-6">
                ଆସନ୍ତୁ, ସୌର ଶକ୍ତି ଆପଣାନ୍ତୁ।
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="rounded-[1.5rem] bg-forest-deep p-6 text-white sm:rounded-[2rem] sm:p-8">
                <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.18em] text-solar-lime uppercase sm:text-xs">
                  <span className="h-px w-4 bg-solar-yellow" aria-hidden="true" />
                  <span>Direct Desk · Odisha</span>
                </div>
                <p className="mt-3 font-display text-xl font-semibold sm:text-2xl">
                  Write to DK Solar directly.
                </p>
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="group mt-4 inline-flex min-h-11 items-center gap-2 break-all text-sm font-semibold text-solar-yellow transition-colors hover:text-white sm:mt-5"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{settings.contactEmail}</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-white/12 pt-5">
                  {DISCOM_COVERAGE.map((item) => (
                    <div key={item.code}>
                      <dt className="font-display text-xs font-semibold text-white">
                        {item.code}
                      </dt>
                      <dd className="text-[11px] text-white/60">{item.area}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Enquiry Form Card */}
      <ContactCtaSection
        content={contactCtaContent}
        source="contact"
        contactEmail={settings.contactEmail}
      />
    </>
  );
}
