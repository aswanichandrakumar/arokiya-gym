import { buildPageMetadata } from "@/lib/seo";
import { getAllMediaAssets, PENDING_MEDIA_SLOTS } from "@/data/media";
import { PageHero } from "@/components/sections/PageHero";
import { FacilitiesGalleryClient } from "@/components/sections/FacilitiesGalleryClient";
import { MembershipEnquirySection } from "@/components/sections/MembershipEnquirySection";

export const metadata = buildPageMetadata({
  title: "Facilities & Authentic Media Gallery",
  description:
    "Tour the strength floor, cardio bay, cable stations, coaching team, and official milestones at Arokiya Gym & Fitness Studio in Mettupalayam.",
  path: "/facilities",
});

export default function FacilitiesPage() {
  const assets = getAllMediaAssets().filter(
    (a) => a.key !== "branding/arokiya-qr-payment"
  );

  return (
    <>
      <PageHero
        eyebrow="Authentic Arokiya Media Archive"
        title="FACILITIES &"
        highlight="GALLERY."
        description="Every photograph below is sourced from official Arokiya Gym & Fitness Studio documentation — zero stock imagery."
        imageKey="interior/strength-floor-panorama"
        breadcrumb="Facilities"
      />
      <FacilitiesGalleryClient assets={assets} />

      {/* Explicit Media Slots Pending Owner Assets */}
      <section className="border-t border-[#333333] bg-[#181818] py-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D7FF32]">
            Media Library Expansion Slots
          </p>
          <h2 className="mt-2 font-display text-3xl uppercase text-[#F4F4F4]">
            Awaiting Owner Originals
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PENDING_MEDIA_SLOTS.map((slot) => (
              <div
                key={slot.id}
                className="border border-dashed border-[#333333] bg-[#101010] p-5 text-xs"
              >
                <span className="font-semibold uppercase tracking-[0.16em] text-[#D7FF32]">
                  {slot.label}
                </span>
                <p className="mt-2 leading-relaxed text-[#A0A0A0]">
                  {slot.purpose}
                </p>
                <p className="mt-3 text-[11px] text-[#777777]">
                  Target: <code>{slot.folder}</code>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MembershipEnquirySection />
    </>
  );
}
