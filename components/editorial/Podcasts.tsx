"use client";
import { useState, type ReactNode } from "react";
import Image from "next/image";
import { Action } from "./Edition";
import { SpotifyPlayer } from "./SpotifyPlayer";

type Episode = {
  ep: string;
  title: string;
  guest: string;
  date: string;
  duration: string;
  audio: string;
  spotifyUrl?: string;
};

const episodes: Episode[] = [
  {
    ep: "E01",
    title: "Journey of a Policy Advisor",
    spotifyUrl: "https://open.spotify.com/episode/78szf1FFq0knIj7ip0DRH9",
    guest: "Elijah Amoako",
    date: "Oct 2024",
    duration: "34 min",
    audio:
      "https://content.rss.com/episodes/294866/1709351/trailblazing-leaders-of-tomorrow/2024_10_18_12_31_03_5e4acdb3-8d2e-45ed-a762-6721b87ec971.mp3",
  },
  {
    ep: "E02",
    title: "Journey of a Legal Associate",
    spotifyUrl: "https://open.spotify.com/episode/5PAAFbtjeDgkNtGmLrcCU4",
    guest: "Blaise Nsenguwera, Freshfields",
    date: "Oct 2024",
    duration: "29 min",
    audio:
      "https://content.rss.com/episodes/294866/1712924/trailblazing-leaders-of-tomorrow/2024_10_21_13_05_49_386e3a98-9c49-42aa-a597-69b35c9a0c06.mp3",
  },
  {
    ep: "E03",
    title: "Journey of a Senior Analyst",
    spotifyUrl: "https://open.spotify.com/episode/3bnhvkZseWFDXjq9jtSzan",
    guest: "Ra-Venne Scholar",
    date: "Oct 2024",
    duration: "34 min",
    audio:
      "https://content.rss.com/episodes/294866/1720058/trailblazing-leaders-of-tomorrow/2024_10_25_13_22_19_21e6d2fe-30ef-4074-a308-0e6c26a5b82d.mp3",
  },
  {
    ep: "E04",
    title: "Journey of a President",
    spotifyUrl: "https://open.spotify.com/episode/7CThg9KlqHglGsb56XD4bH",
    guest: "I. Stephanie Boyce",
    date: "Oct 2024",
    duration: "26 min",
    audio:
      "https://content.rss.com/episodes/294866/1724665/trailblazing-leaders-of-tomorrow/2024_10_28_16_57_59_5bef43e1-c087-46aa-9c61-d865645acec0.mp3",
  },
  {
    ep: "E05",
    title: "Journey of a Barristeress",
    spotifyUrl: "https://open.spotify.com/episode/4ZQZ8j4frH5uN8OMsvhGsx",
    guest: "Jennifer Olley",
    date: "Oct 2024",
    duration: "19 min",
    audio:
      "https://content.rss.com/episodes/294866/1730479/trailblazing-leaders-of-tomorrow/2024_10_31_17_41_37_c7ffa709-0451-44e3-9c5d-99b28b4b7540.mp3",
  },
  {
    ep: "E06",
    title: "Journey of a Barrister",
    spotifyUrl: "https://open.spotify.com/episode/3xumATrfiH3tf7bU343BGw",
    guest: "Stephen Akinsanya",
    date: "Oct 2024",
    duration: "32 min",
    audio:
      "https://content.rss.com/episodes/294866/1730571/trailblazing-leaders-of-tomorrow/2024_10_31_18_39_02_0ed3ba49-365f-4a59-9dbd-f8ad5435148b.mp3",
  },
];

const peoplePowerPolicyEpisodes: Episode[] = [
  {
    ep: "E01",
    title: "Windrush, COVID-19 and the Fight for Racial Justice in Britain",
    guest: "Patrick Vernon OBE",
    date: "Jul 2026",
    duration: "22 min",
    audio:
      "https://content.rss.com/episodes/393741/2974341/people-power-policy/2026_07_09_13_57_50_08f0c5eb-9f59-41b0-9975-a56e82b0fdcd.mp3",
  },
  {
    ep: "E02",
    title: "Reflections on COVID-19 and the Human Cost",
    guest: "Margaret Duku",
    date: "Jul 2026",
    duration: "24 min",
    audio:
      "https://content.rss.com/episodes/393741/2974399/people-power-policy/2026_07_09_14_21_31_6ef70e41-119d-4ad8-80f2-7848e23c668e.mp3",
  },
];

const shows = [
  { title: "Coded Out" },
  {
    title: "People, Power & Policy",
    cover: "people-power-policy.jpeg",
    episodes: peoplePowerPolicyEpisodes,
  },
  {
    title: "Trailblazing Leaders of Tomorrow",
    cover: "trailblazing-leaders.png",
    spotifyShowUrl: "https://open.spotify.com/show/6wQ1Id8wqLR6NgyizYEyNc",
    episodes,
  },
];
export function Podcasts({ codedOut }: { codedOut: ReactNode }) {
  const [series, setSeries] = useState(0);
  const [episode, setEpisode] = useState(0);
  const show = shows[series];
  return (
    <>
      <div className="ed-filters" role="group" aria-label="Podcast series">
        {shows.map((s, i) => (
          <button
            key={s.title}
            aria-pressed={series === i}
            onClick={() => {
              setSeries(i);
              setEpisode(0);
            }}
          >
            {s.title}
          </button>
        ))}
      </div>
      {show.episodes ? (
        <PodcastPlayer
          key={show.title}
          show={show}
          episode={episode}
          setEpisode={setEpisode}
        />
      ) : (
        codedOut
      )}
    </>
  );
}

function PodcastPlayer({
  show,
  episode,
  setEpisode,
}: {
  show: {
    title: string;
    cover: string;
    spotifyShowUrl?: string;
    episodes: Episode[];
  };
  episode: number;
  setEpisode: (index: number) => void;
}) {
  const active = show.episodes[episode];
  const [useDirectAudio, setUseDirectAudio] = useState(false);
  return (
    <>
      <div className="player">
        <Image
          src={"/images/podcasts/" + show.cover}
          alt={show.title}
          width={300}
          height={300}
        />
        <div aria-live="polite">
          <span className="ed-meta">
            {active.ep} · {active.date} · {active.duration}
          </span>
          <h3>{active.title}</h3>
          <p>{active.guest}</p>
          {active.spotifyUrl && !useDirectAudio ? (
            <SpotifyPlayer
              title={active.title}
              spotifyUrl={active.spotifyUrl}
            />
          ) : (
            <>
              <audio
                key={active.audio}
                aria-label={active.title}
                preload="none"
                src={active.audio}
                controls
              />
              <a className="ed-bare text-sm" href={active.audio}>
                Open audio file
              </a>
            </>
          )}
          {show.spotifyShowUrl && active.spotifyUrl && (
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Action href={show.spotifyShowUrl}>Listen on Spotify</Action>
              <button
                className="ed-bare min-h-11 text-sm"
                onClick={() => setUseDirectAudio(!useDirectAudio)}
              >
                {useDirectAudio
                  ? "Use Spotify player"
                  : "Play full episode without Spotify"}
              </button>
            </div>
          )}
        </div>
      </div>
      {show.episodes.map((e, i) => (
        <button
          key={e.ep}
          className="ed-row w-full text-left episode"
          aria-pressed={episode === i}
          onClick={() => setEpisode(i)}
        >
          <span>
            {e.ep} &nbsp; {e.title}
          </span>
          <span className="shrink-0 text-sm">
            {episode === i ? "Selected" : e.duration}
          </span>
        </button>
      ))}
    </>
  );
}
