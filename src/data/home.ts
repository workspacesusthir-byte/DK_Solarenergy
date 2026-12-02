import type { HomePageContent } from "@/types/content";

export const homeContent: HomePageContent = {
  hero: {
    kicker: "Clean Energy Engineering · Residential, Commercial & Industrial",
    headline: "Clean, Affordable Solar Energy Built to Last.",
    supportingText:
      "Cut monthly electricity costs and gain long-term energy independence with precision-engineered solar installations tailored to your roof, campus, or industrial facility.",
    primaryCta: {
      label: "Get a Free Quote",
      href: "#quote",
    },
    secondaryCta: {
      label: "Explore Our Solutions",
      href: "#services",
    },
    stats: [
      { value: "2,400+", label: "Solar Systems Installed" },
      { value: "48 MW", label: "Clean Capacity Deployed" },
      { value: "25 Years", label: "Output Performance Warranty" },
      { value: "99.4%", label: "Average System Uptime" },
    ],
    image: {
      src: "/images/hero/hero-solar-estate.jpg",
      alt: "Modern solar panel arrays installed across a sunlit architectural estate overlooking green hills",
    },
  },
  about: {
    eyebrow: "About DK Solar & Energy",
    headline: "Engineering Practical Solar Independence With Architectural Precision.",
    paragraphs: [
      "DK Solar & Energy designs, installs, and maintains high-efficiency photovoltaic systems for homeowners, commercial campuses, and industrial operators who expect dependable long-term energy savings.",
      "Every installation begins with real irradiance modeling, structural roof or ground analysis, and transparent ROI projections—never inflated promises or one-size-fits-all kits.",
    ],
    strengths: [
      {
        title: "In-House Certified Engineering",
        description:
          "Licensed solar designers and master electricians oversee every structural layout, grid interconnection, and safety inspection.",
      },
      {
        title: "Tier-1 Photovoltaic Hardware",
        description:
          "High-efficiency monocrystalline modules, smart inverters, and corrosion-resistant racking built for decades of outdoor exposure.",
      },
      {
        title: "Transparent Lifetime Economics",
        description:
          "Clear payback modeling, incentive guidance, and real-time production monitoring so you can verify every kilowatt-hour generated.",
      },
    ],
    image: {
      src: "/images/projects/project-stone-pavilion.jpg",
      alt: "Contemporary residence with flush-mounted matte black rooftop solar panels in warm sunlight",
    },
  },
  services: {
    eyebrow: "Our Services",
    headline: "Tailored Solar Solutions for Every Property Scale.",
    description:
      "From sleek residential rooftops to multi-megawatt industrial power plants, each system is configured around your load profile and long-term energy goals.",
    items: [
      {
        id: "service-residential",
        index: "01",
        title: "Residential Solar Installation",
        description:
          "Low-profile all-black rooftop arrays and optional battery backup designed to reduce household utility bills while complementing your home's architecture.",
        highlights: [
          "Custom shade and roof-pitch engineering",
          "Battery backup and EV charger readiness",
          "Full permitting and utility interconnection",
        ],
        serviceType: "Residential Solar Installation",
        image: {
          src: "/images/solar-panels/residential-solar.jpg",
          alt: "Modern home with sleek dark rooftop solar panels and landscaped green garden",
        },
      },
      {
        id: "service-commercial",
        index: "02",
        title: "Commercial Solar Solutions",
        description:
          "Predictable daytime power generation for office buildings, retail centers, warehouses, and schools seeking measurable operating cost reductions.",
        highlights: [
          "Peak-demand tariff shaving and load matching",
          "Flat-roof ballasted and carport array designs",
          "Minimal disruption during business hours",
        ],
        serviceType: "Commercial Solar Solutions",
        image: {
          src: "/images/solar-panels/commercial-solar.jpg",
          alt: "Contemporary corporate campus with neatly aligned rooftop commercial solar arrays",
        },
      },
      {
        id: "service-industrial",
        index: "03",
        title: "Industrial Solar Systems",
        description:
          "High-capacity ground-mount and wide-span rooftop installations engineered to power high-load manufacturing plants, cold storage, and logistics hubs.",
        highlights: [
          "Megawatt-scale structural and electrical design",
          "SCADA production telemetry and grid compliance",
          "Built for continuous multi-shift energy demand",
        ],
        serviceType: "Industrial Solar Systems",
        image: {
          src: "/images/solar-panels/industrial-solar.jpg",
          alt: "Large-scale precision-engineered industrial solar power array spanning rolling sunlit hills",
        },
      },
      {
        id: "service-maintenance",
        index: "04",
        title: "Solar Maintenance and Support",
        description:
          "Proactive diagnostics, thermal imaging inspections, inverter servicing, and panel cleaning to keep existing solar investments performing at peak yield.",
        highlights: [
          "24/7 automated inverter and string monitoring",
          "Annual preventive inspection and performance audit",
          "Rapid warranty servicing and component replacement",
        ],
        serviceType: "Solar Maintenance and Support",
        image: {
          src: "/images/projects/solar-engineering-detail.jpg",
          alt: "Close-up detail of high-efficiency monocrystalline solar panels catching warm sunlight",
        },
      },
    ],
  },
  whyChooseUs: {
    eyebrow: "Why Choose Us",
    headline: "Built on Engineering Rigor, Honest Numbers, and Long-Term Care.",
    description:
      "Switching to solar is a 25-year infrastructure decision. We pair proven hardware with disciplined execution so your system delivers consistent returns year after year.",
    image: {
      src: "/images/projects/solar-engineering-detail.jpg",
      alt: "Precision-mounted monocrystalline photovoltaic solar panel surface in golden sunlight",
    },
    items: [
      {
        index: "01",
        title: "Experienced Professionals",
        description:
          "Dedicated in-house solar engineers, licensed electricians, and project coordinators—never unvetted subcontractors.",
      },
      {
        index: "02",
        title: "Quality Solar Products",
        description:
          "We specify high-efficiency N-type monocrystalline panels, string and micro-inverters, and wind-rated mounting systems backed by manufacturer warranties.",
      },
      {
        index: "03",
        title: "Cost-Effective Solutions",
        description:
          "Right-sized system architecture maximizes kilowatt-hour output per square meter and shortens payback periods without hidden fees.",
      },
      {
        index: "04",
        title: "Reliable Installation and Support",
        description:
          "Clean conduit routing, weatherproof roof flashing, transparent project schedules, and ongoing post-activation performance support.",
      },
    ],
  },
  projects: {
    eyebrow: "Our Projects",
    headline: "Proven Solar Installations Across Homes & Industry.",
    description:
      "Explore representative residential, commercial, and industrial installations engineered for reliable year-round clean energy production.",
    items: [
      {
        id: "proj-hillside-estate",
        title: "Oakridge Architectural Residence",
        category: "Residential",
        location: "Austin, Texas",
        capacity: "14.4 kW + 27 kWh Storage",
        annualOutput: "21,800 kWh / yr",
        summary:
          "Flush-mounted all-black rooftop array paired with dual home battery backup for seamless storm resilience and 84% annual grid offset.",
        scope: [
          "36 high-efficiency 400W N-type monocrystalline panels",
          "Whole-home battery backup with automatic switchover",
          "Concealed conduit integration preserving cedar and limestone lines",
        ],
        image: {
          src: "/images/projects/project-stone-pavilion.jpg",
          alt: "Oakridge Architectural Residence with flush matte black rooftop solar array",
        },
      },
      {
        id: "proj-veridian-campus",
        title: "Veridian Corporate Business Park",
        category: "Commercial",
        location: "Phoenix, Arizona",
        capacity: "420 kW Rooftop Array",
        annualOutput: "715,000 kWh / yr",
        summary:
          "Low-ballast commercial rooftop solar deployment offsetting daytime HVAC and office loads across three connected buildings.",
        scope: [
          "Non-penetrating aerodynamic racking system",
          "Real-time building energy dashboard and peak shaving",
          "Zero downtime during daytime tenant operations",
        ],
        image: {
          src: "/images/solar-panels/commercial-solar.jpg",
          alt: "Veridian Corporate Business Park rooftop solar panels across modern office buildings",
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
          "Utility-grade ground-mounted photovoltaic field powering adjacent automated logistics and cold-storage facilities.",
        scope: [
          "Single-axis tracking rows maximizing morning and afternoon yield",
          "Medium-voltage substation integration and SCADA telemetry",
          "Scheduled bi-annual robotic dry-cleaning maintenance plan",
        ],
        image: {
          src: "/images/solar-panels/industrial-solar.jpg",
          alt: "Suncrest Industrial Power Field spanning sunlit green hills",
        },
      },
      {
        id: "proj-meadow-villa",
        title: "Meadowbrook Family Home",
        category: "Residential",
        location: "Denver, Colorado",
        capacity: "10.8 kW Rooftop Array",
        annualOutput: "16,200 kWh / yr",
        summary:
          "Snow-load rated residential solar system coupled with Level-2 solar EV charging for predictable year-round household utility savings.",
        scope: [
          "27 bifacial high-durability panels rated for heavy snow loads",
          "Smart solar-priority EV home charging integration",
          "Completed installation and utility approval within 3 weeks",
        ],
        image: {
          src: "/images/solar-panels/residential-solar.jpg",
          alt: "Meadowbrook Family Home featuring modern dark solar panels and courtyard garden",
        },
      },
    ],
  },
  process: {
    eyebrow: "How It Works",
    headline: "A Clear, Four-Step Path to Solar Power.",
    description:
      "We manage engineering, permitting, installation, and utility sign-off in one streamlined workflow so going solar feels effortless.",
    steps: [
      {
        step: "01",
        title: "Consultation",
        description:
          "We review your recent utility bills, energy goals, and roof or land availability to outline realistic savings and system sizing.",
        deliverable: "Custom Savings & System Proposal",
      },
      {
        step: "02",
        title: "Site Assessment",
        description:
          "Our engineers perform an on-site structural, shading, and electrical panel inspection to finalize CAD schematics and permit packets.",
        deliverable: "Stamped Engineering & Permit Approval",
      },
      {
        step: "03",
        title: "Installation",
        description:
          "Our certified installation crew mounts racking, wires inverters, and completes all electrical safety checks with tidy workmanship.",
        deliverable: "Turnkey Code-Compliant Installation",
      },
      {
        step: "04",
        title: "Activation and Support",
        description:
          "After utility permission to operate, we activate live monitoring, walk you through the app, and remain your long-term support partner.",
        deliverable: "Live Monitoring & 25-Year Care",
      },
    ],
  },
  testimonials: {
    eyebrow: "Client Testimonials",
    headline: "Trusted by Homeowners & Facility Leaders.",
    description:
      "Real results from clients who partnered with DK Solar & Energy to lower energy bills and modernize their power infrastructure.",
    items: [
      {
        id: "test-1",
        quote:
          "Our summer electricity bills dropped from over $410 a month to under $35. The engineering team finished the roof install in two days without leaving a single stray wire visible.",
        author: "Rachel Henderson",
        role: "Homeowner",
        location: "Austin, TX",
        systemMeta: "12.4 kW Residential Array + Battery",
      },
      {
        id: "test-2",
        quote:
          "DK Solar delivered exact production modeling before we signed. Twelve months in, our corporate campus is generating 4% above their conservative projection with zero operational disruption.",
        author: "David Morales",
        role: "VP of Facilities, Veridian Properties",
        location: "Phoenix, AZ",
        systemMeta: "420 kW Commercial Rooftop",
      },
      {
        id: "test-3",
        quote:
          "Managing peak demand charges across our cold-storage lines used to be our biggest variable cost. Their industrial array stabilized our energy budget from month one.",
        author: "Priya Nair",
        role: "Operations Director, Pacific Fresh Logistics",
        location: "Bakersfield, CA",
        systemMeta: "1.8 MW Industrial System",
      },
    ],
  },
  cta: {
    eyebrow: "Ready to Switch to Solar?",
    headline: "Start Generating Clean, Affordable Power on Your Own Roof.",
    description:
      "Request a free, no-obligation solar assessment and customized savings breakdown prepared by our engineering team within one business day.",
    highlights: [
      "Tailored roof or site irradiance analysis",
      "Clear monthly bill reduction & payback estimate",
      "Local tax credit and utility incentive guidance",
    ],
    ctaLabel: "Get a Free Quote",
  },
};
