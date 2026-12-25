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

        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        // 1 & 2. Background clip-path transition + slow scale 1.08 -> 1.00
        if (bgRef.current) {
          tl.fromTo(
            bgRef.current,
            { clipPath: "inset(3% 2% 3% 2%)", scale: isDesktop ? 1.08 : 1.04 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              scale: 1,
              duration: isDesktop ? 1.15 : 0.85,
              ease: "power3.out",
            },
            0
          );
        }

        // 3. Arokiya logo fades & scales into view
        if (logoRef.current) {
          tl.fromTo(
            logoRef.current,
            { scale: 0.86, opacity: 0.7 },
            { scale: 1, opacity: 1, duration: 0.55 },
            0.1
          );
        }

        // 4. Main heading word-by-word reveal (keeps text readable during motion)
        tl.fromTo(
          ".hero-word-token",
          { yPercent: 32 },
          {
            yPercent: 0,
            duration: isDesktop ? 0.65 : 0.5,
            stagger: isDesktop ? 0.07 : 0.04,
            ease: "power4.out",
          },
          0.12
        );

        // 5. Electric lime accent line draws across
        if (limeRuleRef.current) {
          tl.fromTo(
            limeRuleRef.current,
            { scaleX: 0, transformOrigin: "left center" },
            { scaleX: 1, duration: 0.7, ease: "power3.inOut" },
            0.35
          );
        }

        // 6 & 7. Supporting description + CTAs stagger in
        tl.fromTo(
          ".hero-stagger",
          { y: 14 },
          {
            y: 0,
            duration: 0.55,
            stagger: 0.08,
          },
          0.42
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
          <div className="hero-stagger mb-5 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em]">
            <div
              ref={logoRef}
              className="flex h-10 w-10 items-center justify-center border border-[#333333] bg-[#101010]/85 p-1"
            >
              <ArokiyaMediaImage
                assetKey="branding/arokiya-crest"
                sizes="40px"
                priority
                className="h-full w-full object-contain"
              />
            </div>
            <span className="inline-flex items-center gap-2 border border-[#D7FF32]/60 bg-[#101010]/85 px-3 py-1.5 text-[#D7FF32]">
              <span className="h-1.5 w-1.5 bg-[#D7FF32]" />
              EST. {BUSINESS.establishedYear}
            </span>
            <StudioStatusBadge />
            <span className="text-[#D4D4D4]">
              {BUSINESS.location.shortLabel} · UNISEX STUDIO
            </span>
          </div>

          <h1 className="font-display text-[clamp(3.1rem,9.8vw,8.25rem)] uppercase leading-[0.89] tracking-tight text-[#F4F4F4]">
            {HEADLINE_WORDS.map((item, idx) => (
              <span key={`${item.text}-${idx}`}>
                <span className="inline-block overflow-hidden align-bottom mr-[0.22em]">
                  <span
                    className={`hero-word-token inline-block ${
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

          <p className="hero-stagger mt-6 max-w-xl text-base leading-relaxed text-[#F4F4F4]/90 sm:text-lg">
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

        {/* Bottom Metadata & Scroll Indicator */}
        <div className="hero-stagger mt-12 flex flex-wrap items-end justify-between gap-6 border-t border-[#333333]/80 pt-6">
          <div className="flex flex-wrap gap-8 text-xs uppercase tracking-[0.2em] text-[#A0A0A0]">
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
