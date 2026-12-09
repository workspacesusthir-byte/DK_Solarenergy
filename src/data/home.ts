import type { HomePageContent } from "@/types/content";

export const homeContent: HomePageContent = {
  hero: {
    kicker: "Residential and commercial rooftop solar · Odisha",
    headlineTop: "Solar for your roof,",
    headlineHighlight: "planned around you.",
    supportingText:
      "Understand your rooftop options, site requirements, and installation steps before you decide.",
    primaryCta: {
      label: "Get a Solar Consultation",
      href: "/contact#quote",
    },
    secondaryCta: {
      label: "Explore Solar Services",
      href: "/services",
    },
    floatingHighlights: [
      {
        label: "For homeowners",
        detail: "Options shaped around your roof and energy use.",
      },
      {
        label: "For businesses",
        detail: "Start with site conditions and power needs.",
      },
    ],
    image: {
      src: "/images/hero/hero-solar-estate.jpg",
      alt: "Rooftop solar panels on a residential home in India",
    },
  },
  about: {
    eyebrow: "DK Solar & Energy · Odisha",
    headline: "Solar decisions, made clearer.",
    paragraphs: [
      "DK Solar & Energy helps homeowners and businesses across Odisha explore rooftop solar—from site requirements to installation planning.",
      "Every property and electricity profile is different. We explain the options, practical steps, and relevant scheme requirements before you decide.",
    ],
    mission:
      "Make rooftop solar easier to understand with clear, property-specific guidance.",
    vision:
      "Help more Odisha homes and businesses assess solar with confidence and realistic expectations.",
    strengths: [
      {
        title: "Start with your property",
        description:
          "Review roof conditions, electricity use, and priorities before comparing system options.",
      },
      {
        title: "Know what comes next",
        description:
          "Understand installation, utility coordination, and which scheme questions to verify.",
      },
    ],
    image: {
      src: "/images/projects/project-stone-pavilion.jpg",
      alt: "Illustrative rooftop solar concept on a flat concrete roof in India",
    },
  },
  services: {
    eyebrow: "Residential · Commercial · Industrial",
    headline: "Solar options for homes and businesses.",
    description:
      "Start with the building, the electricity use, and the practical requirements of each site.",
    items: [
      {
        id: "service-residential",
        index: "01",
        title: "Residential Solar Installation",
        description:
          "Explore a rooftop system planned around your roof, household electricity use, and goals.",
        highlights: [
          "Review roof and shade conditions",
          "Compare suitable system options",
          "Check utility and scheme requirements",
        ],
        serviceType: "Residential Solar Installation",
        image: {
          src: "/images/solar-panels/residential-solar.jpg",
          alt: "Solar panels mounted on the roof of a home in India",
        },
      },
      {
        id: "service-commercial",
        index: "02",
        title: "Commercial Solar Solutions",
        description:
          "Explore rooftop solar for offices, shops, and other commercial properties.",
        highlights: [
          "Review roof space and power use",
          "Plan around business operations",
          "Understand site requirements",
        ],
        serviceType: "Commercial Solar Solutions",
        image: {
          src: "/images/solar-panels/commercial-solar.jpg",
          alt: "Solar panels on an elevated urban rooftop surrounded by tropical greenery",
        },
      },
      {
        id: "service-industrial",
        index: "03",
        title: "Industrial Solar Systems",
        description:
          "Assess solar options for facilities with larger and more complex energy needs.",
        highlights: [
          "Review roof or site conditions",
          "Discuss load profile and system sizing",
          "Check utility coordination needs",
        ],
        serviceType: "Industrial Solar Systems",
        image: {
          src: "/images/solar-panels/industrial-solar.jpg",
          alt: "Workers in hard hats and reflective vests installing panels on a large rooftop",
        },
      },
      {
        id: "service-maintenance",
        index: "04",
        title: "Solar Maintenance and Support",
        description:
          "Ask about ongoing care for an existing rooftop solar system.",
        highlights: [
          "Review operation and upkeep",
          "Check product warranty terms",
          "Confirm service scope and availability",
        ],
        serviceType: "Solar Maintenance and Support",
        image: {
          src: "/images/projects/solar-engineering-detail.jpg",
          alt: "Solar panels beneath a partly cloudy sky with trees in the background",
        },
      },
    ],
  },
  whyChooseUs: {
    eyebrow: "Why DK Solar",
    headline: "Make the decision with clearer information.",
    description:
      "Solar works best when the system, property, and expectations are considered together.",
    items: [
      {
        index: "01",
        icon: "shield",
        title: "Odisha-focused guidance",
        description:
          "Explore rooftop solar options with Odisha homes and businesses in mind.",
      },
      {
        index: "02",
        icon: "cpu",
        title: "Site-specific planning",
        description:
          "Compare system options against roof conditions, electricity use, and product information.",
      },
      {
        index: "03",
        icon: "trending",
        title: "Clear expectations",
        description:
          "Ask how usage, tariffs, weather, and scheme rules affect any estimate.",
      },
      {
        index: "04",
        icon: "wrench",
        title: "Practical next steps",
        description:
          "Understand installation coordination, system care, and available support options.",
      },
    ],
  },
  projects: {
    eyebrow: "Illustrative solar concepts",
    headline: "See what solar planning can consider.",
    description:
      "These visuals are design concepts, not completed DK Solar installations or customer case studies.",
    items: [
      {
        id: "proj-hillside-estate",
        title: "Rooftop solar for a home",
        category: "Residential",
        summary:
          "A residential concept shaped by roof area, shade, and household electricity use.",
        scope: [
          "Review roof area and shading",
          "Discuss household energy use",
          "Compare system and inverter options",
        ],
        image: {
          src: "/images/projects/project-stone-pavilion.jpg",
          alt: "Illustrative rooftop solar concept on a flat concrete roof in India",
        },
      },
      {
        id: "proj-veridian-campus",
        title: "Solar for a commercial roof",
        category: "Commercial",
        summary:
          "A commercial concept for discussing roof space, daytime demand, and site requirements.",
        scope: [
          "Review available roof space",
          "Understand site load profile",
          "Plan a site-specific assessment",
        ],
        image: {
          src: "/images/solar-panels/commercial-solar.jpg",
          alt: "Illustrative solar panels on an elevated urban rooftop",
        },
      },
      {
        id: "proj-meadow-villa",
        title: "Solar for a family home",
        category: "Residential",
        summary:
          "A second home concept showing how layout and energy needs shape a solar plan.",
        scope: [
          "Review roof structure and orientation",
          "Discuss current and future energy use",
          "Check applicable utility processes",
        ],
        image: {
          src: "/images/solar-panels/residential-solar.jpg",
          alt: "Illustrative rooftop solar panels on a home in India",
        },
      },
      {
        id: "proj-suncrest-industrial",
        title: "Solar for an industrial facility",
        category: "Industrial",
        summary:
          "An industrial concept for early discussion; engineering and system sizing are site-specific.",
        scope: [
          "Review roof or land availability",
          "Assess facility energy requirements",
          "Plan detailed technical evaluation",
        ],
        image: {
          src: "/images/solar-panels/industrial-solar.jpg",
          alt: "Illustrative rooftop solar installation with workers in safety gear",
        },
      },
    ],
  },
  process: {
    eyebrow: "The process",
    headline: "Four steps from enquiry to handover.",
    description:
      "The sequence is straightforward. Site conditions, approvals, and timelines vary by project.",
    steps: [
      {
        step: "01",
        title: "Discuss your needs",
        duration: "First conversation",
        description:
          "Share your property type, electricity use, and priorities.",
        deliverable: "Clarify the brief",
      },
      {
        step: "02",
        title: "Review the site",
        duration: "Before a proposal",
        description:
          "Check roof, shade, electrical, and utility requirements.",
        deliverable: "Identify site needs",
      },
      {
        step: "03",
        title: "Plan installation",
        duration: "After approvals",
        description:
          "Coordinate the agreed system design with applicable approvals.",
        deliverable: "Prepare for installation",
      },
      {
        step: "04",
        title: "Handover and support",
        duration: "After installation",
        description:
          "Review system operation, warranty terms, and available support.",
        deliverable: "Know how to proceed",
      },
    ],
  },
  testimonials: {
    eyebrow: "Customer stories",
    headline: "Hear from solar customers.",
    items: [],
  },
  scheme: {
    eyebrow: "PM Surya Ghar · Official Government Scheme",
    headline: "Check PM Surya Ghar before planning rooftop solar.",
    description:
      "Eligible households may receive central financial assistance under current scheme rules. Check household requirements, vendor guidance, and application steps on the official portal.",
    points: [
      "Confirm eligibility and current application details on the official portal.",
      "Review vendor, installation, and documentation requirements before proceeding.",
      "DK Solar can discuss installation; the government decides scheme eligibility and assistance.",
    ],
    ctaLabel: "Check the official scheme",
    ctaHref: "https://pmsuryaghar.gov.in/",
    sourceLabel: "Official National Portal for Rooftop Solar",
    sourceHref: "https://pmsuryaghar.gov.in/",
  },
  cta: {
    eyebrow: "Solar in Odisha",
    headline: "Start with your property and power needs.",
    description:
      "Share a few details to prepare an email for DK Solar. Review it and send it from your email app.",
    highlights: [
      "Discuss rooftop options for your property",
      "Understand installation and utility steps",
      "Ask which scheme requirements to verify",
    ],
    ctaLabel: "Prepare your enquiry",
    backgroundImage: {
      src: "/images/solar-panels/industrial-solar.jpg",
      alt: "Aerial view of an industrial rooftop covered with solar panels",
    },
  },
};
