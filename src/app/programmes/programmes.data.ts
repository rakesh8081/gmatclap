// Degree guides (MBA and Masters addendum, Release 1). One template renders every page, so the content
// team can add a guide by adding a record here. Keep figures (fees, salaries, class sizes) out unless each
// one has its source, unit and year; the school directory carries the dates.
// Status 'review': shown on staging with a "Needs approval" label; set to 'published' once GMATclap has read it.

export interface QA { q: string; a: string; }

export interface Programme {
  path: string;               // route without leading slash
  key: 'mba' | 'mba-full-time' | 'masters' | 'mim' | 'finance' | 'business-analytics';
  evaluationKey: 'mba' | 'mim' | 'finance' | 'business-analytics' | 'undecided';
  directoryKey: string;       // ?programme= value for /universities
  name: string;               // full degree name, used as the page heading
  title: string;              // browser title
  description: string;        // meta description
  intro: string;
  compareLabel: string;
  suits: string[];
  otherRoute: string;
  entry: { label: string; text: string }[];
  cost: string[];
  careers: string[];
  application: string[];
  faqs: QA[];
  related?: { label: string; path: string; fragment?: string }[];
  updated: string;            // review date shown at the end of the page
}

const UPDATED = '29 Dec 2026';

const COST_COMMON = [
  'Tuition, required fees and living costs are separate figures, and schools quote them for different periods (a year, the whole programme) and in their own currency.',
  'Scholarships differ by school: some consider every admitted applicant, others need a separate application by a set date.',
  'We add figures to school profiles only with their source, currency, period and year, so you can compare like with like.',
];

const APPLICATION_COMMON = [
  'Most schools ask for transcripts, a résumé, test scores (or a waiver where the school allows one), essays or short answers, recommendations and an interview for shortlisted applicants.',
  'You write your essays and your referees write their recommendations. We help you choose examples and review your drafts.',
];

