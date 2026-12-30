export interface Episode {
  title: string;
  guest: string;
  /** Link to the episode on Spotify, Apple Podcasts or YouTube. */
  href: string;
}

/** Add an episode here when it is out; until then the page says "coming soon". */
export const EPISODES: Episode[] = [];
