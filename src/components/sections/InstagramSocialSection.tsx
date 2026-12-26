"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Film, Play, X } from "lucide-react";
import { InstagramIcon } from "@/components/SocialIcons";
import { BUSINESS } from "@/data/business";
import { getMediaAsset, type MediaAsset } from "@/data/media";
import { ArokiyaMediaImage } from "@/components/ArokiyaMediaImage";
import { LightboxModal } from "@/components/sections/LightboxModal";
import { MagneticButton } from "@/components/MagneticButton";
import { ensureGsapRegistered, gsap } from "@/lib/motion";

interface InstagramGraphItem {
  id: string;
  caption?: string;
  media_type?: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_url?: string;
  thumbnail_url?: string;
  permalink?: string;
}

const SOCIAL_KEYS = [
  "founder/abdul-rahim-crest",
  "training/bodybuilding-team-pose",
  "events/ribbon-cutting-ceremony",
  "events/press-media-coverage",
  "events/inauguration-team-dignitaries",
  "members/community-guests-reception",
];

export function InstagramSocialSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [liveItems, setLiveItems] = useState<InstagramGraphItem[]>([]);
  const [activeVideo, setActiveVideo] = useState<InstagramGraphItem | null>(null);

  const assets: MediaAsset[] = SOCIAL_KEYS.map((k) => getMediaAsset(k));

  useEffect(() => {
    fetch("/api/instagram")
      .then((r) => (r.ok ? r.json() : null))
      .then(
        (json: { configured?: boolean; items?: InstagramGraphItem[] } | null) => {
          if (json?.configured && Array.isArray(json.items)) {
            setLiveItems(json.items.slice(0, 6));
          }
        }
      )
      .catch(() => {});
  }, []);

  useEffect(() => {
    ensureGsapRegistered();
    if (!sectionRef.current) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        ".social-grid-card",
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.35,
          stagger: 0.04,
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
  }, [liveItems.length]);

  useEffect(() => {
    if (!activeVideo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeVideo]);

  return (
    <section
      id="social-wall"
      ref={sectionRef}
      className="relative border-t border-[#333333] bg-[#101010] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D7FF32]">
              07 · Social Wall &amp; Community Reels
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.8rem,6vw,5.2rem)] uppercase leading-[0.9] text-[#F4F4F4]">
              INSIDE <span className="text-[#D7FF32]">AROKIYA.</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A0A0A0]">
              Authentic studio milestones, bodybuilding showcases, founder
              moments with {BUSINESS.founder}, and reels from{" "}
              <span className="text-[#F4F4F4]">{BUSINESS.contact.instagramHandle}</span>.
            </p>
          </div>

          <MagneticButton
            href={BUSINESS.contact.instagramUrl}
            target="_blank"
            variant="lime"
          >
            Follow @arokiyaabdul
          </MagneticButton>
        </div>

        {/* Live Instagram Graph Feed (when INSTAGRAM_ACCESS_TOKEN is configured) */}
        {liveItems.length > 0 && (
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {liveItems.map((post) => {
              const previewSrc = post.thumbnail_url ?? post.media_url;
              if (!previewSrc) return null;
              const isVideo = post.media_type === "VIDEO" && Boolean(post.media_url);
              return (
                <div
                  key={post.id}
                  className="social-grid-card group relative overflow-hidden border border-[#333333] bg-[#181818]"
                >
                  {isVideo ? (
                    <button
                      type="button"
                      onClick={() => setActiveVideo(post)}
                      className="relative block w-full text-left"
                      aria-label={post.caption?.slice(0, 80) || "Play Arokiya training reel"}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={previewSrc}
                        alt={post.caption?.slice(0, 100) || "Arokiya Gym training reel"}
                        loading="lazy"
                        className="aspect-[4/5] w-full object-cover transition-transform duration-500 lg:group-hover:scale-105"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-[#101010]/30">
                        <span className="flex h-12 w-12 items-center justify-center border border-[#D7FF32] bg-[#101010]/90 text-[#D7FF32] transition-transform duration-300 group-hover:scale-110">
                          <Play className="h-5 w-5 fill-[#D7FF32]" />
                        </span>
                      </span>
                    </button>
                  ) : (
                    <a
                      href={post.permalink ?? BUSINESS.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block overflow-hidden"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={previewSrc}
                        alt={post.caption?.slice(0, 100) || "Arokiya Gym Instagram post"}
                        loading="lazy"
                        className="aspect-[4/5] w-full object-cover transition-transform duration-500 lg:group-hover:scale-105"
                      />
                    </a>
                  )}
                  <a
                    href={post.permalink ?? BUSINESS.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border-t border-[#333333] p-3 text-xs text-[#A0A0A0] hover:text-[#D7FF32]"
                  >
                    <span className="line-clamp-1">
                      {post.caption || BUSINESS.contact.instagramHandle}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#D7FF32]" />
                  </a>
                </div>
              );
            })}
          </div>
        )}

        {/* Responsive 2-column mobile / 3-column desktop editorial grid */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {assets.map((asset, idx) => (
            <button
              key={asset.key}
              type="button"
              data-cursor="VIEW"
              onClick={() => setLightboxIdx(idx)}
              className="social-grid-card group relative flex flex-col overflow-hidden border border-[#333333] bg-[#181818] text-left transition-colors hover:border-[#D7FF32]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#101010]">
                <ArokiyaMediaImage
                  assetKey={asset.key}
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 lg:group-hover:scale-105"
                />
              </div>
              <div className="mt-auto border-t border-[#333333] px-3 py-3 sm:px-4 flex items-center justify-between gap-2">
                <span className="line-clamp-1 text-[11px] sm:text-xs text-[#A0A0A0]">
                  {asset.alt}
                </span>
                <InstagramIcon className="h-3.5 w-3.5 shrink-0 text-[#D7FF32]" />
              </div>
            </button>
          ))}

          {/* Accessible Instagram Reel Portal Card (spans full mobile row / 3rd row on desktop if needed) */}
          <a
            href={BUSINESS.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="social-grid-card group col-span-2 lg:col-span-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 border border-dashed border-[#333333] bg-[#181818]/80 p-6 transition-colors hover:border-[#D7FF32]"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#D7FF32] bg-[#101010] text-[#D7FF32] transition-transform duration-300 group-hover:scale-110">
                <Play className="h-5 w-5 fill-[#D7FF32]" />
              </span>
              <div>
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D7FF32]">
                  <Film className="h-3.5 w-3.5" />
                  <span>Training Reels · {BUSINESS.contact.instagramHandle}</span>
                </div>
                <h3 className="mt-1.5 font-condensed text-2xl uppercase text-[#F4F4F4]">
                  Watch Official Training Reels on Instagram
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#A0A0A0]">
                  Opens {BUSINESS.contact.instagramHandle} reels directly on
                  Instagram. Local MP4/WebM reels can also be dropped into{" "}
                  <code>public/videos/arokiya/reels/</code> or synced via{" "}
                  <code>INSTAGRAM_ACCESS_TOKEN</code>.
                </p>
              </div>
            </div>

            <span className="inline-flex shrink-0 items-center gap-2 border border-[#333333] bg-[#101010] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F4F4F4] group-hover:border-[#D7FF32] group-hover:text-[#D7FF32]">
              <span>Open Reels</span>
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        </div>
      </div>

      {/* Optional Video Reel Modal (only when live video URL is available) */}
      {activeVideo && activeVideo.media_url && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Instagram Training Reel Player"
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#101010]/95 p-4 backdrop-blur-md"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-lg border border-[#333333] bg-[#181818]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#333333] px-4 py-3 text-xs uppercase tracking-[0.18em] text-[#A0A0A0]">
              <span>{BUSINESS.contact.instagramHandle}</span>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
                className="inline-flex items-center gap-1.5 text-[#F4F4F4] hover:text-[#D7FF32]"
              >
                <X className="h-4 w-4" />
                <span>Close</span>
              </button>
            </div>
            <video
              src={activeVideo.media_url}
              controls
              playsInline
              className="max-h-[75vh] w-full bg-black"
            />
          </div>
        </div>
      )}

      <LightboxModal
        items={assets}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(next) => setLightboxIdx(next)}
      />
    </section>
  );
}
