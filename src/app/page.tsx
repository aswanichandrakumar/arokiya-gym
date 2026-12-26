import { buildPageMetadata } from "@/lib/seo";
import { HeroSection } from "@/components/sections/HeroSection";
import { LegacySection } from "@/components/sections/LegacySection";
import { FounderSection } from "@/components/sections/FounderSection";
import { ProgramsSection } from "@/components/sections/ProgramsSection";
import { FacilitiesExperienceSection } from "@/components/sections/FacilitiesExperienceSection";
import { FemaleFitnessSection } from "@/components/sections/FemaleFitnessSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { InstagramSocialSection } from "@/components/sections/InstagramSocialSection";
import { NewBranchSection } from "@/components/sections/NewBranchSection";
import { MembershipEnquirySection } from "@/components/sections/MembershipEnquirySection";
import { ContactBarbellSection } from "@/components/sections/ContactBarbellSection";

export const metadata = buildPageMetadata({
  title: "Arokiya Gym & Fitness Studio (Unisex) | Mettupalayam, Est. 1999",
  description:
    "Built by Discipline. Defined by Strength. Arokiya Gym & Fitness Studio, founded in 1999 by L. Abdul Rahim in Mettupalayam, Coimbatore — strength training, bodybuilding, fat loss, cardio, personal training, and female batches.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LegacySection />
      <FounderSection />
      <ProgramsSection />
      <FacilitiesExperienceSection />
      <FemaleFitnessSection />
      <ReviewsSection />
      <InstagramSocialSection />
      <NewBranchSection />
      <MembershipEnquirySection />
      <ContactBarbellSection />
    </>
  );
}
