import Image from "next/image";
import { getMediaAsset } from "@/data/media";

interface ArokiyaMediaImageProps {
  assetKey: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
  altOverride?: string;
}

/**
 * Renders verified Arokiya photography preserving intrinsic aspect ratios
 * and using Next.js Image optimization (AVIF/WebP).
 */
export function ArokiyaMediaImage({
  assetKey,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  fill = false,
  altOverride,
}: ArokiyaMediaImageProps) {
  const asset = getMediaAsset(assetKey);
  const altText = altOverride ?? asset.alt;

  if (fill) {
    return (
      <Image
        src={asset.webp}
        alt={altText}
        fill
        sizes={sizes}
        preload={priority}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={className}
      />
    );
  }

  return (
    <Image
      src={asset.webp}
      alt={altText}
      width={asset.width}
      height={asset.height}
      sizes={sizes}
      preload={priority}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={className}
    />
  );
}
