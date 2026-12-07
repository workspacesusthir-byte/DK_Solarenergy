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
  TestimonialsSection,
  WhyChooseUsSection,
} from "@/components/home";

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
      <TestimonialsSection content={homeContent.testimonials} />
      <ContactCtaSection content={homeContent.cta} />
      <SchemePopup />
    </HomeScrollMotion>
  );
}
