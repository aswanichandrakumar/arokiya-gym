"use client";

import React, { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import {
  ensureGsapRegistered,
  gsap,
  ScrollTrigger,
  isDesktopFinePointer,
  prefersReducedMotion,
} from "@/lib/motion";

declare global {
  interface Window {
    __arokiyaScrollTop?: () => void;
  }
}

export function MotionShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prevPathRef = useRef(pathname);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [cursorActive, setCursorActive] = useState(false);

  const progressBarRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const lastLabelRef = useRef<string | null>(null);
  const lastActiveRef = useRef(false);

  // Desktop-only Lenis smooth scrolling started lazily after initial paint/interaction
  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion() || !isDesktopFinePointer()) {
      window.__arokiyaScrollTop = () => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion() ? "auto" : "smooth",
        });
      };
      return;
    }

    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;
    let initTimer: ReturnType<typeof setTimeout> | null = null;

    const initLenis = () => {
      if (lenis) return;
      lenis = new Lenis({
        duration: 0.65,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        autoRaf: false,
      });

      lenis.on("scroll", ScrollTrigger.update);

      tick = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      window.__arokiyaScrollTop = () => {
        lenis?.scrollTo(0, { duration: 0.5 });
      };
    };

    window.__arokiyaScrollTop = () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // Defer Lenis boot slightly past first paint so initial TBT stays low
    initTimer = setTimeout(initLenis, 250);
    window.addEventListener("wheel", initLenis, { once: true, passive: true });

    return () => {
      if (initTimer) clearTimeout(initTimer);
      window.removeEventListener("wheel", initLenis);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      delete window.__arokiyaScrollTop;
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

  // Refresh ScrollTrigger only on subsequent route navigations
  useEffect(() => {
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;
    ensureGsapRegistered();
    const t = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
    return () => clearTimeout(t);
  }, [pathname]);

  // Subtle desktop-only custom cursor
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
        className="pointer-events-none fixed top-0 left-0 z-[90] -translate-x-1/2 -translate-y-1/2 hidden lg:flex items-center justify-center opacity-0 transition-[width,height,background-color,opacity] duration-200 will-change-transform"
        style={{
          width: cursorLabel ? 70 : cursorActive ? 32 : 12,
          height: cursorLabel ? 70 : cursorActive ? 32 : 12,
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
