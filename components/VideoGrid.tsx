"use client";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

type Video = { id: string; title?: string; thumbnail?: string };

export default function VideoGrid() {
  const [videos, setVideos] = useState<Video[] | null>(null);

  useEffect(() => {
    const run = async () => {
      try {
        const res = await fetch("/api/youtube", { next: { revalidate: 60 } });
        if (res.status === 204) {
          setVideos(SITE.FEATURED_VIDEO_IDS.map((id) => ({ id })));
          return;
        }
        if (!res.ok) throw new Error("failed");
        const data = (await res.json()) as Video[];
        if (data.length === 0) {
          setVideos(SITE.FEATURED_VIDEO_IDS.map((id) => ({ id })));
        } else {
          setVideos(data);
        }
      } catch {
        setVideos(SITE.FEATURED_VIDEO_IDS.map((id) => ({ id })));
      }
    };
    run();
  }, []);

  if (!videos) {
    return (
      <div className="container-page mt-6">
        <div className="grid-auto">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="aspect-video w-full animate-pulse rounded-xl bg-muted" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container-page">
      <div className="grid-auto">
        {videos.map((v) => (
          <div key={v.id} className="space-y-2">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border">
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube.com/embed/${v.id}`}
                title={v.title || "YouTube video"}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            {v.title ? <p className="text-sm text-subtle line-clamp-2">{v.title}</p> : null}
          </div>
        ))}
      </div>
    </div>
  );
}
