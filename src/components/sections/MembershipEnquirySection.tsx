"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, MessageCircle, Phone } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { TRAINING_PROGRAMS } from "@/data/programs";
import { MagneticButton } from "@/components/MagneticButton";
import { ensureGsapRegistered, gsap } from "@/lib/motion";

const QUICK_GOALS = [
  "Strength Training",
  "Bodybuilding",
  "Fat Loss",
  "Personal Training",
  "Female Batch Timings",
];

function MembershipFormInner() {
  const searchParams = useSearchParams();
  const goalParam = searchParams.get("goal");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState("Strength Training");
  const [preferredTime, setPreferredTime] = useState(
    "Morning (5:30 AM – 10:30 AM)"
  );
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    whatsappUrl: string;
    name: string;
  } | null>(null);

  useEffect(() => {
    if (!goalParam) return;
    const raf = requestAnimationFrame(() => {
      setGoal(goalParam);
      if (goalParam === "Female Batch Timings") {
        setPreferredTime("Dedicated Female Batch");
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [goalParam]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError("Please enter your full name (at least 2 characters).");
      return;
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      setError("Please enter a valid 10-digit mobile or WhatsApp number.");
      return;
    }

    setSubmitting(true);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          name,
          phone,
          goal,
          preferredTime,
          message,
          website,
        }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        whatsappUrl?: string;
      };

      if (!res.ok || !json.ok) {
        setError(
          json.error ??
            "Unable to submit enquiry. Please message us directly on WhatsApp."
        );
      } else {
        setResult({
          whatsappUrl: json.whatsappUrl ?? BUSINESS.contact.whatsappUrl,
          name: name.trim(),
        });
        setName("");
        setPhone("");
        setMessage("");
      }
    } catch {
      setError(
        "Request timed out or network failed. Please reach us directly on WhatsApp or call +91 97867 60163."
      );
    } finally {
      clearTimeout(timeoutId);
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="space-y-6 py-6" role="status" aria-live="polite">
        <div className="inline-flex h-12 w-12 items-center justify-center border border-[#D7FF32] bg-[#D7FF32]/15 text-[#D7FF32]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="font-display text-3xl uppercase text-[#F4F4F4]">
          Enquiry Prepared, {result.name}
        </h3>
        <p className="text-sm leading-relaxed text-[#A0A0A0]">
          Your enquiry has been verified. Tap below to send your pre-filled
          details directly to {BUSINESS.name} on WhatsApp for immediate batch
          &amp; membership confirmation.
        </p>
        <div className="flex flex-wrap gap-3">
          <MagneticButton
            href={result.whatsappUrl}
            target="_blank"
            variant="lime"
          >
            Send on WhatsApp Now
          </MagneticButton>
          <button
            type="button"
            onClick={() => setResult(null)}
            className="border border-[#333333] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F4F4F4] transition-colors hover:border-[#D7FF32]"
          >
            Submit Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="enquiry-website">Website</label>
        <input
          id="enquiry-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {/* Quick Goal Presets */}
      <div>
        <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A0A0A0]">
          Quick Select Focus
        </span>
        <div className="mt-2 flex flex-wrap gap-2">
          {QUICK_GOALS.map((preset) => {
            const active = goal === preset;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  setGoal(preset);
                  if (preset === "Female Batch Timings") {
                    setPreferredTime("Dedicated Female Batch");
                  }
                }}
                className={`border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors active:scale-[0.98] ${
                  active
                    ? "border-[#D7FF32] bg-[#D7FF32] text-[#101010]"
                    : "border-[#333333] bg-[#101010] text-[#D0D0D0] hover:border-[#F4F4F4] hover:text-[#F4F4F4]"
                }`}
              >
                {preset}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A0A0A0]"
          >
            Full Name *
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-2 w-full border border-[#333333] bg-[#101010] px-4 py-3.5 text-sm text-[#F4F4F4] placeholder:text-[#8E8E8E] focus:border-[#D7FF32] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A0A0A0]"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="mt-2 w-full border border-[#333333] bg-[#101010] px-4 py-3.5 text-sm text-[#F4F4F4] placeholder:text-[#8E8E8E] focus:border-[#D7FF32] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-goal"
            className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A0A0A0]"
          >
            Fitness Goal
          </label>
          <select
            id="enquiry-goal"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="mt-2 w-full border border-[#333333] bg-[#101010] px-4 py-3.5 text-sm text-[#F4F4F4] focus:border-[#D7FF32] focus:outline-none"
          >
            {TRAINING_PROGRAMS.map((p) => (
              <option key={p.id} value={p.title}>
                {p.title}
              </option>
            ))}
            <option value="Female Batch Timings">Female Batch Timings</option>
            <option value="General Studio Membership">
              General Studio Membership
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="enquiry-time"
            className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A0A0A0]"
          >
            Preferred Training Time
          </label>
          <select
            id="enquiry-time"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="mt-2 w-full border border-[#333333] bg-[#101010] px-4 py-3.5 text-sm text-[#F4F4F4] focus:border-[#D7FF32] focus:outline-none"
          >
            <option value="Morning (5:30 AM – 10:30 AM)">
              Morning (5:30 AM – 10:30 AM)
            </option>
            <option value="Evening (4:00 PM – 10:30 PM)">
              Evening (4:00 PM – 10:30 PM)
            </option>
            <option value="Dedicated Female Batch">
              Dedicated Female Batch (Enquire Timings)
            </option>
            <option value="Flexible / Need Guidance">
              Flexible / Need Guidance
            </option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-message"
          className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A0A0A0]"
        >
          Message (Optional)
        </label>
        <textarea
          id="enquiry-message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your experience level, schedule questions, or personal training interest..."
          className="mt-2 w-full border border-[#333333] bg-[#101010] px-4 py-3 text-sm text-[#F4F4F4] placeholder:text-[#8E8E8E] focus:border-[#D7FF32] focus:outline-none"
        />
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-red-400">
          {error}
        </p>
      )}

      <div className="pt-2 flex flex-wrap items-center gap-4">
        <MagneticButton
          type="submit"
          variant="lime"
          disabled={submitting}
          showArrow={!submitting}
          className="w-full sm:w-auto"
        >
          {submitting ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Preparing Enquiry...</span>
            </span>
          ) : (
            "Start Your Fitness Journey"
          )}
        </MagneticButton>
      </div>
    </form>
  );
}

