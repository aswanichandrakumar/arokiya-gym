"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { isDesktopFinePointer, prefersReducedMotion } from "@/lib/motion";

interface MagneticButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "lime" | "outline" | "ghost";
  className?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  showArrow?: boolean;
  ariaLabel?: string;
}

export function MagneticButton({
  href,
  onClick,
  children,
  variant = "lime",
  className = "",
  target,
  rel,
  type = "button",
  disabled = false,
  showArrow = true,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion() || !isDesktopFinePointer() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.14;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.14;
    ref.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translate3d(0, 0, 0)";
  };

  const baseStyles =
    "group relative inline-flex items-center justify-center gap-3 overflow-hidden px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] transition-all duration-200 active:scale-[0.98] select-none";

  const variantStyles =
    variant === "lime"
      ? "bg-[#D7FF32] text-[#101010] border border-[#D7FF32] hover:bg-[#F4F4F4] hover:border-[#F4F4F4]"
      : variant === "outline"
      ? "bg-transparent text-[#F4F4F4] border border-[#444444] hover:border-[#D7FF32] hover:text-[#101010]"
      : "bg-transparent text-[#D7FF32] border border-transparent hover:text-[#F4F4F4]";

  const content = (
    <>
      {variant === "outline" && (
        <span
          aria-hidden="true"
          className="absolute inset-0 -translate-x-full bg-[#D7FF32] transition-transform duration-300 ease-out group-hover:translate-x-0"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2.5">
        <span>{children}</span>
        {showArrow && (
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        )}
      </span>
    </>
  );

  const wrapperClass = `inline-block transition-transform duration-200 ease-out ${className}`;

  if (href) {
    const isExternal =
      href.startsWith("http") ||
      href.startsWith("tel:") ||
      href.startsWith("mailto:");
    return (
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={wrapperClass}
      >
        {isExternal ? (
          <a
            href={href}
            target={target}
            rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
            className={`${baseStyles} ${variantStyles} w-full`}
            aria-label={ariaLabel}
          >
            {content}
          </a>
        ) : (
          <Link
            href={href}
            className={`${baseStyles} ${variantStyles} w-full`}
            aria-label={ariaLabel}
          >
            {content}
          </Link>
        )}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={wrapperClass}
    >
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        aria-label={ariaLabel}
        className={`${baseStyles} ${variantStyles} w-full disabled:opacity-50 disabled:cursor-not-allowed`}
      >
        {content}
      </button>
    </div>
  );
}
