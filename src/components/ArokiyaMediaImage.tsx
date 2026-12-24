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

// Lightweight dark editorial blur placeholder to prevent white flash during image decode
const DARK_BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjE2IiBoZWlnaHQ9IjEwIiBmaWxsPSIjMTgxODE4Ii8+PC9zdmc+";

/**
 * Renders verified Arokiya photography preserving intrinsic aspect ratios
 * and using Next.js Image optimization (AVIF/WebP) with dark blur-up placeholder.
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
        placeholder="blur"
        blurDataURL={DARK_BLUR_DATA_URL}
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
      placeholder="blur"
      blurDataURL={DARK_BLUR_DATA_URL}
      className={className}
    />
  );
}
