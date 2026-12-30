"use client";

import { useState } from "react";

// A YouTube video that loads nothing from YouTube until play is pressed.
// Until then (and without JS) it's a picture linking to the video.
export default function YouTubeVideo({
  id,
  title,
  poster,
}: {
  id: string;
  title: string;
  poster: string;
}) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        ref={(frame) => frame?.focus()}
        className="aspect-video w-full rounded-xl bg-iron"
      />
    );
  }

  return (
    <a
      href={`https://youtu.be/${id}`}
      onClick={(event) => {
        // Leave opening in a new tab to the browser
        if (event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        setPlaying(true);
      }}
      className="group relative block overflow-hidden rounded-xl"
    >
      {/* Static export: next/image optimisation is off, a plain img is equivalent. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={poster}
        alt=""
        width={1440}
        height={810}
        loading="lazy"
        decoding="async"
        className="aspect-video w-full object-cover"
      />
      <span className="absolute bottom-4 left-4 flex items-center gap-3 rounded-full bg-signal px-6 py-3 font-semibold text-iron transition-colors group-hover:bg-iron group-hover:text-on-iron sm:bottom-6 sm:left-6">
        <span
          aria-hidden
          className="size-0 border-y-[7px] border-l-[11px] border-y-transparent border-l-current"
        />
        Play the trailer
      </span>
    </a>
  );
}
