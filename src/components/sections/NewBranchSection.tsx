"use client";

import { useEffect, useRef } from "react";
import { Sparkles } from "lucide-react";
import { BUSINESS, buildWhatsAppEnquiryUrl } from "@/data/business";
import { MagneticButton } from "@/components/MagneticButton";
import { ensureGsapRegistered, gsap } from "@/lib/motion";

export function NewBranchSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (!sectionRef.current || !cardRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        cardRef.current,
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.38,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 90%",
            once: true,
          },
        }
      );

      if (badgeRef.current) {
        gsap.fromTo(
          badgeRef.current,
          { letterSpacing: "0.34em", opacity: 0.6 },
          {
            letterSpacing: "0.24em",
            opacity: 1,
            duration: 0.4,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardRef.current,
              start: "top 90%",
              once: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  const notifyUrl = buildWhatsAppEnquiryUrl(
    `Hello ${BUSINESS.name}, please notify me with updates when the upcoming AC unisex branch opens in Mettupalayam.`
  );

  return (
    <section
      id="new-branch"
      ref={sectionRef}
      className="relative border-t border-[#333333] bg-[#181818] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div
          ref={cardRef}
          className="relative overflow-hidden border border-[#333333] bg-[#101010] bg-editorial-grid p-8 sm:p-12 lg:p-16"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6">
              <div
                ref={badgeRef}
                className="inline-flex items-center gap-2.5 border border-[#D7FF32] bg-[#D7FF32]/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.24em] text-[#D7FF32]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{BUSINESS.location.upcomingBranch.status}</span>
              </div>

              <h2 className="font-display text-[clamp(2.5rem,5.5vw,4.75rem)] uppercase leading-[0.9] text-[#F4F4F4]">
                A NEW CHAPTER.
                <br />
                <span className="text-[#D7FF32]">
                  A BIGGER FITNESS EXPERIENCE.
                </span>
              </h2>

              <p className="max-w-2xl text-base leading-relaxed text-[#A0A0A0]">
                {BUSINESS.location.upcomingBranch.description}
              </p>

              <div className="grid grid-cols-1 gap-4 border-t border-[#333333] pt-6 sm:grid-cols-2 text-xs">
                <div>
                  <span className="uppercase tracking-[0.2em] text-[#A0A0A0]">
                    Currently Open &amp; Active
                  </span>
                  <p className="mt-1 font-semibold text-[#F4F4F4]">
                    {BUSINESS.location.headOffice.title} (Mettupalayam)
                  </p>
                </div>
                <div>
                  <span className="uppercase tracking-[0.2em] text-[#A0A0A0]">
                    Upcoming AC Unisex Facility
                  </span>
                  <p className="mt-1 font-semibold text-[#D7FF32]">
                    In Development · Coming Soon (Opening Date TBA)
                  </p>
                </div>
              </div>

              <MagneticButton
                href={notifyUrl}
                target="_blank"
                variant="outline"
              >
                Register Interest via WhatsApp
              </MagneticButton>
            </div>

            {/* Honest Pending Photography Frame */}
            <div className="lg:col-span-5">
              <div className="flex min-h-[280px] flex-col justify-between border border-dashed border-[#333333] bg-[#181818] p-7">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#A0A0A0]">
                  <span>New Branch Preview</span>
                  <span className="text-[#D7FF32]">Coming Soon</span>
                </div>
                <div className="my-6">
                  <p className="font-display text-3xl uppercase text-[#F4F4F4]">
                    AC UNISEX FACILITY
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#A0A0A0]">
                    Owner-approved construction and promotional photography for
                    the upcoming AC unisex facility will be published here upon
                    release by {BUSINESS.founder}.
                  </p>
                </div>
                <div className="border-t border-[#333333] pt-3 text-[11px] uppercase tracking-[0.18em] text-[#A0A0A0]">
                  Slot: public/images/arokiya/events/ · Pending Approval
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
