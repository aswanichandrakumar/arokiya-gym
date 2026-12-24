"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  TRAINING_PROGRAMS,
  type ProgramCategory,
  type TrainingProgram,
} from "@/data/programs";
import { ArokiyaMediaImage } from "@/components/ArokiyaMediaImage";
import { MagneticButton } from "@/components/MagneticButton";

const CATEGORIES: ProgramCategory[] = [
  "All",
  "Strength & Physique",
  "Conditioning & Fat Loss",
  "Coaching & Nutrition",
];

export function ProgramsSection({ compact = false }: { compact?: boolean }) {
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

  return (
    <section
      id="programs-section"
      className="relative border-t border-[#333333] bg-[#101010] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header + Filter Controls */}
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
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    const nextList =
                      category === "All"
                        ? TRAINING_PROGRAMS
                        : TRAINING_PROGRAMS.filter(
                            (p) => p.category === category
                          );
                    if (nextList[0]) setActiveProgramId(nextList[0].id);
                  }}
                  className={`border px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? "border-[#D7FF32] bg-[#D7FF32] text-[#101010]"
                      : "border-[#333333] bg-[#181818] text-[#A0A0A0] hover:border-[#F4F4F4] hover:text-[#F4F4F4]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetrical Editorial Index + Sticky Visual Preview */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Interactive Program Index */}
          <div className="lg:col-span-7 divide-y divide-[#333333] border-y border-[#333333]">
            {filteredPrograms.map((program) => {
              const isSelected = program.id === activeProgram.id;
              return (
                <div
                  key={program.id}
                  id={program.id}
                  onMouseEnter={() => setActiveProgramId(program.id)}
                  className={`group transition-colors duration-300 ${
                    isSelected ? "bg-[#181818]" : "hover:bg-[#181818]/60"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveProgramId(program.id)}
                    aria-expanded={isSelected}
                    className="flex w-full items-start justify-between gap-4 px-4 py-6 text-left sm:px-6"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={`font-condensed text-sm tracking-[0.2em] ${
                          isSelected ? "text-[#D7FF32]" : "text-[#777777]"
                        }`}
                      >
                        {program.index}
                      </span>
                      <div>
                        <h3
                          className={`font-display text-2xl sm:text-4xl uppercase tracking-wide transition-transform duration-300 group-hover:translate-x-1 ${
                            isSelected ? "text-[#D7FF32]" : "text-[#F4F4F4]"
                          }`}
                        >
                          {program.title}
                        </h3>
                        <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#A0A0A0]">
                          {program.shortDescription}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center border transition-colors ${
                        isSelected
                          ? "border-[#D7FF32] bg-[#D7FF32] text-[#101010]"
                          : "border-[#333333] text-[#F4F4F4]"
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </button>

                  {/* Mobile inline image & detail */}
                  {isSelected && (
                    <div className="px-4 pb-6 sm:px-6 lg:hidden space-y-4">
                      <div className="overflow-hidden border border-[#333333]">
                        <ArokiyaMediaImage
                          assetKey={program.imageKey}
                          sizes="100vw"
                          className="w-full h-auto object-cover"
                        />
                      </div>
                      <p className="text-sm text-[#F4F4F4]/90">
                        {program.detailDescription}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {program.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="border border-[#333333] bg-[#242424] px-2.5 py-1 text-[11px] uppercase tracking-[0.14em] text-[#D7FF32]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <MagneticButton
                        href={`/?goal=${encodeURIComponent(
                          program.title
                        )}#membership-enquiry`}
                        variant="lime"
                      >
                        Enquire {program.title}
                      </MagneticButton>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Sticky Desktop Photographic Stage */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="sticky top-28 border border-[#333333] bg-[#181818]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProgram.id}
                  initial={{ opacity: 0.2, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="overflow-hidden border-b border-[#333333]"
                >
                  <ArokiyaMediaImage
                    assetKey={activeProgram.imageKey}
                    sizes="42vw"
                    className="w-full h-auto max-h-[380px] object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="p-6 space-y-5">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.22em]">
                  <span className="text-[#D7FF32]">{activeProgram.focusTag}</span>
                  <span className="text-[#777777]">{activeProgram.category}</span>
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
