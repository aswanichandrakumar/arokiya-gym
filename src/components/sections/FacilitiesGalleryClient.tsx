"use client";

import { useState } from "react";
import { Expand } from "lucide-react";
import type { MediaAsset, MediaCategory } from "@/data/media";
import { ArokiyaMediaImage } from "@/components/ArokiyaMediaImage";
import { LightboxModal } from "@/components/sections/LightboxModal";

const FILTERS: Array<{ label: string; value: "all" | MediaCategory }> = [
  { label: "All Authentic Photos", value: "all" },
  { label: "Interior & Floor", value: "interior" },
  { label: "Equipment", value: "equipment" },
  { label: "Founder & Team", value: "founder" },
  { label: "Training & Athletes", value: "training" },
  { label: "Events & Launch", value: "events" },
  { label: "Community & Branding", value: "members" },
];

export function FacilitiesGalleryClient({ assets }: { assets: MediaAsset[] }) {
  const [filter, setFilter] = useState<"all" | MediaCategory>("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visible =
    filter === "all"
      ? assets
      : filter === "members"
      ? assets.filter((a) => a.category === "members" || a.category === "branding")
      : assets.filter((a) => a.category === filter);

  return (
    <section className="py-16 sm:py-24 bg-[#101010]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap gap-2 border-b border-[#333333] pb-6">
          {FILTERS.map((f) => {
            const active = filter === f.value;
            return (
              <button
                key={f.value}
                type="button"
                onClick={() => {
                  setFilter(f.value);
                  setLightboxIdx(null);
                }}
                className={`border px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                  active
                    ? "border-[#D7FF32] bg-[#D7FF32] text-[#101010]"
                    : "border-[#333333] bg-[#181818] text-[#A0A0A0] hover:border-[#F4F4F4] hover:text-[#F4F4F4]"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {visible.map((item, idx) => (
            <button
              key={item.key}
              type="button"
              data-cursor="VIEW"
              onClick={() => setLightboxIdx(idx)}
              className="group relative block w-full break-inside-avoid overflow-hidden border border-[#333333] bg-[#181818] text-left"
            >
              <div className="relative overflow-hidden">
                <ArokiyaMediaImage
                  assetKey={item.key}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center border border-[#333333] bg-[#101010]/85 text-[#D7FF32] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
              </div>
              <div className="border-t border-[#333333] p-4">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D7FF32]">
                  {item.category}
                </span>
                <p className="mt-1 text-xs leading-relaxed text-[#A0A0A0]">
                  {item.alt}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <LightboxModal
        items={visible}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(next) => setLightboxIdx(next)}
      />
    </section>
  );
}
