"use client";

import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronRight,
  Globe2,
  LayoutDashboard,
  Leaf,
  Link2,
  LoaderCircle,
  LogOut,
  Mail,
  MessageSquareText,
  RefreshCw,
  Search,
  Settings2,
  ShieldCheck,
  Sun,
  type LucideIcon,
} from "lucide-react";
import {
  inquiryStatuses,
  type InquiryRecord,
  type InquirySource,
  type InquiryStatus,
} from "@/types/inquiry";
import {
  defaultSiteSettings,
  type SiteSettings,
} from "@/types/site-settings";

type Module = "overview" | "enquiries" | "header-footer" | "seo" | "analytics";

interface ApiResponse {
  error?: string;
  inquiries?: InquiryRecord[];
  authenticated?: boolean;
  settings?: SiteSettings;
}

const modules: { id: Module; label: string; icon: LucideIcon }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "enquiries", label: "Enquiries", icon: MessageSquareText },
  { id: "header-footer", label: "Header & footer", icon: Link2 },
  { id: "seo", label: "SEO & brand", icon: Globe2 },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
];

function messageFrom(error: unknown): string {
  return error instanceof Error ? error.message : "Something went wrong.";
}

function toLinkRows(links: SiteSettings["navigation"]): string {
  return links.map(({ label, href }) => `${label} | ${href}`).join("\n");
}

function parseLinkRows(value: string): SiteSettings["navigation"] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [label = "", ...hrefParts] = line.split("|");
      return { label: label.trim(), href: hrefParts.join("|").trim() };
    });
}

function toFooterRows(groups: SiteSettings["footerLinkGroups"]): string {
  return groups
    .map((group) =>
      [group.title, ...group.links.map(({ label, href }) => `${label} | ${href}`)].join("\n")
    )
    .join("\n\n");
}

function parseFooterRows(value: string): SiteSettings["footerLinkGroups"] {
  return value
    .split(/\n\s*\n/)
    .map((block) => block.split("\n").map((line) => line.trim()).filter(Boolean))
    .filter((lines) => lines.length > 0)
    .map(([title = "", ...linkLines]) => ({
      title,
      links: parseLinkRows(linkLines.join("\n")),
    }));
}

function Field({
  label,
  value,
  onChange,
  hint,
  multiline = false,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  multiline?: boolean;
  placeholder?: string;
}) {
  const className =
    "mt-2 min-h-11 w-full rounded-xl border border-[#e6e5df] bg-white px-4 py-3 text-base text-[#202923] outline-none transition focus:border-[#3b7653] focus:ring-4 focus:ring-[#3b7653]/10 sm:text-sm";
  return (
    <label className="block text-sm font-semibold text-[#303a33]">
      {label}
      {multiline ? (
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          rows={4}
          className={`${className} resize-y`}
        />
      ) : (
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={className}
        />
      )}
      {hint ? <span className="mt-1.5 block text-xs font-normal text-[#818a83]">{hint}</span> : null}
    </label>
  );
}

