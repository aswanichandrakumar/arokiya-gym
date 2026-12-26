"use client";

import dynamic from "next/dynamic";

const BarbellLoader = dynamic(
  () => import("@/components/ui/barbell-loader").then((m) => m.BarbellLoader),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[560px] w-full items-center justify-center border-t border-[#333333] bg-[#181818] text-xs uppercase tracking-[0.22em] text-[#A0A0A0]">
        Loading Interactive 3D Barbell Studio...
      </div>
    ),
  }
);

export function ContactBarbellSection() {
  return (
    <section
      aria-label="Interactive 3D Barbell Strength Challenge"
      className="border-t border-[#333333] bg-[#101010]"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D7FF32]">
            Interactive 3D Studio Preview
          </p>
          <p className="mt-1 font-condensed text-xl uppercase tracking-wide text-[#F4F4F4]">
            Load Competition Plates · Drag to Spin · Hold to Lift
          </p>
        </div>
        <span className="text-xs uppercase tracking-[0.18em] text-[#A0A0A0]">
          Arokiya Gym &amp; Fitness Studio · Mettupalayam
        </span>
      </div>

      <BarbellLoader
        autoPlay
        lines={["Add", "weight"]}
        brand="AROKIYA"
        defaultLoad={[25, 20]}
      />
    </section>
  );
}
