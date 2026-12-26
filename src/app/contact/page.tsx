import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/SocialIcons";
import { buildPageMetadata } from "@/lib/seo";
import { BUSINESS } from "@/data/business";
import { PageHero } from "@/components/sections/PageHero";
import { MembershipEnquirySection } from "@/components/sections/MembershipEnquirySection";
import { StudioStatusBadge } from "@/components/StudioStatusBadge";
import { ContactBarbellSection } from "@/components/sections/ContactBarbellSection";

export const metadata = buildPageMetadata({
  title: "Contact, Address & Directions",
  description: `Visit ${BUSINESS.fullName} at ${BUSINESS.location.headOffice.singleLine}. Call ${BUSINESS.contact.phoneDisplay} or enquire on WhatsApp.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Mettupalayam · Coimbatore"
        title="VISIT THE"
        highlight="STUDIO."
        description="Drop by 2nd Floor, Sai Towers above TMB Bank, Opposite C.S.I Church in Mettupalayam, or connect directly with our coaching desk."
        imageKey="branding/arokiya-signage-street"
        breadcrumb="Contact"
      />

      <section className="border-b border-[#333333] bg-[#181818] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Official Address & Contact Cards */}
            <div className="lg:col-span-5 space-y-5">
              <div className="border border-[#333333] bg-[#101010] p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D7FF32]">
                  <MapPin className="h-4 w-4" />
                  <span>{BUSINESS.location.headOffice.title}</span>
                </div>
                <address className="mt-3 not-italic text-sm leading-relaxed text-[#F4F4F4]">
                  {BUSINESS.location.headOffice.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <a
                  href={BUSINESS.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#D7FF32] hover:underline"
                >
                  <span>Get Google Maps Directions</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="border border-[#333333] bg-[#101010] p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D7FF32]">
                  <MapPin className="h-4 w-4" />
                  <span>{BUSINESS.location.branchOffice.title}</span>
                </div>
                <p className="mt-2 font-semibold text-sm text-[#F4F4F4]">
                  {BUSINESS.location.branchOffice.name}
                </p>
                <p className="mt-1 text-sm text-[#A0A0A0]">
                  {BUSINESS.location.branchOffice.singleLine}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="border border-[#333333] bg-[#101010] p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D7FF32]">
                    <Clock className="h-4 w-4" />
                    <span>Studio Hours</span>
                  </div>
                  <p className="mt-2 font-condensed text-xl text-[#F4F4F4]">
                    {BUSINESS.hours.signageSummary}
                  </p>
                  <div className="mt-2">
                    <StudioStatusBadge />
                  </div>
                  <p className="mt-1 text-xs text-[#A0A0A0]">
                    AM: {BUSINESS.hours.morningFloor}
                    <br />
                    PM: {BUSINESS.hours.eveningFloor}
                  </p>
                </div>

                <div className="border border-[#333333] bg-[#101010] p-5 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D7FF32]">
                    <Phone className="h-4 w-4" />
                    <span>Direct Lines</span>
                  </div>
                  <a
                    href={BUSINESS.contact.phoneHref}
                    className="block text-sm font-semibold text-[#F4F4F4] hover:text-[#D7FF32]"
                  >
                    {BUSINESS.contact.phoneDisplay}
                  </a>
                  <a
                    href={`mailto:${BUSINESS.contact.emailPrimary}`}
                    className="flex items-center gap-1.5 text-xs text-[#A0A0A0] hover:text-[#D7FF32]"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{BUSINESS.contact.emailPrimary}</span>
                  </a>
                  <a
                    href={BUSINESS.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-[#A0A0A0] hover:text-[#D7FF32]"
                  >
                    <InstagramIcon className="h-3.5 w-3.5 shrink-0" />
                    <span>{BUSINESS.contact.instagramHandle}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="lg:col-span-7 border border-[#333333] bg-[#101010] overflow-hidden min-h-[420px]">
              <iframe
                title="Arokiya Gym & Fitness Studio Google Map — Mettupalayam"
                src={BUSINESS.maps.embedUrl}
                className="h-full min-h-[420px] w-full border-0 grayscale contrast-125"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      <MembershipEnquirySection />
      <ContactBarbellSection />
    </>
  );
}
