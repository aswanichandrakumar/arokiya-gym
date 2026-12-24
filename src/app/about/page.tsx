import { buildPageMetadata } from "@/lib/seo";
import { BUSINESS } from "@/data/business";
import { PageHero } from "@/components/sections/PageHero";
import { LegacySection } from "@/components/sections/LegacySection";
import { FounderSection } from "@/components/sections/FounderSection";
import { NewBranchSection } from "@/components/sections/NewBranchSection";
import { MembershipEnquirySection } from "@/components/sections/MembershipEnquirySection";

export const metadata = buildPageMetadata({
  title: "About & Founder L. Abdul Rahim",
  description: `Learn the story of ${BUSINESS.name}, founded in ${BUSINESS.establishedYear} by ${BUSINESS.founder} in Mettupalayam, Coimbatore.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={`Established ${BUSINESS.establishedYear} · Mettupalayam`}
        title="BUILT BY DISCIPLINE."
        highlight="DEFINED BY STRENGTH."
        description={`Founded in ${BUSINESS.establishedYear} by ${BUSINESS.founder}, ${BUSINESS.fullName} has stood in Mettupalayam for over two and a half decades as a place where discipline, proper coaching, and community consistency come first.`}
        imageKey="founder/abdul-rahim-crest"
        breadcrumb="About"
      />
      <FounderSection />
      <LegacySection />
      <NewBranchSection />
      <MembershipEnquirySection />
    </>
  );
}
