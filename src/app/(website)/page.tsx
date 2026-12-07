import { homeContent } from "@/data/home";
import {
  AboutSection,
  ContactCtaSection,
  HeroSection,
  HomeScrollMotion,
  HowItWorksSection,
  ProjectsSection,
  SchemeSection,
  SchemePopup,
  ServicesSection,
  SolarTransformationSection,
  WhyChooseUsSection,
} from "@/components/home";
import { createPageMetadata } from "@/lib/metadata";

export default function HomePage() {
  return (
    <HomeScrollMotion>
      <HeroSection content={homeContent.hero} />
      <AboutSection content={homeContent.about} />
      <SolarTransformationSection image={homeContent.about.image} />
      <ServicesSection content={homeContent.services} />
      <SchemeSection content={homeContent.scheme} />
      <WhyChooseUsSection content={homeContent.whyChooseUs} />
      <ProjectsSection content={homeContent.projects} />
      <HowItWorksSection content={homeContent.process} />
      <ContactCtaSection content={homeContent.cta} />
      <SchemePopup />
    </HomeScrollMotion>
  );
}

export const metadata = createPageMetadata({
  title: "Solar Panel Installation in Odisha | DK Solar & Energy",
  description:
    "Explore rooftop solar for homes and businesses across Odisha. Get clear guidance on residential, commercial, and industrial solar, plus PM Surya Ghar.",
  path: "/",
  image: homeContent.hero.image.src,
  imageAlt: homeContent.hero.image.alt,
});
