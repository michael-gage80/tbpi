type SpotifyPlayerProps = {
  title: string;
  spotifyUrl: string;
};

export function SpotifyPlayer({ title, spotifyUrl }: SpotifyPlayerProps) {
  const { pathname } = new URL(spotifyUrl);

  return (
    <iframe
      key={spotifyUrl}
      title={`Play ${title} on Spotify`}
      src={`https://open.spotify.com/embed${pathname}`}
      width="100%"
      height="152"
      className="mt-6 block h-[152px] w-full rounded-xl border-0"
      loading="lazy"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
    />
  );
}
