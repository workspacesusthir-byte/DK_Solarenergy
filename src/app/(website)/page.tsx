import {
  homepageContent,
  homepageSolarRoofAfterImage,
  homepageSolarRoofBeforeImage,
} from "@/data/homepage";
import {
  AboutSection,
  ContactCtaSection,
  HeroSection,
  HomeScrollMotion,
  HowItWorksSection,
  SchemeSection,
  SolarTransformationSection,
} from "@/components/home";
import { createPageMetadata } from "@/lib/metadata";
import { readPublicSiteSettings } from "@/lib/site-settings";

export default async function HomePage() {
  const settings = await readPublicSiteSettings();
  return (
    <HomeScrollMotion>
      <HeroSection content={homepageContent.hero} />
      <AboutSection content={homepageContent.about} />
      <SolarTransformationSection
        beforeImage={homepageSolarRoofBeforeImage}
        afterImage={homepageSolarRoofAfterImage}
      />
      <SchemeSection content={homepageContent.scheme} />
      <HowItWorksSection content={homepageContent.process} />
      <ContactCtaSection content={homepageContent.cta} source="home" contactEmail={settings.contactEmail} />
    </HomeScrollMotion>
  );
}

export async function generateMetadata() {
  return createPageMetadata({
    title: "Solar Panel Installation in Odisha | DK Solar & Energy",
    description:
      "Explore rooftop solar for homes and businesses across Odisha. Get clear guidance on residential, commercial, and industrial solar, plus PM Surya Ghar.",
    path: "/",
    image: homepageContent.hero.image.src,
    imageAlt: homepageContent.hero.image.alt,
  });
}
