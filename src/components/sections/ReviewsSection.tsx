"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import type { ReviewsApiResponse } from "@/app/api/reviews/route";
import { BUSINESS } from "@/data/business";
import { MagneticButton } from "@/components/MagneticButton";

export function ReviewsSection() {
  const [data, setData] = useState<ReviewsApiResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/reviews")
      .then((res) => (res.ok ? res.json() : null))
      .then((json: ReviewsApiResponse | null) => setData(json))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  const hasLiveReviews = Boolean(
    data?.configured && data.reviews && data.reviews.length > 0
  );

  return (
    <section
      id="reviews-section"
      className="relative border-t border-[#333333] bg-[#181818] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D7FF32]">
              06 · Real Stories & Verified Google Profile
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.8rem,6vw,5.2rem)] uppercase leading-[0.9] text-[#F4F4F4]">
              TRUST BUILT <span className="text-[#D7FF32]">OVER YEARS.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={data?.googleMapsUrl ?? BUSINESS.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#333333] bg-[#101010] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F4F4F4] transition-colors hover:border-[#D7FF32] hover:text-[#D7FF32]"
            >
              <span>View All Reviews on Google</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <MagneticButton href="/reviews" variant="outline">
              Reviews Page
            </MagneticButton>
          </div>
        </div>

        {/* Live Google Business Profile Rating Summary */}
        <div className="mt-12 border border-[#333333] bg-[#101010] p-6 sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-5">
              <div className="flex h-16 w-16 items-center justify-center border border-[#D7FF32] bg-[#181818]">
                <Star className="h-7 w-7 fill-[#D7FF32] text-[#D7FF32]" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D7FF32]">
                  Google Business Profile
                </p>
                {loading ? (
                  <p className="mt-1 font-condensed text-2xl uppercase text-[#A0A0A0]">
                    Checking Live Google Profile...
                  </p>
                ) : hasLiveReviews && data?.rating !== null ? (
                  <p className="mt-1 font-display text-4xl text-[#F4F4F4]">
                    {data?.rating?.toFixed(1)} ★{" "}
                    <span className="font-sans text-sm font-normal text-[#A0A0A0]">
                      ({data?.reviewCount ?? 0} verified Google reviews)
                    </span>
                  </p>
                ) : (
                  <p className="mt-1 font-condensed text-2xl uppercase text-[#F4F4F4]">
                    Arokiya Gym & Fitness Studio · Mettupalayam
                  </p>
                )}
              </div>
            </div>

            <div className="text-xs text-[#A0A0A0] md:text-right">
              <p className="uppercase tracking-[0.18em] text-[#F4F4F4]">
                Google Attribution · Authentic Reviews Policy
              </p>
              <p className="mt-1 max-w-md">
                {hasLiveReviews
                  ? "Reviews streamed directly from the verified Google Places API."
                  : "Live Google Places API credentials are not set in .env; click View All Reviews on Google to inspect real public reviews directly on Google Maps."}
              </p>
            </div>
          </div>
        </div>

        {/* Horizontal Carousel when Live Google Reviews are present */}
        {hasLiveReviews && data ? (
          <div className="mt-8 flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory">
            {data.reviews.map((rev, idx) => (
              <article
                key={`${rev.authorName}-${idx}`}
                className="w-[86vw] sm:w-[390px] shrink-0 snap-start border border-[#333333] bg-[#242424] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1" aria-label={`${rev.rating} out of 5 stars`}>
                      {Array.from({ length: rev.rating }).map((_, sIdx) => (
                        <Star
                          key={sIdx}
                          className="h-4 w-4 fill-[#D7FF32] text-[#D7FF32]"
                        />
                      ))}
                    </div>
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#A0A0A0]">
                      Google
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#F4F4F4]">
                    &ldquo;{rev.text}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-[#333333] pt-4 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#F4F4F4]">
                    {rev.authorName}
                  </span>
                  <span className="text-[#777777]">
                    {rev.relativeTimeDescription}
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="border border-[#333333] bg-[#242424] p-6">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D7FF32]">
                Verified Source Only
              </span>
              <h3 className="mt-3 font-condensed text-2xl uppercase text-[#F4F4F4]">
                Zero Fabricated Testimonials
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">
                In line with Arokiya&apos;s integrity standard, synthetic review
                cards or invented ratings are never displayed.
              </p>
            </div>
            <div className="border border-[#333333] bg-[#242424] p-6">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D7FF32]">
                API Ready
              </span>
              <h3 className="mt-3 font-condensed text-2xl uppercase text-[#F4F4F4]">
                Google Business Profile Sync
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">
                Adding <code>GOOGLE_PLACES_API_KEY</code> and{" "}
                <code>GOOGLE_PLACE_ID</code> automatically activates the live
                Google rating counter and horizontal review carousel.
              </p>
            </div>
            <div className="border border-[#333333] bg-[#242424] p-6 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D7FF32]">
                  Direct Verification
                </span>
                <h3 className="mt-3 font-condensed text-2xl uppercase text-[#F4F4F4]">
                  Read Public Member Feedback
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">
                  View Arokiya Gym & Fitness Studio&apos;s public member reviews
                  and photos directly on Google Maps.
                </p>
              </div>
              <a
                href={BUSINESS.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#D7FF32] hover:underline"
              >
                <span>Open Google Maps Reviews</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
