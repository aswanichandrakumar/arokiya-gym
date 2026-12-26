"use client";

import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { ArokiyaMediaImage } from "@/components/ArokiyaMediaImage";
import { MagneticButton } from "@/components/MagneticButton";
import { StudioStatusBadge } from "@/components/StudioStatusBadge";
import { ensureGsapRegistered, gsap } from "@/lib/motion";

const HEADLINE_WORDS: Array<{ text: string; accent: boolean; lineBreak?: boolean }> = [
  { text: "BUILT", accent: false },
  { text: "BY", accent: false, lineBreak: true },
  { text: "DISCIPLINE.", accent: true, lineBreak: true },
  { text: "DEFINED", accent: false },
  { text: "BY", accent: false, lineBreak: true },
  { text: "STRENGTH.", accent: true },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const limeRuleRef = useRef<HTMLDivElement>(null);
  const railLineRef = useRef<HTMLSpanElement>(null);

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
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          delay: 0,
        });

        if (bgRef.current) {
          tl.fromTo(
            bgRef.current,
            { clipPath: "inset(3% 1.5% 3% 1.5%)", scale: isDesktop ? 1.06 : 1.03 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              scale: 1,
              duration: isDesktop ? 0.6 : 0.45,
              ease: "power3.out",
            },
            0
          );
        }

        if (logoRef.current) {
          tl.fromTo(
            logoRef.current,
            { scale: 0.88, opacity: 0.75 },
            { scale: 1, opacity: 1, duration: 0.35, ease: "power3.out" },
            0.04
          );
        }

        tl.fromTo(
          ".hero-word-token",
          { yPercent: 35, skewY: isDesktop ? 1.8 : 0.8 },
          {
            yPercent: 0,
            skewY: 0,
            duration: isDesktop ? 0.42 : 0.32,
            stagger: isDesktop ? 0.035 : 0.025,
            ease: "power4.out",
          },
          0.05
        );

        if (limeRuleRef.current) {
          tl.fromTo(
            limeRuleRef.current,
            { scaleX: 0, transformOrigin: "left center" },
            { scaleX: 1, duration: 0.4, ease: "power3.out" },
            0.16
          );
        }

        if (railLineRef.current) {
          tl.fromTo(
            railLineRef.current,
            { scaleY: 0, transformOrigin: "top center" },
            { scaleY: 1, duration: 0.4, ease: "power2.out" },
            0.18
          );
        }

        tl.fromTo(
          ".hero-stagger",
          { y: 12 },
          {
            y: 0,
            duration: 0.35,
            stagger: 0.045,
          },
          0.2
        );

        if (isDesktop && bgRef.current) {
          gsap.to(bgRef.current, {
            yPercent: 10,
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
    );

    return () => mm.revert();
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
          className="object-cover object-center sm:object-[center_26%] brightness-[0.42] contrast-[1.08]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#101010] via-[#101010]/74 to-[#101010]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#101010] via-transparent to-[#101010]/60"
        />
        <div
          aria-hidden="true"
          className="bg-editorial-grid absolute inset-0 opacity-45"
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
        <span ref={railLineRef} className="h-16 w-[1px] bg-[#D7FF32]/60" />
        <span className="origin-right rotate-90 text-[11px] font-medium uppercase tracking-[0.32em] text-[#A0A0A0]">
          {BUSINESS.location.shortLabel}
        </span>
      </div>

      {/* Left-aligned Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-4xl">
          <div className="hero-stagger mb-6 inline-flex flex-wrap items-center gap-3 border border-[#333333] bg-[#101010]/90 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.2em]">
            <div
              ref={logoRef}
              className="flex h-8 w-8 items-center justify-center overflow-hidden"
            >
              <ArokiyaMediaImage
                assetKey="branding/arokiya-crest"
                sizes="32px"
                priority
                className="h-full w-full object-contain"
              />
            </div>
            <span className="text-[#D7FF32]">EST. {BUSINESS.establishedYear}</span>
            <span className="text-[#333333]">|</span>
            <StudioStatusBadge />
            <span className="hidden sm:inline text-[#D4D4D4]">
              · {BUSINESS.location.shortLabel}
            </span>
          </div>

          <h1 className="font-display text-[clamp(3.1rem,9.8vw,8.25rem)] uppercase leading-[0.89] tracking-tight text-[#F4F4F4]">
            {HEADLINE_WORDS.map((item, idx) => (
              <span key={`${item.text}-${idx}`}>
                <span className="inline-block overflow-hidden align-bottom mr-[0.22em]">
                  <span
                    className={`hero-word-token inline-block will-change-transform ${
                      item.accent ? "text-[#D7FF32]" : "text-[#F4F4F4]"
                    }`}
                  >
                    {item.text}
                  </span>
                </span>
                {item.lineBreak && <br />}
              </span>
            ))}
          </h1>

          {/* Electric Lime Accent Draw Line */}
          <div
            ref={limeRuleRef}
            className="mt-5 h-[3px] w-full max-w-xl bg-[#D7FF32]"
          />

          <p className="hero-stagger mt-6 max-w-xl border-l-2 border-[#D7FF32] pl-4 text-base leading-relaxed text-[#F4F4F4]/90 sm:text-lg">
            {BUSINESS.supportingCopy}
          </p>

          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton href="/#membership-enquiry" variant="lime">
              Start Your Journey
            </MagneticButton>
            <MagneticButton href="/about" variant="outline">
              Explore Arokiya
            </MagneticButton>
          </div>
        </div>

        {/* Bottom Architectural Metadata & Scroll Indicator */}
        <div className="hero-stagger mt-12 grid grid-cols-2 gap-6 border-t border-[#333333]/90 pt-6 sm:grid-cols-4 lg:flex lg:items-end lg:justify-between">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:flex lg:gap-10 text-xs uppercase tracking-[0.2em] text-[#A0A0A0] col-span-2 sm:col-span-3">
            <div>
              <span className="block text-[#A0A0A0]">Legacy</span>
              <span className="mt-1 block font-display text-lg text-[#D7FF32]">
                {BUSINESS.yearsOfLegacy}+ Years
              </span>
            </div>
            <div>
              <span className="block text-[#A0A0A0]">Founder</span>
              <span className="mt-1 block font-semibold text-[#F4F4F4]">
                {BUSINESS.founder}
              </span>
            </div>
            <div>
              <span className="block text-[#A0A0A0]">Studio Hours</span>
              <span className="mt-1 block font-semibold text-[#F4F4F4]">
                {BUSINESS.hours.signageSummary}
              </span>
            </div>
            <div>
              <span className="block text-[#A0A0A0]">Location</span>
              <span className="mt-1 block font-semibold text-[#F4F4F4]">
                Sai Towers · MTP
              </span>
            </div>
          </div>

          <a
            href="#legacy-section"
            className="group col-span-2 sm:col-span-1 inline-flex items-center justify-self-start lg:justify-self-end gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#D7FF32]"
          >
            <span>Scroll to Legacy</span>
            <span className="flex h-10 w-10 items-center justify-center border border-[#333333] bg-[#181818] transition-colors group-hover:border-[#D7FF32]">
              <span className="inline-flex animate-scroll-indicator">
                <ArrowDown className="h-4 w-4" />
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
