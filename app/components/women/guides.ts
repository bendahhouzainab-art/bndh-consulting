export type GuideAudience = 'athletes' | 'parents';

export interface Guide {
  slug: string;
  audience: GuideAudience;
  title: string;
  summary: string;
  points: { title: string; body: string }[];
}

export const GUIDES: Guide[] = [
  {
    slug: 'get-seen-by-coaches',
    audience: 'athletes',
    title: 'Get seen by coaches',
    summary: 'What scouts look for, and how to film your first highlight video.',
    points: [
      { title: 'Keep the video short', body: 'Two to four minutes is plenty. Put your best moments first, because many coaches decide quickly.' },
      { title: 'A phone is enough', body: 'Film sideways, from high up, with the sun behind the camera. Ask a friend to keep you in the frame.' },
      { title: 'Show real matches', body: 'Coaches want to see how you play under pressure, not only drills.' },
      { title: 'Write to coaches yourself', body: 'Send a short email with your age, country, sport, position or event, best results, school grades and the video link.' },
      { title: 'Stay safe', body: 'Share the message with a parent or an adult you trust. A real coach will never ask you to keep contact secret.' },
    ],
  },
  {
    slug: 'win-a-sports-scholarship',
    audience: 'athletes',
    title: 'Win a sports scholarship',
    summary: 'Who offers them, what they cover and when to apply.',
    points: [
      { title: 'Know who gives them', body: 'Universities in the United States are the best known. National federations, Olympic committees, clubs and private schools offer them too.' },
      { title: 'Ask what is covered', body: 'Some pay for everything. Many pay only part. Ask about tuition, housing, food, travel, insurance and visas.' },
      { title: 'Start two years early', body: 'You need time for results, language tests, grades and paperwork.' },
      { title: 'Protect your grades', body: 'Good marks open more doors, and can bring academic money on top of sports money.' },
      { title: 'Do not pay for a promise', body: 'Nobody can guarantee a scholarship. Walk away from anyone who asks for money to secure one.' },
    ],
  },
  {
    slug: 'look-after-your-body',
    audience: 'athletes',
    title: 'Look after your body',
    summary: 'Training, food, rest and your period, explained simply.',
    points: [
      { title: 'Rest is training', body: 'Your body gets stronger while it recovers. Take at least one full day off each week.' },
      { title: 'Eat enough', body: 'Hard training needs more food, not less. Eat before and after, and carry water.' },
      { title: 'Track your period', body: 'You can train during it if you feel well. If it stops for three months, or has not started by fifteen, see a doctor.' },
      { title: 'Find kit that works for you', body: 'A good sports bra matters in every sport. Sports hijabs and full-cover kit exist, so check your sport’s current rules.' },
      { title: 'Do not play through sharp pain', body: 'Tell your coach, stop, and get it checked. This page is general advice and does not replace a doctor.' },
    ],
  },
  {
    slug: 'check-a-contract-first',
    audience: 'athletes',
    title: 'Check a contract first',
    summary: 'What to ask before you sign with a club or an agent.',
    points: [
      { title: 'Never sign the same day', body: 'Take it home. A fair club or agent will give you time.' },
      { title: 'Get it in a language you read well', body: 'Ask for a translation, and keep a signed copy.' },
      { title: 'Ask the money questions', body: 'How much, paid when, in which currency? Who pays for housing, flights and medical care?' },
      { title: 'Ask what happens if things go wrong', body: 'What if you are injured, become pregnant, or want to leave?' },
      { title: 'Have someone independent read it', body: 'A lawyer or your players’ union, not someone the club or agent picked. If you are under eighteen, a parent or guardian must be involved.' },
    ],
  },
  {
    slug: 'how-the-levels-work',
    audience: 'parents',
    title: 'How the levels work',
    summary: 'From a local club to a national team, step by step.',
    points: [
      { title: 'Local club or school', body: 'She learns the basics and finds out if she loves it. Fun matters most here.' },
      { title: 'Regional competitions', body: 'She trains more often and meets stronger players. Coaches from bigger clubs start to notice.' },
      { title: 'Academy or national youth team', body: 'Training becomes daily. Selection usually goes through the national federation, so learn its calendar and rules.' },
      { title: 'University or professional', body: 'Some go to university on a scholarship, some sign with a club. Many do one and then the other.' },
      { title: 'There is no single age', body: 'Gymnasts peak young and distance runners much later. A late start does not close the door.' },
    ],
  },
  {
    slug: 'what-it-really-costs',
    audience: 'parents',
    title: 'What it really costs',
    summary: 'Coaching, kit and travel, and where to find help paying.',
    points: [
      { title: 'Ask for the full year', body: 'Fees are only the start. Add kit, travel, tournament entries, physio and time off work.' },
      { title: 'Some sports cost far less', body: 'Running and football need little to begin. Tennis, swimming and gymnastics cost more because of courts, pools and coaching.' },
      { title: 'Ask for help early', body: 'Clubs often have reduced fees they do not advertise. Federations, city councils, foundations and local businesses can help too.' },
      { title: 'Share the load', body: 'Borrow kit, travel with other families and buy second-hand.' },
      { title: 'Be careful with loans', body: 'Very few athletes earn a living from sport. Never risk the family home on it.' },
    ],
  },
  {
    slug: 'keeping-up-at-school',
    audience: 'parents',
    title: 'Keeping up at school',
    summary: 'How girls fit training around classes and exams.',
    points: [
      { title: 'Talk to the school first', body: 'Share the competition calendar at the start of the year and ask how missed work is handled.' },
      { title: 'Plan the week together', body: 'Put classes, training, homework, meals and sleep on one page. If sleep does not fit, something has to go.' },
      { title: 'Ease off at exam time', body: 'A good coach will agree to lighter training for a few weeks.' },
      { title: 'Share the housework fairly', body: 'Girls are often expected to do more at home than their brothers. That time comes out of rest or study.' },
      { title: 'Watch how she feels', body: 'Tiredness, falling marks or dread before training mean it is time to talk.' },
    ],
  },
  {
    slug: 'doors-beyond-going-pro',
    audience: 'parents',
    title: 'Doors beyond going pro',
    summary: 'Degrees abroad, coaching, media and jobs in sport.',
    points: [
      { title: 'A degree', body: 'Sport can help pay for university at home or abroad, and the degree lasts longer than any career on the field.' },
      { title: 'A job in sport', body: 'Coach, referee, physiotherapist, journalist, photographer, team manager, lawyer, data analyst.' },
      { title: 'Skills every employer wants', body: 'She learns to work in a team, handle losing, manage time and speak up.' },
      { title: 'A network', body: 'Teammates and coaches become friends and contacts across many countries.' },
      { title: 'Health and confidence', body: 'Even if she never competes, she keeps a strong body and the habit of trying hard things.' },
    ],
  },
];

export function guidesFor(audience: GuideAudience): Guide[] {
  return GUIDES.filter((guide) => guide.audience === audience);
}

export function findGuide(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}
