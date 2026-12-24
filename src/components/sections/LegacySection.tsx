"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { LEGACY_MILESTONES } from "@/data/timeline";
import { ArokiyaMediaImage } from "@/components/ArokiyaMediaImage";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/motion";
import type { ReviewsApiResponse } from "@/app/api/reviews/route";

export function LegacySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const [yearsDisplay, setYearsDisplay] = useState<number>(BUSINESS.yearsOfLegacy);
  const [googleMeta, setGoogleMeta] = useState<{
    rating: number | null;
    reviewCount: number | null;
    configured: boolean;
  }>({ rating: null, reviewCount: null, configured: false });

  useEffect(() => {
    fetch("/api/reviews")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: ReviewsApiResponse | null) => {
        if (data) {
          setGoogleMeta({
            rating: data.rating,
            reviewCount: data.reviewCount,
            configured: data.configured,
          });
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const counter = { val: 0 };
      gsap.to(counter, {
        val: BUSINESS.yearsOfLegacy,
        duration: 1.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: countRef.current,
          start: "top 85%",
          once: true,
        },
        onUpdate: () => setYearsDisplay(Math.round(counter.val)),
      });

      gsap.fromTo(
        ".legacy-milestone",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".legacy-timeline",
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="legacy-section"
      ref={sectionRef}
      className="relative border-t border-[#333333] bg-[#101010] bg-editorial-grid py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Split Editorial Stat + Heading */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D7FF32]">
              01 · Legacy of Strength
            </p>
            <div className="mt-3 flex items-baseline gap-2">
              <span
                ref={countRef}
                className="font-display text-[clamp(6rem,18vw,13rem)] leading-[0.82] text-[#F4F4F4] tabular-nums"
              >
                {yearsDisplay}
              </span>
              <span className="font-display text-[clamp(3.5rem,9vw,6.5rem)] leading-none text-[#D7FF32]">
                +
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-[clamp(2.5rem,5.5vw,4.75rem)] uppercase leading-[0.92] text-[#F4F4F4]">
              YEARS OF DISCIPLINE.
              <br />
              <span className="text-[#D7FF32]">GENERATIONS OF STRENGTH.</span>
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
              Since {BUSINESS.establishedYear}, {BUSINESS.founder} has built{" "}
              {BUSINESS.name} into a disciplined training ground in Mettupalayam.
              Rather than chasing shortcuts, Arokiya has earned multi-generation
              trust through steady floor coaching, proper form, and an authentic
              training culture.
            </p>
          </div>
        </div>

        {/* Verified Statistics Strip (No Invented Numbers) */}
        <div className="mt-14 grid grid-cols-1 border-y border-[#333333] md:grid-cols-3">
          <div className="border-b border-[#333333] py-6 md:border-b-0 md:border-r md:pr-8">
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#777777]">
              Established
            </span>
            <p className="mt-2 font-display text-4xl text-[#F4F4F4]">
              {BUSINESS.establishedYear}
            </p>
            <p className="mt-1 text-xs text-[#A0A0A0]">
              Founded in Mettupalayam by {BUSINESS.founder}
            </p>
          </div>

          <div className="border-b border-[#333333] py-6 md:border-b-0 md:border-r md:px-8">
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#777777]">
              Google Rating & Reviews
            </span>
            {googleMeta.configured && googleMeta.rating !== null ? (
              <>
                <p className="mt-2 font-display text-4xl text-[#D7FF32]">
                  {googleMeta.rating.toFixed(1)} / 5.0
                </p>
                <p className="mt-1 text-xs text-[#A0A0A0]">
                  {googleMeta.reviewCount ?? 0} verified Google Business reviews
                </p>
              </>
            ) : (
              <>
                <p className="mt-2 font-condensed text-2xl uppercase tracking-wide text-[#F4F4F4]">
                  Verified on Google Maps
                </p>
                <a
                  href={BUSINESS.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#D7FF32] hover:underline"
                >
                  <span>Check Live Google Rating</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </>
            )}
          </div>

          <div className="py-6 md:pl-8">
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#777777]">
              Daily Studio Access
            </span>
            <p className="mt-2 font-display text-4xl text-[#F4F4F4]">
              {BUSINESS.hours.signageSummary}
            </p>
            <p className="mt-1 text-xs text-[#A0A0A0]">
              Verified on official Mettupalayam studio signage
            </p>
          </div>
        </div>

        {/* Asymmetrical Timeline + Authentic Signage/Archival Showcase */}
        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="legacy-timeline lg:col-span-7 space-y-6">
            {LEGACY_MILESTONES.map((item, idx) => (
              <div
                key={item.year}
                className="legacy-milestone group relative border-l-2 border-[#333333] pl-6 transition-colors hover:border-[#D7FF32]"
              >
                <span className="absolute -left-[7px] top-1.5 h-3 w-3 bg-[#101010] border-2 border-[#D7FF32]" />
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-display text-2xl tracking-wide text-[#D7FF32]">
                    {item.year}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#777777]">
                    Milestone 0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-1 font-condensed text-2xl uppercase tracking-wide text-[#F4F4F4]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="overflow-hidden border border-[#333333] bg-[#181818]">
              <ArokiyaMediaImage
                assetKey="branding/arokiya-signage-street"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="w-full h-auto object-cover"
              />
              <div className="border-t border-[#333333] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D7FF32]">
                  Authentic Street Identity · Mettupalayam
                </p>
                <p className="mt-1 text-xs text-[#A0A0A0]">
                  Official exterior signage on 2nd Floor, Sai Towers showing Since
                  1999, Men & Women, and 5:30 AM to 10:00 PM operating hours.
                </p>
              </div>
            </div>

            <div className="border border-dashed border-[#333333] bg-[#181818]/60 p-4 text-xs text-[#A0A0A0]">
              <span className="font-semibold uppercase tracking-[0.18em] text-[#F4F4F4]">
                1999 Founding Archive Slot:
              </span>{" "}
              Reserved for original 1999–2010 archival gym photographs once
              digitized and provided by {BUSINESS.founder}.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
