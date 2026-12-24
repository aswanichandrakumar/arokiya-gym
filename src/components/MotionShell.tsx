"use client";

import React, { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import {
  ensureGsapRegistered,
  ScrollTrigger,
  isDesktopFinePointer,
  prefersReducedMotion,
} from "@/lib/motion";

export function MotionShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [cursorActive, setCursorActive] = useState(false);

  const progressBarRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const lastLabelRef = useRef<string | null>(null);
  const lastActiveRef = useRef(false);

  // Smooth scrolling via Lenis + GSAP ScrollTrigger sync
  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // GPU-composited scroll progress bar (zero React re-renders on scroll)
  useEffect(() => {
    let rafPending = false;

    const updateBar = () => {
      rafPending = false;
      if (!progressBarRef.current) return;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight <= 0
          ? 0
          : Math.min(1, Math.max(0, window.scrollY / docHeight));
      progressBarRef.current.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(updateBar);
    };

    updateBar();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Refresh ScrollTrigger on route changes
  useEffect(() => {
    ensureGsapRegistered();
    const t = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => clearTimeout(t);
  }, [pathname]);

  // Desktop-only custom cursor with state-change deduplication
  useEffect(() => {
    if (prefersReducedMotion() || !isDesktopFinePointer()) return;

    const move = (e: MouseEvent) => {
      if (!cursorRef.current) return;
      cursorRef.current.style.opacity = "1";
      cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;

      const target = e.target as HTMLElement | null;
      const cursorZone = target?.closest("[data-cursor]") as HTMLElement | null;
      const interactive = target?.closest("a, button, input, select, textarea");

      const nextLabel = cursorZone
        ? cursorZone.getAttribute("data-cursor")
        : null;
      const nextActive = Boolean(cursorZone || interactive);

      if (nextLabel !== lastLabelRef.current) {
        lastLabelRef.current = nextLabel;
        setCursorLabel(nextLabel);
      }
      if (nextActive !== lastActiveRef.current) {
        lastActiveRef.current = nextActive;
        setCursorActive(nextActive);
      }
    };

    const hide = () => {
      if (cursorRef.current) cursorRef.current.style.opacity = "0";
    };

    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseleave", hide);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", hide);
    };
  }, []);

  return (
    <>
      {/* Top Electric Lime GPU-composited scroll progress hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[70] h-[2px] bg-transparent pointer-events-none"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-[#D7FF32] will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* Desktop-only custom cursor */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[90] -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center justify-center opacity-0 transition-[width,height,background-color,opacity] duration-200 will-change-transform"
        style={{
          width: cursorLabel ? 72 : cursorActive ? 34 : 14,
          height: cursorLabel ? 72 : cursorActive ? 34 : 14,
          borderRadius: "9999px",
          backgroundColor: cursorLabel
            ? "#D7FF32"
            : cursorActive
            ? "rgba(215, 255, 50, 0.22)"
            : "rgba(215, 255, 50, 0.85)",
          border: cursorActive ? "1px solid #D7FF32" : "none",
          mixBlendMode: cursorLabel ? "normal" : "difference",
        }}
      >
        {cursorLabel && (
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#101010]">
            {cursorLabel}
          </span>
        )}
      </div>

      {children}
    </>
  );
}
