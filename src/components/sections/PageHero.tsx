import Link from "next/link";
import { ArokiyaMediaImage } from "@/components/ArokiyaMediaImage";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
  imageKey: string;
  breadcrumb: string;
}

export function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  imageKey,
  breadcrumb,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#333333] bg-[#101010] pt-36 pb-20 sm:pt-44 sm:pb-24">
      <div className="absolute inset-0 z-0 opacity-30">
        <ArokiyaMediaImage
          assetKey={imageKey}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/80 to-[#101010]/90" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#A0A0A0]">
          <Link href="/" className="hover:text-[#D7FF32] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#D7FF32]">{breadcrumb}</span>
        </div>

        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.26em] text-[#D7FF32]">
          {eyebrow}
        </p>

        <h1 className="mt-3 max-w-4xl font-display text-[clamp(3rem,8vw,6.8rem)] uppercase leading-[0.88] text-[#F4F4F4]">
          {title}
          {highlight && (
            <>
              <br />
              <span className="text-[#D7FF32]">{highlight}</span>
            </>
          )}
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
