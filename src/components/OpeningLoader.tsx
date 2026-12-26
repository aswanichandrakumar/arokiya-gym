"use client";

import { useEffect, useRef, useState } from "react";
import { ArokiyaMediaImage } from "@/components/ArokiyaMediaImage";
import { BUSINESS } from "@/data/business";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/motion";

const PHASES = [
  "EST. 1999 · METTUPALAYAM",
  "BUILT BY DISCIPLINE",
  "DEFINED BY STRENGTH",
  "AROKIYA — POWER IN MOTION",
];

const RING_RADIUS = 40;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function OpeningLoader() {
  const [mounted, setMounted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [phaseIdx, setPhaseIdx] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const topShutterRef = useRef<HTMLDivElement>(null);
  const bottomShutterRef = useRef<HTMLDivElement>(null);
  const centerContentRef = useRef<HTMLDivElement>(null);
  const seamLineRef = useRef<HTMLDivElement>(null);
  const wordFillRef = useRef<HTMLDivElement>(null);
  const laserEdgeRef = useRef<HTMLDivElement>(null);
  const ringProgressRef = useRef<SVGCircleElement>(null);
  const outerRingRef = useRef<SVGCircleElement>(null);
  const crestRef = useRef<HTMLDivElement>(null);
  const trackFillRef = useRef<HTMLDivElement>(null);
  const dismissedRef = useRef(false);

  const dismiss = () => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;

    if (!rootRef.current || prefersReducedMotion()) {
      setMounted(false);
      return;
    }

    ensureGsapRegistered();
    const exitTl = gsap.timeline({
      onComplete: () => setMounted(false),
    });

    if (centerContentRef.current) {
      exitTl.to(
        centerContentRef.current,
        { opacity: 0, y: -10, duration: 0.35, ease: "power2.in" },
        0
      );
    }

    if (seamLineRef.current) {
      exitTl.to(
        seamLineRef.current,
        { scaleX: 1.04, opacity: 0, duration: 0.38, ease: "power2.out" },
        0.12
      );
    }

    if (topShutterRef.current && bottomShutterRef.current) {
      exitTl
        .to(
          topShutterRef.current,
          { yPercent: -100, duration: 0.85, ease: "power2.inOut" },
          0.18
        )
        .to(
          bottomShutterRef.current,
          { yPercent: 100, duration: 0.85, ease: "power2.inOut" },
          0.18
        );
    } else {
      setMounted(false);
    }
  };

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    ensureGsapRegistered();
    dismissedRef.current = false;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => dismiss(),
    });

    if (seamLineRef.current) {
      tl.fromTo(
        seamLineRef.current,
        { scaleX: 0, transformOrigin: "center center" },
        { scaleX: 1, duration: 0.7, ease: "power2.out" },
        0
      );
    }

    if (crestRef.current) {
      tl.fromTo(
        crestRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.65, ease: "power2.out" },
        0.08
      );
    }

    if (outerRingRef.current) {
      tl.to(
        outerRingRef.current,
        {
          rotate: 180,
          transformOrigin: "48px 48px",
          duration: 2.8,
          ease: "none",
        },
        0
      );
    }

    if (centerContentRef.current) {
      tl.fromTo(
        centerContentRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
        0.05
      );
    }

    tl.to(
      counter,
      {
        val: 100,
        duration: 2.6,
        ease: "power1.inOut",
        onUpdate: () => {
          const pct = Math.round(counter.val);
          setProgress(pct);

          // Left-to-right solid fill charge + Electric Lime sweep beam
          if (wordFillRef.current) {
            const rightClip = Math.max(0, 100 - pct);
            wordFillRef.current.style.clipPath = `inset(0 ${rightClip}% 0 0)`;
          }
          if (laserEdgeRef.current) {
            laserEdgeRef.current.style.left = `${pct}%`;
            laserEdgeRef.current.style.opacity = pct > 2 && pct < 99 ? "1" : "0";
          }

          // Circular progress ring stroke draw
          if (ringProgressRef.current) {
            const offset =
              RING_CIRCUMFERENCE - (pct / 100) * RING_CIRCUMFERENCE;
            ringProgressRef.current.style.strokeDashoffset = `${offset}`;
          }

          // Bottom track fill
          if (trackFillRef.current) {
            trackFillRef.current.style.transform = `scaleX(${pct / 100})`;
          }

          if (pct >= 78) setPhaseIdx(3);
          else if (pct >= 50) setPhaseIdx(2);
          else if (pct >= 24) setPhaseIdx(1);
          else setPhaseIdx(0);
        },
      },
      0.15
    ).to({}, { duration: 0.3 });

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      tl.kill();
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Arokiya Gym & Fitness Studio Loading"
      className="fixed inset-0 z-[100] select-none overflow-hidden"
    >
      {/* Top & Bottom Split Shutters (GPU transform-only for 60fps) */}
      <div
        ref={topShutterRef}
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1/2 overflow-hidden bg-[#101010] bg-editorial-grid will-change-transform"
      />

      <div
        ref={bottomShutterRef}
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 overflow-hidden bg-[#101010] bg-editorial-grid will-change-transform"
      />

      {/* Central Electric Lime Power Seam */}
      <div
        ref={seamLineRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 top-1/2 z-10 h-[1px] -translate-y-1/2 bg-[#D7FF32]/60"
        style={{ transform: "scaleX(0)" }}
      />

      {/* Foreground Architectural Stage */}
      <div
        ref={centerContentRef}
        className="relative z-20 flex h-full flex-col justify-between px-5 py-7 sm:px-12 sm:py-10"
      >
        {/* Top Telemetry Bar */}
        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A0A0A0]">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 bg-[#D7FF32]" />
            <span>{BUSINESS.location.shortLabel}</span>
            <span className="hidden md:inline text-[#A0A0A0]/80">
              · {BUSINESS.fullName}
            </span>
          </div>

          <button
            type="button"
            onClick={dismiss}
            className="border border-[#333333] bg-[#181818] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F4F4F4] transition-colors hover:border-[#D7FF32] hover:text-[#D7FF32]"
          >
            Skip [Esc]
          </button>
        </div>

        {/* Centerpiece Editorial Stage */}
        <div className="relative mx-auto w-full max-w-5xl border-y border-[#333333] bg-[#101010] px-5 py-8 sm:px-10 sm:py-12">
          {/* Corner Registration Marks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-[1px] -top-[1px] h-4 w-4 border-l-2 border-t-2 border-[#D7FF32]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-[1px] -top-[1px] h-4 w-4 border-r-2 border-t-2 border-[#D7FF32]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-[1px] -bottom-[1px] h-4 w-4 border-l-2 border-b-2 border-[#D7FF32]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-[1px] -bottom-[1px] h-4 w-4 border-r-2 border-b-2 border-[#D7FF32]"
          />

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-5">
              <div
                ref={crestRef}
                className="relative flex h-24 w-24 shrink-0 items-center justify-center"
              >
                <svg
                  viewBox="0 0 96 96"
                  className="absolute inset-0 h-full w-full -rotate-90"
                  aria-hidden="true"
                >
                  <circle
                    ref={outerRingRef}
                    cx="48"
                    cy="48"
                    r="45"
                    fill="none"
                    stroke="#333333"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="#242424"
                    strokeWidth="2.5"
                  />
                  <circle
                    ref={ringProgressRef}
                    cx="48"
                    cy="48"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="#D7FF32"
                    strokeWidth="2.5"
                    strokeLinecap="square"
                    strokeDasharray={RING_CIRCUMFERENCE}
                    strokeDashoffset={RING_CIRCUMFERENCE}
                  />
                </svg>
                <div className="h-12 w-12 overflow-hidden">
                  <ArokiyaMediaImage
                    assetKey="branding/arokiya-crest"
                    sizes="48px"
                    priority
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              <div>
                <p className="font-condensed text-xs sm:text-sm uppercase tracking-[0.28em] text-[#D7FF32]">
                  Est. {BUSINESS.establishedYear} · Founder {BUSINESS.founder}
                </p>
                <p className="mt-1.5 font-condensed text-lg sm:text-2xl uppercase tracking-[0.16em] text-[#F4F4F4]">
                  {PHASES[phaseIdx]}
                </p>
              </div>
            </div>

            <div className="hidden sm:flex flex-col items-end text-right">
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#A0A0A0]">
                Studio Charge
              </span>
              <div className="mt-1 font-display text-5xl tabular-nums leading-none text-[#D7FF32]">
                {String(progress).padStart(3, "0")}
                <span className="ml-1 text-2xl text-[#F4F4F4]">%</span>
              </div>
            </div>
          </div>

          {/* Outlined-to-Solid Fill Wordmark with Electric Lime Leading Beam */}
          <div className="relative mt-6 w-full overflow-hidden py-1">
            {/* Ghost Stroke Base */}
            <div
              aria-hidden="true"
              className="font-display text-[clamp(3.8rem,15.5vw,11.5rem)] leading-[0.84] tracking-tight"
              style={{
                WebkitTextStroke: "1.5px rgba(244, 244, 244, 0.24)",
                color: "transparent",
              }}
            >
              AROKIYA
              <span style={{ WebkitTextStroke: "1.5px rgba(215, 255, 50, 0.4)" }}>
                .
              </span>
            </div>

            {/* Live Progress Fill Layer */}
            <div
              ref={wordFillRef}
              className="pointer-events-none absolute inset-x-0 top-0 py-1 font-display text-[clamp(3.8rem,15.5vw,11.5rem)] leading-[0.84] tracking-tight text-[#F4F4F4]"
              style={{ clipPath: "inset(0 100% 0 0)" }}
            >
              AROKIYA<span className="text-[#D7FF32]">.</span>
            </div>

            {/* Sweeping Electric Lime Vertical Laser Edge */}
            <div
              ref={laserEdgeRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-[#D7FF32] opacity-0"
              style={{ left: "0%" }}
            />
          </div>

          {/* Progress Track & Mobile Percentage */}
          <div className="mt-6 space-y-3">
            <div className="h-[3px] w-full overflow-hidden bg-[#242424]">
              <div
                ref={trackFillRef}
                className="h-full w-full origin-left bg-[#D7FF32] will-change-transform"
                style={{ transform: "scaleX(0)" }}
              />
            </div>

            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A0A0A0]">
              <span>Sai Towers · Mettupalayam</span>
              <span className="sm:hidden font-display text-2xl tabular-nums text-[#D7FF32]">
                {String(progress).padStart(3, "0")}%
              </span>
              <span className="hidden sm:inline">5:30 AM – 10:00 PM Daily</span>
            </div>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#A0A0A0]">
          <span>{BUSINESS.tagline}</span>
          <span>AROKIYA — POWER IN MOTION</span>
        </div>
      </div>
    </div>
  );
}