function Panel({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-[#e9e9e3] bg-white p-5 shadow-[0_8px_32px_-24px_rgba(27,39,30,.18)] sm:p-7">
      <div className="mb-6 border-b border-[#eff0eb] pb-5">
        <h2 className="text-base font-bold text-[#202923]">{title}</h2>
        {description ? <p className="mt-1 text-sm text-[#7b857d]">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}

export function CmsInquiries() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [busy, setBusy] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeModule, setActiveModule] = useState<Module>("overview");
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(defaultSiteSettings);
  const [sourceFilter, setSourceFilter] = useState<"all" | InquirySource>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | InquiryStatus>("all");
  const [search, setSearch] = useState("");

  const loadInquiries = async () => {
    const response = await fetch("/api/cms/inquiries", { cache: "no-store" });
    const result = (await response.json()) as ApiResponse;
    if (!response.ok) throw new Error(result.error ?? "Could not load enquiries.");
    setInquiries(result.inquiries ?? []);
  };

  const loadSettings = async () => {
    const response = await fetch("/api/cms/settings", { cache: "no-store" });
    const result = (await response.json()) as ApiResponse;
    if (!response.ok) throw new Error(result.error ?? "Could not load site settings.");
    setSettings(result.settings ?? defaultSiteSettings);
  };

  const refreshDashboard = async () => {
    setBusy(true);
    setErrorMessage(null);
    const results = await Promise.allSettled([loadInquiries(), loadSettings()]);
    const failures = results
      .filter((result): result is PromiseRejectedResult => result.status === "rejected")
      .map((result) => messageFrom(result.reason));
    if (failures.length) setErrorMessage(failures.join(" "));
    setBusy(false);
  };

  useEffect(() => {
    let active = true;
    const checkSession = async () => {
      try {
        const response = await fetch("/api/cms/session", { cache: "no-store" });
        const result = (await response.json()) as ApiResponse;
        if (response.status === 401) return;
        if (!response.ok) throw new Error(result.error ?? "Could not check the CMS session.");
        if (!active) return;
        setAuthenticated(true);
        const results = await Promise.allSettled([loadInquiries(), loadSettings()]);
        if (!active) return;
        const failures = results
          .filter((item): item is PromiseRejectedResult => item.status === "rejected")
          .map((item) => messageFrom(item.reason));
        if (failures.length) setErrorMessage(failures.join(" "));
      } catch (error) {
        console.error("Could not initialize CMS dashboard.", error);
        if (active) setErrorMessage(messageFrom(error));
      } finally {
        if (active) setCheckingSession(false);
      }
    };
    void checkSession();
    return () => {
      active = false;
    };
  }, []);

  const visibleInquiries = useMemo(
    () =>
      inquiries.filter((inquiry) => {
        const query = search.trim().toLowerCase();
        const matchesSearch =
          !query ||
          [inquiry.fullName, inquiry.email, inquiry.phone ?? "", inquiry.propertyType]
            .some((value) => value.toLowerCase().includes(query));
        return (
          matchesSearch &&
          (sourceFilter === "all" || inquiry.source === sourceFilter) &&
          (statusFilter === "all" || inquiry.status === statusFilter)
        );
      }),
    [inquiries, search, sourceFilter, statusFilter]
  );

  const updateSettings = (patch: Partial<SiteSettings>) => {
    setSaved(false);
    setSettings((current) => ({ ...current, ...patch }));
  };

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setErrorMessage(null);
    try {
      const response = await fetch("/api/cms/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const result = (await response.json()) as ApiResponse;
      if (!response.ok) throw new Error(result.error ?? "Could not sign in.");
      setAuthenticated(true);
      setPassword("");
      await refreshDashboard();
    } catch (error) {
      console.error("CMS sign-in failed.", error);
      setErrorMessage(messageFrom(error));
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    setErrorMessage(null);
    try {
      const response = await fetch("/api/cms/session", { method: "DELETE" });
      if (!response.ok) throw new Error("Could not sign out.");
      setAuthenticated(false);
      setInquiries([]);
    } catch (error) {
      setErrorMessage(messageFrom(error));
    }
  };

  const handleSaveSettings = async () => {
    setSaving(true);
    setSaved(false);
    setErrorMessage(null);
    try {
      const response = await fetch("/api/cms/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings }),
      });
      const result = (await response.json()) as ApiResponse;
      if (!response.ok) throw new Error(result.error ?? "Could not save settings.");
      setSettings(result.settings ?? settings);
      setSaved(true);
    } catch (error) {
      console.error("Could not save CMS site settings.", error);
      setErrorMessage(messageFrom(error));
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (id: string, status: InquiryStatus) => {
    setErrorMessage(null);
    try {
      const response = await fetch("/api/cms/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      const result = (await response.json()) as ApiResponse;
      if (!response.ok) throw new Error(result.error ?? "Could not update enquiry.");
      setInquiries((current) =>
        current.map((inquiry) => inquiry.id === id ? { ...inquiry, status } : inquiry)
      );
    } catch (error) {
      setErrorMessage(messageFrom(error));
    }
  };

  const openModule = (module: Module) => {
    setActiveModule(module);
    setSaved(false);
  };

  const pageTitles: Record<Module, { title: string; description: string }> = {
    overview: { title: "Good to see you", description: "Here’s what’s happening across your website." },
    enquiries: { title: "Enquiries", description: "Review and manage incoming solar consultation requests." },
    "header-footer": { title: "Header & footer", description: "Keep navigation, links and contact details up to date." },
    seo: { title: "SEO & brand", description: "Manage search appearance, social previews and site identity." },
    analytics: { title: "Analytics", description: "A quick view of enquiry activity from your website." },
  };

  if (checkingSession) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#f5f6f2]">
        <div className="flex items-center gap-3 text-sm font-medium text-[#526056]">
          <LoaderCircle className="h-5 w-5 animate-spin" /> Checking admin access…
        </div>
      </main>
    );
  }

  if (!authenticated) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#f4f6f1] px-4 py-10">
        <div className="grid w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-[0_24px_80px_-36px_rgba(21,46,29,.28)] md:grid-cols-2">
          <div className="relative hidden min-h-[510px] flex-col justify-between overflow-hidden bg-[#10291d] p-10 text-white md:flex">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
            <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full border border-white/10" />
            <div className="relative flex items-center gap-3 text-sm font-bold tracking-wide">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#c4e86a] text-[#12311f]"><Sun size={21} /></span>
              DK SOLAR <span className="font-normal text-white/55">&amp; ENERGY</span>
            </div>
            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[.22em] text-[#c4e86a]">Admin workspace</p>
              <h1 className="mt-4 max-w-sm font-display text-4xl font-semibold leading-tight">A brighter view of your business.</h1>
              <p className="mt-4 max-w-sm text-sm leading-6 text-white/65">Manage enquiries, keep your website details fresh and follow what’s working.</p>
            </div>
            <p className="relative text-xs text-white/45">Secure access · DK Solar &amp; Energy</p>
          </div>
          <form onSubmit={handleLogin} className="flex flex-col justify-center p-6 sm:p-12">
            <div className="mb-7 md:hidden">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#143723] text-[#c4e86a]"><Sun size={22} /></span>
            </div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#56805c]">Welcome back</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#1d2921] sm:text-3xl">Sign in to your CMS</h2>
            <p className="mt-2 text-sm text-[#7b857d]">Use your administrator credentials to continue.</p>
            {errorMessage ? <p role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{errorMessage}</p> : null}
            <label className="mt-6 block text-sm font-semibold text-[#303a33] sm:mt-7">Username
              <input required autoComplete="username" value={username} onChange={(event) => setUsername(event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-[#e6e5df] bg-white px-4 text-base outline-none focus:border-[#3b7653] focus:ring-4 focus:ring-[#3b7653]/10 sm:text-sm" />
            </label>
            <label className="mt-4 block text-sm font-semibold text-[#303a33]">Password
              <input required type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-[#e6e5df] bg-white px-4 text-base outline-none focus:border-[#3b7653] focus:ring-4 focus:ring-[#3b7653]/10 sm:text-sm" />
            </label>
            <button type="submit" disabled={busy} className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#153622] px-5 text-sm font-bold text-white transition hover:bg-[#244d32] active:scale-[0.98] disabled:opacity-60">
              {busy ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />} Sign in securely
            </button>
            <Link href="/" className="mt-4 inline-flex min-h-11 items-center justify-center text-sm font-medium text-[#67736a] hover:text-[#173823]">Back to website</Link>
          </form>
        </div>
      </main>
    );
  }

  const newCount = inquiries.filter((item) => item.status === "new").length;
  const contactedCount = inquiries.filter((item) => item.status === "contacted").length;
  const closedCount = inquiries.filter((item) => item.status === "closed").length;
  const homeCount = inquiries.filter((item) => item.source === "home").length;
  const contactCount = inquiries.filter((item) => item.source === "contact").length;
  const solutionCounts = inquiries.reduce<Record<string, number>>((counts, inquiry) => {
    counts[inquiry.propertyType] = (counts[inquiry.propertyType] ?? 0) + 1;
    return counts;
  }, {});
  const title = pageTitles[activeModule];

  return (
    <main className="min-h-screen bg-[#f5f6f2] text-[#202923]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[248px] flex-col border-r border-[#e7e9e2] bg-white lg:flex">
        <Link href="/" className="flex h-[76px] items-center gap-3 border-b border-[#eff0eb] px-6">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#173823] text-[#c4e86a]"><Sun size={20} /></span>
          <span className="text-sm font-extrabold tracking-wide text-[#1d2921]">DK SOLAR <span className="font-medium text-[#839087]">&amp; ENERGY</span></span>
        </Link>
        <div className="px-5 pt-7">
          <p className="px-3 text-[10px] font-bold uppercase tracking-[.2em] text-[#a2aaa3]">Workspace</p>
          <nav className="mt-3 space-y-1">
            {modules.map(({ id, label, icon: Icon }) => (
              <button key={id} type="button" onClick={() => openModule(id)} className={`flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold transition ${activeModule === id ? "bg-[#edf4ea] text-[#1d5732]" : "text-[#657168] hover:bg-[#f6f7f4] hover:text-[#24342a]"}`}>
                <Icon size={17} strokeWidth={1.8} />{label}
                {id === "enquiries" && newCount > 0 ? <span className="ml-auto rounded-full bg-[#dcefce] px-2 py-0.5 text-[10px] font-bold text-[#34613a]">{newCount}</span> : null}
              </button>
            ))}
          </nav>
          <div className="my-5 border-t border-[#eff0eb]" />
          <p className="px-3 text-[10px] font-bold uppercase tracking-[.2em] text-[#a2aaa3]">Website</p>
          <Link href="/" target="_blank" className="mt-3 flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold text-[#657168] transition hover:bg-[#f6f7f4]">
            <Globe2 size={17} strokeWidth={1.8} /> View live website <ArrowUpRight size={14} className="ml-auto" />
          </Link>
        </div>
        <div className="mt-auto border-t border-[#eff0eb] p-4">
          <div className="flex items-center gap-3 rounded-xl bg-[#f7f8f5] p-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#dcebd8] text-xs font-extrabold text-[#315d3a]">DK</span>
            <span className="min-w-0 flex-1"><span className="block truncate text-xs font-bold">Site administrator</span><span className="mt-0.5 block text-[10px] text-[#879188]">Admin account</span></span>
            <button type="button" onClick={() => void handleLogout()} title="Sign out" className="grid h-8 w-8 place-items-center rounded-lg text-[#727d74] hover:bg-white hover:text-[#a83b31]"><LogOut size={15} /></button>
          </div>
        </div>
      </aside>

      <div className="lg:pl-[248px]">
        <header className="sticky top-0 z-20 flex min-h-[60px] items-center justify-between gap-2 border-b border-[#e7e9e2] bg-white/90 px-4 backdrop-blur-xl sm:min-h-[68px] sm:px-8">
          <div className="flex min-w-0 items-center gap-1.5 text-sm text-[#89928b] sm:gap-2"><span className="shrink-0 font-medium">Admin</span><ChevronRight size={14} className="shrink-0" /><span className="truncate font-bold text-[#344139]">{title.title}</span></div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="hidden items-center gap-2 rounded-full bg-[#f0f5ed] px-3 py-1.5 text-[11px] font-semibold text-[#4c7651] sm:inline-flex"><span className="h-1.5 w-1.5 rounded-full bg-[#69a76b]" /> Website active</span>
            <button type="button" onClick={() => void handleLogout()} aria-label="Sign out" className="grid h-10 w-10 place-items-center rounded-xl border border-[#e8eae4] text-[#657168] transition hover:bg-[#f7f8f5] hover:text-[#a83b31] lg:hidden"><LogOut size={16} /></button>
            <Link href="/" target="_blank" className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#183923] px-3 text-xs font-bold text-white transition hover:bg-[#2b5638] sm:h-9 sm:gap-2">View site <ArrowUpRight size={14} /></Link>
          </div>
        </header>

        <div className="mx-auto max-w-[1320px] px-4 pt-6 pb-28 sm:px-8 sm:pt-9 lg:pb-10">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-7">
            <div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#678c64]">DK Solar &amp; Energy · Admin</p><h1 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#202923] sm:mt-2 sm:text-[38px]">{title.title}</h1><p className="mt-1 text-sm text-[#78837a] sm:mt-1.5">{title.description}</p></div>
            <button type="button" onClick={() => void refreshDashboard()} disabled={busy} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#e4e7e0] bg-white px-3.5 text-xs font-bold text-[#536057] transition hover:border-[#cbd6c9] disabled:opacity-60 sm:h-10 sm:min-h-0"><RefreshCw size={14} className={busy ? "animate-spin" : ""} /> Refresh</button>
          </div>

          {errorMessage ? <div role="alert" className="mb-6 flex items-start gap-3 rounded-xl border border-[#f1d9cb] bg-[#fff8f3] px-4 py-3 text-sm text-[#854a30]"><Settings2 size={17} className="mt-0.5 shrink-0" /><span>{errorMessage}</span></div> : null}

          {activeModule === "overview" ? (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  { label: "Total enquiries", value: inquiries.length, icon: MessageSquareText, note: "Latest 250 submissions" },
                  { label: "Needs follow-up", value: newCount, icon: Activity, note: "New requests" },
                  { label: "Contacted", value: contactedCount, icon: Check, note: "Follow-up in progress" },
                  { label: "Closed", value: closedCount, icon: ShieldCheck, note: "Completed requests" },
                ].map((card) => <div key={card.label} className="rounded-2xl border border-[#e9e9e3] bg-white p-5 shadow-[0_8px_32px_-24px_rgba(27,39,30,.18)]"><div className="flex items-center justify-between"><span className="text-xs font-semibold text-[#79847b]">{card.label}</span><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#eff5eb] text-[#47794d]"><card.icon size={17} /></span></div><p className="mt-4 font-display text-3xl font-semibold text-[#202923]">{card.value}</p><p className="mt-1 text-[11px] text-[#939b94]">{card.note}</p></div>)}
              </div>
              <div className="grid gap-6 xl:grid-cols-[1.4fr_.8fr]">
                <Panel title="Recent enquiries" description="The latest requests that came in through your website.">
                  {inquiries.length ? <div className="divide-y divide-[#eff0eb]">{inquiries.slice(0, 5).map((inquiry) => <button key={inquiry.id} type="button" onClick={() => openModule("enquiries")} className="flex w-full items-center gap-3 py-3 text-left first:pt-0 last:pb-0"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#eef4eb] text-xs font-bold text-[#416d48]">{inquiry.fullName.slice(0, 1).toUpperCase()}</span><span className="min-w-0 flex-1"><span className="block truncate text-sm font-bold">{inquiry.fullName}</span><span className="block truncate text-xs text-[#8a948c]">{inquiry.propertyType}</span></span><span className="hidden text-xs text-[#8a948c] sm:block">{new Date(inquiry.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span><ChevronRight size={15} className="text-[#a0a9a1]" /></button>)}</div> : <p className="rounded-xl bg-[#f7f8f5] p-5 text-sm text-[#7c877e]">No enquiries received yet. New requests will appear here.</p>}
                  <button type="button" onClick={() => openModule("enquiries")} className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#47794d] hover:text-[#234b2d]">View all enquiries <ArrowUpRight size={14} /></button>
                </Panel>
                <Panel title="Quick settings" description="Your website details at a glance.">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#eff5eb] text-[#47794d]"><Leaf size={17} /></span><span className="min-w-0 flex-1"><span className="block text-[11px] text-[#8b958d]">Site name</span><span className="block truncate text-sm font-bold">{settings.siteName}</span></span></div>
                    <div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#eff5eb] text-[#47794d]"><Mail size={17} /></span><span className="min-w-0 flex-1"><span className="block text-[11px] text-[#8b958d]">Contact email</span><span className="block truncate text-sm font-bold">{settings.contactEmail || "Not set"}</span></span></div>
                    <button type="button" onClick={() => openModule("header-footer")} className="mt-1 flex w-full items-center justify-between rounded-xl bg-[#f7f8f5] px-4 py-3 text-xs font-bold text-[#536057] hover:bg-[#edf4ea]">Edit site details <ArrowUpRight size={14} /></button>
                  </div>
                </Panel>
              </div>
            </div>
          ) : null}

          {activeModule === "enquiries" ? (
            <Panel title="Consultation requests" description={`Showing ${visibleInquiries.length} of ${inquiries.length} latest submissions.`}>
              <div className="mb-5 grid gap-3 md:grid-cols-[1fr_auto_auto]">
                <label className="relative"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9ba49c]" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name, email or service" className="h-11 w-full rounded-xl border border-[#e6e5df] bg-white pl-9 pr-3 text-base outline-none focus:border-[#3b7653] sm:h-10 sm:text-sm" /></label>
                <div className="grid grid-cols-2 gap-2.5 md:contents">
                  <select value={sourceFilter} onChange={(event) => setSourceFilter(event.target.value as "all" | InquirySource)} aria-label="Filter by source" className="h-11 rounded-xl border border-[#e6e5df] bg-white px-3 text-sm font-semibold text-[#536057] sm:h-10 sm:text-xs"><option value="all">All sources</option><option value="home">Homepage</option><option value="contact">Contact page</option></select>
                  <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as "all" | InquiryStatus)} aria-label="Filter by status" className="h-11 rounded-xl border border-[#e6e5df] bg-white px-3 text-sm font-semibold capitalize text-[#536057] sm:h-10 sm:text-xs"><option value="all">All statuses</option>{inquiryStatuses.map((status) => <option key={status} value={status}>{status}</option>)}</select>
                </div>
              </div>
              {visibleInquiries.length === 0 ? <div className="rounded-xl bg-[#f7f8f5] p-8 text-center text-sm text-[#7c877e]">No enquiries match these filters.</div> : <div className="space-y-3">{visibleInquiries.map((inquiry) => <article key={inquiry.id} className="rounded-xl border border-[#eff0eb] p-4 sm:p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div className="flex items-start gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#eff5eb] text-sm font-bold text-[#416d48]">{inquiry.fullName.slice(0, 1).toUpperCase()}</span><div><h3 className="font-bold">{inquiry.fullName}</h3><p className="mt-1 text-xs text-[#89938b]">{new Date(inquiry.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })} · {inquiry.source === "home" ? "Homepage" : "Contact page"}</p></div></div><select value={inquiry.status} onChange={(event) => void handleStatusChange(inquiry.id, event.target.value as InquiryStatus)} aria-label={`Status for ${inquiry.fullName}`} className="h-10 rounded-lg border border-[#e6e5df] bg-white px-3 text-sm font-semibold capitalize sm:h-9 sm:text-xs">{inquiryStatuses.map((status) => <option key={status} value={status}>{status}</option>)}</select></div><div className="mt-4 grid gap-3 border-t border-[#eff0eb] pt-4 sm:grid-cols-2 xl:grid-cols-4"><div><p className="text-[10px] font-semibold uppercase tracking-wide text-[#9aa29b]">Email</p><a href={`mailto:${inquiry.email}`} className="mt-1 block break-all text-sm font-semibold text-[#3d7149]">{inquiry.email}</a></div><div><p className="text-[10px] font-semibold uppercase tracking-wide text-[#9aa29b]">Phone</p><p className="mt-1 text-sm font-semibold">{inquiry.phone || "Not provided"}</p></div><div><p className="text-[10px] font-semibold uppercase tracking-wide text-[#9aa29b]">Solar solution</p><p className="mt-1 text-sm font-semibold">{inquiry.propertyType}</p></div><div><p className="text-[10px] font-semibold uppercase tracking-wide text-[#9aa29b]">Monthly bill</p><p className="mt-1 text-sm font-semibold">{inquiry.monthlyBill || "Not provided"}</p></div></div></article>)}</div>}
            </Panel>
          ) : null}

          {activeModule === "header-footer" ? (
            <div className="space-y-6">
              <Panel title="Site identity & contact" description="Used in your site header, footer and structured business information.">
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Business / site name" value={settings.siteName} onChange={(value) => updateSettings({ siteName: value })} />
                  <Field label="Contact email" value={settings.contactEmail} onChange={(value) => updateSettings({ contactEmail: value })} />
                  <Field label="Contact phone" value={settings.contactPhone} onChange={(value) => updateSettings({ contactPhone: value })} hint="Shown in the footer when provided." />
                  <Field label="Header button label" value={settings.headerCtaLabel} onChange={(value) => updateSettings({ headerCtaLabel: value })} />
                  <Field label="Header button link" value={settings.headerCtaHref} onChange={(value) => updateSettings({ headerCtaHref: value })} placeholder="/contact" />
                  <Field label="Footer button label" value={settings.footerCtaLabel} onChange={(value) => updateSettings({ footerCtaLabel: value })} />
                  <Field label="Footer button link" value={settings.footerCtaHref} onChange={(value) => updateSettings({ footerCtaHref: value })} placeholder="/contact" />
                  <Field label="Footer introduction" value={settings.footerIntro} onChange={(value) => updateSettings({ footerIntro: value })} multiline />
                </div>
              </Panel>
              <Panel title="Navigation links" description="One link per line in the format: label | /page or https://example.com">
                <Field label="Header navigation" value={toLinkRows(settings.navigation)} onChange={(value) => updateSettings({ navigation: parseLinkRows(value) })} multiline placeholder={"Home | /\nAbout | /about\nContact | /contact"} />
              </Panel>
              <Panel title="Footer link groups" description="Separate groups with a blank line. Put each group title on the first line, then add links as label | URL.">
                <Field label="Footer groups and links" value={toFooterRows(settings.footerLinkGroups)} onChange={(value) => updateSettings({ footerLinkGroups: parseFooterRows(value) })} multiline placeholder={"Quick Links\nAbout | /about\nContact | /contact\n\nServices\nResidential | /services"} />
              </Panel>
            </div>
          ) : null}

          {activeModule === "seo" ? (
            <div className="space-y-6">
              <Panel title="Search metadata" description="Default title and description used by search engines across the site.">
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Browser / SEO title" value={settings.seoTitle} onChange={(value) => updateSettings({ seoTitle: value })} hint={`${settings.seoTitle.length}/200`} />
                  <Field label="Site tagline" value={settings.siteTitle} onChange={(value) => updateSettings({ siteTitle: value })} />
                  <div className="md:col-span-2"><Field label="Meta description" value={settings.seoDescription} onChange={(value) => updateSettings({ seoDescription: value })} multiline hint={`${settings.seoDescription.length}/500`} /></div>
                </div>
              </Panel>
              <Panel title="Social sharing preview" description="Open Graph details used when a page is shared on social media and messaging apps.">
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Open Graph title" value={settings.ogTitle} onChange={(value) => updateSettings({ ogTitle: value })} />
                  <Field label="Open Graph image URL" value={settings.ogImage} onChange={(value) => updateSettings({ ogImage: value })} hint="Use an absolute URL or a public path such as /images/share-card.jpg." />
                  <div className="md:col-span-2"><Field label="Open Graph description" value={settings.ogDescription} onChange={(value) => updateSettings({ ogDescription: value })} multiline /></div>
                  {settings.ogImage ? <div className="md:col-span-2 overflow-hidden rounded-xl border border-[#e9e9e3] bg-[#f7f8f5]"><img src={settings.ogImage} alt="Social preview" className="aspect-[1.91/1] max-h-56 w-full object-cover" onError={(event) => { event.currentTarget.style.display = "none"; }} /></div> : null}
                </div>
              </Panel>
              <Panel title="Site icon" description="Browser tab and bookmark icon. Add a public image URL or a path to an uploaded asset.">
                <div className="grid items-end gap-5 md:grid-cols-[1fr_auto]">
                  <Field label="Site icon URL" value={settings.siteIcon} onChange={(value) => updateSettings({ siteIcon: value })} placeholder="/favicon.ico" />
                  {settings.siteIcon ? <img src={settings.siteIcon} alt="Site icon preview" className="h-16 w-16 rounded-xl border border-[#e9e9e3] bg-white object-contain p-2" onError={(event) => { event.currentTarget.style.display = "none"; }} /> : null}
                </div>
              </Panel>
            </div>
          ) : null}

          {activeModule === "analytics" ? (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  { label: "All enquiries", value: inquiries.length, icon: MessageSquareText },
                  { label: "Homepage", value: homeCount, icon: ArrowDownRight },
                  { label: "Contact page", value: contactCount, icon: ArrowUpRight },
                  { label: "Follow-ups complete", value: closedCount, icon: Check },
                ].map((card) => <div key={card.label} className="rounded-2xl border border-[#e9e9e3] bg-white p-5"><span className="flex items-center justify-between text-xs font-semibold text-[#79847b]">{card.label}<card.icon size={17} className="text-[#54805a]" /></span><p className="mt-4 font-display text-3xl font-semibold">{card.value}</p></div>)}
              </div>
              <div className="grid gap-6 xl:grid-cols-2">
                <Panel title="Enquiries by status" description="Distribution within the latest 250 stored enquiries.">
                  <div className="space-y-5">{[
                    { label: "New", value: newCount, color: "bg-[#dca04b]" },
                    { label: "Contacted", value: contactedCount, color: "bg-[#60946a]" },
                    { label: "Closed", value: closedCount, color: "bg-[#8da2a0]" },
                  ].map((item) => <div key={item.label}><div className="mb-2 flex justify-between text-xs"><span className="font-semibold">{item.label}</span><span className="text-[#829087]">{item.value} · {inquiries.length ? Math.round((item.value / inquiries.length) * 100) : 0}%</span></div><div className="h-2 overflow-hidden rounded-full bg-[#eef0eb]"><div className={`h-full rounded-full ${item.color}`} style={{ width: `${inquiries.length ? (item.value / inquiries.length) * 100 : 0}%` }} /></div></div>)}</div>
                </Panel>
                <Panel title="Popular solar solutions" description="Most requested services in the latest 250 enquiries.">
                  {Object.keys(solutionCounts).length ? <div className="space-y-4">{Object.entries(solutionCounts).sort((a, b) => b[1] - a[1]).map(([solution, count]) => <div key={solution} className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-lg bg-[#eff5eb] text-[#54805a]"><Sun size={15} /></span><span className="flex-1 text-sm font-medium">{solution}</span><span className="rounded-full bg-[#f4f6f1] px-2.5 py-1 text-xs font-bold">{count}</span></div>)}</div> : <p className="text-sm text-[#7c877e]">Service insights will appear when enquiries arrive.</p>}
                </Panel>
              </div>
              <p className="text-xs text-[#8a948c]">Analytics are based on the latest 250 enquiries stored in your website database. No external tracking service is connected.</p>
            </div>
          ) : null}

          {(activeModule === "header-footer" || activeModule === "seo") ? (
            <div className="sticky bottom-[4.5rem] z-10 mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e5e9e1] bg-white/95 p-3 shadow-[0_12px_36px_-18px_rgba(24,49,31,.3)] backdrop-blur lg:bottom-4">
              <p className="pl-1.5 text-xs text-[#7b857d] sm:pl-2">{saved ? <span className="inline-flex items-center gap-1.5 font-semibold text-[#43784b]"><Check size={14} /> Changes saved and live on your site</span> : "Save your changes to update the live website."}</p>
              <button type="button" onClick={() => void handleSaveSettings()} disabled={saving} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#173823] px-4 text-xs font-bold text-white transition hover:bg-[#2b5638] active:scale-[0.98] disabled:opacity-60 sm:h-10 sm:min-h-0 sm:w-auto">{saving ? <LoaderCircle size={15} className="animate-spin" /> : <Check size={15} />} {saving ? "Saving…" : "Save changes"}</button>
            </div>
          ) : null}

          <footer className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#e7e9e2] pt-5 text-[10px] text-[#9aa29b]"><span>DK Solar &amp; Energy · Admin workspace</span><span>Secure, private access</span></footer>
        </div>
      </div>
      <nav aria-label="Admin modules" className="fixed inset-x-0 bottom-0 z-30 flex border-t border-[#e7e9e2] bg-white/95 px-1 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
        {modules.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => openModule(id)}
            className={`relative flex min-h-14 min-w-0 flex-1 flex-col items-center justify-center gap-1 px-1 py-2 text-[10px] font-semibold transition-colors ${activeModule === id ? "text-[#1d5732]" : "text-[#89938b]"}`}
          >
            {activeModule === id ? (
              <span aria-hidden="true" className="absolute top-0 h-0.5 w-8 rounded-full bg-[#1d5732]" />
            ) : null}
            <Icon size={18} />
            <span className="truncate max-w-full">{label}</span>
          </button>
        ))}
      </nav>
    </main>
  );
}
