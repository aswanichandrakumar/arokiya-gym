"use client";

import React, { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { MediaAsset } from "@/data/media";
import { ArokiyaMediaImage } from "@/components/ArokiyaMediaImage";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/motion";

interface LightboxModalProps {
  items: MediaAsset[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex!] : null;
  const touchStartX = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((activeIndex + 1) % items.length);
      if (e.key === "ArrowLeft")
        onNavigate((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  useEffect(() => {
    if (!isOpen || !stageRef.current || prefersReducedMotion()) return;
    ensureGsapRegistered();
    gsap.fromTo(
      stageRef.current,
      { opacity: 0, scale: 0.97 },
      { opacity: 1, scale: 1, duration: 0.24, ease: "power2.out" }
    );
  }, [isOpen, activeIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || activeIndex === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 48) return;
    if (delta < 0) {
      onNavigate((activeIndex + 1) % items.length);
    } else {
      onNavigate((activeIndex - 1 + items.length) % items.length);
    }
  };

  if (!isOpen || !activeItem || activeIndex === null) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Arokiya Facility Lightbox"
      className="fixed inset-0 z-[95] flex flex-col justify-between bg-[#101010]/96 p-4 sm:p-8 backdrop-blur-md"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#A0A0A0]"
        onClick={(e) => e.stopPropagation()}
      >
        <span>
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(items.length).padStart(2, "0")} · {activeItem.category}
        </span>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close gallery lightbox"
          className="inline-flex items-center gap-2 border border-[#333333] bg-[#181818] px-3 py-2 text-[#F4F4F4] transition-colors hover:border-[#D7FF32] hover:text-[#D7FF32]"
        >
          <X className="h-4 w-4" />
          <span>Close</span>
        </button>
      </div>

      <div
        ref={stageRef}
        className="relative mx-auto flex max-h-[75vh] w-full max-w-5xl items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <ArokiyaMediaImage
          assetKey={activeItem.key}
          sizes="90vw"
          className="max-h-[72vh] w-auto max-w-full object-contain border border-[#333333]"
        />
      </div>

      <div
        className="mx-auto flex w-full max-w-5xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-sm text-[#F4F4F4] max-w-2xl">{activeItem.alt}</p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() =>
              onNavigate((activeIndex - 1 + items.length) % items.length)
            }
            aria-label="Previous photograph"
            className="inline-flex h-11 w-11 items-center justify-center border border-[#333333] bg-[#181818] text-[#F4F4F4] transition-colors hover:border-[#D7FF32] hover:text-[#D7FF32]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            aria-label="Next photograph"
            className="inline-flex h-11 w-11 items-center justify-center border border-[#333333] bg-[#181818] text-[#F4F4F4] transition-colors hover:border-[#D7FF32] hover:text-[#D7FF32]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
