import { CmsInquiries } from "@/components/cms/CmsInquiries";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "CMS Portal | DK Solar & Energy",
  description: "Private inquiry management workspace for DK Solar & Energy.",
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "CMS Portal | DK Solar & Energy",
    description: "Private inquiry management workspace for DK Solar & Energy.",
    siteName: siteConfig.name,
    type: "website",
  },
};

export default function CmsPage() {
  return <CmsInquiries />;
}
