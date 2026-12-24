"use client";

import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { BUSINESS, buildWhatsAppEnquiryUrl } from "@/data/business";

export function FloatingActions() {
  const quickWa = buildWhatsAppEnquiryUrl(
    `Hello ${BUSINESS.name}, I would like to enquire about membership and training batches in Mettupalayam.`
  );

  return (
    <>
      {/* Desktop Floating WhatsApp Enquiry */}
      <a
        href={quickWa}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden md:inline-flex items-center gap-3 border border-[#333333] bg-[#181818]/95 px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F4F4F4] shadow-2xl backdrop-blur-md transition-all duration-300 hover:border-[#D7FF32] hover:bg-[#D7FF32] hover:text-[#101010]"
      >
        <MessageCircle className="h-4 w-4 text-[#D7FF32] group-hover:text-[#101010]" />
        <span>WhatsApp Enquiry</span>
      </a>

      {/* Mobile Sticky Bottom Conversion Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 flex items-center border-t border-[#333333] bg-[#101010]/95 backdrop-blur-md md:hidden">
        <Link
          href="/#membership-enquiry"
          className="flex flex-1 items-center justify-center gap-2 bg-[#D7FF32] py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#101010]"
        >
          <span>Start Journey</span>
          <ArrowUpRight className="h-4 w-4" />
        </Link>
        <a
          href={quickWa}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 bg-[#181818] py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#F4F4F4]"
        >
          <MessageCircle className="h-4 w-4 text-[#D7FF32]" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
