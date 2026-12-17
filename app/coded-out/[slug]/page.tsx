import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Action, Block } from "@/components/editorial/Edition";
import { SpotifyPlayer } from "@/components/editorial/SpotifyPlayer";
import { EpisodeLinks } from "../CodedOut";
import { codedOutCover, credits, episodes } from "../episodes";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return episodes.map(({ slug }) => ({ slug }));
}

function getEpisode(slug: string) {
  return episodes.find((episode) => episode.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, pageTitle, description } = getEpisode((await params).slug);
  return {
    title: { absolute: pageTitle },
    description,
    alternates: { canonical: `/coded-out/${slug}` },
    openGraph: { title: pageTitle, description, images: [codedOutCover] },
  };
}

export default async function EpisodePage({ params }: Props) {
  const episode = getEpisode((await params).slug);
  return (
    <article className="edition">
      <header className="ed-lead">
        <div>
          <Link className="ed-bare text-sm" href="/media#podcasts">
            ← All podcasts
          </Link>
          <span className="ed-meta mt-8">
            Coded Out · Episode {episodes.indexOf(episode) + 1} of{" "}
            {episodes.length}
          </span>
          <h1>{episode.title}</h1>
          <p>{episode.intro}</p>
          <SpotifyPlayer
            title={`Coded Out: ${episode.title}`}
            spotifyUrl={episode.spotifyUrl}
          />
          <Action href={episode.spotifyUrl}>Listen on Spotify</Action>
        </div>
        <div className="mx-auto w-full max-w-96 max-md:max-w-40 max-md:mt-6">
          <Image
            src={codedOutCover}
            alt="Coded Out cover"
            width={440}
            height={440}
            priority
          />
        </div>
      </header>
      <div className="[&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-[#ab3910]">
        <Block title="Show notes">{episode.notes}</Block>
        <Block title="Chapters" tone="paper">
          <ol>
            {episode.chapters.map(([time, label]) => (
              <li
                className="flex gap-6 border-t border-black/15 py-3"
                key={time}
              >
                <span className="font-semibold tabular-nums">{time}</span>
                {label}
              </li>
            ))}
          </ol>
        </Block>
        <Block title={episode.extraTitle}>{episode.extra}</Block>
        <Block title="Mentioned in this episode">{episode.resources}</Block>
        <Block title="Credits">{credits}</Block>
      </div>
      <Block title="More from Coded Out" tone="paper">
        <EpisodeLinks except={episode.slug} />
      </Block>
    </article>
  );
}
