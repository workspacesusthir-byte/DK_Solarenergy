import type { FooterLinkGroup, NavItem } from "@/types/navigation";

export const mainNavigation: NavItem[] = [
  { label: "Home", href: "/#hero" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Solar Concepts", href: "/projects" },
  { label: "Solar Schemes", href: "/government-schemes" },
  { label: "Contact", href: "/contact" },
];

export const headerCta: NavItem = {
  label: "Solar Consultation",
  href: "/contact",
};

export const footerLinkGroups: FooterLinkGroup[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/#hero" },
      { label: "About", href: "/about" },
      { label: "Solar Concepts", href: "/projects" },
      { label: "Solar Schemes", href: "/government-schemes" },
      { label: "How It Works", href: "/#process" },
      { label: "CMS Portal", href: "/cms" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Residential Solar Installation", href: "/services#service-residential" },
      { label: "Commercial Solar Solutions", href: "/services#service-commercial" },
      { label: "Industrial Solar Systems", href: "/services#service-industrial" },
      { label: "Solar Maintenance & Support", href: "/services#service-maintenance" },
    ],
  },
];
