"use client";

import { useEffect, useRef } from "react";
import { BUSINESS, buildWhatsAppEnquiryUrl } from "@/data/business";
import { ArokiyaMediaImage } from "@/components/ArokiyaMediaImage";
import { MagneticButton } from "@/components/MagneticButton";
import { ensureGsapRegistered, gsap } from "@/lib/motion";

export function FemaleFitnessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const heroPhotoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (!sectionRef.current) return;

    const mm = gsap.matchMedia();
    mm.add(
      {
        desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const isDesktop = Boolean(context.conditions?.desktop);

        gsap.fromTo(
          ".female-stagger",
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.36,
            stagger: 0.05,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 90%",
              once: true,
            },
          }
        );

        if (heroPhotoRef.current) {
          gsap.fromTo(
            heroPhotoRef.current,
            { clipPath: "inset(0 0 100% 0)" },
            {
              clipPath: "inset(0 0 0% 0)",
              duration: 0.45,
              ease: "power3.out",
              scrollTrigger: {
                trigger: heroPhotoRef.current,
                start: "top 90%",
                once: true,
              },
            }
          );

          if (isDesktop) {
            const img = heroPhotoRef.current.querySelector("img");
            if (img) {
              gsap.to(img, {
                yPercent: -5,
                ease: "none",
                scrollTrigger: {
                  trigger: heroPhotoRef.current,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              });
            }
          }
        }
      }
    );

    return () => mm.revert();
  }, []);

  const femaleEnquiryUrl = buildWhatsAppEnquiryUrl(
    `Hello ${BUSINESS.name}, I would like to enquire about dedicated female batch timings and membership options.`
  );

  return (
    <section
      id="female-fitness"
      ref={sectionRef}
      className="relative border-t border-[#333333] bg-[#101010] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="female-stagger text-xs font-semibold uppercase tracking-[0.26em] text-[#D7FF32]">
              05 · Unisex &amp; Dedicated Female Batches
            </p>
            <h2 className="female-stagger font-display text-[clamp(2.8rem,6vw,5.2rem)] uppercase leading-[0.9] text-[#F4F4F4]">
              STRENGTH BELONGS
              <br />
              <span className="text-[#D7FF32]">TO EVERYONE.</span>
            </h2>
            <p className="female-stagger max-w-xl text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
              {BUSINESS.name} operates as a welcoming unisex fitness studio in
              Mettupalayam with separately advertised female batch timings so
              women can train comfortably with structured coaching, strength
              equipment, cardio conditioning, and guidance.
            </p>

            <div className="female-stagger border-l-2 border-[#D7FF32] bg-[#181818] p-5 text-sm text-[#A0A0A0]">
              <p className="font-semibold uppercase tracking-[0.16em] text-[#F4F4F4]">
                Batch Timings Verification
              </p>
              <p className="mt-1.5 leading-relaxed">
                {BUSINESS.hours.femaleBatchesNote}
              </p>
            </div>

            <div className="female-stagger flex flex-wrap gap-4 pt-2">
              <MagneticButton
                href={femaleEnquiryUrl}
                target="_blank"
                variant="lime"
              >
                Enquire About Female Batches
              </MagneticButton>
              <MagneticButton
                href="/?goal=Female%20Batch%20Timings#membership-enquiry"
                variant="outline"
              >
                Request Batch Timing Call
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div
              ref={heroPhotoRef}
              className="overflow-hidden border border-[#333333] bg-[#181818] sm:col-span-2"
            >
              <ArokiyaMediaImage
                assetKey="members/women-community-welcome"
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="w-full h-auto max-h-[360px] object-cover"
              />
              <div className="border-t border-[#333333] px-4 py-3 text-xs text-[#A0A0A0]">
                Women community members with Founder {BUSINESS.founder} at{" "}
                {BUSINESS.name}.
              </div>
            </div>

            <div className="female-stagger overflow-hidden border border-[#333333] bg-[#181818]">
              <ArokiyaMediaImage
                assetKey="events/women-ribbon-inauguration"
                sizes="(max-width: 640px) 100vw, 24vw"
                className="w-full h-[210px] object-cover"
              />
            </div>

            <div className="female-stagger flex flex-col justify-between border border-dashed border-[#333333] bg-[#181818]/70 p-5">
              <div>
                <span className="inline-block border border-[#333333] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D7FF32]">
                  Owner Media Slot
                </span>
                <p className="mt-3 font-condensed text-lg uppercase text-[#F4F4F4]">
                  Female Batch Action Photography
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A0A0A0]">
                  Dedicated female workout session photographs will be placed
                  here once explicitly approved and provided by the studio.
                </p>
              </div>
              <span className="mt-4 text-[10px] uppercase tracking-[0.18em] text-[#A0A0A0]">
                No stock photos used
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
