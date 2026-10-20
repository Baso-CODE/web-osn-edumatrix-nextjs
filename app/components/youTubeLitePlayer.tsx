"use client";

import { useState } from "react";

type YouTubeLitePlayerProps = {
  videoId: string;
  title: string;
};

export default function YouTubeLitePlayer({
  videoId,
  title,
}: YouTubeLitePlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const thumbnailUrl = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&controls=1&rel=0`;

  return (
    <div className="relative aspect-9/16 w-full overflow-hidden bg-black">
      {isPlaying ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={embedUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label={`Putar video: ${title}`}
          className="group absolute inset-0 flex h-full w-full cursor-pointer items-center justify-center bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.10),rgba(0,0,0,0.35)),url("${thumbnailUrl}")`,
          }}>
          <span className="flex h-17 w-17 items-center justify-center rounded-full bg-[#FF0033] text-3xl text-white shadow-xl transition-transform duration-300 group-hover:scale-110">
            <span aria-hidden="true" className="ml-1">
              ▶
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
