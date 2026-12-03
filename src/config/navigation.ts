import type { FooterLinkGroup, NavItem } from "@/types/navigation";

export const mainNavigation: NavItem[] = [
  { label: "Home", href: "/#hero" },
  { label: "About Us", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#quote" },
];

export const headerCta: NavItem = {
  label: "Get a Quote",
  href: "/#quote",
};

export const footerLinkGroups: FooterLinkGroup[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/#hero" },
      { label: "About Us", href: "/#about" },
      { label: "Projects", href: "/#projects" },
      { label: "How It Works", href: "/#process" },
      { label: "Testimonials", href: "/#testimonials" },
      { label: "CMS Portal", href: "/cms" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Residential Solar Installation", href: "/#service-residential" },
      { label: "Commercial Solar Solutions", href: "/#service-commercial" },
      { label: "Industrial Solar Systems", href: "/#service-industrial" },
      { label: "Solar Maintenance & Support", href: "/#service-maintenance" },
    ],
  },
];
