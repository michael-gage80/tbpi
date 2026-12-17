import Image from "next/image";
import Link from "next/link";
import { SpotifyPlayer } from "@/components/editorial/SpotifyPlayer";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  codedOutCover,
  episodes,
  spotifyShowUrl,
} from "@/app/coded-out/episodes";
import styles from "./Home.module.css";

export function LatestPodcast() {
  return (
    <section
      id="latest-podcast"
      className={styles.podcast}
      aria-labelledby="podcast-title"
    >
      <Image
        src={codedOutCover}
        alt=""
        width={480}
        height={480}
        sizes="(max-width: 700px) 60vw, (max-width: 1600px) 30vw, 480px"
      />
      <div>
        <h2 id="podcast-title" className={styles.meta}>
          Latest podcast
        </h2>
        <h3>Coded Out</h3>
        <p>
          Who gets hired, stopped by police or flagged at the checkout? In this
          three-part series, Ethan Ward explores how AI shapes everyday life for
          Black Londoners.
        </p>
        <SpotifyPlayer
          title={`Coded Out: ${episodes[0].title}`}
          spotifyUrl={episodes[0].spotifyUrl}
        />
        <div className={styles.podcastLinks}>
          <a href={spotifyShowUrl}>
            Listen on Spotify <ArrowUpRight aria-hidden="true" />
          </a>
          <Link href={`/coded-out/${episodes[0].slug}`}>
            Read show notes for episode one <ArrowUpRight aria-hidden="true" />
          </Link>
          <Link href="/media#podcasts">
            All podcasts <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
