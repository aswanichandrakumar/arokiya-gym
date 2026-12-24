import { buildPageMetadata } from "@/lib/seo";
import { BUSINESS } from "@/data/business";
import { PageHero } from "@/components/sections/PageHero";
import { ProgramsSection } from "@/components/sections/ProgramsSection";
import { FemaleFitnessSection } from "@/components/sections/FemaleFitnessSection";
import { MembershipEnquirySection } from "@/components/sections/MembershipEnquirySection";

export const metadata = buildPageMetadata({
  title: "Training Programs & Floor Batches",
  description:
    "Explore Strength Training, Bodybuilding, Fat Loss, Cardio Training, Personal Training, Group Fitness, Resistance Training, Weight Management, and Diet & Nutrition Guidance at Arokiya Gym & Fitness Studio in Mettupalayam.",
  path: "/programs",
});

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="9 Confirmed Training Disciplines"
        title="TRAIN WITH"
        highlight="PURPOSE."
        description="Structured strength, bodybuilding, conditioning, cardio, personal training, and nutrition guidance coached on the Mettupalayam studio floor."
        imageKey="hero/arokiya-gym-floor-wide"
        breadcrumb="Programs"
      />
      <ProgramsSection compact />

      {/* Verified Floor Session & Batch Schedule */}
      <section className="border-t border-[#333333] bg-[#181818] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D7FF32]">
              Verified Studio Schedule
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl uppercase text-[#F4F4F4]">
              Daily Operating Hours & Batches
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A0A0A0]">
              Official studio hours on our Sai Towers signage run{" "}
              <strong className="text-[#F4F4F4]">
                {BUSINESS.hours.signageSummary}
              </strong>
              , with dedicated morning and evening coached batch blocks.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="border border-[#333333] bg-[#101010] p-6">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D7FF32]">
                Morning Session
              </span>
              <p className="mt-2 font-display text-3xl text-[#F4F4F4]">
                {BUSINESS.hours.morningFloor}
              </p>
              <ul className="mt-4 space-y-2 border-t border-[#333333] pt-4 text-xs text-[#A0A0A0]">
                {BUSINESS.hours.morningBatches.map((b) => (
                  <li key={b} className="flex justify-between">
                    <span>Batch Window</span>
                    <span className="font-semibold text-[#F4F4F4]">{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#333333] bg-[#101010] p-6">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D7FF32]">
                Evening Session
              </span>
              <p className="mt-2 font-display text-3xl text-[#F4F4F4]">
                {BUSINESS.hours.eveningFloor}
              </p>
              <ul className="mt-4 space-y-2 border-t border-[#333333] pt-4 text-xs text-[#A0A0A0]">
                {BUSINESS.hours.eveningBatches.map((b) => (
                  <li key={b} className="flex justify-between">
                    <span>Batch Window</span>
                    <span className="font-semibold text-[#F4F4F4]">{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#333333] bg-[#101010] p-6 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D7FF32]">
                  Female Batches
                </span>
                <p className="mt-2 font-display text-3xl text-[#F4F4F4]">
                  Dedicated Timings
                </p>
                <p className="mt-4 border-t border-[#333333] pt-4 text-xs leading-relaxed text-[#A0A0A0]">
                  {BUSINESS.hours.femaleBatchesNote}
                </p>
              </div>
              <a
                href={BUSINESS.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#D7FF32] hover:underline"
              >
                Confirm Batch Slot on WhatsApp →
              </a>
            </div>
          </div>
        </div>
      </section>

      <FemaleFitnessSection />
      <MembershipEnquirySection />
    </>
  );
}
