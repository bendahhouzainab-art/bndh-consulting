export interface Story {
  slug: string;
  name: string;
  sport: string;
  country: string;
  /** One line for the card. */
  headline: string;
  paragraphs: string[];
  /** What a young athlete or her parents can take from it. */
  takeaway: string;
}

export const STORIES: Story[] = [
  {
    slug: 'pv-sindhu',
    name: 'P. V. Sindhu',
    sport: 'Badminton',
    country: 'India',
    headline: 'The first Indian woman to win two Olympic medals.',
    paragraphs: [
      'Sindhu grew up in Hyderabad with parents who had both played volleyball at a high level. She chose badminton instead, and started at eight.',
      'The academy was far from home, so training meant a long trip, day after day, through her school years.',
      'She won silver at the Rio Olympics in 2016, became world champion in 2019, and came back for Olympic bronze in Tokyo.',
    ],
    takeaway: 'You do not have to play the sport your family knows. You need people willing to get you to practice.',
  },
  {
    slug: 'ons-jabeur',
    name: 'Ons Jabeur',
    sport: 'Tennis',
    country: 'Tunisia',
    headline: 'The first Arab woman to play a major singles final.',
    paragraphs: [
      'Ons first held a racket at three, when her mother took her along to the local tennis club. While still at school she left home to train in Tunis.',
      'She won the French Open girls’ title in 2011. Then came years of slow climbing, far from the spotlight.',
      'In 2022 she reached the finals of both Wimbledon and the US Open, and rose to number two in the world. At home they call her the Minister of Happiness.',
    ],
    takeaway: 'More than ten years passed between her junior title and her first major final. Slow progress is still progress.',
  },
  {
    slug: 'asisat-oshoala',
    name: 'Asisat Oshoala',
    sport: 'Football',
    country: 'Nigeria',
    headline: 'African Women’s Footballer of the Year a record six times.',
    paragraphs: [
      'Asisat grew up in Ikorodu, near Lagos. Her parents wanted her in school, not on a football pitch. Her grandmother backed her.',
      'At the 2014 Under-20 World Cup she was named best player and finished as top scorer. A move to Liverpool followed.',
      'With Barcelona she won the Champions League, the biggest prize in European club football. Her foundation now helps girls in Nigeria play.',
    ],
    takeaway: 'One person who believes in a girl can be enough to keep her playing.',
  },
  {
    slug: 'nawal-el-moutawakel',
    name: 'Nawal El Moutawakel',
    sport: 'Hurdles',
    country: 'Morocco',
    headline: 'The first Arab woman to win Olympic gold, in 1984.',
    paragraphs: [
      'Nawal ran in Casablanca until her talent took her to Iowa State University in the United States, on a sports scholarship.',
      'In Los Angeles in 1984 she won the first Olympic women’s 400 metres hurdles ever held. It was also Morocco’s first Olympic gold. The king asked for girls born that day to be named after her.',
      'She went on to become a government minister for sport and a member of the International Olympic Committee.',
    ],
    takeaway: 'Sport paid for her degree, and the degree and the medal together opened everything after.',
  },
  {
    slug: 'faith-kipyegon',
    name: 'Faith Kipyegon',
    sport: 'Running',
    country: 'Kenya',
    headline: 'The only runner to win three Olympic 1500\u00a0m titles.',
    paragraphs: [
      'Faith grew up on a farm in Kenya’s Rift Valley, one of nine children, and ran her early races barefoot.',
      'She won Olympic gold in Rio in 2016, then had her daughter, Alyn, in 2018. Many people expected that to be the end.',
      'She won again in Tokyo and again in Paris, and broke the world records for both the 1500 metres and the mile.',
    ],
    takeaway: 'Becoming a mother did not end her career. Her best years came after.',
  },
  {
    slug: 'li-na',
    name: 'Li Na',
    sport: 'Tennis',
    country: 'China',
    headline: 'The first player from Asia to win a major singles title.',
    paragraphs: [
      'Li Na grew up in Wuhan and began with badminton. A coach saw how she swung and moved her to tennis.',
      'At twenty she walked away from the sport to study journalism at university. Two years later she chose to come back.',
      'She won the French Open in 2011 and the Australian Open in 2014, and drew millions of new fans to tennis across Asia.',
    ],
    takeaway: 'Taking a break to study is not giving up.',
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
