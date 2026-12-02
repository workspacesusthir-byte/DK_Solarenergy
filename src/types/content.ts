export interface ActionLink {
  label: string;
  href: string;
}

export interface HeroContent {
  headline: string;
  supportingText: string;
  primaryCta: ActionLink;
  secondaryCta: ActionLink;
  image: {
    src: string;
    alt: string;
  };
}

export interface IntroContent {
  eyebrow: string;
  headline: string;
  paragraphs: string[];
  pillars: {
    title: string;
    description: string;
  }[];
  image: {
    src: string;
    alt: string;
  };
}

export interface SolutionItem {
  id: string;
  index: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  image: {
    src: string;
    alt: string;
  };
}

export interface SolutionsContent {
  eyebrow: string;
  headline: string;
  description: string;
  items: SolutionItem[];
}

export interface HomePageContent {
  hero: HeroContent;
  intro: IntroContent;
  solutions: SolutionsContent;
}
