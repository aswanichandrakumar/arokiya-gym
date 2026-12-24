import type { Metadata } from "next";
import { BUSINESS } from "@/data/business";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://arokiyagym.com"
).replace(/\/$/, "");

export const DEFAULT_KEYWORDS = [
  "Gym in Mettupalayam",
  "Unisex gym Mettupalayam",
  "Fitness studio Mettupalayam",
  "Bodybuilding gym Mettupalayam",
  "Personal trainer Mettupalayam",
  "Arokiya Gym & Fitness Studio",
  "L. Abdul Rahim",
  "Coimbatore fitness studio",
];

export function buildPageMetadata({
  title,
  description,
  path = "/",
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const canonical = `${SITE_URL}${path === "/" ? "" : path}`;
  const fullTitle = title.includes("Arokiya")
    ? title
    : `${title} | ${BUSINESS.name} — Mettupalayam`;

  return {
    title: fullTitle,
    description,
    keywords: DEFAULT_KEYWORDS,
    alternates: { canonical },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: BUSINESS.fullName,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: `${SITE_URL}/images/arokiya/hero/arokiya-team-stage.webp`,
          width: 1280,
          height: 853,
          alt: `${BUSINESS.name} — Founded by ${BUSINESS.founder} in 1999`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${SITE_URL}/images/arokiya/hero/arokiya-team-stage.webp`],
    },
  };
}

export function buildHealthClubJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HealthClub",
    name: BUSINESS.fullName,
    alternateName: BUSINESS.name,
    url: SITE_URL,
    image: `${SITE_URL}/images/arokiya/hero/arokiya-team-stage.webp`,
    logo: `${SITE_URL}/images/arokiya/branding/arokiya-crest.png`,
    description: `${BUSINESS.tagline} Established in ${BUSINESS.establishedYear} by ${BUSINESS.founder} in Mettupalayam, Coimbatore.`,
    foundingDate: String(BUSINESS.establishedYear),
    founder: {
      "@type": "Person",
      name: BUSINESS.founder,
    },
    telephone: BUSINESS.contact.phoneDisplay,
    email: BUSINESS.contact.emailPrimary,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "2nd Floor, Sai Towers, TMB Bank Upstairs, Opposite C.S.I Church",
      addressLocality: "Mettupalayam",
      addressRegion: "Tamil Nadu",
      postalCode: "641301",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.maps.coordinates.latitude,
      longitude: BUSINESS.maps.coordinates.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "05:30",
        closes: "22:00",
      },
    ],
    sameAs: [
      BUSINESS.contact.instagramUrl,
      BUSINESS.contact.instagramStudioUrl,
      BUSINESS.contact.youtubeUrl,
      BUSINESS.contact.facebookUrl,
    ],
  };
}
