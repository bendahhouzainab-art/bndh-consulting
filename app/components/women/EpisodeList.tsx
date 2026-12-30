import type { Episode } from './episodes';

export default function EpisodeList({ episodes }: { episodes: Episode[] }) {
  return (
    <ul className="episodes">
      {episodes.map((episode) => (
        <li key={episode.href}>
          <a href={episode.href}><strong>{episode.title}</strong> {episode.guest}</a>
        </li>
      ))}
    </ul>
  );
}
