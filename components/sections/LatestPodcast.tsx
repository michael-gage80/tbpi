import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ComingSoon } from "@/app/coded-out/CodedOut";
import { codedOutCover, episodes } from "@/app/coded-out/episodes";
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
        <div className="flex flex-wrap items-center gap-4">
          <h2 id="podcast-title" className={styles.meta}>
            Latest podcast
          </h2>
          <ComingSoon />
        </div>
        <h3>Coded Out</h3>
        <p>
          Who gets hired, stopped by police or flagged at the checkout? In this
          three-part series, Ethan Ward explores how AI shapes everyday life for
          Black Londoners.
        </p>
        <div className={styles.podcastLinks}>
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
