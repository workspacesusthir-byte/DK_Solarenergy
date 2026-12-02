export interface ActionLink {
  label: string;
  href: string;
}

export interface MediaAsset {
  src: string;
  alt: string;
}

export interface StatMetric {
  value: string;
  label: string;
}

export interface HeroContent {
  kicker: string;
  headline: string;
  supportingText: string;
  primaryCta: ActionLink;
  secondaryCta: ActionLink;
  stats: StatMetric[];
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

export interface WhyChooseUsItem {
  index: string;
  title: string;
  description: string;
}

export interface WhyChooseUsContent {
  eyebrow: string;
  headline: string;
  description: string;
  image: MediaAsset;
  items: WhyChooseUsItem[];
}

export type ProjectCategory = "Residential" | "Commercial" | "Industrial";

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  capacity: string;
  annualOutput: string;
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
}

export interface TestimonialsContent {
  eyebrow: string;
  headline: string;
  description: string;
  items: TestimonialItem[];
}

export interface CtaContent {
  eyebrow: string;
  headline: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
}

export interface HomePageContent {
  hero: HeroContent;
  about: AboutContent;
  services: ServicesContent;
  whyChooseUs: WhyChooseUsContent;
  projects: ProjectsContent;
  process: ProcessContent;
  testimonials: TestimonialsContent;
  cta: CtaContent;
}
