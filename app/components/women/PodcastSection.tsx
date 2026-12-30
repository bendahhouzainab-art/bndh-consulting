import EpisodeList from './EpisodeList';
import type { Episode } from './episodes';
import PodcastSoon from './PodcastSoon';

export default function PodcastSection({ episodes }: { episodes: Episode[] }) {
  const soon = episodes.length === 0;
  return (
    <section id="podcast" className="band" aria-labelledby="podcast-title">
      <div className="w pod">
        <div>
          <h2 id="podcast-title">{soon ? 'Podcast coming soon' : 'The podcast'}</h2>
          <p>Conversations with women who made it in sport, in their own words.</p>
        </div>
        {soon ? <PodcastSoon /> : <EpisodeList episodes={episodes} />}
      </div>
    </section>
  );
}
