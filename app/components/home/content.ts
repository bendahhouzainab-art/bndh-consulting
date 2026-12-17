import type { IconName } from './icons';

export interface PathItem {
  href: string;
  icon: IconName;
  title: string;
  body: string;
}

export interface SportItem {
  icon: IconName;
  name: string;
  highlight?: boolean;
}

export interface TextItem {
  title: string;
  body: string;
}

export interface NavLink {
  href: string;
  label: string;
}

/** In-page section ids the navigation and path cards link to. */
export const SECTION_IDS = ['book', 'college', 'academies', 'mentoring', 'resources', 'how-it-works'] as const;

export const NAV_LINKS: NavLink[] = [
  { href: '#college', label: 'College sports' },
  { href: '#academies', label: 'Academies' },
  { href: '#mentoring', label: 'Athlete mentoring' },
  { href: '#resources', label: 'Resources' },
  { href: '#how-it-works', label: 'How it works' },
];

export const PATHS: PathItem[] = [
  { href: '#college', icon: 'cap', title: 'College in the US', body: 'NCAA, NAIA or junior college teams that fit your level, and how to get the biggest scholarship.' },
  { href: '#academies', icon: 'tennis', title: 'Tennis academies', body: 'A pro pathway during high school or after college, and what it really costs.' },
  { href: '#mentoring', icon: 'chat', title: 'Athlete mentoring', body: 'Book a 1:1 call with an athletic mentor to support your athlete journey, in high school, college or professional level.' },
];

export const BOOKING_POINTS: string[] = [
  'Scholarship options and how to maximize them',
  'College vs. academy pathways',
  'Costs, budgets and next steps',
];

export const SPORTS: SportItem[] = [
  { icon: 'tennis', name: 'Tennis', highlight: true },
  { icon: 'soccer', name: 'Soccer' },
  { icon: 'basketball', name: 'Basketball' },
  { icon: 'football', name: 'Football' },
  { icon: 'baseball', name: 'Baseball' },
  { icon: 'volleyball', name: 'Volleyball' },
  { icon: 'swim', name: 'Swimming' },
  { icon: 'golf', name: 'Golf' },
];

export const AUDIENCE: TextItem[] = [
  { title: 'Athletes', body: 'Understand your options abroad and what it takes to get recruited.' },
  { title: 'Parents and guardians', body: 'See the real costs and how to cover the biggest share with scholarships.' },
  { title: 'Coaches', body: 'Guide your players toward the right college or academy.' },
];

export const MENTOR_OPTIONS: TextItem[] = [
  { title: 'Athlete mentor', body: 'Training, teammates, life far from home' },
  { title: 'Mental health professional', body: 'Pressure, injury, confidence' },
];

export const STEPS: TextItem[] = [
  { title: 'Book a consultation', body: "Send your request and we'll set up a time for a video call." },
  { title: 'Tell us about the athlete', body: 'A short form on sport, level, grades and budget, so your expert comes prepared.' },
  { title: 'Ask everything', body: 'Meet your expert and leave with a clear plan and real numbers.' },
];

/** One card in the Athletic resources section. `href` is empty until a real link exists. */
export interface ResourceItem {
  title: string;
  meta: string;
  tag: string;
  href: string;
  /** Short description (books, articles). */
  body?: string;
  /** Quote from the athlete (success stories). */
  quote?: string;
  /** Sport icon shown in the avatar (success stories). */
  avatar?: IconName;
  /** Running time shown on the thumbnail (videos), e.g. "12:40". */
  duration?: string;
}

export type ResourceKind = 'books' | 'articles' | 'stories' | 'videos';

export interface ResourceTab {
  kind: ResourceKind;
  label: string;
  icon: IconName;
  /** Cards in this tab; an empty tab shows "Coming soon". */
  items: ResourceItem[];
}

export const RESOURCE_TABS: ResourceTab[] = [
  {
    kind: 'books',
    label: 'Books',
    icon: 'book',
    items: [
      { title: 'Open', meta: 'Andre Agassi', body: 'An honest look at life inside a tennis academy as a teenager.', tag: 'Academies', href: 'https://www.penguinrandomhouse.com/books/1051/open-by-andre-agassi/' },
    ],
  },
  {
    kind: 'articles',
    label: 'Articles',
    icon: 'pencil',
    items: [],
  },
  {
    kind: 'stories',
    label: 'Success stories',
    icon: 'cap',
    items: [],
  },
  {
    kind: 'videos',
    label: 'Educational videos',
    icon: 'video',
    items: [],
  },
];

/** Returns the section id an in-page href points to, or null for anything that is not a `#id` anchor. */
export function anchorTarget(href: string): string | null {
  const match = /^#([A-Za-z][\w-]*)$/.exec(href.trim());
  return match ? match[1] : null;
}
