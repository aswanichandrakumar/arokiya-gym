"use client";

import { useEffect, useRef } from "react";
import { BUSINESS } from "@/data/business";
import { ArokiyaMediaImage } from "@/components/ArokiyaMediaImage";
import { MagneticButton } from "@/components/MagneticButton";
import {
  ensureGsapRegistered,
  gsap,
  isConstrainedMobile,
  prefersReducedMotion,
} from "@/lib/motion";

export function FounderSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (portraitRef.current) {
        gsap.fromTo(
          portraitRef.current,
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: portraitRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );

        if (!isConstrainedMobile()) {
          gsap.to(portraitRef.current.querySelector("img"), {
            yPercent: -6,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      }

      gsap.fromTo(
        ".founder-mask-line",
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".founder-copy",
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const trainers = BUSINESS.coachingTeam.slice(1);

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-[#333333] bg-[#181818] py-20 sm:py-28 lg:py-36 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Full-Height Authentic Founder Photograph */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -left-3 -top-3 h-24 w-24 border-l-2 border-t-2 border-[#D7FF32]"
              />
              <div
                ref={portraitRef}
                className="relative overflow-hidden border border-[#333333] bg-[#101010]"
              >
                <ArokiyaMediaImage
                  assetKey="founder/abdul-rahim-portrait"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#A0A0A0]">
                <span>{BUSINESS.founder}</span>
                <span className="text-[#D7FF32]">Founder · Since 1999</span>
              </div>
            </div>
          </div>

          {/* Editorial Copy & Philosophy */}
          <div className="founder-copy lg:col-span-6 space-y-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D7FF32]">
                02 · Founder Profile
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.8rem,6vw,5.25rem)] uppercase leading-[0.9] text-[#F4F4F4]">
                <span className="block overflow-hidden">
                  <span className="founder-mask-line block">THE VISION.</span>
                </span>
                <span className="block overflow-hidden">
                  <span className="founder-mask-line block">THE DISCIPLINE.</span>
                </span>
                <span className="block overflow-hidden">
                  <span className="founder-mask-line block text-[#D7FF32]">
                    THE LEGACY.
                  </span>
                </span>
              </h2>
            </div>

            <div className="border-l-2 border-[#D7FF32] pl-5 space-y-3">
              <p className="font-condensed text-2xl uppercase tracking-wider text-[#F4F4F4]">
                {BUSINESS.founder}
              </p>
              <p className="text-base leading-relaxed text-[#A0A0A0]">
                In 1999, {BUSINESS.founder} founded {BUSINESS.name} in
                Mettupalayam with a clear conviction: lasting strength is forged
                through daily discipline, honest coaching, and respect for
                fundamentals.
              </p>
              <p className="text-base leading-relaxed text-[#A0A0A0]">
                From hands-on guidance on the training floor to personalized
                workout and nutrition direction, {BUSINESS.founder} and his
                uniformed trainer squad maintain an environment where beginners
                feel supported and serious lifters are pushed to excel.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="border border-[#333333] bg-[#101010] p-4">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#777777]">
                  Training Philosophy
                </span>
                <p className="mt-1.5 text-sm font-medium text-[#F4F4F4]">
                  Form-first progression, tailored routines, and consistent
                  accountability.
                </p>
              </div>
              <div className="border border-[#333333] bg-[#101010] p-4">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#777777]">
                  Community Standard
                </span>
                <p className="mt-1.5 text-sm font-medium text-[#F4F4F4]">
                  Unisex studio culture welcoming both strength athletes and
                  first-time members.
                </p>
              </div>
            </div>

            <MagneticButton href="/about" variant="outline">
              Read Full Story & Team
            </MagneticButton>
          </div>
        </div>

        {/* Verified Arokiya Coaching Team */}
        <div className="mt-20 border-t border-[#333333] pt-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D7FF32]">
                Floor Coaching Squad
              </p>
              <h3 className="mt-1 font-display text-3xl uppercase tracking-wide text-[#F4F4F4]">
                Guided By Experienced Trainers
              </h3>
            </div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#A0A0A0]">
              Official Arokiya Gym & Fitness Studio Team
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {trainers.map((trainer) => (
              <div
                key={trainer.name}
                className="group border border-[#333333] bg-[#101010] overflow-hidden"
              >
                <div className="overflow-hidden">
                  <ArokiyaMediaImage
                    assetKey={trainer.imageKey}
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="border-t border-[#333333] p-4">
                  <h4 className="font-condensed text-lg uppercase tracking-wide text-[#F4F4F4]">
                    {trainer.name}
                  </h4>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#D7FF32]">
                    {trainer.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
