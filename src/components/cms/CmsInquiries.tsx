"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ArrowLeft, LogOut, RefreshCw } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/shared/Container/Container";
import {
  inquiryStatuses,
  type InquiryRecord,
  type InquirySource,
  type InquiryStatus,
} from "@/types/inquiry";

interface ApiResponse {
  error?: string;
  inquiries?: InquiryRecord[];
  authenticated?: boolean;
}

function getErrorMessage(error: unknown): string {
  return error instanceof Error
    ? error.message
    : "Something went wrong. Please try again.";
}

export function CmsInquiries() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [sourceFilter, setSourceFilter] = useState<"all" | InquirySource>(
    "all"
  );
  const [statusFilter, setStatusFilter] = useState<"all" | InquiryStatus>(
    "all"
  );

  const loadInquiries = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const response = await fetch("/api/cms/inquiries", {
        cache: "no-store",
      });
      const result = (await response.json()) as ApiResponse;
      if (!response.ok) {
        if (response.status === 401) setIsAuthenticated(false);
        throw new Error(result.error ?? "Could not load enquiries.");
      }
      setInquiries(result.inquiries ?? []);
    } catch (error) {
      console.error("Could not load CMS enquiries.", error);
      setErrorMessage(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let active = true;

    const checkSession = async () => {
      try {
        const response = await fetch("/api/cms/session", {
          cache: "no-store",
        });
        const result = (await response.json()) as ApiResponse;

        if (response.status === 401) return;
        if (!response.ok) {
          throw new Error(result.error ?? "Could not check the CMS session.");
        }

        if (!active) return;
        setIsAuthenticated(true);
        setIsLoading(true);
        const inquiriesResponse = await fetch("/api/cms/inquiries", {
          cache: "no-store",
        });
        const inquiriesResult =
          (await inquiriesResponse.json()) as ApiResponse;
        if (!inquiriesResponse.ok) {
          throw new Error(
            inquiriesResult.error ?? "Could not load enquiries."
          );
        }
        if (active) setInquiries(inquiriesResult.inquiries ?? []);
      } catch (error) {
        console.error("Could not initialize CMS inbox.", error);
        if (active) setErrorMessage(getErrorMessage(error));
      } finally {
        if (active) {
          setIsCheckingSession(false);
          setIsLoading(false);
        }
      }
    };

    void checkSession();
    return () => {
      active = false;
    };
  }, []);

  const visibleInquiries = useMemo(
    () =>
      inquiries.filter(
        (inquiry) =>
          (sourceFilter === "all" || inquiry.source === sourceFilter) &&
          (statusFilter === "all" || inquiry.status === statusFilter)
      ),
    [inquiries, sourceFilter, statusFilter]
  );

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setIsLoading(true);
    try {
      const response = await fetch("/api/cms/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const result = (await response.json()) as ApiResponse;
      if (!response.ok) {
        throw new Error(result.error ?? "Could not sign in.");
      }
      setIsAuthenticated(true);
      setPassword("");
      await loadInquiries();
    } catch (error) {
      console.error("CMS sign-in failed.", error);
      setErrorMessage(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    setErrorMessage(null);
    try {
      const response = await fetch("/api/cms/session", { method: "DELETE" });
      if (!response.ok) throw new Error("Could not sign out.");
      setIsAuthenticated(false);
      setInquiries([]);
    } catch (error) {
      console.error("CMS sign-out failed.", error);
      setErrorMessage(getErrorMessage(error));
    }
  };

  const handleStatusChange = async (
    id: string,
    status: InquiryStatus
  ) => {
    setErrorMessage(null);
    try {
      const response = await fetch("/api/cms/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      const result = (await response.json()) as ApiResponse;
      if (!response.ok) {
        throw new Error(result.error ?? "Could not update enquiry status.");
      }
      setInquiries((current) =>
        current.map((inquiry) =>
          inquiry.id === id ? { ...inquiry, status } : inquiry
        )
      );
    } catch (error) {
      console.error("Could not update enquiry status.", error);
      setErrorMessage(getErrorMessage(error));
    }
  };

  return (
    <main className="min-h-screen bg-[#F5F3ED] py-10 sm:py-14">
      <Container className="max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-forest/70 transition-colors hover:text-forest"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              View website
            </Link>
            <p className="mt-8 text-xs font-semibold tracking-[0.18em] text-forest uppercase">
              DK Solar &amp; Energy · Admin
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
              Inquiry inbox
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Review consultation requests from the homepage and contact page.
            </p>
          </div>

          {isAuthenticated ? (
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => void loadInquiries()}
                disabled={isLoading}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-charcoal/15 bg-white px-4 text-sm font-semibold text-charcoal transition-colors hover:bg-offwhite disabled:opacity-60"
              >
                <RefreshCw
                  className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`}
                  aria-hidden="true"
                />
                Refresh
              </button>
              <button
                type="button"
                onClick={() => void handleLogout()}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-4 text-sm font-semibold text-white transition-colors hover:bg-forest-mid"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Sign out
              </button>
            </div>
          ) : null}
        </div>

        {errorMessage ? (
          <p
            role="alert"
            className="mt-8 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            {errorMessage}
          </p>
        ) : null}

        {isCheckingSession ? (
          <p className="mt-10 text-sm text-muted" role="status">
            Checking CMS session…
          </p>
        ) : isAuthenticated ? (
          <section className="mt-10" aria-label="Consultation enquiries">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm text-muted">
                  {inquiries.length} saved{" "}
                  {inquiries.length === 1 ? "enquiry" : "enquiries"}
                </p>
                <p className="mt-1 text-xs text-muted">
                  Showing the latest 250 submissions.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <label className="text-xs font-semibold text-charcoal">
                  Source
                  <select
                    value={sourceFilter}
                    onChange={(event) =>
                      setSourceFilter(
                        event.target.value as "all" | InquirySource
                      )
                    }
                    className="ml-2 min-h-10 rounded-lg border border-charcoal/15 bg-white px-3 text-sm font-normal"
                  >
                    <option value="all">All sources</option>
                    <option value="home">Homepage</option>
                    <option value="contact">Contact page</option>
                  </select>
                </label>
                <label className="text-xs font-semibold text-charcoal">
                  Status
                  <select
                    value={statusFilter}
                    onChange={(event) =>
                      setStatusFilter(
                        event.target.value as "all" | InquiryStatus
                      )
                    }
                    className="ml-2 min-h-10 rounded-lg border border-charcoal/15 bg-white px-3 text-sm font-normal capitalize"
                  >
                    <option value="all">All statuses</option>
                    {inquiryStatuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            {isLoading ? (
              <p className="rounded-2xl border border-charcoal/10 bg-white p-8 text-sm text-muted">
                Loading enquiries…
              </p>
            ) : visibleInquiries.length === 0 ? (
              <p className="rounded-2xl border border-charcoal/10 bg-white p-8 text-sm text-muted">
                No enquiries match these filters.
              </p>
            ) : (
              <ul className="space-y-4">
                {visibleInquiries.map((inquiry) => (
                  <li
                    key={inquiry.id}
                    className="rounded-2xl border border-charcoal/10 bg-white p-5 shadow-sm sm:p-7"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="font-display text-xl font-semibold text-charcoal">
                            {inquiry.fullName}
                          </h2>
                          <span className="rounded-full bg-forest/8 px-3 py-1 text-xs font-semibold text-forest">
                            {inquiry.source === "home"
                              ? "Homepage"
                              : "Contact page"}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-muted">
                          {new Intl.DateTimeFormat("en-IN", {
                            dateStyle: "medium",
                            timeStyle: "short",
                          }).format(new Date(inquiry.createdAt))}
                        </p>
                      </div>
                      <label className="text-xs font-semibold text-charcoal">
                        Status
                        <select
                          value={inquiry.status}
                          onChange={(event) =>
                            void handleStatusChange(
                              inquiry.id,
                              event.target.value as InquiryStatus
                            )
                          }
                          className="ml-2 min-h-10 rounded-lg border border-charcoal/15 bg-white px-3 text-sm font-normal capitalize"
                        >
                          {inquiryStatuses.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <dl className="mt-5 grid gap-4 border-t border-charcoal/10 pt-5 sm:grid-cols-2 lg:grid-cols-4">
                      <div>
                        <dt className="text-xs text-muted">Email</dt>
                        <dd className="mt-1 break-all text-sm font-medium text-forest">
                          <a href={`mailto:${inquiry.email}`}>
                            {inquiry.email}
                          </a>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-muted">Phone</dt>
                        <dd className="mt-1 text-sm font-medium text-charcoal">
                          {inquiry.phone ? (
                            <a href={`tel:${inquiry.phone}`}>{inquiry.phone}</a>
                          ) : (
                            "Not provided"
                          )}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-muted">Solar solution</dt>
                        <dd className="mt-1 text-sm font-medium text-charcoal">
                          {inquiry.propertyType}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-muted">Monthly bill</dt>
                        <dd className="mt-1 text-sm font-medium text-charcoal">
                          {inquiry.monthlyBill ?? "Not provided"}
                        </dd>
                      </div>
                    </dl>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ) : (
          <form
            onSubmit={handleLogin}
            className="mt-10 max-w-md rounded-2xl border border-charcoal/10 bg-white p-6 shadow-sm sm:p-8"
          >
            <h2 className="font-display text-xl font-semibold text-charcoal">
              Sign in to the CMS
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Use the administrator credentials configured for this site.
            </p>
            <label
              htmlFor="cms-username"
              className="mt-6 block text-sm font-semibold text-charcoal"
            >
              Username
            </label>
            <input
              id="cms-username"
              name="username"
              autoComplete="username"
              required
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              className="mt-2 min-h-12 w-full rounded-xl border border-charcoal/15 bg-offwhite/60 px-4 text-sm focus:border-forest focus:bg-white focus:outline-none"
            />
            <label
              htmlFor="cms-password"
              className="mt-4 block text-sm font-semibold text-charcoal"
            >
              Password
            </label>
            <input
              id="cms-password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 min-h-12 w-full rounded-xl border border-charcoal/15 bg-offwhite/60 px-4 text-sm focus:border-forest focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="mt-6 min-h-12 w-full rounded-full bg-forest px-5 text-sm font-semibold text-white transition-colors hover:bg-forest-mid disabled:cursor-wait disabled:opacity-60"
            >
              {isLoading ? "Signing in…" : "Sign in"}
            </button>
          </form>
        )}
      </Container>
    </main>
  );
}
