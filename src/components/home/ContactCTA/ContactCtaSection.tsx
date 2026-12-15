"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, CheckCircle2, Mail } from "lucide-react";
import type { CtaContent } from "@/types/content";
import type { InquirySource } from "@/types/inquiry";
import { Container } from "@/components/shared/Container/Container";
import { Reveal } from "@/components/animations/Reveal";

interface ContactCtaSectionProps {
  content: CtaContent;
  source: InquirySource;
  contactEmail: string;
}

interface QuoteFormState {
  fullName: string;
  email: string;
  phone: string;
  propertyType: string;
  monthlyBill: string;
}

const VALID_SERVICES = [
  "Residential Solar Installation",
  "Commercial Solar Solutions",
  "Industrial Solar Systems",
  "Solar Maintenance and Support",
];

const INITIAL_FORM_STATE: QuoteFormState = {
  fullName: "",
  email: "",
  phone: "",
  propertyType: "Residential Solar Installation",
  monthlyBill: "",
};

export function ContactCtaSection({
  content,
  source,
  contactEmail,
}: ContactCtaSectionProps) {
  const [formState, setFormState] =
    useState<QuoteFormState>(INITIAL_FORM_STATE);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const syncServiceFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const requestedService = params.get("service");
      if (requestedService && VALID_SERVICES.includes(requestedService)) {
        setFormState((prev) => ({ ...prev, propertyType: requestedService }));
      }
    };

    syncServiceFromUrl();
    window.addEventListener("popstate", syncServiceFromUrl);
    window.addEventListener("hashchange", syncServiceFromUrl);
    return () => {
      window.removeEventListener("popstate", syncServiceFromUrl);
      window.removeEventListener("hashchange", syncServiceFromUrl);
    };
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    const trimmedName = formState.fullName.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedPhone = formState.phone.trim();

    if (trimmedName.length < 2) {
      setErrorMessage("Please enter your full name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (trimmedPhone.length > 0 && trimmedPhone.replace(/\D/g, "").length < 7) {
      setErrorMessage("Please enter a valid phone number or leave it blank.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formState,
          fullName: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          source,
        }),
      });
      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        setErrorMessage(
          result.error ??
            "We couldn't save your enquiry. Please try again or email us."
        );
        return;
      }

      setSubmitted(true);
    } catch (error) {
      console.error("Could not submit solar enquiry.", error);
      setErrorMessage(
        "We couldn't reach the server. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const isHome = source === "home";

  return (
    <section
      id="quote"
      className={
        isHome
          ? "relative isolate scroll-mt-20 overflow-hidden border-b border-white/10 bg-forest-deep py-14 text-white sm:scroll-mt-24 sm:py-20 lg:py-24"
          : "scroll-mt-20 bg-offwhite py-12 sm:scroll-mt-24 sm:py-16 lg:py-20"
      }
    >
      {isHome ? (
        <>
          <Image
            src={content.backgroundImage.src}
            alt={content.backgroundImage.alt}
            fill
            sizes="100vw"
            className="object-cover object-center opacity-35"
            data-home-gsap-parallax
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-forest-deep/90 via-forest-deep/85 to-forest-deep/95 lg:bg-gradient-to-r lg:from-forest-deep/95 lg:via-forest-deep/88 lg:to-forest-deep/75"
          />
        </>
      ) : null}

      <Container className="relative z-10">
        <div
          className={
            isHome
              ? "relative"
              : "relative overflow-hidden rounded-2xl bg-forest-deep text-white sm:rounded-3xl"
          }
        >
          {!isHome ? (
            <>
              <Image
                src={content.backgroundImage.src}
                alt={content.backgroundImage.alt}
                fill
                sizes="100vw"
                className="object-cover object-center opacity-35"
                data-home-gsap-parallax
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-charcoal/92 via-forest-deep/90 to-forest-deep/82 lg:bg-gradient-to-r lg:from-charcoal/95 lg:via-forest-deep/90 lg:to-forest-deep/75"
              />
            </>
          ) : null}

          <div
            className={
              isHome
                ? "relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
                : "relative z-10 grid items-center gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10"
            }
          >
            <Reveal className="lg:col-span-6">
              <p className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.18em] text-solar-lime uppercase sm:text-xs">
                <span
                  aria-hidden="true"
                  className="h-px w-5 bg-solar-yellow sm:w-7"
                />
                {content.eyebrow}
              </p>
              <h2 className="mt-3.5 font-display text-3xl font-semibold leading-[1.06] tracking-[-0.035em] text-white sm:mt-4 sm:text-4xl lg:text-[3.25rem]">
                {content.headline}
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/80 sm:mt-5 sm:text-base lg:text-lg">
                {content.description}
              </p>

              <ul className="mt-6 space-y-2.5 sm:mt-8 sm:space-y-3">
                {content.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-white/90"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-solar-yellow"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-6 border-t border-white/15 pt-6 text-sm text-white/85 sm:mt-10 sm:pt-8">
                {contactEmail ? (
                  <a
                    href={`mailto:${contactEmail}`}
                    className="inline-flex min-h-11 items-center gap-2 break-all transition-colors hover:text-solar-yellow sm:min-h-0"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-solar-yellow"
                      aria-hidden="true"
                    />
                    <span>{contactEmail}</span>
                  </a>
                ) : null}
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="rounded-2xl border border-white/15 bg-white p-5 text-charcoal shadow-2xl sm:p-8 lg:p-9">
                {submitted ? (
                  <div className="py-6" role="status" aria-live="polite">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-solar-lime">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-semibold text-charcoal">
                      Enquiry received
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      Your details have been securely saved. The DK Solar team
                      will follow up using the contact information you provided.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setFormState(INITIAL_FORM_STATE);
                        setSubmitted(false);
                        setErrorMessage(null);
                      }}
                      className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full border border-charcoal/15 px-5 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:bg-offwhite"
                    >
                      Submit Another Request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-charcoal sm:text-2xl">
                        {content.ctaLabel}
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        Share a few details and our team will be in touch.
                      </p>
                    </div>

                    {errorMessage ? (
                      <p
                        role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700"
                      >
                        {errorMessage}
                      </p>
                    ) : null}

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="quote-name"
                          className="block text-xs font-semibold text-charcoal"
                        >
                          Full Name
                        </label>
                        <input
                          id="quote-name"
                          name="fullName"
                          type="text"
                          autoComplete="name"
                          required
                          value={formState.fullName}
                          onChange={(e) =>
                            setFormState((prev) => ({
                              ...prev,
                              fullName: e.target.value,
                            }))
                          }
                          placeholder="Your name"
                          className="mt-1.5 min-h-12 w-full rounded-xl border border-charcoal/15 bg-offwhite/60 px-4 py-3 text-base text-charcoal placeholder:text-muted/60 focus:border-forest focus:bg-white focus:outline-none sm:text-sm"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="quote-email"
                          className="block text-xs font-semibold text-charcoal"
                        >
                          Email Address
                        </label>
                        <input
                          id="quote-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          inputMode="email"
                          required
                          value={formState.email}
                          onChange={(e) =>
                            setFormState((prev) => ({
                              ...prev,
                              email: e.target.value,
                            }))
                          }
                          placeholder="you@example.com"
                          className="mt-1.5 min-h-12 w-full rounded-xl border border-charcoal/15 bg-offwhite/60 px-4 py-3 text-base text-charcoal placeholder:text-muted/60 focus:border-forest focus:bg-white focus:outline-none sm:text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="quote-phone"
                          className="block text-xs font-semibold text-charcoal"
                        >
                          Phone Number (Optional)
                        </label>
                        <input
                          id="quote-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          inputMode="tel"
                          value={formState.phone}
                          onChange={(e) =>
                            setFormState((prev) => ({
                              ...prev,
                              phone: e.target.value,
                            }))
                          }
                          placeholder="+91 98765 43210"
                          className="mt-1.5 min-h-12 w-full rounded-xl border border-charcoal/15 bg-offwhite/60 px-4 py-3 text-base text-charcoal placeholder:text-muted/60 focus:border-forest focus:bg-white focus:outline-none sm:text-sm"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="quote-bill"
                          className="block whitespace-nowrap text-xs font-semibold text-charcoal"
                        >
                          Monthly bill (optional)
                        </label>
                        <select
                          id="quote-bill"
                          name="monthlyBill"
                          value={formState.monthlyBill}
                          onChange={(e) =>
                            setFormState((prev) => ({
                              ...prev,
                              monthlyBill: e.target.value,
                            }))
                          }
                          className="mt-1.5 min-h-12 w-full rounded-xl border border-charcoal/15 bg-offwhite/60 px-4 py-3 text-base text-charcoal focus:border-forest focus:bg-white focus:outline-none sm:text-sm"
                        >
                          <option value="">Select a range (optional)</option>
                          <option value="Under ₹5,000 / month">
                            Under ₹5,000 / month
                          </option>
                          <option value="₹5,000 – ₹10,000 / month">
                            ₹5,000 – ₹10,000 / month
                          </option>
                          <option value="₹10,000 – ₹25,000 / month">
                            ₹10,000 – ₹25,000 / month
                          </option>
                          <option value="₹25,000 – ₹1,00,000 / month">
                            ₹25,000 – ₹1,00,000 / month
                          </option>
                          <option value="Over ₹1,00,000 / month">
                            Over ₹1,00,000 / month
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-service"
                        className="block text-xs font-semibold text-charcoal"
                      >
                        Solar Solution Needed
                      </label>
                      <select
                        id="quote-service"
                        name="propertyType"
                        value={formState.propertyType}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            propertyType: e.target.value,
                          }))
                        }
                        className="mt-1.5 min-h-12 w-full rounded-xl border border-charcoal/15 bg-offwhite/60 px-4 py-3 text-base text-charcoal focus:border-forest focus:bg-white focus:outline-none sm:text-sm"
                      >
                        <option value="Residential Solar Installation">
                          Residential Solar Installation
                        </option>
                        <option value="Commercial Solar Solutions">
                          Commercial Solar Solutions
                        </option>
                        <option value="Industrial Solar Systems">
                          Industrial Solar Systems
                        </option>
                        <option value="Solar Maintenance and Support">
                          Solar Maintenance and Support
                        </option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-solar-yellow px-7 py-3.5 text-sm font-semibold text-forest-deep transition-all duration-200 active:scale-[0.98] hover:bg-solar-yellow-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solar-yellow disabled:cursor-wait disabled:opacity-70 sm:py-4"
                    >
                      <span>
                        {isSubmitting ? "Saving enquiry…" : content.ctaLabel}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
