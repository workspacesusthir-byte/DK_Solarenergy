import type { HomePageContent } from "@/types/content";

export const homeContent: HomePageContent = {
  hero: {
    kicker: "Solar energy for homes and businesses across Odisha",
    headlineTop: "Turn Sunlight Into",
    headlineHighlight: "Everyday Power.",
    supportingText:
      "Explore rooftop solar designed around your property, your electricity use, and a cleaner energy future.",
    primaryCta: {
      label: "Get a Free Quote",
      href: "#quote",
    },
    secondaryCta: {
      label: "Explore Our Solutions",
      href: "#services",
    },
    floatingHighlights: [
      {
        label: "For Odisha homes",
        detail: "Understand rooftop solar options for your household.",
      },
      {
        label: "Local guidance",
        detail: "Get help navigating the solar installation process.",
      },
    ],
    image: {
      src: "/images/hero/hero-solar-estate.jpg",
      alt: "Solar panels on a rooftop beneath the evening sun",
    },
  },
  about: {
    eyebrow: "About DK Solar & Energy · Odisha",
    headline: "Turn Sunlight Into Savings.",
    paragraphs: [
      "DK Solar helps households and businesses in Odisha explore rooftop solar that fits their building, energy needs, and budget.",
      "From understanding system options to navigating installation steps, our team makes the move to cleaner energy clearer. Any bill reduction depends on your system, usage, tariff, and operating conditions.",
    ],
    strengths: [
      {
        title: "Designed for your property",
        description:
          "Start with your roof, electricity use, and priorities before comparing suitable solar options.",
      },
      {
        title: "Guidance through the process",
        description:
          "Get clear information about installation steps, utility coordination, and scheme requirements.",
      },
    ],
    image: {
      src: "/images/projects/project-stone-pavilion.jpg",
      alt: "Illustration of a home illuminated by sunlight and rooftop solar",
    },
  },
  services: {
    eyebrow: "Our Services",
    headline: "Solar solutions for the way Odisha works.",
    description:
      "Explore rooftop solar for homes, commercial properties, and industrial facilities, with support shaped around each site.",
    items: [
      {
        id: "service-residential",
        index: "01",
        title: "Residential Solar Installation",
        description:
          "Explore rooftop solar options for Odisha households, based on roof conditions, electricity use, and your goals.",
        highlights: [
          "Discuss your roof and household electricity use",
          "Compare suitable system configurations",
          "Understand utility and scheme steps",
        ],
        serviceType: "Residential Solar Installation",
        image: {
          src: "/images/solar-panels/residential-solar.jpg",
          alt: "Modern residential home with seamlessly integrated dark rooftop solar panels",
        },
      },
      {
        id: "service-commercial",
        index: "02",
        title: "Commercial Solar Solutions",
        description:
          "Consider rooftop solar for offices, shops, institutions, and other commercial properties.",
        highlights: [
          "Review site and daytime energy needs",
          "Explore rooftop system options",
          "Plan installation around operations",
        ],
        serviceType: "Commercial Solar Solutions",
        image: {
          src: "/images/solar-panels/commercial-solar.jpg",
          alt: "Contemporary commercial campus featuring aligned rooftop photovoltaic arrays",
        },
      },
      {
        id: "service-industrial",
        index: "03",
        title: "Industrial Solar Systems",
        description:
          "Assess solar possibilities for industrial facilities and larger energy requirements.",
        highlights: [
          "Review roof or available-site conditions",
          "Discuss load profile and system sizing",
          "Plan utility coordination requirements",
        ],
        serviceType: "Industrial Solar Systems",
        image: {
          src: "/images/solar-panels/industrial-solar.jpg",
          alt: "Expansive precision-engineered industrial solar array spanning sunlit green rolling hills",
        },
      },
      {
        id: "service-maintenance",
        index: "04",
        title: "Solar Maintenance and Support",
        description:
          "Get assistance understanding ongoing care and support needs for a rooftop solar system.",
        highlights: [
          "Discuss system operation and upkeep",
          "Understand product warranty terms",
          "Ask about service and support options",
        ],
        serviceType: "Solar Maintenance and Support",
        image: {
          src: "/images/projects/solar-engineering-detail.jpg",
          alt: "Close-up detail of high-efficiency dark monocrystalline solar panels in golden sunlight",
        },
      },
    ],
  },
  whyChooseUs: {
    eyebrow: "Why Choose Us",
    headline: "A clearer path to solar.",
    description:
      "Choosing solar is a significant decision. We focus on clear information, careful planning, and support through each step.",
    items: [
      {
        index: "01",
        icon: "shield",
        title: "Local guidance",
        description:
          "Speak with a team focused on solar options for Odisha homes and businesses.",
      },
      {
        index: "02",
        icon: "cpu",
        title: "Thoughtful system choices",
        description:
          "Compare system components and warranties using the product information provided for your proposal.",
      },
      {
        index: "03",
        icon: "trending",
        title: "Transparent expectations",
        description:
          "Savings vary with system size, energy use, tariffs, weather, and scheme eligibility; ask for assumptions behind any estimate.",
      },
      {
        index: "04",
        icon: "wrench",
        title: "Support beyond selection",
        description:
          "Get help understanding installation coordination, operating needs, and available support options.",
      },
    ],
  },
  projects: {
    eyebrow: "Solar possibilities",
    headline: "Ideas for homes and businesses.",
    description:
      "Illustrative concepts show how solar can suit different properties. These visuals are not completed DK Solar projects or customer case studies.",
    items: [
      {
        id: "proj-hillside-estate",
        title: "Rooftop solar for a home",
        category: "Residential",
        summary:
          "A concept for integrating rooftop modules with a residential property. Final design depends on the roof, shading, and household requirements.",
        scope: [
          "Review roof area and shading",
          "Discuss household energy use",
          "Compare system and inverter options",
        ],
        image: {
          src: "/images/projects/project-stone-pavilion.jpg",
          alt: "Illustrative residential rooftop solar concept",
        },
      },
      {
        id: "proj-veridian-campus",
        title: "Solar for a commercial roof",
        category: "Commercial",
        summary:
          "An illustrative commercial rooftop concept. Actual feasibility depends on site conditions, energy use, and utility requirements.",
        scope: [
          "Review available roof space",
          "Understand site load profile",
          "Plan a site-specific assessment",
        ],
        image: {
          src: "/images/solar-panels/commercial-solar.jpg",
          alt: "Illustrative commercial rooftop solar concept",
        },
      },
      {
        id: "proj-meadow-villa",
        title: "Solar for a family home",
        category: "Residential",
        summary:
          "A second residential concept illustrating how a rooftop system could be planned around a home's layout and energy needs.",
        scope: [
          "Review roof structure and orientation",
          "Discuss current and future energy use",
          "Check applicable utility processes",
        ],
        image: {
          src: "/images/solar-panels/residential-solar.jpg",
          alt: "Illustrative home with rooftop solar panels",
        },
      },
      {
        id: "proj-suncrest-industrial",
        title: "Solar for an industrial facility",
        category: "Industrial",
        summary:
          "An industrial solar concept for discussion. Engineering, system size, and performance must be determined for each facility.",
        scope: [
          "Review roof or land availability",
          "Assess facility energy requirements",
          "Plan detailed technical evaluation",
        ],
        image: {
          src: "/images/solar-panels/industrial-solar.jpg",
          alt: "Illustrative industrial solar concept",
        },
      },
    ],
  },
  process: {
    eyebrow: "How It Works",
    headline: "From First Conversation to Clean Power.",
    description:
      "A straightforward overview of the conversations and checks involved in planning a rooftop solar installation.",
    steps: [
      {
        step: "01",
        title: "Consultation",
        duration: "Start with a conversation",
        description:
          "Share your property details, electricity use, and priorities so suitable options can be discussed.",
        deliverable: "Understand your requirements",
      },
      {
        step: "02",
        title: "Site Assessment",
        duration: "Site-specific",
        description:
          "Review roof conditions, shading, electrical setup, and utility requirements before finalizing a proposal.",
        deliverable: "Review site requirements",
      },
      {
        step: "03",
        title: "Installation",
        duration: "After approvals",
        description:
          "Installation planning follows the agreed design, applicable approvals, and product requirements.",
        deliverable: "Coordinate the installation",
      },
      {
        step: "04",
        title: "Activation & Support",
        duration: "After installation",
        description:
          "Understand system operation, applicable warranty terms, and the support available for your installation.",
        deliverable: "Know what comes next",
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
    headline: "Explore rooftop solar under PM Surya Ghar.",
    description:
      "PM Surya Ghar: Muft Bijli Yojana is a Government of India initiative supporting eligible households in adopting rooftop solar. Subsidy assistance, eligibility, application steps, and availability are governed by current official scheme rules.",
    points: [
      "Check the latest eligibility and application guidance on the official portal.",
      "Review current subsidy terms there; assistance is subject to eligibility and applicable rules.",
      "DK Solar can help you understand the installation steps and questions to ask before proceeding.",
    ],
    ctaLabel: "Explore PM Surya Ghar Scheme",
    ctaHref: "https://pmsuryaghar.gov.in/",
    sourceLabel: "Official National Portal for Rooftop Solar",
    sourceHref: "https://pmsuryaghar.gov.in/",
  },
  cta: {
    eyebrow: "Solar in Odisha",
    headline: "Let’s explore solar for your property.",
    description:
      "Tell us a little about your property and energy needs. We’ll help you understand the next steps for exploring solar.",
    highlights: [
      "Discuss rooftop options for your property",
      "Understand installation and utility steps",
      "Ask about PM Surya Ghar scheme guidance",
    ],
    ctaLabel: "Request a Solar Consultation",
    backgroundImage: {
      src: "/images/solar-panels/industrial-solar.jpg",
      alt: "Solar panels in warm evening light",
    },
  },
};
