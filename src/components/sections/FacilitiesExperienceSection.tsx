"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { getMediaAsset, type MediaAsset } from "@/data/media";
import { ArokiyaMediaImage } from "@/components/ArokiyaMediaImage";
import { LightboxModal } from "@/components/sections/LightboxModal";
import { MagneticButton } from "@/components/MagneticButton";
import { ensureGsapRegistered, gsap } from "@/lib/motion";

const FACILITY_KEYS = [
  "interior/strength-floor-panorama",
  "interior/cable-and-free-weights",
  "interior/cardio-and-spin-zone",
  "interior/spartan-mural-walkway",
  "equipment/cardio-lineup",
  "equipment/cable-pulldown-station",
  "hero/arokiya-team-stage",
  "branding/arokiya-signage-street",
];

export function FacilitiesExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const trackBarRef = useRef<HTMLDivElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items: MediaAsset[] = FACILITY_KEYS.map((k) => getMediaAsset(k));

  useEffect(() => {
    ensureGsapRegistered();
    if (!sectionRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        ".facility-clip-card",
        { clipPath: "inset(6% 0% 6% 0%)", y: 14, opacity: 0.35 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          y: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".facility-bento",
            start: "top 90%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".facility-strip-card",
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.32,
          stagger: 0.04,
          ease: "power2.out",
          scrollTrigger: {
            trigger: scrollTrackRef.current,
            start: "top 92%",
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  const handleTrackScroll = () => {
    const el = scrollTrackRef.current;
    const bar = trackBarRef.current;
    if (!el || !bar) return;
    const max = el.scrollWidth - el.clientWidth;
    const pct = max <= 0 ? 1 : Math.min(1, Math.max(0.18, el.scrollLeft / max));
    bar.style.transform = `scaleX(${pct})`;
  };

  const nudgeScroll = (dir: -1 | 1) => {
    if (!scrollTrackRef.current) return;
    scrollTrackRef.current.scrollBy({
      left: dir * 420,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="facilities-section"
      ref={sectionRef}
      className="relative border-t border-[#333333] bg-[#181818] py-20 sm:py-28 lg:py-36 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D7FF32]">
              04 · The Gym Experience
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.6rem,6vw,5.2rem)] uppercase leading-[0.9] text-[#F4F4F4]">
              MORE THAN EQUIPMENT.
              <br />
              <span className="text-[#D7FF32]">
                A COMPLETE FITNESS EXPERIENCE.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => nudgeScroll(-1)}
              aria-label="Scroll facilities left"
              className="inline-flex h-12 w-12 items-center justify-center border border-[#333333] bg-[#101010] text-[#F4F4F4] transition-colors hover:border-[#D7FF32] hover:text-[#D7FF32]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => nudgeScroll(1)}
              aria-label="Scroll facilities right"
              className="inline-flex h-12 w-12 items-center justify-center border border-[#333333] bg-[#101010] text-[#F4F4F4] transition-colors hover:border-[#D7FF32] hover:text-[#D7FF32]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <MagneticButton href="/facilities" variant="outline">
              Full Gallery
            </MagneticButton>
          </div>
        </div>

        {/* Asymmetrical Featured Bento Grid */}
        <div className="facility-bento mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <button
            type="button"
            data-cursor="VIEW"
            onClick={() => setLightboxIndex(0)}
            className="facility-clip-card group relative overflow-hidden border border-[#333333] bg-[#101010] text-left lg:col-span-7 transition-colors hover:border-[#D7FF32]"
          >
            <ArokiyaMediaImage
              assetKey={items[0].key}
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="w-full h-full max-h-[520px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-transparent to-transparent opacity-85" />
            <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-6">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D7FF32]">
                  Main Training Floor
                </span>
                <p className="mt-1 font-condensed text-2xl uppercase text-[#F4F4F4]">
                  Free Weights, Smith Stations &amp; Benches
                </p>
              </div>
              <span className="flex h-10 w-10 items-center justify-center border border-[#333333] bg-[#101010]/85 text-[#D7FF32] transition-transform duration-300 group-hover:scale-110">
                <Expand className="h-4 w-4" />
              </span>
            </div>
          </button>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {[items[1], items[2]].map((item, offset) => (
              <button
                key={item.key}
                type="button"
                data-cursor="VIEW"
                onClick={() => setLightboxIndex(offset + 1)}
                className="facility-clip-card group relative overflow-hidden border border-[#333333] bg-[#101010] text-left transition-colors hover:border-[#D7FF32]"
              >
                <ArokiyaMediaImage
                  assetKey={item.key}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="w-full h-[250px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-transparent to-transparent opacity-85" />
                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-5">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D7FF32]">
                      {offset === 0 ? "Strength & Cables" : "Cardio & Spin Bay"}
                    </span>
                    <p className="mt-0.5 font-condensed text-xl uppercase text-[#F4F4F4]">
                      {offset === 0
                        ? "Multi-Station Cable & Lat Pulldown"
                        : "Spin Cycles, Treadmills & Cross-Trainers"}
                    </p>
                  </div>
                  <Expand className="h-4 w-4 text-[#D7FF32] transition-transform duration-300 group-hover:scale-110" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Horizontal Photo Showcase Track */}
        <div
          ref={scrollTrackRef}
          onScroll={handleTrackScroll}
          className="mt-6 flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory"
          aria-label="Horizontal facilities photography showcase"
        >
          {items.slice(3).map((item, idx) => (
            <button
              key={item.key}
              type="button"
              data-cursor="VIEW"
              onClick={() => setLightboxIndex(idx + 3)}
              className="facility-strip-card group relative w-[82vw] sm:w-[360px] shrink-0 snap-start overflow-hidden border border-[#333333] bg-[#101010] text-left transition-colors hover:border-[#D7FF32]"
            >
              <div className="overflow-hidden">
                <ArokiyaMediaImage
                  assetKey={item.key}
                  sizes="360px"
                  className="w-full h-[240px] object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="border-t border-[#333333] p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D7FF32]">
                  {item.category}
                </p>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#A0A0A0]">
                  {item.alt}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Interactive Horizontal Progress Indicator */}
        <div
          aria-hidden="true"
          className="mt-2 h-[2px] w-full overflow-hidden bg-[#242424]"
        >
          <div
            ref={trackBarRef}
            className="h-full w-full origin-left bg-[#D7FF32] transition-transform duration-150 will-change-transform"
            style={{ transform: "scaleX(0.25)" }}
          />
        </div>
      </div>

      <LightboxModal
        items={items}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </section>
  );
}
