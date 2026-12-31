import { describe, expect, it } from 'vitest';
import {
  BOOKING_EMAIL,
  BUDGET_OPTIONS,
  GOAL_OPTIONS,
  LEVEL_OPTIONS,
  MENTORING_OPTIONS,
  MENTOR_LENGTH_OPTIONS,
  REQUIRED_QUESTIONNAIRE_FIELDS,
  bindBookingField,
  bookingSubject,
  buildBookingBody,
  buildBookingMailto,
  emailHref,
  emptyBookingRequest,
  isQuestionnaireComplete,
  orNotProvided,
  type BookingRequest,
} from './booking';

const REQ: BookingRequest = {
  fullName: 'Amina & Co',
  email: 'amina@example.com',
  phone: '+212 600 000 000',
  country: 'Morocco',
  state: '',
  level: 'College',
  mentoring: 'Yes',
  sport: 'Tennis',
  yearsPlaying: '9',
  currentLevel: 'ITF 450',
  recentResults: '',
  schoolYear: '12th grade',
  graduationYear: '2027',
  grades: '3.6 GPA',
  testScores: '',
  goal: 'College scholarship',
  timeline: 'Fall 2027',
  mentorLength: 'Until I reach my goal',
  budget: '$10k–$30k',
  questions: 'How much scholarship could I get?',
};

