import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { InstagramSocialSection } from "@/components/sections/InstagramSocialSection";
import { MembershipEnquirySection } from "@/components/sections/MembershipEnquirySection";

export const metadata = buildPageMetadata({
  title: "Member Reviews & Google Profile",
  description:
    "Verified Google Business Profile integration and community stories from Arokiya Gym & Fitness Studio in Mettupalayam.",
  path: "/reviews",
});

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Verified Member Trust"
        title="TRUST BUILT"
        highlight="OVER YEARS."
        description="Authentic community reputation built since 1999 in Mettupalayam — connected directly to Google Business Profile without fabricated testimonials."
        imageKey="events/inauguration-team-dignitaries"
        breadcrumb="Reviews"
      />
      <ReviewsSection />
      <InstagramSocialSection />
      <MembershipEnquirySection />
    </>
  );
}