export const PROGRAMMES: Programme[] = [
  {
    path: 'mba', key: 'mba', evaluationKey: 'mba', directoryKey: '', name: 'MBA (Master of Business Administration)',
    title: 'MBA Programmes: Full-time, One-year and Executive | GMATclap',
    description: 'Compare MBA formats, see what schools look for and check the next official deadlines. Free profile evaluation with Raaj Tomar.',
    intro: 'An MBA is a general management degree for people who already have work experience. Schools offer it in several formats, and the right one depends on how much time you can spend away from work and what you want to do next.',
    compareLabel: 'Compare MBA schools',
    suits: [
      'Changing industry or function, where an internship and a full-time programme give you a way in.',
      'Moving into general management after several years in a specialist role.',
      'Building a network in a new country or region.',
    ],
    otherRoute: 'If you graduated recently and have little full-time experience, a master’s in management may fit better than an MBA. See MBA or MiM below.',
    entry: [
      { label: 'Academics', text: 'A bachelor’s degree. Schools look at grades together with the difficulty of your course.' },
      { label: 'Work experience', text: 'Full-time MBAs usually admit people with several years of work; executive MBAs expect more. Deferred-entry routes let final-year students apply early.' },
      { label: 'Tests', text: 'GMAT or GRE for most schools; some accept the Executive Assessment or offer waivers. Check each school.' },
      { label: 'English', text: 'Schools outside India may ask for TOEFL, IELTS or similar unless your degree was taught in English. Rules differ by school.' },
    ],
    cost: COST_COMMON,
    careers: [
      'Common paths are consulting, finance, technology, product and general management. Schools publish employment reports for each graduating class.',
      'When we quote an employment figure we name the class, the survey coverage and the salary measure (median or mean).',
    ],
    application: APPLICATION_COMMON,
    faqs: [
      { q: 'One-year or two-year MBA?', a: 'One-year programmes cost less time away from work. Two-year programmes include a summer internship, which matters most if you are changing careers.' },
      { q: 'How many schools should I apply to?', a: 'Enough to cover a range of fit and selectivity. We suggest a preliminary list in the free evaluation.' },
      { q: 'Is a deferred MBA the same as a full-time MBA?', a: 'Deferred entry describes when you apply: during or just after college, with a place held while you work for a few years. You then join the full-time programme.' },
    ],
    related: [{ label: 'Full-time MBA', path: '/mba/full-time' }, { label: 'Master’s programmes', path: '/masters' }],
    updated: UPDATED,
  },
  {
    path: 'mba/full-time', key: 'mba-full-time', evaluationKey: 'mba', directoryKey: 'mba', name: 'Full-time MBA',
    title: 'Full-time MBA: One-year and Two-year Programmes | GMATclap',
    description: 'Compare career change, time away from work, internships and cost across full-time MBA programmes, with official deadlines.',
    intro: 'A full-time MBA means leaving work to study. Two-year programmes include a summer internship; one-year programmes return you to work sooner.',
    compareLabel: 'Compare full-time MBA schools',
    suits: [
      'Career changers who want an internship to try a new role.',
      'People ready to spend one or two years away from work and income.',
      'Applicants who want to work in the country where they study.',
    ],
    otherRoute: 'If you want to keep working, look at executive or part-time formats instead. If you have little full-time work, compare a master’s in management.',
    entry: [
      { label: 'Academics', text: 'A bachelor’s degree; strong quantitative evidence helps for analytical coursework.' },
      { label: 'Work experience', text: 'Most admitted applicants have several years of full-time work. One-year programmes often expect a little more.' },
      { label: 'Tests', text: 'GMAT or GRE for most schools, with waivers at some. Check each school’s current rules.' },
      { label: 'English', text: 'May be required outside India. Check the school.' },
    ],
    cost: [...COST_COMMON, 'Count the salary you give up while you study, as well as tuition and living costs.'],
    careers: [
      'Two-year programmes give you a summer internship, which is the usual route into consulting, banking and product roles.',
      'One-year programmes suit people moving up in the same field, or changing with a clear plan and network.',
    ],
    application: APPLICATION_COMMON,
    faqs: [
      { q: 'Can I apply to one-year and two-year programmes together?', a: 'Yes, but your goals and story should make sense for both formats.' },
      { q: 'Which round should I apply in?', a: 'Earlier rounds usually leave more places and scholarship funds. Apply when your application is ready rather than rushing an early round.' },
      { q: 'Does ISB’s PGP count as a one-year MBA?', a: 'ISB’s PGP is a one-year full-time programme for people with work experience. It appears in the school directory as ISB PGP.' },
    ],
    related: [{ label: 'MBA overview', path: '/mba' }, { label: 'ISB PGP support', path: '/admission', fragment: 'isb' }],
    updated: UPDATED,
  },
  {
    path: 'masters', key: 'masters', evaluationKey: 'undecided', directoryKey: 'mim', name: 'Master’s programmes in management, finance and analytics',
    title: 'Master’s in Management, Finance and Business Analytics | GMATclap',
    description: 'Compare MiM, master’s in finance and business analytics: coursework, entry requirements and graduate roles. Free profile evaluation.',
    intro: 'Business master’s degrees are usually for people early in their careers. Each one leads towards different work: management, finance or data.',
    compareLabel: 'Compare master’s programmes',
    suits: [
      'Final-year students and recent graduates with little full-time work.',
      'People who know the field they want to enter and want specialist training.',
      'Applicants who want to start a career abroad after graduating.',
    ],
    otherRoute: 'If you already have several years of work and want to change direction, compare an MBA. See MBA or MiM.',
    entry: [
      { label: 'Academics', text: 'A bachelor’s degree, often with some maths or statistics. Specialist degrees may ask for specific subjects.' },
      { label: 'Work experience', text: 'Often none required. Some schools limit how much work experience applicants may have.' },
      { label: 'Tests', text: 'GMAT or GRE at many schools; some waive tests or accept others.' },
      { label: 'English', text: 'May be required outside India. Check the school.' },
    ],
    cost: COST_COMMON,
    careers: ['Graduates usually join as analysts, associates or in rotational programmes. We add employment figures only with the school’s report, class and year.'],
    application: APPLICATION_COMMON,
    faqs: [
      { q: 'Which master’s should I choose?', a: 'Start from the work you want to do after graduating. Management keeps options broad; finance and analytics are more specialised.' },
      { q: 'Can I do an MBA later?', a: 'Yes. Many people do a master’s early and an MBA after several years of work, though some schools ask how the two fit together.' },
      { q: 'Do you charge MBA package fees for master’s applications?', a: 'No. Ask us about master’s application support and we will tell you what applies.' },
    ],
    related: [{ label: 'Master in Management', path: '/masters/mim' }, { label: 'Finance', path: '/masters/finance' }, { label: 'Business Analytics', path: '/masters/business-analytics' }],
    updated: UPDATED,
  },
  {
    path: 'masters/mim', key: 'mim', evaluationKey: 'mim', directoryKey: 'mim', name: 'Master in Management (MiM)',
    title: 'Master in Management (MiM): Eligibility and Schools | GMATclap',
    description: 'Considering a business degree early in your career? Compare MiM programmes, eligibility and how schools count internships and work.',
    intro: 'Considering a business degree early in your career? Compare how schools count internships and full-time work before deciding where to apply.',
    compareLabel: 'Compare MiM programmes',
    suits: [
      'I want to explore business roles before choosing a specialism.',
      'Final-year students and graduates with up to a couple of years of work.',
      'Applicants aiming for consulting, general management or rotational graduate schemes.',
    ],
    otherRoute: 'If you have several years of full-time work, an MBA may value that experience more. See MBA or MiM.',
    entry: [
      { label: 'Academics', text: 'A bachelor’s degree in any subject at most schools.' },
      { label: 'Work experience', text: 'Many MiMs are for early-career applicants and some set a limit on full-time work. Schools differ in how they count internships.' },
      { label: 'Tests', text: 'GMAT or GRE at many schools; some offer their own test or waivers.' },
      { label: 'English', text: 'TOEFL, IELTS or similar may be required. Check each school.' },
    ],
    cost: COST_COMMON,
    careers: ['Graduates often join consulting firms, corporate graduate programmes and analyst roles. We add figures only with the school’s report, class and year.'],
    application: APPLICATION_COMMON,
    faqs: [
      { q: 'Does an internship count as work experience?', a: 'It depends on the school. Some count only full-time work; others look at internships too. Check the school’s eligibility page.' },
      { q: 'Is a MiM the same as an MBA?', a: 'No. A MiM is usually for people at the start of their careers, while an MBA expects several years of work.' },
      { q: 'When should I apply?', a: 'Many MiMs admit in rounds through the year before entry. Earlier rounds can mean more places and scholarship options.' },
    ],
    related: [{ label: 'Masters overview', path: '/masters' }, { label: 'MBA or MiM?', path: '/mba', fragment: 'mba-vs-mim' }],
    updated: UPDATED,
  },
  {
    path: 'masters/finance', key: 'finance', evaluationKey: 'finance', directoryKey: 'finance', name: 'Master’s in Finance',
    title: 'Master’s in Finance: Prerequisites and Careers | GMATclap',
    description: 'I want to work in finance. Compare finance specialisations, quantitative prerequisites and reported graduate roles.',
    intro: 'I want to work in finance. A master’s in finance trains you in valuation, markets and corporate finance, usually with a strong quantitative core.',
    compareLabel: 'Compare finance programmes',
    suits: [
      'Students and graduates aiming for banking, asset management, corporate finance or risk.',
      'People comfortable with maths and statistics who want a specialist degree.',
    ],
    otherRoute: 'If you are unsure finance is the field for you, a MiM keeps your options broader.',
    entry: [
      { label: 'Academics', text: 'A bachelor’s degree with evidence of quantitative ability; some programmes expect maths, statistics or economics courses.' },
      { label: 'Work experience', text: 'Often not required for pre-experience programmes; post-experience programmes expect some.' },
      { label: 'Tests', text: 'GMAT or GRE is common. Quantitative scores carry weight.' },
      { label: 'English', text: 'May be required outside India.' },
    ],
    cost: COST_COMMON,
    careers: ['Roles include analyst positions in banking, asset management, corporate finance and risk. We add employment figures only with the school’s report, class and year.'],
    application: APPLICATION_COMMON,
    faqs: [
      { q: 'Do I need a finance degree?', a: 'Not always, but you will need to show quantitative ability through your grades, test scores or courses.' },
      { q: 'What is the difference between pre-experience and post-experience programmes?', a: 'Pre-experience programmes admit recent graduates; post-experience programmes expect some work in the field.' },
      { q: 'Should I take the CFA as well?', a: 'Some programmes align their teaching with the CFA curriculum. Check each programme rather than assuming.' },
    ],
    related: [{ label: 'Masters overview', path: '/masters' }],
    updated: UPDATED,
  },
  {
    path: 'masters/business-analytics', key: 'business-analytics', evaluationKey: 'business-analytics', directoryKey: 'business-analytics', name: 'Master’s in Business Analytics',
    title: 'Master’s in Business Analytics: Requirements and Roles | GMATclap',
    description: 'I want to work with data. Compare coding and statistics requirements, applied projects and graduate roles in business analytics.',
    intro: 'I want to work with data. A master’s in business analytics teaches statistics, programming and how to use data in business decisions, often through projects with companies.',
    compareLabel: 'Compare analytics programmes',
    suits: [
      'Graduates who enjoy statistics and programming and want to apply them to business.',
      'People in technical roles who want to move closer to business decisions.',
    ],
    otherRoute: 'If you want to manage teams and strategy rather than analysis, compare a MiM or, with work experience, an MBA.',
    entry: [
      { label: 'Academics', text: 'A bachelor’s degree with maths or statistics; some programmes expect programming experience.' },
      { label: 'Work experience', text: 'Varies by programme; many admit recent graduates.' },
      { label: 'Tests', text: 'GMAT or GRE is common, with waivers at some schools.' },
      { label: 'English', text: 'May be required outside India.' },
    ],
    cost: COST_COMMON,
    careers: ['Graduates often join as data analysts, business analysts and analytics consultants. We add employment figures only with the school’s report, class and year.'],
    application: APPLICATION_COMMON,
    faqs: [
      { q: 'Do I need to know how to code?', a: 'Many programmes expect some Python, R or SQL, or a pre-course. Check each programme’s prerequisites.' },
      { q: 'Is this the same as data science?', a: 'Business analytics focuses more on business use of data; data science programmes often go deeper into computer science.' },
      { q: 'Are applied projects included?', a: 'Many programmes include a project with a company. Ask how projects are assigned.' },
    ],
    related: [{ label: 'Masters overview', path: '/masters' }],
    updated: UPDATED,
  },
];

