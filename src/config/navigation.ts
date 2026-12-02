import type { FooterLinkGroup, NavItem } from "@/types/navigation";

export const mainNavigation: NavItem[] = [
  { label: "Home", href: "/#hero" },
  { label: "About Us", href: "/#about" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Projects", href: "/#solutions" },
  { label: "Contact", href: "/#footer-contact" },
];

export const headerCta: NavItem = {
  label: "Get a Free Consultation",
  href: "/#footer-contact",
};

export const footerLinkGroups: FooterLinkGroup[] = [
  {
    title: "Navigation",
    links: [
      { label: "Home", href: "/#hero" },
      { label: "About Us", href: "/#about" },
      { label: "Solutions", href: "/#solutions" },
      { label: "CMS Portal", href: "/cms" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Residential Solar", href: "/#solution-residential" },
      { label: "Commercial Solar", href: "/#solution-commercial" },
      { label: "Industrial Solar", href: "/#solution-industrial" },
      { label: "Solar Power Systems", href: "/#solution-systems" },
    ],
  },
];
