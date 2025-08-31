import { NextResponse } from "next/server";

export async function GET() {
  const key = process.env.NEXT_PUBLIC_YT_API_KEY;
  const channelId = process.env.NEXT_PUBLIC_YT_CHANNEL_ID;

  if (!key || !channelId) {
    return new NextResponse(null, { status: 204 }); // フォールバック
  }

  try {
    const url = new URL("https://www.googleapis.com/youtube/v3/search");
    url.searchParams.set("key", key);
    url.searchParams.set("channelId", channelId);
    url.searchParams.set("part", "snippet");
    url.searchParams.set("order", "date");
    url.searchParams.set("maxResults", "6");
    url.searchParams.set("type", "video");

    const res = await fetch(url);
    if (!res.ok) {
      return new NextResponse(null, { status: 204 });
    }
    const data = await res.json();
    const out = (data.items || []).map((it: any) => ({
      id: it.id.videoId,
      title: it.snippet?.title,
      thumbnail: it.snippet?.thumbnails?.medium?.url
    }));
    return NextResponse.json(out);
  } catch {
    return new NextResponse(null, { status: 204 });
  }
}
