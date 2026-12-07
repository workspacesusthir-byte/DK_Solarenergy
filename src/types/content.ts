export interface ActionLink {
  label: string;
  href: string;
}

export interface MediaAsset {
  src: string;
  alt: string;
}

export interface CounterMetric {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  label: string;
  detail?: string;
}

export interface HeroContent {
  kicker: string;
  headlineTop: string;
  headlineHighlight: string;
  supportingText: string;
  primaryCta: ActionLink;
  secondaryCta: ActionLink;
  floatingHighlights: Array<{
    label: string;
    detail: string;
  }>;
  image: MediaAsset;
}

export interface StrengthItem {
  title: string;
  description: string;
}

export interface AboutContent {
  eyebrow: string;
  headline: string;
  paragraphs: string[];
  mission: string;
  vision: string;
  strengths: StrengthItem[];
  image: MediaAsset;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  highlights: string[];
  serviceType: string;
  image: MediaAsset;
}

export interface ServicesContent {
  eyebrow: string;
  headline: string;
  description: string;
  items: ServiceItem[];
}

export type WhyChooseIcon = "shield" | "cpu" | "trending" | "wrench";

export interface WhyChooseUsItem {
  index: string;
  icon: WhyChooseIcon;
  title: string;
  description: string;
}

export interface WhyChooseUsContent {
  eyebrow: string;
  headline: string;
  description: string;
  items: WhyChooseUsItem[];
}

export type ProjectCategory = "Residential" | "Commercial" | "Industrial";

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  location?: string;
  capacity?: string;
  annualOutput?: string;
  summary: string;
  scope: string[];
  image: MediaAsset;
}

export interface ProjectsContent {
  eyebrow: string;
  headline: string;
  description: string;
  items: ProjectItem[];
}

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  description: string;
  deliverable: string;
}

export interface ProcessContent {
  eyebrow: string;
  headline: string;
  description: string;
  steps: ProcessStep[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  location: string;
  systemMeta: string;
  savingsOutcome: string;
}

export interface TestimonialsContent {
  eyebrow: string;
  headline: string;
  items: TestimonialItem[];
}

export interface CtaContent {
  eyebrow: string;
  headline: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  backgroundImage: MediaAsset;
}

export interface HomePageContent {
  hero: HeroContent;
  about: AboutContent;
  services: ServicesContent;
  whyChooseUs: WhyChooseUsContent;
  projects: ProjectsContent;
  process: ProcessContent;
  testimonials: TestimonialsContent;
  scheme: {
    eyebrow: string;
    headline: string;
    description: string;
    points: string[];
    ctaLabel: string;
    ctaHref: string;
    sourceLabel: string;
    sourceHref: string;
  };
  cta: CtaContent;
}
