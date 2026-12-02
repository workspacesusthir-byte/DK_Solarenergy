"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Check, CheckCircle2, Mail, Phone } from "lucide-react";
import type { CtaContent } from "@/types/content";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/shared/Container/Container";

interface ContactCtaSectionProps {
  content: CtaContent;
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
  monthlyBill: "$150 – $300 / month",
};

export function ContactCtaSection({ content }: ContactCtaSectionProps) {
  const [formState, setFormState] =
    useState<QuoteFormState>(INITIAL_FORM_STATE);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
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

    setSubmitted(true);
  };

  return (
    <section
      id="quote"
      className="bg-gradient-to-br from-solar-navy via-solar-navy to-solar-navy-deep py-20 text-white lg:py-28"
    >
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-solar-amber uppercase">
              {content.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
              {content.headline}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300">
              {content.description}
            </p>

            <ul className="mt-8 space-y-3.5">
              {content.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-slate-200"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-solar-amber"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-6 border-t border-white/12 pt-8 text-sm text-slate-300">
              <a
                href={`tel:${siteConfig.contact.phone.replace(/[^+\d]/g, "")}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-solar-amber"
              >
                <Phone className="h-4 w-4 text-solar-amber" aria-hidden="true" />
                {siteConfig.contact.phone}
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-solar-amber"
              >
                <Mail className="h-4 w-4 text-solar-amber" aria-hidden="true" />
                {siteConfig.contact.email}
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white p-7 text-solar-navy shadow-lg sm:p-9 lg:col-span-6">
            {submitted ? (
              <div className="py-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-solar-green-soft text-solar-green">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-solar-navy">
                  Quote Request Received
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-solar-slate">
                  Thank you,{" "}
                  <span className="font-semibold text-solar-navy">
                    {formState.fullName}
                  </span>
                  . Our solar engineering team will prepare a preliminary system
                  and savings estimate for{" "}
                  <span className="font-semibold text-solar-navy">
                    {formState.propertyType}
                  </span>{" "}
                  and reach out to{" "}
                  <span className="font-semibold text-solar-navy">
                    {formState.email}
                  </span>{" "}
                  within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFormState(INITIAL_FORM_STATE);
                    setSubmitted(false);
                  }}
                  className="mt-7 inline-flex items-center gap-2 rounded-lg border border-solar-navy/20 px-5 py-2.5 text-sm font-semibold text-solar-navy transition-colors hover:bg-solar-mist"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-solar-navy">
                    {content.ctaLabel}
                  </h3>
                  <p className="mt-1 text-sm text-solar-slate">
                    Share a few details to receive a custom savings proposal.
                  </p>
                </div>

                {errorMessage ? (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700"
                  >
                    {errorMessage}
                  </p>
                ) : null}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-xs font-semibold text-solar-navy"
                    >
                      Full Name
                    </label>
                    <input
                      id="quote-name"
                      name="fullName"
                      type="text"
                      required
                      value={formState.fullName}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          fullName: e.target.value,
                        }))
                      }
                      placeholder="Jordan Carter"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-solar-navy placeholder:text-slate-400 focus:border-solar-navy focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-xs font-semibold text-solar-navy"
                    >
                      Email Address
                    </label>
                    <input
                      id="quote-email"
                      name="email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      placeholder="jordan@company.com"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-solar-navy placeholder:text-slate-400 focus:border-solar-navy focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-xs font-semibold text-solar-navy"
                    >
                      Phone Number (Optional)
                    </label>
                    <input
                      id="quote-phone"
                      name="phone"
                      type="tel"
                      value={formState.phone}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          phone: e.target.value,
                        }))
                      }
                      placeholder="(512) 555-0148"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-solar-navy placeholder:text-slate-400 focus:border-solar-navy focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-bill"
                      className="block text-xs font-semibold text-solar-navy"
                    >
                      Average Monthly Electric Bill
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
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-solar-navy focus:border-solar-navy focus:outline-none"
                    >
                      <option value="Under $150 / month">Under $150 / month</option>
                      <option value="$150 – $300 / month">$150 – $300 / month</option>
                      <option value="$300 – $800 / month">$300 – $800 / month</option>
                      <option value="$800 – $3,000 / month">$800 – $3,000 / month</option>
                      <option value="Over $3,000 / month">Over $3,000 / month</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-service"
                    className="block text-xs font-semibold text-solar-navy"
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
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-solar-navy focus:border-solar-navy focus:outline-none"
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
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-solar-amber px-6 py-3.5 text-sm font-semibold text-solar-navy transition-colors duration-200 hover:bg-solar-amber-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solar-amber"
                >
                  {content.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
