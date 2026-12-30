// One editable record for facts that appear on several pages (Release 1, Jan 2027).
// Change a fee or a course fact here and every page that shows it changes together.
// Items marked "needs owner approval" stay as they are on the live site today until Raaj confirms them.

export const CONTACT = {
  email: 'gmatclap@gmail.com',
  phoneDisplay: '+91 63016 96274',
  phoneHref: 'tel:+916301696274',
  site: 'www.gmatclap.com',
  // WhatsApp chat with a prefilled first message (Raaj's change request, 29 Dec 2026).
  whatsapp: 'https://wa.me/916301696274?text=' + encodeURIComponent('May I know some more information about it?'),
  demoPath: '/enquiry',
  demoQuery: { service: 'demo' } as Record<string, string>,
  testPortal: 'https://prepclap.tcyonline.com/login', // student online test portal: keep working
};

export interface FeePackage { schools: 1 | 3 | 5 | 7; fee: number; label: string; }

// Application support packages. Same values on the admissions intro, ISB section, fee table and enquiry form.
// Needs owner approval before release: taxes, duration, revisions, included calls, interview coverage.
export const FEES: FeePackage[] = [
  { schools: 1, fee: 40000, label: 'Discuss one school' },
  { schools: 3, fee: 100000, label: 'Discuss three schools' },
  { schools: 5, fee: 150000, label: 'Discuss five schools' },
  { schools: 7, fee: 200000, label: 'Discuss seven schools' },
];
export const ISB_FEE = 40000; // one ISB PGP application (same as the one-school package)

/** Indian digit grouping: 150000 -> ₹1,50,000 */
export function rupees(n: number): string {
  return '₹' + n.toLocaleString('en-IN');
}

export interface Course {
  key: 'live' | 'tutoring' | 'testplus';
  name: string;
  audience: string;
  details: { label: string; value: string }[];
  cta: string;
}

// GMAT programmes. Test counts and hours are copied from the old /gmatofferings page; values not on that page say "Ask us".
// Needs owner approval: live hours, mock counts (130+ vs 300+ tests), validity, schedules in IST, repeat-batch terms.
export const COURSES: Course[] = [
  {
    key: 'live', name: 'Live classes', cta: 'Request a demo',
    audience: 'Learn with a group, practise all three sections and review the mistakes you make in mocks.',
    details: [
      { label: 'Format', value: 'Online live classes on Zoom' },
      { label: 'Live hours', value: '60 hours across Quant, Verbal and Data Insights, plus doubt sessions' },
      { label: 'Tests', value: 'Mock tests with detailed analysis' },
      { label: 'Support', value: 'Doubt clearing and one-to-one mentoring' },
      { label: 'Next batch', value: 'Ask about the next batch' },
    ],
  },
  {
    key: 'tutoring', name: 'One-to-one tutoring', cta: 'Discuss tutoring',
    audience: 'Plan individual sessions around your test date, current score and the topics you find difficult.',
    details: [
      { label: 'Format', value: 'Individual online sessions' },
      { label: 'Live hours', value: 'Planned around your test date' },
      { label: 'Tests', value: '300+ topic tests and 6 mock tests' },
      { label: 'Support', value: 'Customised schedule, one-to-one mentoring, study material and notes' },
      { label: 'Next batch', value: 'Start when you are ready' },
    ],
  },
  {
    key: 'testplus', name: 'TestPlus', cta: 'Ask about tests',
    audience: 'Use topic tests and full mocks to identify recurring mistakes and decide what to practise next.',
    details: [
      { label: 'Format', value: 'Online tests on the GMATclap test portal, with books and notes' },
      { label: 'Live hours', value: '10 hours of live classes' },
      { label: 'Tests', value: '130+ topic tests, AI-generated practice tests and 6 mock tests' },
      { label: 'Support', value: 'Ask us' },
      { label: 'Validity', value: 'Ask us' },
    ],
  },
];

// Values accepted in links like /enquiry/?service=admissions&schools=1. Anything else is ignored.
export const ENQUIRY_SERVICES = [
  { key: 'admissions', label: 'MBA admissions consulting' },
  { key: 'essay', label: 'Essay review' },
  { key: 'interview', label: 'Interview preparation' },
  { key: 'demo', label: 'GMAT class demo' },
  { key: 'general', label: 'Something else' },
] as const;

export const PROGRAMME_CHOICES = [
  { key: 'mba', label: 'MBA' },
  { key: 'isb-pgp', label: 'ISB PGP' },
  { key: 'isb-pgp-yl', label: 'ISB PGP YL (Young Leaders)' },
  { key: 'iim-one-year', label: 'One-year MBA in India (IIM and others)' },
  { key: 'deferred-mba', label: 'Deferred MBA' },
  { key: 'masters', label: 'Master’s (not sure which yet)' },
  { key: 'mim', label: 'Master in Management (MiM)' },
  { key: 'finance', label: 'Master’s in Finance' },
  { key: 'business-analytics', label: 'Master’s in Business Analytics' },
  { key: 'undecided', label: 'Undecided' },
] as const;

/** Makes a random id for one form submission; retries reuse it so the server saves one record. */
export function newRequestId(): string {
  try {
    if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  } catch {}
  return 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 12) + Math.random().toString(36).slice(2, 12);
}