describe('buildBookingBody', () => {
  // Every field the visitor fills in must appear in the email template.
  it('lists every booking field', () => {
    const body = buildBookingBody(REQ);
    expect(body).toContain('Full name: Amina & Co');
    expect(body).toContain('Email: amina@example.com');
    expect(body).toContain('Phone number: +212 600 000 000');
    expect(body).toContain('Country: Morocco');
    expect(body).toContain('Going to: College');
    expect(body).toContain('Currently has a mentor: Yes');
  });

  // Consultations are video calls only, so every request states the meeting format right after the contact details.
  it('states the meeting is a video call after the contact details', () => {
    const body = buildBookingBody(REQ);
    expect(body).toContain('Meeting: Video call');
    expect(body.indexOf('Meeting: Video call')).toBeGreaterThan(body.indexOf('Currently has a mentor: Yes'));
    expect(body.indexOf('Meeting: Video call')).toBeLessThan(body.indexOf('--- About the athlete ---'));
  });

  // The meeting format is fixed, so it does not change with the visitor's answers.
  it('states a video call whatever the visitor answered', () => {
    expect(buildBookingBody({ ...REQ, level: 'High school', mentoring: 'No' })).toContain('Meeting: Video call');
  });

  // State is optional: a blank state reads as "Not provided", a filled one is listed as typed.
  it('marks a blank state as not provided and lists a filled one', () => {
    expect(buildBookingBody(REQ)).toContain('State: Not provided');
    expect(buildBookingBody({ ...REQ, country: 'United States', state: 'Florida' })).toContain('State: Florida');
  });

  // The questionnaire answers appear under an "About the athlete" block, grouped by topic.
  it('lists the questionnaire answers under the athlete block', () => {
    const body = buildBookingBody(REQ);
    expect(body).toContain('--- About the athlete ---');
    expect(body).toContain('Main sport: Tennis');
    expect(body).toContain('Years playing: 9');
    expect(body).toContain('Current level / ranking: ITF 450');
    expect(body).toContain('School year: 12th grade');
    expect(body).toContain('Graduation year: 2027');
    expect(body).toContain('Grades (GPA / average): 3.6 GPA');
    expect(body).toContain('Goal: College scholarship');
    expect(body).toContain('Target start: Fall 2027');
    expect(body).toContain('Time with a mentor: Until I reach my goal');
    expect(body).toContain('Yearly budget: $10k–$30k');
  });

  // The athlete block comes after the contact details, and topics appear in form order.
  it('orders the athlete topics after the contact details', () => {
    const body = buildBookingBody(REQ);
    const order = ['Currently has a mentor:', '--- About the athlete ---', 'Sport and level', 'School and grades', 'Goals', 'What I most want to ask'];
    const positions = order.map((marker) => body.indexOf(marker));
    expect(positions.every((p) => p >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });

  // Optional results and test scores read as "Not provided" when blank, and as typed when filled.
  it('marks blank optional athlete answers as not provided', () => {
    const blank = buildBookingBody(REQ);
    expect(blank).toContain('Recent results: Not provided');
    expect(blank).toContain('Test scores (TOEFL / SAT): Not provided');
    const filled = buildBookingBody({ ...REQ, recentResults: 'Semi-final U18', testScores: 'TOEFL 95' });
    expect(filled).toContain('Recent results: Semi-final U18');
    expect(filled).toContain('Test scores (TOEFL / SAT): TOEFL 95');
  });

  // The free-text question is trimmed and placed under its own heading.
  it('trims the free-text question under its heading', () => {
    const body = buildBookingBody({ ...REQ, questions: '  Which colleges fit me?  \n' });
    expect(body).toContain('What I most want to ask\nWhich colleges fit me?\n');
  });
});

describe('orNotProvided', () => {
  // A blank answer reads as "Not provided".
  it('returns not provided for an empty string', () => {
    expect(orNotProvided('')).toBe('Not provided');
  });

  // Whitespace-only answers count as blank.
  it('returns not provided for whitespace only', () => {
    expect(orNotProvided('   \n\t')).toBe('Not provided');
  });

  // A real answer is kept, without surrounding whitespace.
  it('trims and keeps a real answer', () => {
    expect(orNotProvided('  Florida ')).toBe('Florida');
  });
});

describe('emptyBookingRequest', () => {
  // Every field of a fresh form starts blank, including all questionnaire fields.
  it('starts every field blank', () => {
    const empty = emptyBookingRequest();
    expect(Object.keys(empty).sort()).toEqual(Object.keys(REQ).sort());
    expect(Object.values(empty).every((v) => v === '')).toBe(true);
  });

  // Each call returns a new object so one form cannot change another.
  it('returns a fresh object each call', () => {
    const a = emptyBookingRequest();
    a.fullName = 'changed';
    expect(emptyBookingRequest().fullName).toBe('');
  });
});

describe('booking choice options', () => {
  // The pill groups offer the choices agreed for the form, each ending in an undecided option where relevant.
  it('offers the agreed choices', () => {
    expect(LEVEL_OPTIONS).toEqual(['High school', 'College']);
    expect(MENTORING_OPTIONS).toEqual(['Yes', 'No']);
    expect(GOAL_OPTIONS).toEqual(['College scholarship', 'Pro tennis academy', 'Not sure yet']);
    expect(MENTOR_LENGTH_OPTIONS).toEqual(['Until I reach my goal', 'Through my goal and beyond', 'Not sure yet']);
    expect(BUDGET_OPTIONS).toEqual(['Under $10k', '$10k–$30k', 'Over $30k', 'Not sure']);
  });

  // No group repeats a choice, since each choice is a radio value.
  it('has no duplicate choices in any group', () => {
    for (const group of [LEVEL_OPTIONS, MENTORING_OPTIONS, GOAL_OPTIONS, MENTOR_LENGTH_OPTIONS, BUDGET_OPTIONS]) {
      expect(new Set(group).size).toBe(group.length);
    }
  });
});

describe('bookingSubject', () => {
  // The visitor's name in the subject tells requests apart in the inbox.
  it('names the visitor', () => {
    expect(bookingSubject(REQ)).toBe('Consultation request — Amina & Co');
  });

  // The name is kept exactly as typed, with no encoding of its own.
  it('keeps accents and symbols as typed', () => {
    expect(bookingSubject({ ...REQ, fullName: 'Zoë O’Neil / 100%' })).toBe(
      'Consultation request — Zoë O’Neil / 100%',
    );
  });
});

describe('emailHref', () => {
  // Every email link on the site writes to the one inbox the owner reads.
  it('addresses the booking inbox with the subject', () => {
    expect(emailHref('Hello')).toBe(`mailto:${BOOKING_EMAIL}?subject=Hello`);
  });

  // Symbols that mean something in a link must not cut the subject short or add other fields.
  it('keeps symbols inside the subject', () => {
    const href = emailHref('Q&A: 100% sure? #1');
    expect(href.split('?')[1]).not.toMatch(/[&#]/);
    expect(new URLSearchParams(href.split('?')[1]).get('subject')).toBe('Q&A: 100% sure? #1');
  });

  // Email apps show a plus sign as typed, so spaces have to be written as %20.
  it('writes spaces in a form email apps understand', () => {
    expect(emailHref('My personal details')).toContain('subject=My%20personal%20details');
  });
});

describe('buildBookingMailto', () => {
  // The link goes to the booking inbox with subject and body URL-encoded.
  it('addresses the booking inbox with an encoded subject and body', () => {
    const url = buildBookingMailto(REQ);
    expect(url.startsWith(`mailto:${BOOKING_EMAIL}?`)).toBe(true);
    const params = new URLSearchParams(url.split('?')[1]);
    expect(params.get('subject')).toBe('Consultation request — Amina & Co');
    expect(params.get('body')).toBe(buildBookingBody(REQ));
  });
});

describe('isQuestionnaireComplete', () => {
  // A blank form has not answered the athlete questionnaire.
  it('is false for an empty form', () => {
    expect(isQuestionnaireComplete(emptyBookingRequest())).toBe(false);
  });

  // A form with every required answer filled is ready to book.
  it('is true when every required answer is filled', () => {
    expect(isQuestionnaireComplete(REQ)).toBe(true);
  });

  // Recent results and test scores are optional, so leaving them blank still completes it.
  it('does not require the optional answers', () => {
    expect(isQuestionnaireComplete({ ...REQ, recentResults: '', testScores: '' })).toBe(true);
  });

  // Contact details are not part of the questionnaire, so they do not affect completion.
  it('ignores the contact fields', () => {
    expect(isQuestionnaireComplete({ ...REQ, fullName: '', email: '', phone: '' })).toBe(true);
  });

  // An answer of only spaces counts as missing.
  it('treats whitespace-only answers as missing', () => {
    expect(isQuestionnaireComplete({ ...REQ, sport: '   ' })).toBe(false);
  });

  // Leaving any single required answer blank blocks booking.
  it('is false when any one required answer is blank', () => {
    for (const field of REQUIRED_QUESTIONNAIRE_FIELDS) {
      expect(isQuestionnaireComplete({ ...REQ, [field]: '' })).toBe(false);
    }
  });
});

describe('REQUIRED_QUESTIONNAIRE_FIELDS', () => {
  // The required list is every questionnaire answer except the two optional ones.
  it('lists the required athlete answers', () => {
    expect(REQUIRED_QUESTIONNAIRE_FIELDS).toEqual([
      'sport',
      'yearsPlaying',
      'currentLevel',
      'schoolYear',
      'graduationYear',
      'grades',
      'goal',
      'timeline',
      'mentorLength',
      'budget',
      'questions',
    ]);
  });
});

describe('bindBookingField', () => {
  // The bound props carry the field name and its current value from the form.
  it('reads the name and current value', () => {
    const props = bindBookingField(REQ, () => {}, 'sport');
    expect(props.name).toBe('sport');
    expect(props.value).toBe('Tennis');
  });

  // Typing into the field reports the change for that same field.
  it('routes changes to the bound field', () => {
    const calls: [string, string][] = [];
    const props = bindBookingField(REQ, (field, value) => calls.push([field, value]), 'grades');
    props.onChange('3.9 GPA');
    expect(calls).toEqual([['grades', '3.9 GPA']]);
  });

  // A blank field binds to an empty string, not undefined.
  it('binds an empty field to an empty string', () => {
    expect(bindBookingField(emptyBookingRequest(), () => {}, 'budget').value).toBe('');
  });
});
