interface SpotifyBoxProps {
  trackId: string;
}

export function SpotifyBox({ trackId }: SpotifyBoxProps) {
  return (
    <div className="my-7 overflow-hidden rounded-xl border border-[#E5E2DC] bg-[#F3F1EC] p-3 dark:border-[#2C2B29] dark:bg-[#1D1D1B]">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#1E3A8A] dark:text-[#60A5FA]">
        Música no Spotify
      </p>
      <iframe
        style={{ borderRadius: "10px" }}
        src={`https://open.spotify.com/embed/track/${trackId}?utm_source=generator`}
        width="100%"
        height="80"
        frameBorder="0"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        title="Spotify Player"
      />
    </div>
  );
}