export function MembershipEnquirySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (!sectionRef.current) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        ".enquiry-reveal",
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.38,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
            once: true,
          },
        }
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      id="membership-enquiry"
      ref={sectionRef}
      className="relative border-t border-[#333333] bg-[#101010] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Editorial Pitch */}
          <div className="enquiry-reveal lg:col-span-5 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D7FF32]">
              08 · Membership Enquiry
            </p>
            <h2 className="font-display text-[clamp(2.8rem,6vw,5.25rem)] uppercase leading-[0.9] text-[#F4F4F4]">
              YOUR NEXT CHAPTER
              <br />
              <span className="text-[#D7FF32]">STARTS HERE.</span>
            </h2>
            <p className="max-w-md text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
              Your fitness journey deserves the right environment, guidance and
              consistency.
            </p>

            <div className="space-y-4 border-t border-[#333333] pt-6">
              <a
                href={BUSINESS.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-[#333333] bg-[#181818] p-4 transition-colors hover:border-[#D7FF32]"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="h-5 w-5 text-[#D7FF32]" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#A0A0A0]">
                      Instant WhatsApp Desk
                    </p>
                    <p className="font-semibold text-[#F4F4F4]">
                      {BUSINESS.contact.phoneDisplay}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#D7FF32]">
                  Chat
                </span>
              </a>

              <a
                href={BUSINESS.contact.phoneHref}
                className="flex items-center justify-between border border-[#333333] bg-[#181818] p-4 transition-colors hover:border-[#D7FF32]"
              >
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-[#D7FF32]" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#A0A0A0]">
                      Direct Call
                    </p>
                    <p className="font-semibold text-[#F4F4F4]">
                      {BUSINESS.contact.phoneDisplay}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F4F4F4]">
                  Call
                </span>
              </a>
            </div>
          </div>

          {/* Right Membership Conversion Form */}
          <div className="enquiry-reveal lg:col-span-7 border border-[#333333] bg-[#181818] p-6 sm:p-10">
            <Suspense
              fallback={
                <div className="py-12 text-xs uppercase tracking-[0.2em] text-[#A0A0A0]">
                  Loading enquiry form...
                </div>
              }
            >
              <MembershipFormInner />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
