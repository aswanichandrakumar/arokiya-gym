import type { MetadataRoute } from "next";
import { BUSINESS } from "@/data/business";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: BUSINESS.fullName,
    short_name: BUSINESS.shortName,
    description: `${BUSINESS.tagline} Founded in ${BUSINESS.establishedYear} by ${BUSINESS.founder} in Mettupalayam.`,
    start_url: "/",
    display: "standalone",
    background_color: "#101010",
    theme_color: "#D7FF32",
    icons: [
      {
        src: "/images/arokiya/branding/arokiya-crest.png",
        sizes: "521x479",
        type: "image/png",
      },
    ],
  };
}
