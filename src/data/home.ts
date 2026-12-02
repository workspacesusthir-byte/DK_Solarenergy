import type { HomePageContent } from "@/types/content";

export const homeContent: HomePageContent = {
  hero: {
    headline: "Powering a Brighter Tomorrow.",
    supportingText:
      "Smarter solar solutions for a cleaner, more sustainable future—thoughtfully engineered for homes, businesses, and industrial landscapes.",
    primaryCta: {
      label: "Explore Our Solutions",
      href: "#solutions",
    },
    secondaryCta: {
      label: "Talk to Our Experts",
      href: "#footer-contact",
    },
    image: {
      src: "/images/solar-panels/industrial-solar.jpg",
      alt: "Precision-engineered solar photovoltaic arrays set across sunlit green rolling hills",
    },
  },
  intro: {
    eyebrow: "About DK Solar & Energy",
    headline: "Clean Energy. Thoughtful Design.",
    paragraphs: [
      "At DK Solar & Energy, we approach renewable energy as both an engineering discipline and an architectural commitment. Every array is planned with care for site orientation, structural longevity, and clean visual integration.",
      "From private residences to commercial estates and industrial operations, we help property owners transition to dependable solar power with clarity, transparency, and lasting value.",
    ],
    pillars: [
      {
        title: "Sustainable Stewardship",
        description:
          "Practical clean-energy systems designed to reduce environmental footprint without compromising architectural poise.",
      },
      {
        title: "Dependable Engineering",
        description:
          "Carefully specified solar components and site-tailored layouts built for consistent everyday performance.",
      },
      {
        title: "Smarter Energy Choices",
        description:
          "Clear guidance from initial site evaluation through long-term energy independence.",
      },
    ],
    image: {
      src: "/images/solar-panels/residential-solar.jpg",
      alt: "Modern residential architecture featuring seamlessly integrated dark solar roof panels and green landscaping",
    },
  },
  solutions: {
    eyebrow: "Solar Solutions",
    headline: "Tailored Solar Energy for Every Scale.",
    description:
      "Flexible photovoltaic architectures configured around your property, daily energy profile, and long-term sustainability goals.",
    items: [
      {
        id: "solution-residential",
        index: "01",
        title: "Residential Solar",
        description:
          "Clean, low-profile rooftop solar arrays thoughtfully integrated into modern homes for quiet, reliable daily power.",
        href: "#footer-contact",
        ctaLabel: "Discover More",
        image: {
          src: "/images/solar-panels/residential-solar.jpg",
          alt: "Modern single-family residence with flush-mounted black rooftop solar panels",
        },
      },
      {
        id: "solution-commercial",
        index: "02",
        title: "Commercial Solar",
        description:
          "Scalable rooftop and campus installations tailored for office buildings, retail spaces, and commercial facilities.",
        href: "#footer-contact",
        ctaLabel: "Discover More",
        image: {
          src: "/images/solar-panels/commercial-solar.jpg",
          alt: "Contemporary corporate campus with neatly aligned rooftop commercial solar arrays",
        },
      },
      {
        id: "solution-industrial",
        index: "03",
        title: "Industrial Solar",
        description:
          "High-capacity ground-mount and wide-span arrays engineered to support demanding manufacturing and logistics operations.",
        href: "#footer-contact",
        ctaLabel: "Discover More",
        image: {
          src: "/images/solar-panels/industrial-solar.jpg",
          alt: "Large-scale industrial solar array spanning sunlit green terrain",
        },
      },
      {
        id: "solution-systems",
        index: "04",
        title: "Solar Power Systems",
        description:
          "Integrated photovoltaic hardware, energy management, and storage-ready architectures configured for resilient energy control.",
        href: "#footer-contact",
        ctaLabel: "Discover More",
        image: {
          src: "/images/projects/solar-engineering-detail.jpg",
          alt: "Close-up architectural detail of dark monocrystalline photovoltaic solar panels in golden sunlight",
        },
      },
    ],
  },
};
