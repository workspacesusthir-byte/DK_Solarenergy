import { homeContent } from "@/data/home";
import {
  AboutSection,
  ContactCtaSection,
  HeroSection,
  HowItWorksSection,
  ProjectsSection,
  ServicesSection,
  TestimonialsSection,
  WhyChooseUsSection,
} from "@/components/home";

export default function HomePage() {
  return (
    <>
      <HeroSection content={homeContent.hero} />
      <AboutSection content={homeContent.about} />
      <ServicesSection content={homeContent.services} />
      <WhyChooseUsSection content={homeContent.whyChooseUs} />
      <ProjectsSection content={homeContent.projects} />
      <HowItWorksSection content={homeContent.process} />
      <TestimonialsSection content={homeContent.testimonials} />
      <ContactCtaSection content={homeContent.cta} />
    </>
  );
}
