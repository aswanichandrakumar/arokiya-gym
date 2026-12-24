"use client";

import { useEffect, useRef, useState } from "react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/motion";

const SESSION_KEY = "arokiya_intro_seen_v1";

export function CinematicIntro() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const overlayRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const estRef = useRef<HTMLDivElement>(null);

  const dismiss = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage errors in restricted environments
    }
    if (!overlayRef.current) {
      setVisible(false);
      return;
    }
    gsap.to(overlayRef.current, {
      yPercent: -100,
      duration: 0.6,
      ease: "power3.inOut",
      onComplete: () => setVisible(false),
    });
  };

  useEffect(() => {
    if (prefersReducedMotion()) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") return;
    } catch {
      // Continue
    }
    const rafId = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    if (!visible) return;
    ensureGsapRegistered();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        dismiss();
      },
    });

    tl.fromTo(
      lineRef.current,
      { scaleX: 0, transformOrigin: "left center" },
      { scaleX: 1, duration: 0.55, ease: "power3.out" }
    )
      .fromTo(
        wordRef.current,
        { yPercent: 105 },
        { yPercent: 0, duration: 0.55, ease: "power4.out" },
        "-=0.25"
      )
      .fromTo(
        estRef.current,
        { yPercent: 105, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.4, ease: "power3.out" },
        "-=0.25"
      )
      .to(
        counter,
        {
          val: 100,
          duration: 0.9,
          ease: "power2.inOut",
          onUpdate: () => setProgress(Math.round(counter.val)),
        },
        0.1
      )
      .to({}, { duration: 0.25 });

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      tl.kill();
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-label="Arokiya Gym & Fitness Studio Intro"
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#101010] px-6 py-8 sm:px-12 sm:py-10"
    >
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.24em] text-[#A0A0A0]">
        <span>Mettupalayam · Coimbatore</span>
        <button
          type="button"
          onClick={dismiss}
          className="border border-[#333333] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F4F4F4] transition-colors hover:border-[#D7FF32] hover:text-[#D7FF32]"
        >
          Skip Intro
        </button>
      </div>

      <div className="mx-auto w-full max-w-5xl">
        <div className="overflow-hidden">
          <div
            ref={wordRef}
            className="font-display text-[clamp(4rem,16vw,12rem)] leading-[0.86] tracking-tight text-[#F4F4F4]"
          >
            AROKIYA
          </div>
        </div>
        <div
          ref={lineRef}
          className="my-4 h-[3px] w-full bg-[#D7FF32]"
        />
        <div className="flex items-center justify-between overflow-hidden">
          <div
            ref={estRef}
            className="font-condensed text-lg sm:text-2xl uppercase tracking-[0.3em] text-[#D7FF32]"
          >
            EST. 1999 · POWER IN MOTION
          </div>
          <div className="font-condensed text-lg sm:text-2xl tabular-nums text-[#F4F4F4]">
            {String(progress).padStart(3, "0")}%
          </div>
        </div>
      </div>

      <div className="h-[2px] w-full bg-[#242424]">
        <div
          className="h-full bg-[#D7FF32] transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
