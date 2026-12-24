import { NextResponse } from "next/server";
import { BUSINESS } from "@/data/business";

export async function GET() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;

  if (!token) {
    return NextResponse.json({
      configured: false,
      profileUrl: BUSINESS.contact.instagramUrl,
      handle: BUSINESS.contact.instagramHandle,
      items: [],
    });
  }

  try {
    const res = await fetch(
      `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp&limit=12&access_token=${encodeURIComponent(token)}`,
      { next: { revalidate: 1800 } }
    );
    if (!res.ok) {
      return NextResponse.json({
        configured: false,
        profileUrl: BUSINESS.contact.instagramUrl,
        handle: BUSINESS.contact.instagramHandle,
        items: [],
      });
    }
    const json = (await res.json()) as { data?: unknown[] };
    return NextResponse.json({
      configured: true,
      profileUrl: BUSINESS.contact.instagramUrl,
      handle: BUSINESS.contact.instagramHandle,
      items: json.data ?? [],
    });
  } catch {
    return NextResponse.json({
      configured: false,
      profileUrl: BUSINESS.contact.instagramUrl,
      handle: BUSINESS.contact.instagramHandle,
      items: [],
    });
  }
}
