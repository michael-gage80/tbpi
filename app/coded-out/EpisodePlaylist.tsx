"use client";

import Link from "next/link";
import { useState } from "react";
import { SpotifyPlayer } from "@/components/editorial/SpotifyPlayer";

type Episode = {
  slug: string;
  title: string;
  spotifyUrl: string;
};

export function EpisodePlaylist({ episodes }: { episodes: Episode[] }) {
  const [selected, setSelected] = useState(0);
  const active = episodes[selected];

  return (
    <div>
      <SpotifyPlayer
        title={`Coded Out: ${active.title}`}
        spotifyUrl={active.spotifyUrl}
      />
      <div className="mt-6" role="group" aria-label="Coded Out episodes">
        {episodes.map(({ slug, title }, index) => (
          <div key={slug} className="ed-row flex-wrap items-center!">
            <button
              className="episode flex min-h-11 grow items-center justify-between gap-4 text-left"
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
            >
              <span>
                <span className="ed-meta">Episode {index + 1}</span>
                <span className="ed-title">{title}</span>
              </span>
              <span className="shrink-0 text-sm">
                {index === selected ? "Selected" : "Select"}
              </span>
            </button>
            <Link className="ed-bare text-sm" href={`/coded-out/${slug}`}>
              Show notes<span className="sr-only"> for {title}</span>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
