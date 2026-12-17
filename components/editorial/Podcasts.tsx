"use client";
import { useState, type ReactNode } from "react";
import Image from "next/image";
type Episode = {
  ep: string;
  title: string;
  guest: string;
  date: string;
  duration: string;
  audio: string;
};

const episodes: Episode[] = [
  {
    ep: "E01",
    title: "Journey of a Policy Advisor",
    guest: "Elijah Amoako",
    date: "Oct 2024",
    duration: "34 min",
    audio:
      "https://content.rss.com/episodes/294866/1709351/trailblazing-leaders-of-tomorrow/2024_10_18_12_31_03_5e4acdb3-8d2e-45ed-a762-6721b87ec971.mp3",
  },
  {
    ep: "E02",
    title: "Journey of a Legal Associate",
    guest: "Blaise Nsenguwera, Freshfields",
    date: "Oct 2024",
    duration: "29 min",
    audio:
      "https://content.rss.com/episodes/294866/1712924/trailblazing-leaders-of-tomorrow/2024_10_21_13_05_49_386e3a98-9c49-42aa-a597-69b35c9a0c06.mp3",
  },
  {
    ep: "E03",
    title: "Journey of a Senior Analyst",
    guest: "Ra-Venne Scholar",
    date: "Oct 2024",
    duration: "34 min",
    audio:
      "https://content.rss.com/episodes/294866/1720058/trailblazing-leaders-of-tomorrow/2024_10_25_13_22_19_21e6d2fe-30ef-4074-a308-0e6c26a5b82d.mp3",
  },
  {
    ep: "E04",
    title: "Journey of a President",
    guest: "I. Stephanie Boyce",
    date: "Oct 2024",
    duration: "26 min",
    audio:
      "https://content.rss.com/episodes/294866/1724665/trailblazing-leaders-of-tomorrow/2024_10_28_16_57_59_5bef43e1-c087-46aa-9c61-d865645acec0.mp3",
  },
  {
    ep: "E05",
    title: "Journey of a Barristeress",
    guest: "Jennifer Olley",
    date: "Oct 2024",
    duration: "19 min",
    audio:
      "https://content.rss.com/episodes/294866/1730479/trailblazing-leaders-of-tomorrow/2024_10_31_17_41_37_c7ffa709-0451-44e3-9c5d-99b28b4b7540.mp3",
  },
  {
    ep: "E06",
    title: "Journey of a Barrister",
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
        <PodcastPlayer show={show} episode={episode} setEpisode={setEpisode} />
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
  show: { title: string; cover: string; episodes: Episode[] };
  episode: number;
  setEpisode: (index: number) => void;
}) {
  const active = show.episodes[episode];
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
