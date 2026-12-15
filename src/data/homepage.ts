import { homeContent } from "@/data/home";
import type { HomePageContent, MediaAsset } from "@/types/content";

const homepageImages = {
  hero: {
    src: "/images/home/hero-odisha-solar.jpg",
    alt: "Monocrystalline rooftop solar array overlooking coastal palms in Odisha at twilight",
  },
  rooftop: {
    src: "/images/home/odisha-pm-surya-ghar.jpg",
    alt: "Modern Indian family home in Odisha with rooftop solar panels in warm golden sunlight",
  },
  urbanRooftops: {
    src: "/images/home/odisha-rooftop-after.jpg",
    alt: "Contemporary Bhubaneswar residential villa fitted with sleek rooftop solar panels",
  },
  urbanSolar: {
    src: "/images/home/solar-water-tower.jpg",
    alt: "Solar panels on an elevated structure surrounded by tropical greenery",
  },
  technicians: {
    src: "/images/home/odisha-consultation-solar.jpg",
    alt: "Rows of precision-angled rooftop solar panels reflecting golden sunset light",
  },
  industrial: {
    src: "/images/solar-panels/industrial-solar.jpg",
    alt: "Aerial view of a large industrial rooftop covered with solar panels",
  },
};

export const homepageSolarRoofBeforeImage: MediaAsset = {
  src: "/images/home/odisha-rooftop-before.jpg",
  alt: "Modern residential concrete RCC rooftop in Odisha before solar installation",
};

export const homepageSolarRoofAfterImage: MediaAsset = {
  src: "/images/home/odisha-rooftop-after.jpg",
  alt: "Modern residential concrete RCC rooftop in Odisha equipped with black monocrystalline solar panels",
};

export const homepageSolarRoofImage: MediaAsset = homepageSolarRoofAfterImage;

export const homepageContent: HomePageContent = {
  ...homeContent,
  hero: {
    ...homeContent.hero,
    kicker: "Rooftop solar · Odisha, India",
    headlineTop: "Solar for Odisha.",
    headlineHighlight: "Planned around you.",
    supportingText:
      "Clear, site-specific guidance for homes and businesses—from your roof and energy needs to the next steps.",
    primaryCta: {
      label: "Plan a solar consultation",
      href: "/contact#quote",
    },
    secondaryCta: {
      label: "Explore our services",
      href: "/services",
    },
    floatingHighlights: [
      {
        label: "01 / Homes",
        detail: "Start with your roof and electricity use.",
      },
      {
        label: "02 / Businesses",
        detail: "Plan around site conditions and power needs.",
      },
    ],
    image: homepageImages.hero,
  },
  about: {
    ...homeContent.about,
    eyebrow: "Odisha rooftop solar · Built for local roofs",
    headline: "Your roof. A clearer solar plan.",
    paragraphs: [
      "Understand roof suitability, net-metering steps with your Odisha DISCOM, and PM Surya Ghar requirements before you decide. Every plan starts with real site conditions.",
    ],
    image: homepageImages.urbanRooftops,
  },
  services: {
    ...homeContent.services,
    eyebrow: "Rooftop solar · Homes · Businesses · Industry",
    headline: "Solar, shaped around how you use energy.",
    description:
      "From a home roof to larger commercial and industrial sites, good planning starts with the property and its energy needs.",
    items: [
      {
        ...homeContent.services.items[0],
        title: "Residential Solar",
        description:
          "Explore a rooftop system planned around roof conditions, household electricity use, and your priorities.",
        image: homepageImages.rooftop,
      },
      {
        ...homeContent.services.items[1],
        title: "Commercial Solar",
        description:
          "Consider solar for offices, shops, and other commercial properties, with operations and daytime demand in view.",
        image: homepageImages.urbanSolar,
      },
      {
        ...homeContent.services.items[2],
        title: "Industrial Solar",
        description:
          "Assess options for facilities with larger and more complex energy needs; technical sizing depends on a site review.",
        image: homepageImages.industrial,
      },
      {
        ...homeContent.services.items[3],
        description:
          "Ask about ongoing checks and support for an existing rooftop system; confirm availability and scope directly.",
        image: homepageImages.technicians,
      },
    ],
  },
  projects: {
    ...homeContent.projects,
    items: [
      {
        ...homeContent.projects.items[0],
        image: {
          ...homepageImages.urbanRooftops,
          alt: "Illustrative rooftop solar panels on a residential villa in Odisha",
        },
      },
      {
        ...homeContent.projects.items[1],
        title: "Solar in an urban setting",
        summary:
          "An illustrative urban solar concept for discussing property conditions and site requirements.",
        image: {
          ...homepageImages.urbanSolar,
          alt: "Illustrative solar panels in an urban setting",
        },
      },
      {
        ...homeContent.projects.items[2],
        image: {
          ...homepageImages.rooftop,
          alt: "Illustrative rooftop solar panels on a modern Odisha family home",
        },
      },
      {
        ...homeContent.projects.items[3],
        image: {
          ...homepageImages.industrial,
          alt: "Illustrative aerial view of a large industrial rooftop covered with solar panels",
        },
      },
    ],
  },
  scheme: {
    ...homeContent.scheme,
    eyebrow: "PM Surya Ghar · Muft Bijli Yojana · Odisha",
    headline: "Subsidy clarity for Odisha homes.",
    description:
      "Eligible residential consumers can receive direct central subsidy up to ₹78,000 under PM Surya Ghar, alongside complementary Odisha state incentives via OREDA and DISCOM net metering.",
    points: [
      "Central DBT subsidy of ₹30,000 for 1 kW, ₹60,000 for 2 kW, and ₹78,000 max for 3 kW and above.",
      "Odisha homeowners may check additional state top-up incentives via OREDA with ALMM-approved components.",
      "Seamless grid sync across TPCODL, TPNODL, TPSODL, and TPWODL; final eligibility follows official portal rules.",
    ],
    ctaLabel: "Check official portal",
    ctaHref: "https://pmsuryaghar.gov.in/",
    sourceLabel: "pmsuryaghar.gov.in",
    sourceHref: "https://pmsuryaghar.gov.in/",
  },
  cta: {
    ...homeContent.cta,
    eyebrow: "Start your solar plan · Odisha",
    headline: "Start with your roof and power needs.",
    description:
      "Share your property type and approximate monthly bill—our Odisha solar team will map out realistic sizing, site checks, and next steps.",
    backgroundImage: homepageImages.technicians,
  },
};
