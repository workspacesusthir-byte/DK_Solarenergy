import { homepageContent } from "@/data/homepage";
import {
  AboutSection,
  ContactCtaSection,
  HeroSection,
  HomeScrollMotion,
  HowItWorksSection,
  ProjectsSection,
  SchemeSection,
  SchemePopup,
  HomeServicesSection,
  SolarTransformationSection,
  WhyChooseUsSection,
} from "@/components/home";
import { createPageMetadata } from "@/lib/metadata";

export default function HomePage() {
  return (
    <HomeScrollMotion>
      <HeroSection content={homepageContent.hero} />
      <AboutSection content={homepageContent.about} />
      <SolarTransformationSection
        image={homepageContent.about.image}
        solarExampleImage={homepageContent.hero.image}
      />
      <HomeServicesSection content={homepageContent.services} />
      <SchemeSection content={homepageContent.scheme} />
      <WhyChooseUsSection content={homepageContent.whyChooseUs} />
      <ProjectsSection content={homepageContent.projects} />
      <HowItWorksSection content={homepageContent.process} />
      <ContactCtaSection content={homepageContent.cta} />
      <SchemePopup />
    </HomeScrollMotion>
  );
}

export const metadata = createPageMetadata({
  title: "Solar Panel Installation in Odisha | DK Solar & Energy",
  description:
    "Explore rooftop solar for homes and businesses across Odisha. Get clear guidance on residential, commercial, and industrial solar, plus PM Surya Ghar.",
  path: "/",
  image: homepageContent.hero.image.src,
  imageAlt: homepageContent.hero.image.alt,
});
