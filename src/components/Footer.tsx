"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { InstagramIcon, YoutubeIcon } from "@/components/SocialIcons";
import { BUSINESS } from "@/data/business";
import { TRAINING_PROGRAMS } from "@/data/programs";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/motion";

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (!footerRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        ".footer-col-reveal",
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.36,
          stagger: 0.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 92%",
            once: true,
          },
        }
      );

      if (wordmarkRef.current) {
        gsap.fromTo(
          wordmarkRef.current,
          { yPercent: 25 },
          {
            yPercent: 0,
            duration: 0.42,
            ease: "power3.out",
            scrollTrigger: {
              trigger: wordmarkRef.current,
              start: "top 96%",
              once: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  const scrollToTop = () => {
    if (window.__arokiyaScrollTop) {
      window.__arokiyaScrollTop();
      return;
    }
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  return (
    <footer
      ref={footerRef}
      className="relative border-t border-[#333333] bg-[#101010] pb-16 md:pb-0"
    >
      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-10 sm:px-8 lg:px-12 lg:pt-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="footer-col-reveal lg:col-span-4 space-y-6">
            <div>
              <span className="inline-block border border-[#333333] bg-[#181818] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D7FF32]">
                Established {BUSINESS.establishedYear} · Unisex
              </span>
              <h2 className="mt-4 font-display text-3xl uppercase tracking-wide text-[#F4F4F4]">
                {BUSINESS.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">
                {BUSINESS.tagline} Founded by {BUSINESS.founder} in Mettupalayam,
                Coimbatore.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#333333] pt-5 text-sm text-[#A0A0A0]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D7FF32]" />
                <div>
                  <p className="font-semibold text-[#F4F4F4]">
                    {BUSINESS.location.headOffice.title}
                  </p>
                  <p className="mt-0.5 leading-relaxed">
                    {BUSINESS.location.headOffice.singleLine}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A0A0A0]" />
                <div>
                  <p className="font-semibold text-[#F4F4F4]">
                    {BUSINESS.location.branchOffice.name}
                  </p>
                  <p className="mt-0.5">
                    {BUSINESS.location.branchOffice.singleLine}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="footer-col-reveal lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-[#D7FF32]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A0A0A0]">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About & Founder" },
                { href: "/programs", label: "Training Programs" },
                { href: "/facilities", label: "Facilities & Gallery" },
                { href: "/reviews", label: "Reviews" },
                { href: "/contact", label: "Contact & Map" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 transition-colors hover:text-[#D7FF32]"
                  >
                    <span className="h-[1px] w-0 bg-[#D7FF32] transition-all duration-300 group-hover:w-3" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div className="footer-col-reveal lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-[#D7FF32]">
              Training Programs
            </h3>
            <ul className="grid grid-cols-1 gap-2 text-sm text-[#A0A0A0]">
              {TRAINING_PROGRAMS.map((prog) => (
                <li key={prog.id}>
                  <Link
                    href={`/programs#${prog.id}`}
                    className="group inline-flex items-center gap-1.5 transition-colors hover:text-[#F4F4F4]"
                  >
                    <span className="h-[1px] w-0 bg-[#D7FF32] transition-all duration-300 group-hover:w-2.5" />
                    <span>{prog.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours & Connect */}
          <div className="footer-col-reveal lg:col-span-3 space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-[#D7FF32]">
              Hours &amp; Connect
            </h3>
            <div className="space-y-2 border border-[#333333] bg-[#181818] p-4 text-xs">
              <p className="uppercase tracking-[0.2em] text-[#A0A0A0]">
                Official Studio Hours
              </p>
              <p className="font-condensed text-lg tracking-wider text-[#F4F4F4]">
                {BUSINESS.hours.signageSummary}
              </p>
              <p className="text-[#A0A0A0]">
                Morning Floor: {BUSINESS.hours.morningFloor}
                <br />
                Evening Floor: {BUSINESS.hours.eveningFloor}
              </p>
            </div>

            <div className="space-y-2.5 text-sm">
              <a
                href={BUSINESS.contact.phoneHref}
                className="flex items-center gap-2.5 text-[#F4F4F4] hover:text-[#D7FF32] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#D7FF32]" />
                <span>{BUSINESS.contact.phoneDisplay}</span>
              </a>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={BUSINESS.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#333333] bg-[#181818] px-3 py-2 text-xs uppercase tracking-[0.14em] text-[#F4F4F4] transition-colors hover:border-[#D7FF32] hover:text-[#D7FF32]"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                  <span>@arokiyaabdul</span>
                </a>
                <a
                  href={BUSINESS.contact.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#333333] bg-[#181818] px-3 py-2 text-xs uppercase tracking-[0.14em] text-[#F4F4F4] transition-colors hover:border-[#D7FF32] hover:text-[#D7FF32]"
                >
                  <YoutubeIcon className="h-3.5 w-3.5" />
                  <span>YouTube</span>
                </a>
                <a
                  href={BUSINESS.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#333333] bg-[#181818] px-3 py-2 text-xs uppercase tracking-[0.14em] text-[#F4F4F4] transition-colors hover:border-[#D7FF32] hover:text-[#D7FF32]"
                >
                  <span>Directions</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Oversized Typographic Reveal + Back-to-Top */}
        <div className="mt-16 flex flex-col gap-6 border-t border-[#333333] pt-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="overflow-hidden">
            <div
              ref={wordmarkRef}
              className="font-display text-[clamp(3.6rem,14vw,12.5rem)] leading-[0.84] tracking-tight text-[#F4F4F4] select-none"
            >
              AROKIYA<span className="text-[#D7FF32]">.</span>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex h-12 items-center gap-2.5 self-start sm:self-end border border-[#333333] bg-[#181818] px-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F4F4F4] transition-all duration-300 hover:border-[#D7FF32] hover:bg-[#D7FF32] hover:text-[#101010]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-[#333333] pt-6 text-xs text-[#A0A0A0] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {BUSINESS.currentYear} {BUSINESS.fullName}. Founded by{" "}
            {BUSINESS.founder} (Est. {BUSINESS.establishedYear}).
          </p>
          <p className="uppercase tracking-[0.18em]">
            AROKIYA — POWER IN MOTION · METTUPALAYAM
          </p>
        </div>
      </div>
    </footer>
  );
}
