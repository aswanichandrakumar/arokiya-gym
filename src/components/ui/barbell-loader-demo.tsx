"use client";

import { BarbellLoader } from "@/components/ui/barbell-loader";

export default function BarbellLoaderDemo() {
  return (
    <BarbellLoader
      autoPlay
      lines={["Add", "weight"]}
      brand="AROKIYA"
      defaultLoad={[25, 20]}
    />
  );
}
