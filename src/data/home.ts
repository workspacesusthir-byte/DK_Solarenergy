import type { HomePageContent } from "@/types/content";

export const homeContent: HomePageContent = {
  hero: {
    kicker: "Next-Generation Solar Engineering · Residential, Commercial & Industrial",
    headlineTop: "Powering Tomorrow With",
    headlineHighlight: "Pure Sunlight.",
    supportingText:
      "Architectural solar installations engineered for radical energy savings, resilient storage, and effortless decades-long performance.",
    primaryCta: {
      label: "Get a Free Quote",
      href: "#quote",
    },
    secondaryCta: {
      label: "Explore Our Solutions",
      href: "#services",
    },
    floatingMetrics: [
      {
        value: 2400,
        suffix: "+",
        label: "Installations Delivered",
        detail: "Across residential estates & industrial campuses",
      },
      {
        value: 48.6,
        suffix: " MW",
        decimals: 1,
        label: "Clean Capacity Active",
        detail: "Live fleet telemetry at 99.4% uptime",
      },
    ],
    image: {
      src: "/images/hero/hero-solar-estate.jpg",
      alt: "Architectural solar panel installation integrated onto a modern timber-and-stone estate overlooking green hills at golden hour",
    },
  },
  about: {
    eyebrow: "About DK Solar & Energy",
    headline: "Architectural Solar Systems Built Around Real Physics, Not Guesswork.",
    paragraphs: [
      "DK Solar & Energy unites structural engineering, precision photovoltaic design, and white-glove installation for homeowners and enterprise operators who demand lasting energy independence.",
      "Every project starts with satellite irradiance mapping, structural load verification, and conservative yield modeling—so your array looks intentional on your roofline and performs beyond expectations for 25+ years.",
    ],
    overlayStat: {
      value: "25-Year",
      label: "Output & Workmanship Assurance",
      detail: "Tier-1 N-type monocrystalline modules paired with continuous fleet diagnostics.",
    },
    metrics: [
      { value: 2400, suffix: "+", label: "Completed Arrays" },
      { value: 48, suffix: " MW", label: "Clean Capacity" },
      { value: 18, suffix: "+", label: "Years Engineering" },
    ],
    strengths: [
      {
        title: "In-House Master Engineers",
        description:
          "Licensed solar architects and master electricians handle design, permitting, and grid interconnection end to end.",
      },
      {
        title: "Clean Architectural Integration",
        description:
          "Concealed conduit runs, flush low-profile racking, and matte all-black modules tailored to contemporary facades.",
      },
    ],
    image: {
      src: "/images/projects/project-stone-pavilion.jpg",
      alt: "Modern limestone and timber residence featuring flush-mounted black rooftop solar panels in warm sunlight",
    },
  },
  services: {
    eyebrow: "Our Services",
    headline: "Precision Solar Architecture at Every Scale.",
    description:
      "Four specialized divisions engineered around distinct building envelopes, load profiles, and long-term capital efficiency.",
    items: [
      {
        id: "service-residential",
        index: "01",
        title: "Residential Solar Installation",
        description:
          "Flush all-black rooftop arrays paired with intelligent home battery storage and EV charging—engineered to erase up to 85% of monthly utility bills.",
        highlights: [
          "3D shade and azimuth yield simulation",
          "Whole-home battery backup & EV integration",
          "End-to-end permitting and utility approval",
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
          "High-yield rooftop and solar carport deployments crafted for office campuses, retail portfolios, and hospitality properties seeking predictable daytime energy.",
        highlights: [
          "Peak-demand charge shaving",
          "Non-penetrating aerodynamic racking",
          "Zero disruption to daily business operations",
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
          "Utility-scale ground-mount and wide-span roof power plants engineered for continuous multi-shift manufacturing, cold storage, and logistics operations.",
        highlights: [
          "Megawatt-grade substation & SCADA integration",
          "Single-axis tracking & bifacial high-output modules",
          "Engineered for heavy industrial power quality",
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
          "Continuous remote string telemetry, thermal drone diagnostics, inverter servicing, and preventive care to keep existing arrays operating at peak yield.",
        highlights: [
          "24/7 real-time anomaly detection & alerts",
          "Annual thermal imaging and electrical audits",
          "Priority warranty servicing & panel care",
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
    headline: "Engineered Beyond Industry Standards.",
    description:
      "Solar infrastructure is a quarter-century commitment. Every detail—from silicon cell selection to roof flashing geometry—is built to outperform.",
    items: [
      {
        index: "01",
        icon: "shield",
        metric: { value: 100, suffix: "%" },
        metricLabel: "In-House Certified Teams",
        title: "Experienced Professionals",
        description:
          "Dedicated structural engineers, NABCEP-certified designers, and master electricians execute your build—never unvetted subcontractors.",
      },
      {
        index: "02",
        icon: "cpu",
        metric: { value: 22.8, suffix: "%", decimals: 1 },
        metricLabel: "Peak Module Efficiency",
        title: "Quality Solar Products",
        description:
          "Tier-1 N-type monocrystalline cells, hybrid micro-inverters, and marine-grade anodized aluminum racking rated for extreme weather.",
      },
      {
        index: "03",
        icon: "trending",
        metric: { value: 82, suffix: "%" },
        metricLabel: "Typical Bill Reduction",
        title: "Cost-Effective Solutions",
        description:
          "Right-sized system architecture maximizes kilowatt-hour output per square meter with transparent payback and incentive optimization.",
      },
      {
        index: "04",
        icon: "wrench",
        metric: { value: 99.4, suffix: "%", decimals: 1 },
        metricLabel: "Measured Fleet Uptime",
        title: "Reliable Installation & Support",
        description:
          "Watertight roof integration, clean hidden conduit work, predictable installation timelines, and responsive lifetime monitoring.",
      },
    ],
  },
  projects: {
    eyebrow: "Selected Works",
    headline: "Landmark Solar Installations.",
    description:
      "A curated portfolio of residential estates, commercial campuses, and utility-grade industrial arrays producing clean power every day.",
    items: [
      {
        id: "proj-hillside-estate",
        title: "Oakridge Architectural Residence",
        category: "Residential",
        location: "Austin, Texas",
        capacity: "14.4 kW + 27 kWh Storage",
        annualOutput: "21,800 kWh / yr",
        summary:
          "Flush-mounted matte black rooftop array integrated seamlessly into cedar-and-limestone architecture with dual battery backup for 84% annual grid offset.",
        scope: [
          "36 high-efficiency 400W N-type monocrystalline panels",
          "Whole-home battery backup with millisecond outage switchover",
          "Concealed attic conduit routing preserving exterior facade lines",
        ],
        image: {
          src: "/images/projects/project-stone-pavilion.jpg",
          alt: "Oakridge Architectural Residence featuring flush black rooftop solar panels",
        },
      },
      {
        id: "proj-veridian-campus",
        title: "Veridian Corporate Campus",
        category: "Commercial",
        location: "Phoenix, Arizona",
        capacity: "420 kW Rooftop Array",
        annualOutput: "715,000 kWh / yr",
        summary:
          "Low-ballast commercial rooftop deployment shaving peak daytime cooling demand across three interconnected architectural office buildings.",
        scope: [
          "Non-penetrating wind-tunnel-tested ballasted racking",
          "Live building energy dashboard & peak-tariff automation",
          "Completed with zero downtime during active business operations",
        ],
        image: {
          src: "/images/solar-panels/commercial-solar.jpg",
          alt: "Veridian Corporate Campus rooftop solar array across modern concrete office buildings",
        },
      },
      {
        id: "proj-meadow-villa",
        title: "Meadowbrook Modern Estate",
        category: "Residential",
        location: "Denver, Colorado",
        capacity: "10.8 kW Rooftop Array",
        annualOutput: "16,200 kWh / yr",
        summary:
          "Heavy snow-load rated bifacial rooftop installation paired with solar-priority EV home charging for predictable four-season savings.",
        scope: [
          "27 reinforced bifacial panels rated for alpine snow loads",
          "Smart solar-excess EV home charging integration",
          "Three-week turnaround from engineering approval to activation",
        ],
        image: {
          src: "/images/solar-panels/residential-solar.jpg",
          alt: "Meadowbrook Modern Estate with dark solar roof panels and green garden",
        },
      },
      {
        id: "proj-suncrest-industrial",
        title: "Suncrest Industrial Power Field",
        category: "Industrial",
        location: "Bakersfield, California",
        capacity: "2.6 MW Ground-Mount",
        annualOutput: "4.8 GWh / yr",
        summary:
          "Utility-grade ground-mounted solar field engineered to power high-load automated logistics and cold-storage distribution lines.",
        scope: [
          "Single-axis tracking rows maximizing morning and late-day yield",
          "Medium-voltage substation tie-in with real-time SCADA telemetry",
          "Automated preventive maintenance and dry-cleaning schedule",
        ],
        image: {
          src: "/images/solar-panels/industrial-solar.jpg",
          alt: "Suncrest Industrial Power Field across rolling sunlit green hills",
        },
      },
    ],
  },
  process: {
    eyebrow: "How It Works",
    headline: "From First Conversation to Clean Power.",
    description:
      "One accountable team guides engineering, permitting, installation, and utility activation with full visibility at every milestone.",
    steps: [
      {
        step: "01",
        title: "Consultation",
        duration: "Day 1 – 2",
        description:
          "We analyze your electricity usage, property layout, and sustainability goals to build a tailored savings model.",
        deliverable: "Custom Savings & Sizing Blueprint",
      },
      {
        step: "02",
        title: "Site Assessment",
        duration: "Week 1 – 2",
        description:
          "Our engineers conduct an on-site structural, shading, and electrical panel inspection to stamp CAD plans and file permits.",
        deliverable: "Stamped CAD Plans & Approvals",
      },
      {
        step: "03",
        title: "Installation",
        duration: "2 – 5 Days",
        description:
          "Certified in-house crews mount weatherproof racking, route concealed conduit, install inverters, and pass inspection.",
        deliverable: "Precision Turnkey Build",
      },
      {
        step: "04",
        title: "Activation & Support",
        duration: "25+ Years",
        description:
          "We secure utility permission to operate, activate live mobile production monitoring, and support your fleet long term.",
        deliverable: "Live Telemetry & Lifetime Care",
      },
    ],
  },
  testimonials: {
    eyebrow: "Client Stories",
    headline: "Proven Performance, Verified by Our Clients.",
    items: [
      {
        id: "test-1",
        quote:
          "Our summer electric bills fell from $410 a month to under $35. The installation crew finished in two days, hid every conduit cleanly inside the roofline, and left the property spotless.",
        author: "Rachel Henderson",
        role: "Homeowner",
        location: "Austin, TX",
        systemMeta: "14.4 kW Residential Array + Battery",
        savingsOutcome: "84% Annual Bill Offset",
      },
      {
        id: "test-2",
        quote:
          "DK Solar presented conservative, transparent yield projections before we ever signed. One full year later, our corporate campus is generating 4% above forecast with zero operational disruption.",
        author: "David Morales",
        role: "VP of Facilities, Veridian Properties",
        location: "Phoenix, AZ",
        systemMeta: "420 kW Commercial Rooftop",
        savingsOutcome: "$118K Year-One Savings",
      },
      {
        id: "test-3",
        quote:
          "Peak daytime cooling demand across our cold-storage lines used to make energy our most volatile expense. Their industrial solar field locked in predictable power costs from day one.",
        author: "Priya Nair",
        role: "Operations Director, Pacific Fresh Logistics",
        location: "Bakersfield, CA",
        systemMeta: "2.6 MW Industrial Array",
        savingsOutcome: "4.8 GWh Clean Output / Yr",
      },
    ],
  },
  cta: {
    eyebrow: "Switch to Solar",
    headline: "Ready to Harness Your Own Clean Power?",
    description:
      "Request a complimentary engineering assessment and custom 25-year savings projection prepared specifically for your property.",
    highlights: [
      "Satellite & roof-angle irradiance modeling",
      "Exact monthly savings & payback timeline",
      "Tax credit & local utility rebate breakdown",
    ],
    ctaLabel: "Get a Free Quote",
    backgroundImage: {
      src: "/images/solar-panels/industrial-solar.jpg",
      alt: "Sunlit industrial solar array spanning green hills at golden hour",
    },
  },
};
