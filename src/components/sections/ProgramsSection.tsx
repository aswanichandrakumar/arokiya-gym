"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  TRAINING_PROGRAMS,
  type ProgramCategory,
  type TrainingProgram,
} from "@/data/programs";
import { ArokiyaMediaImage } from "@/components/ArokiyaMediaImage";
import { MagneticButton } from "@/components/MagneticButton";
import { ensureGsapRegistered, gsap } from "@/lib/motion";

const CATEGORIES: ProgramCategory[] = [
  "All",
  "Strength & Physique",
  "Conditioning & Fat Loss",
  "Coaching & Nutrition",
];

export function ProgramsSection({ compact = false }: { compact?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const spotlightStageRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] =
    useState<ProgramCategory>("All");
  const [activeProgramId, setActiveProgramId] = useState<string>(
    TRAINING_PROGRAMS[0].id
  );

  const filteredPrograms =
    selectedCategory === "All"
      ? TRAINING_PROGRAMS
      : TRAINING_PROGRAMS.filter((p) => p.category === selectedCategory);

  const activeProgram: TrainingProgram =
    filteredPrograms.find((p) => p.id === activeProgramId) ??
    filteredPrograms[0];

  // Initial staggered scroll entrance
  useEffect(() => {
    ensureGsapRegistered();
    if (!sectionRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        ".program-card",
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.35,
          stagger: 0.03,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 90%",
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  // Animate desktop spotlight image & info when active program changes
  useEffect(() => {
    if (
      !spotlightStageRef.current ||
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    ensureGsapRegistered();
    gsap.fromTo(
      spotlightStageRef.current,
      { clipPath: "inset(0 0 10% 0)", scale: 1.03 },
      { clipPath: "inset(0 0 0% 0)", scale: 1, duration: 0.24, ease: "power3.out" }
    );
  }, [activeProgramId]);

  // Smooth transition when category filter changes
  const handleSelectCategory = (category: ProgramCategory) => {
    setSelectedCategory(category);
    const nextList =
      category === "All"
        ? TRAINING_PROGRAMS
        : TRAINING_PROGRAMS.filter((p) => p.category === category);
    if (nextList[0]) setActiveProgramId(nextList[0].id);

    ensureGsapRegistered();
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      gridRef.current
    ) {
      requestAnimationFrame(() => {
        gsap.fromTo(
          ".program-card",
          { y: 14, opacity: 0.4 },
          { y: 0, opacity: 1, duration: 0.35, stagger: 0.04, ease: "power2.out" }
        );
      });
    }
  };

  return (
    <section
      id="programs-section"
      ref={sectionRef}
      className="relative border-t border-[#333333] bg-[#101010] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header + Working Category Filter Controls */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D7FF32]">
              03 · Training Disciplines
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.8rem,6.5vw,5.5rem)] uppercase leading-[0.9] text-[#F4F4F4]">
              TRAIN WITH <span className="text-[#D7FF32]">PURPOSE.</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter training programs"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const count =
                category === "All"
                  ? TRAINING_PROGRAMS.length
                  : TRAINING_PROGRAMS.filter((p) => p.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectCategory(category)}
                  className={`relative border px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-200 active:scale-[0.98] ${
                    active
                      ? "border-[#D7FF32] bg-[#D7FF32] text-[#101010]"
                      : "border-[#333333] bg-[#181818] text-[#D0D0D0] hover:border-[#F4F4F4] hover:text-[#F4F4F4]"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`ml-2 text-[10px] ${
                      active ? "text-[#101010]/80" : "text-[#A0A0A0]"
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Program Visual Grid + Sticky Focus Spotlight */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Cards Grid */}
          <div
            ref={gridRef}
            className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {filteredPrograms.map((program) => {
              const isSelected = program.id === activeProgram.id;
              return (
                <article
                  key={program.id}
                  id={program.id}
                  onMouseEnter={() => setActiveProgramId(program.id)}
                  className={`program-card group relative flex flex-col justify-between overflow-hidden border bg-[#181818] transition-all duration-300 lg:hover:-translate-y-1 ${
                    isSelected
                      ? "border-[#D7FF32]"
                      : "border-[#333333] hover:border-[#D7FF32]/70"
                  }`}
                >
                  {/* Animated Lime Top Accent Border */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 left-0 right-0 z-10 h-[3px] bg-[#D7FF32] origin-left transition-transform duration-300 ${
                      isSelected
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setActiveProgramId(program.id)}
                    aria-pressed={isSelected}
                    className="block w-full text-left focus:outline-none"
                  >
                    <div className="relative h-44 w-full overflow-hidden border-b border-[#333333] bg-[#101010]">
                      <ArokiyaMediaImage
                        assetKey={program.imageKey}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 28vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#101010]/80 via-transparent to-transparent"
                      />
                      <span className="absolute left-3 top-3 border border-[#333333] bg-[#101010]/90 px-2.5 py-1 font-condensed text-xs tracking-[0.2em] text-[#D7FF32]">
                        {program.index}
                      </span>
                    </div>

                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <h3
                          className={`font-display text-2xl uppercase tracking-wide transition-transform duration-300 group-hover:translate-x-1 ${
                            isSelected ? "text-[#D7FF32]" : "text-[#F4F4F4]"
                          }`}
                        >
                          {program.title}
                        </h3>
                        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#D7FF32] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#A0A0A0]">
                        {program.shortDescription}
                      </p>
                    </div>
                  </button>

                  <div className="border-t border-[#333333] px-5 py-3 flex items-center justify-between text-[11px] uppercase tracking-[0.16em]">
                    <span className="text-[#A0A0A0]">{program.focusTag}</span>
                    <Link
                      href={`/?goal=${encodeURIComponent(
                        program.title
                      )}#membership-enquiry`}
                      className="font-bold text-[#D7FF32] hover:underline"
                    >
                      Enquire →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Sticky Desktop Photographic Stage */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="sticky top-28 border border-[#333333] bg-[#181818]">
              <div
                ref={spotlightStageRef}
                className="relative h-[340px] w-full overflow-hidden border-b border-[#333333] bg-[#101010]"
              >
                <ArokiyaMediaImage
                  key={activeProgram.id}
                  assetKey={activeProgram.imageKey}
                  fill
                  sizes="40vw"
                  className="object-cover transition-transform duration-700"
                />
              </div>

              <div className="p-6 space-y-5">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.22em]">
                  <span className="text-[#D7FF32]">{activeProgram.focusTag}</span>
                  <span className="text-[#A0A0A0]">{activeProgram.category}</span>
                </div>

                <h3 className="font-display text-3xl uppercase text-[#F4F4F4]">
                  {activeProgram.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#A0A0A0]">
                  {activeProgram.detailDescription}
                </p>

                <ul className="space-y-2 border-t border-[#333333] pt-4">
                  {activeProgram.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2.5 text-xs uppercase tracking-[0.16em] text-[#F4F4F4]"
                    >
                      <span className="h-1.5 w-1.5 bg-[#D7FF32]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 flex flex-wrap gap-3">
                  <MagneticButton
                    href={`/?goal=${encodeURIComponent(
                      activeProgram.title
                    )}#membership-enquiry`}
                    variant="lime"
                  >
                    Enquire {activeProgram.title}
                  </MagneticButton>
                  {!compact && (
                    <MagneticButton href="/programs" variant="outline">
                      All Programs
                    </MagneticButton>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
