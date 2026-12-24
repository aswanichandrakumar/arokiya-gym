"use client";

import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { ArokiyaMediaImage } from "@/components/ArokiyaMediaImage";
import { MagneticButton } from "@/components/MagneticButton";
import { StudioStatusBadge } from "@/components/StudioStatusBadge";
import {
  ensureGsapRegistered,
  gsap,
  isConstrainedMobile,
  prefersReducedMotion,
} from "@/lib/motion";

const HEADLINE_LINES = ["BUILT BY", "DISCIPLINE.", "DEFINED BY", "STRENGTH."];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-word",
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power4.out",
          delay: 0.15,
        }
      );

      gsap.fromTo(
        ".hero-fade-in",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.45,
        }
      );

      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { clipPath: "inset(6% 0% 6% 0%)", scale: 1.07 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            duration: 1.15,
            ease: "power3.out",
          }
        );

        if (!isConstrainedMobile()) {
          gsap.to(bgRef.current, {
            yPercent: 12,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[#101010] pt-28 pb-16 sm:pb-20 lg:pb-24"
    >
      {/* Full-screen Cinematic Background Photography */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <ArokiyaMediaImage
          assetKey="hero/arokiya-team-stage"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center sm:object-[center_28%] brightness-[0.42] contrast-[1.08]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#101010] via-[#101010]/72 to-[#101010]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#101010] via-transparent to-[#101010]/60"
        />
      </div>

      {/* Vertical Information Edge Labels */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-end gap-12 lg:flex"
      >
        <span className="origin-right rotate-90 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#D7FF32]">
          EST. {BUSINESS.establishedYear}
        </span>
        <span className="h-16 w-[1px] bg-[#333333]" />
        <span className="origin-right rotate-90 text-[11px] font-medium uppercase tracking-[0.32em] text-[#A0A0A0]">
          {BUSINESS.location.shortLabel}
        </span>
      </div>

      {/* Left-aligned Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-4xl">
          <div className="hero-fade-in mb-5 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.26em]">
            <span className="inline-flex items-center gap-2 border border-[#D7FF32]/50 bg-[#101010]/80 px-3 py-1.5 text-[#D7FF32]">
              <span className="h-1.5 w-1.5 bg-[#D7FF32]" />
              EST. {BUSINESS.establishedYear}
            </span>
            <StudioStatusBadge />
            <span className="text-[#A0A0A0]">
              {BUSINESS.location.shortLabel} · UNISEX STUDIO
            </span>
          </div>

          <h1 className="font-display text-[clamp(3.3rem,10.2vw,8.5rem)] uppercase leading-[0.88] tracking-tight text-[#F4F4F4]">
            {HEADLINE_LINES.map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <span
                  className={`hero-word block ${
                    i === 1 || i === 3 ? "text-[#D7FF32]" : "text-[#F4F4F4]"
                  }`}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p className="hero-fade-in mt-6 max-w-xl text-base leading-relaxed text-[#F4F4F4]/85 sm:text-lg">
            {BUSINESS.supportingCopy}
          </p>

          <div className="hero-fade-in mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton href="/#membership-enquiry" variant="lime">
              Start Your Journey
            </MagneticButton>
            <MagneticButton href="/about" variant="outline">
              Explore Arokiya
            </MagneticButton>
          </div>
        </div>

        {/* Bottom Metadata & Scroll Indicator */}
        <div className="hero-fade-in mt-12 flex flex-wrap items-end justify-between gap-6 border-t border-[#333333]/80 pt-6">
          <div className="flex flex-wrap gap-8 text-xs uppercase tracking-[0.2em] text-[#A0A0A0]">
            <div>
              <span className="block text-[#777777]">Founder</span>
              <span className="mt-1 block font-semibold text-[#F4F4F4]">
                {BUSINESS.founder}
              </span>
            </div>
            <div>
              <span className="block text-[#777777]">Studio Hours</span>
              <span className="mt-1 block font-semibold text-[#F4F4F4]">
                {BUSINESS.hours.signageSummary}
              </span>
            </div>
            <div>
              <span className="block text-[#777777]">Location</span>
              <span className="mt-1 block font-semibold text-[#F4F4F4]">
                Sai Towers · Mettupalayam
              </span>
            </div>
          </div>

          <a
            href="#legacy-section"
            className="group inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#D7FF32]"
          >
            <span>Scroll to Legacy</span>
            <span className="flex h-9 w-9 items-center justify-center border border-[#333333] transition-colors group-hover:border-[#D7FF32]">
              <ArrowDown className="h-4 w-4 animate-bounce" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
