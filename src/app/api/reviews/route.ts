import { NextResponse } from "next/server";
import { BUSINESS } from "@/data/business";

export interface GoogleReviewItem {
  authorName: string;
  rating: number;
  relativeTimeDescription: string;
  text: string;
  authorUri?: string;
}

export interface ReviewsApiResponse {
  configured: boolean;
  source: "google_places_api" | "unconfigured";
  rating: number | null;
  reviewCount: number | null;
  reviews: GoogleReviewItem[];
  googleMapsUrl: string;
  notice?: string;
}

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    const payload: ReviewsApiResponse = {
      configured: false,
      source: "unconfigured",
      rating: null,
      reviewCount: null,
      reviews: [],
      googleMapsUrl: BUSINESS.maps.directionsUrl,
      notice:
        "Google Business Profile API credentials (GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID) are not configured in this environment. No synthetic reviews are displayed.",
    };
    return NextResponse.json(payload);
  }

  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "rating,userRatingCount,reviews,googleMapsUri",
        },
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        {
          configured: false,
          source: "unconfigured",
          rating: null,
          reviewCount: null,
          reviews: [],
          googleMapsUrl: BUSINESS.maps.directionsUrl,
          notice: "Unable to fetch live Google Business Profile data right now.",
        } satisfies ReviewsApiResponse,
        { status: 200 }
      );
    }

    const data = (await response.json()) as {
      rating?: number;
      userRatingCount?: number;
      googleMapsUri?: string;
      reviews?: Array<{
        rating?: number;
        relativePublishTimeDescription?: string;
        text?: { text?: string };
        authorAttribution?: { displayName?: string; uri?: string };
      }>;
    };

    const reviews: GoogleReviewItem[] = (data.reviews ?? [])
      .filter((item) => item.text?.text)
      .map((item) => ({
        authorName: item.authorAttribution?.displayName ?? "Google Reviewer",
        rating: item.rating ?? 5,
        relativeTimeDescription: item.relativePublishTimeDescription ?? "",
        text: item.text?.text ?? "",
        authorUri: item.authorAttribution?.uri,
      }));

    return NextResponse.json({
      configured: true,
      source: "google_places_api",
      rating: typeof data.rating === "number" ? data.rating : null,
      reviewCount: typeof data.userRatingCount === "number" ? data.userRatingCount : null,
      reviews,
      googleMapsUrl: data.googleMapsUri ?? BUSINESS.maps.directionsUrl,
    } satisfies ReviewsApiResponse);
  } catch {
    return NextResponse.json({
      configured: false,
      source: "unconfigured",
      rating: null,
      reviewCount: null,
      reviews: [],
      googleMapsUrl: BUSINESS.maps.directionsUrl,
      notice: "Google Business Profile request failed; direct Google Maps link remains active.",
    } satisfies ReviewsApiResponse);
  }
}
