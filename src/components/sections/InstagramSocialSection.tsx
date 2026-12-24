"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Film } from "lucide-react";
import { InstagramIcon } from "@/components/SocialIcons";
import { BUSINESS } from "@/data/business";
import { getMediaAsset, type MediaAsset } from "@/data/media";
import { ArokiyaMediaImage } from "@/components/ArokiyaMediaImage";
import { LightboxModal } from "@/components/sections/LightboxModal";
import { MagneticButton } from "@/components/MagneticButton";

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
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [liveItems, setLiveItems] = useState<InstagramGraphItem[]>([]);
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

  return (
    <section
      id="social-wall"
      className="relative border-t border-[#333333] bg-[#101010] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D7FF32]">
              07 · Social Wall & Community
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.8rem,6vw,5.2rem)] uppercase leading-[0.9] text-[#F4F4F4]">
              INSIDE <span className="text-[#D7FF32]">AROKIYA.</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A0A0A0]">
              Authentic studio milestones, bodybuilding showcases, founder
              moments with {BUSINESS.founder}, and community events from
              Mettupalayam.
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
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {liveItems.map((post) => {
              const previewSrc = post.thumbnail_url ?? post.media_url;
              if (!previewSrc) return null;
              return (
                <a
                  key={post.id}
                  href={post.permalink ?? BUSINESS.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block overflow-hidden border border-[#333333] bg-[#181818]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={previewSrc}
                    alt={post.caption?.slice(0, 100) || "Arokiya Gym Instagram post"}
                    loading="lazy"
                    className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="flex items-center justify-between border-t border-[#333333] p-4 text-xs text-[#A0A0A0]">
                    <span className="line-clamp-1">
                      {post.caption || "@arokiyaabdul"}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#D7FF32]" />
                  </div>
                </a>
              );
            })}
          </div>
        )}

        {/* Editorial Masonry-Inspired Grid */}
        <div className="mt-12 columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3">
          {assets.map((asset, idx) => (
            <button
              key={asset.key}
              type="button"
              data-cursor="VIEW"
              onClick={() => setLightboxIdx(idx)}
              className="group relative block w-full break-inside-avoid overflow-hidden border border-[#333333] bg-[#181818] text-left"
            >
              <ArokiyaMediaImage
                assetKey={asset.key}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="border-t border-[#333333] px-4 py-3 flex items-center justify-between gap-3">
                <span className="line-clamp-1 text-xs text-[#A0A0A0]">
                  {asset.alt}
                </span>
                <InstagramIcon className="h-3.5 w-3.5 shrink-0 text-[#D7FF32]" />
              </div>
            </button>
          ))}

          {/* Explicit Video Reel Slot awaiting owner-provided MP4/WebM reels */}
          <a
            href={BUSINESS.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full break-inside-avoid border border-dashed border-[#333333] bg-[#181818]/70 p-6 transition-colors hover:border-[#D7FF32]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D7FF32]">
                Training Reels · @arokiyaabdul
              </span>
              <Film className="h-4 w-4 text-[#D7FF32]" />
            </div>
            <h3 className="mt-4 font-condensed text-2xl uppercase text-[#F4F4F4]">
              Watch Latest Training Reels on Instagram
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#A0A0A0]">
              Direct video reels from <code>@arokiyaabdul</code> open on
              Instagram. Local MP4/WebM reels can be dropped into{" "}
              <code>public/videos/arokiya/reels/</code> once approved by{" "}
              {BUSINESS.founder}.
            </p>
          </a>
        </div>
      </div>

      <LightboxModal
        items={assets}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(next) => setLightboxIdx(next)}
      />
    </section>
  );
}
