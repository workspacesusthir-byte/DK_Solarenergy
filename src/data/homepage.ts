import { homeContent } from "@/data/home";
import type { HomePageContent, MediaAsset } from "@/types/content";

const homepageImages = {
  rooftop: {
    src: "/images/home/roof-solar-srinagar.jpg",
    alt: "Solar panels on a residential rooftop in Srinagar, India",
  },
  urbanRooftops: {
    src: "/images/home/rooftops-mehsana.jpg",
    alt: "Rooftop solar panels across concrete homes in Mehsana, Gujarat, India",
  },
  urbanSolar: {
    src: "/images/home/solar-water-tower.jpg",
    alt: "Solar panels on a water tower in Thiruvananthapuram, India",
  },
  technicians: {
    src: "/images/home/solar-technicians.jpg",
    alt: "Solar technicians working among rooftop panels; location not specified",
  },
  industrial: {
    src: "/images/solar-panels/industrial-solar.jpg",
    alt: "Aerial view of a large industrial rooftop covered with solar panels",
  },
};

export const homepageSolarRoofImage: MediaAsset = {
  src: "/images/home/rooftops-howrah.jpg",
  alt: "Urban rooftops in Howrah, West Bengal, India",
};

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
      href: "#services",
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
    image: {
      src: "/images/solar-panels/commercial-solar.jpg",
      alt: "Solar panels covering a large commercial rooftop beneath a cloudy sky",
    },
  },
  about: {
    ...homeContent.about,
    eyebrow: "Odisha rooftop solar · PM Surya Ghar",
    headline: "Your roof. A clearer solar plan.",
    paragraphs: [
      "Understand roof suitability, installation steps and PM Surya Ghar requirements before you decide. Eligibility and assistance depend on current official scheme rules.",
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
          alt: "Illustrative rooftop solar panels on concrete homes in Mehsana, Gujarat, India",
        },
      },
      {
        ...homeContent.projects.items[1],
        title: "Solar in an urban setting",
        summary:
          "An illustrative urban solar concept for discussing property conditions and site requirements.",
        image: {
          ...homepageImages.urbanSolar,
          alt: "Illustrative solar panels on a water tower in Thiruvananthapuram, India",
        },
      },
      {
        ...homeContent.projects.items[2],
        image: {
          ...homepageImages.rooftop,
          alt: "Illustrative solar panels on a residential rooftop in Srinagar, India",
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
  cta: {
    ...homeContent.cta,
    backgroundImage: homepageImages.technicians,
  },
};
