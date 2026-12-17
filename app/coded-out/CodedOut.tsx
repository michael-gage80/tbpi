import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EpisodePlaylist } from "./EpisodePlaylist";
import { Action } from "@/components/editorial/Edition";
import {
  codedOutCover,
  episodes,
  showDescription,
  spotifyShowUrl,
} from "./episodes";

export function EpisodeLinks({ except }: { except: string }) {
  return (
    <nav aria-label="Coded Out episodes">
      {episodes.map(
        ({ slug, title }, i) =>
          slug !== except && (
            <Link
              key={slug}
              href={`/coded-out/${slug}`}
              className="ed-row episode"
            >
              <span>
                <span className="ed-meta">Episode {i + 1}</span>
                <span className="ed-title">{title}</span>
              </span>
              <ArrowRight aria-hidden="true" />
            </Link>
          ),
      )}
    </nav>
  );
}

export function CodedOut() {
  return (
    <>
      <div className="player">
        <Image
          src={codedOutCover}
          alt="Coded Out cover"
          width={360}
          height={360}
        />
        <div>
          <h3>Coded Out</h3>
          <p>{showDescription}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Action href={spotifyShowUrl}>Listen on Spotify</Action>
            <Action inline href={`/coded-out/${episodes[0].slug}`}>
              Read show notes for episode one
            </Action>
          </div>
        </div>
      </div>
      <EpisodePlaylist
        episodes={episodes.map(({ slug, title, spotifyUrl }) => ({
          slug,
          title,
          spotifyUrl,
        }))}
      />
    </>
  );
}