// MBA or MiM? (shown at /mba#mba-vs-mim)
export const MBA_VS_MIM = [
  { label: 'When applicants start', mba: 'Usually after several years of work', mim: 'During or soon after a first degree' },
  { label: 'Experience required', mba: 'Several years of full-time work at most schools', mim: 'Little or none; some schools set a limit' },
  { label: 'Course focus', mba: 'General management, leadership and learning from classmates’ experience', mim: 'Business foundations and analytical skills' },
  { label: 'Internships', mba: 'Summer internship in two-year programmes', mim: 'Varies; some include internships or company projects' },
  { label: 'Total cost', mba: 'Higher, plus the salary you give up while studying', mim: 'Usually lower; check each school' },
  { label: 'Graduate roles', mba: 'Mid-level and leadership roles, often after a career change', mim: 'Entry-level analyst, associate and graduate-scheme roles' },
];

export const MBA_FORMATS = [
  { format: 'Full-time, two-year', suits: 'Career changers who want an internship', time: 'Two years away from work' },
  { format: 'Full-time, one-year', suits: 'Faster return to work, often with a clear plan', time: 'About a year away from work' },
  { format: 'Deferred entry', suits: 'Final-year students who apply early and join after working', time: 'Apply now, start later' },
  { format: 'Executive', suits: 'Experienced professionals who keep working', time: 'Weekends or modules alongside your job' },
];
