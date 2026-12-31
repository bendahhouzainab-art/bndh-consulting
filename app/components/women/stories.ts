export interface Story {
  slug: string;
  name: string;
  sport: string;
  country: string;
  /** Her biggest achievement in one sentence, checked against published records. */
  headline: string;
}

export const STORIES: Story[] = [
  {
    slug: 'pv-sindhu',
    name: 'P. V. Sindhu',
    sport: 'Badminton',
    country: 'India',
    headline: 'The first Indian woman to win two Olympic medals.',
  },
  {
    slug: 'ons-jabeur',
    name: 'Ons Jabeur',
    sport: 'Tennis',
    country: 'Tunisia',
    headline: 'The first Arab woman to play a major singles final.',
  },
  {
    slug: 'asisat-oshoala',
    name: 'Asisat Oshoala',
    sport: 'Football',
    country: 'Nigeria',
    headline: 'African Women’s Footballer of the Year a record six times.',
  },
  {
    slug: 'nawal-el-moutawakel',
    name: 'Nawal El Moutawakel',
    sport: 'Hurdles',
    country: 'Morocco',
    headline: 'The first Arab woman to win Olympic gold, in 1984.',
  },
  {
    slug: 'faith-kipyegon',
    name: 'Faith Kipyegon',
    sport: 'Running',
    country: 'Kenya',
    headline: 'The only runner to win three Olympic 1500\u00a0m titles.',
  },
  {
    slug: 'li-na',
    name: 'Li Na',
    sport: 'Tennis',
    country: 'China',
    headline: 'The first player from Asia to win a major singles title.',
  },
];

export function findStory(slug: string): Story | undefined {
  return STORIES.find((story) => story.slug === slug);
}

/** The story after this one, looping back to the first. */
export function nextStory(slug: string): Story {
  const index = STORIES.findIndex((story) => story.slug === slug);
  return STORIES[(index + 1) % STORIES.length];
}

/** "P. V. Sindhu" becomes "PVS". */
export function initialsOf(name: string): string {
  return name.split(' ').map((part) => part.charAt(0)).join('');
}
