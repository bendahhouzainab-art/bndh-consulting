export interface PrivacySection {
  title: string;
  paragraphs: string[];
  link?: { label: string; href: string };
}

const SENT_BY_EMAIL_APP: PrivacySection = {
  title: 'How it reaches us',
  paragraphs: [
    'The booking button opens your own email app with your answers filled in. Nothing is sent until you press send. Your message then arrives in our email inbox, like any other email.',
  ],
};

const SENT_BY_FORM_SERVICE: PrivacySection = {
  title: 'How it reaches us',
  paragraphs: [
    'When you press the booking button, a form service called Web3Forms receives your answers and emails them to us. It may keep a copy for a time, under its own privacy policy.',
  ],
  link: { label: 'Read the Web3Forms privacy policy', href: 'https://web3forms.com/privacy' },
};

/**
 * What the privacy page says. `direct` is true when the booking form sends
 * through the form service, and false when it opens the visitor's email app.
 */
export function privacySections(direct: boolean): PrivacySection[] {
  return [
    {
      title: 'What we ask for',
      paragraphs: [
        'You can read this whole website without telling us anything about yourself. We only receive details when you book a consultation or email us.',
        'The booking form asks for your name, email, phone number, country and state. It also asks about the athlete: sport, level, results, school year, grades, test scores, goals, mentoring, budget and questions.',
      ],
    },
    {
      title: 'Why we ask',
      paragraphs: ['We use your answers to prepare for your consultation, to arrange the video call and to reply to you.'],
    },
    direct ? SENT_BY_FORM_SERVICE : SENT_BY_EMAIL_APP,
    {
      title: 'Athletes under 18',
      paragraphs: ['If the athlete is under 18, please ask a parent or guardian to fill in the form, or to agree before you send it.'],
    },
    {
      title: 'When you visit the website',
      paragraphs: [
        'We do not use cookies, ads or visitor tracking. Some links lead to other websites, which have their own privacy rules.',
        'GitHub hosts this website and records visitors’ IP addresses for security.',
      ],
      link: {
        label: 'Read what GitHub records',
        href: 'https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection',
      },
    },
  ];
}
