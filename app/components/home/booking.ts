export const BOOKING_EMAIL = 'bendahhou.zainab@gmail.com';

/** Opens the visitor's email app, addressed to the booking inbox with this subject. */
export function emailHref(subject: string): string {
  return `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(subject)}`;
}

export interface BookingRequest {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  state: string;
  level: string;
  mentoring: string;
  // Pre-meeting questionnaire
  sport: string;
  yearsPlaying: string;
  currentLevel: string;
  recentResults: string;
  schoolYear: string;
  graduationYear: string;
  grades: string;
  testScores: string;
  goal: string;
  timeline: string;
  mentorLength: string;
  budget: string;
  questions: string;
}

/** Updates one field of the booking form. */
export type BookingFieldSetter = (field: keyof BookingRequest, value: string) => void;

/** A booking form with every field blank. Returns a fresh object each call. */
export function emptyBookingRequest(): BookingRequest {
  return {
    fullName: '',
    email: '',
    phone: '',
    country: '',
    state: '',
    level: '',
    mentoring: '',
    sport: '',
    yearsPlaying: '',
    currentLevel: '',
    recentResults: '',
    schoolYear: '',
    graduationYear: '',
    grades: '',
    testScores: '',
    goal: '',
    timeline: '',
    mentorLength: '',
    budget: '',
    questions: '',
  };
}

export const LEVEL_OPTIONS = ['High school', 'College'];
export const MENTORING_OPTIONS = ['Yes', 'No'];
export const GOAL_OPTIONS =['College scholarship', 'Pro tennis academy', 'Not sure yet'];
export const MENTOR_LENGTH_OPTIONS = [
  'Until I reach my goal',
  'Through my goal and beyond',
  'Not sure yet',
];
export const BUDGET_OPTIONS = ['Under $10k', '$10k–$30k', 'Over $30k', 'Not sure'];
export const QUESTIONS_MAX_LENGTH = 500;

/** The athlete questionnaire answers that must be filled before booking. */
export const REQUIRED_QUESTIONNAIRE_FIELDS: (keyof BookingRequest)[] = [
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
];

/** True once every required athlete questionnaire answer is filled in. */
export function isQuestionnaireComplete(req: BookingRequest): boolean {
  return REQUIRED_QUESTIONNAIRE_FIELDS.every((field) => req[field].trim() !== '');
}

/** The name/value/onChange props that wire one form field to the booking state. */
export function bindBookingField(form: BookingRequest, onField: BookingFieldSetter, field: keyof BookingRequest) {
  return {
    name: field,
    value: form[field],
    onChange: (value: string) => onField(field, value),
  };
}

/** Trims an optional answer; a blank one reads as "Not provided". */
export function orNotProvided(value: string): string {
  return value.trim() || 'Not provided';
}

export function buildBookingBody(req: BookingRequest): string {
  return [
    'Hello BNDH Consulting,',
    '',
    "I'd like to book a consultation. Here are my details:",
    '',
    `Full name: ${req.fullName}`,
    `Email: ${req.email}`,
    `Phone number: ${req.phone}`,
    `Country: ${req.country}`,
    `State: ${orNotProvided(req.state)}`,
    `Going to: ${req.level}`,
    `Currently has a mentor: ${req.mentoring}`,
    'Meeting: Video call',
    '',
    '--- About the athlete ---',
    '',
    'Sport and level',
    `Main sport: ${req.sport}`,
    `Years playing: ${req.yearsPlaying}`,
    `Current level / ranking: ${req.currentLevel}`,
    `Recent results: ${orNotProvided(req.recentResults)}`,
    '',
    'School and grades',
    `School year: ${req.schoolYear}`,
    `Graduation year: ${req.graduationYear}`,
    `Grades (GPA / average): ${req.grades}`,
    `Test scores (TOEFL / SAT): ${orNotProvided(req.testScores)}`,
    '',
    'Goals',
    `Goal: ${req.goal}`,
    `Target start: ${req.timeline}`,
    `Time with a mentor: ${req.mentorLength}`,
    `Yearly budget: ${req.budget}`,
    '',
    'What I most want to ask',
    req.questions.trim(),
    '',
    'Thank you!',
  ].join('\n');
}

/** The email subject, the same however the request is sent. */
export function bookingSubject(req: BookingRequest): string {
  return `Consultation request — ${req.fullName}`;
}

export function buildBookingMailto(req: BookingRequest): string {
  return `${emailHref(bookingSubject(req))}&body=${encodeURIComponent(buildBookingBody(req))}`;
}
