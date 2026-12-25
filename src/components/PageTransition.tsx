"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/motion";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion() || !ref.current) return;
    gsap.fromTo(
      ref.current,
      { opacity: 0.92, y: 6 },
      { opacity: 1, y: 0, duration: 0.35, ease: "power2.out", clearProps: "transform" }
    );
  }, [pathname]);

  return (
    <div ref={ref} key={pathname}>
      {children}
    </div>
  );
}
