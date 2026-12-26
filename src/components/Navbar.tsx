"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { ArokiyaMediaImage } from "@/components/ArokiyaMediaImage";
import { MagneticButton } from "@/components/MagneticButton";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/motion";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/facilities", label: "Facilities" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };
    window.addEventListener("keydown", onKey);

    if (!prefersReducedMotion() && drawerRef.current) {
      ensureGsapRegistered();
      gsap.fromTo(
        drawerRef.current.querySelectorAll(".mobile-nav-item"),
        { x: -18, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.32, stagger: 0.045, ease: "power3.out" }
      );
    }

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#101010]/95 backdrop-blur-md border-b border-[#333333]"
            : "bg-gradient-to-b from-[#101010]/90 to-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Official Brand Mark + Wordmark */}
          <Link
            href="/"
            className="group flex items-center gap-3.5"
          >
            <div className="relative h-10 w-11 shrink-0 overflow-hidden">
              <ArokiyaMediaImage
                assetKey="branding/arokiya-crest"
                sizes="44px"
                priority
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-2xl leading-none tracking-wider text-[#F4F4F4] transition-colors group-hover:text-[#D7FF32]">
                AROKIYA
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#A0A0A0]">
                Est. 1999 · Unisex
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`group relative py-2 text-xs font-semibold uppercase tracking-[0.2em] transition-colors ${
                    isActive
                      ? "text-[#D7FF32]"
                      : "text-[#F4F4F4]/85 hover:text-[#F4F4F4]"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#D7FF32] transition-transform duration-300 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <a
              href={BUSINESS.contact.phoneHref}
              className="hidden xl:inline-flex items-center gap-2 text-xs font-medium tracking-[0.12em] text-[#A0A0A0] hover:text-[#D7FF32] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#D7FF32]" />
              <span>{BUSINESS.contact.phoneDisplay}</span>
            </a>

            <div className="hidden sm:block">
              <MagneticButton
                href="/#membership-enquiry"
                variant="lime"
              >
                Join Studio
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setOpenForPath(mobileOpen ? null : pathname)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="inline-flex h-11 w-11 items-center justify-center border border-[#333333] bg-[#181818] text-[#F4F4F4] transition-colors hover:border-[#D7FF32] hover:text-[#D7FF32] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Drawer */}
      <div
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#101010] px-6 pt-28 pb-10 lg:hidden overflow-y-auto transition-all duration-150 ${
          mobileOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
          {NAV_LINKS.map((item, idx) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setOpenForPath(null)}
                className={`mobile-nav-item group flex items-baseline justify-between border-b border-[#333333] py-4 ${
                  isActive ? "text-[#D7FF32]" : "text-[#F4F4F4]"
                }`}
              >
                <span className="font-display text-4xl uppercase tracking-wide">
                  {item.label}
                </span>
                <span className="font-condensed text-sm tracking-[0.2em] text-[#A0A0A0]">
                  0{idx + 1}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-8 space-y-4 border-t border-[#333333] pt-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[#A0A0A0]">
            {BUSINESS.location.headOffice.singleLine}
          </p>
          <div className="grid grid-cols-2 gap-3">
            <a
              href={BUSINESS.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={mobileOpen ? 0 : -1}
              className="flex items-center justify-center bg-[#D7FF32] px-4 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#101010]"
            >
              WhatsApp
            </a>
            <a
              href={BUSINESS.contact.phoneHref}
              tabIndex={mobileOpen ? 0 : -1}
              className="flex items-center justify-center border border-[#333333] bg-[#181818] px-4 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#F4F4F4]"
            >
              Call Studio
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
