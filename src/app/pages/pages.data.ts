// Admissions pages from the master blueprint (v1.0, 30 Dec 2026): MBA and Master's guides and the
// specialist service pages. One shared template (page.component) with unique copy per page.
// Commercial terms (fees, revisions, number of mock interviews) are not stated here until Raaj approves them.

export interface PageLink { label: string; path?: string; href?: string; query?: Record<string, string>; fragment?: string; ghost?: boolean; }
export interface Card { title: string; text: string; link?: PageLink; }
export interface Block {
  heading?: string;
  id?: string;
  soft?: boolean;
  paras?: string[];
  cards?: Card[];
  steps?: Card[];          // numbered steps (title + text)
  points?: Card[];         // "Label: text" lines
  table?: { head: string[]; rows: string[][]; note?: string };
  faqs?: { q: string; a: string }[];
  schools?: { ids?: string[]; kind?: 'mba' | 'masters'; group?: string; label?: string };
  links?: PageLink[];
  pending?: string;        // shown only on staging, with the yellow "needs approval" label
}
export interface Page {
  key: string;
  path: string;
  title: string;
  description: string;
  crumb: string;
  h1: string;
  lead: string;
  hero: PageLink[];
  blocks: Block[];
  note?: string;           // small print at the end
}

const evaluate = (programme?: string): PageLink => ({ label: 'Get a free profile evaluation', path: '/free-profile-evaluation', query: programme ? { programme } : undefined });

export const PAGES: Page[] = [
  {
    key: 'mba', path: 'admission/mba', crumb: 'Explore MBA',
    title: 'Explore MBA Programmes: Formats, Fit and Deadlines | GMATclap',
    description: 'Find the MBA that fits your next career move: full-time, one-year MBA in India and deferred MBA, with school groups and official application calendars.',
    h1: 'Find the MBA that fits your next career move',
    lead: 'An MBA can support a career pivot, leadership progression or international mobility. The right choice depends on your experience, goals, financial constraints, geography and recruiting market, not just a ranking.',
    hero: [evaluate('mba'), { label: 'Browse MBA schools', path: '/universities', query: { type: 'mba' }, ghost: true }],
    blocks: [
      { cards: [
        { title: 'Full-time MBA', text: 'Typically suited to applicants with professional experience seeking career progression or a pivot. Compare one- and two-year formats.', link: { label: 'Browse full-time MBA schools', path: '/universities', query: { type: 'mba' } } },
        { title: 'One-year MBA in India', text: 'Evaluate programme-specific work experience, entrance tests, eligibility, curriculum and career outcomes.', link: { label: 'IIM one-year MBA support', path: '/admission/iim' } },
        { title: 'Deferred MBA', text: 'Explore programmes accepting eligible final-year students or recent graduates for future matriculation.', link: { label: 'About deferred MBA', path: '/admission/deferred-mba' } },
        { title: 'MBA fit and financing', text: 'Consider career outcomes, total cost, scholarship options and foregone income. Do not assume that an MBA guarantees employment.' },
      ] },
      { heading: 'Explore schools by group', soft: true,
        paras: ['Browse M7, S15, E10, A5, India and other global programmes. M7 is an established grouping; S15, E10 and A5 are GMATclap groupings for browsing, not rankings or guarantees of admission.'],
        links: [
          { label: 'M7', path: '/universities', query: { group: 'M7' }, ghost: true },
          { label: 'S15', path: '/universities', query: { group: 'S15' }, ghost: true },
          { label: 'E10', path: '/universities', query: { group: 'E10' }, ghost: true },
          { label: 'A5', path: '/universities', query: { group: 'A5' }, ghost: true },
          { label: 'India', path: '/universities', query: { group: 'India' }, ghost: true },
          { label: 'Application deadlines', path: '/admission/deadlines', query: { type: 'mba' } },
        ] },
      { heading: 'MBA or Master’s?', id: 'mba-vs-masters',
        table: { head: ['', 'MBA', 'Master in Management'], rows: [
          ['When applicants start', 'Usually after several years of work', 'During or soon after a first degree'],
          ['Experience required', 'Several years of full-time work at most schools', 'Little or none; some schools set a limit'],
          ['Course focus', 'General management, leadership and learning from classmates’ experience', 'Business foundations and analytical skills'],
          ['Total cost', 'Higher, plus the salary you give up while studying', 'Usually lower; check each school'],
          ['Graduate roles', 'Mid-level and leadership roles, often after a career change', 'Entry-level analyst, associate and graduate-scheme roles'],
        ], note: 'Some schools are exceptions, so check each school’s own rules.' },
        links: [{ label: 'Explore Master’s', path: '/admission/masters', ghost: true }] },
      { heading: 'Not sure which schools fit your profile?', soft: true, links: [evaluate('mba')] },
    ],
  },
  {
    key: 'masters', path: 'admission/masters', crumb: 'Explore Master’s',
    title: 'Explore Master’s in Management, Finance and Analytics | GMATclap',
    description: 'Choose a Master’s that builds the career you want: MiM, finance, business analytics, marketing and more, with official admissions links and application support.',
    h1: 'Choose a Master’s that builds the career you want',
    lead: 'A specialised Master’s may be a strong option for recent graduates or professionals seeking a focused transition. Compare academic requirements, work experience, curriculum, recruiting markets and total cost before applying.',
    hero: [evaluate('masters'), { label: 'Master’s deadlines', path: '/admission/deadlines', query: { type: 'masters' }, ghost: true }],
    blocks: [
      { heading: 'Browse by specialisation',
        table: { head: ['Specialisation', 'What to explore', 'Starter programme examples'], rows: [
          ['MiM / Management', 'Early-career general management', 'LBS MiM; HEC Paris MiM; ESSEC MiM; ESCP MiM; INSEAD MiM'],
          ['Finance / MFin', 'Valuation, markets, corporate finance', 'LBS MFA; HEC International Finance; MIT MFin; Católica Lisbon MSc Finance'],
          ['Business Analytics', 'Data, decision science and strategy', 'MIT MBAn; Imperial MSc Business Analytics; NUS MSc Business Analytics'],
          ['Marketing', 'Consumer insights, brand, digital', 'HEC MSc Marketing; Imperial MSc Strategic Marketing; Warwick MSc Marketing & Strategy'],
          ['International Business', 'Cross-border strategy and operations', 'HEC / CEMS pathways; ESCP; other verified international business programmes'],
          ['Economics', 'Applied economics and policy', 'LSE MSc Economics; Bocconi economics programmes'],
          ['Supply chain / operations', 'Logistics and process strategy', 'MIT SCM; Cranfield logistics and supply chain; verified programme options'],
        ], note: 'Examples to research, not a statement of eligibility or intake availability. Each school’s official page is the final word on degree title, prerequisites and dates.' } },
      { heading: 'Official admissions pages', soft: true, schools: { kind: 'masters' } },
      { heading: 'Master’s application support', id: 'support',
        paras: ['Turn academic interests into a focused application strategy. We assess prerequisites, specialisation, career objectives and target countries, and help you develop a shortlist, personal statement, résumé and relevant interview preparation.'],
        links: [{ label: 'Evaluate your Master’s profile', path: '/free-profile-evaluation', query: { programme: 'masters' } }, { label: 'MBA or Master’s?', path: '/admission/mba', fragment: 'mba-vs-masters', ghost: true }] },
    ],
  },
  {
    key: 'isb', path: 'admission/isb', crumb: 'ISB applications',
    title: 'ISB PGP and PGP YL Application Support | GMATclap',
    description: 'Make your ISB application reflect your true potential: programme fit, leadership stories, essays, résumé, references and interview preparation for the PGP and PGP YL.',
    h1: 'Make your ISB application reflect your true potential',
    lead: 'Applying to ISB means presenting more than a test score. Whether you are exploring the PGP or the PGP YL, we help you understand the relevant programme requirements, identify meaningful leadership and impact stories, and communicate why the programme makes sense for your next step.',
    hero: [{ label: 'Discuss your ISB application', path: '/enquiry', query: { service: 'admissions', programme: 'isb-pgp' } }, { label: 'Applying to PGP YL?', path: '/enquiry', query: { service: 'admissions', programme: 'isb-pgp-yl' }, ghost: true }],
    blocks: [
      { points: [
        { title: 'Who it suits', text: 'Professionals and early-career candidates, depending on the programme and official eligibility.' },
        { title: 'What we help with', text: 'Profile and programme fit, career goals, application strategy, essay feedback, résumé, references and interview preparation, with distinct application prompts and calendars for PGP and PGP YL.' },
      ] },
      { heading: 'Official application calendars', soft: true, schools: { ids: ['indian-school-of-business', 'isb-pgp-yl'] } },
      { heading: 'Questions', faqs: [{ q: 'Do you write my essays?', a: 'No. You write your essays and your recommenders write their letters. We help you choose examples and give feedback on your drafts.' }] },
    ],
  },
  {
    key: 'iim', path: 'admission/iim', crumb: 'IIM one-year MBA',
    title: 'IIM One-Year MBA Applications for Experienced Professionals | GMATclap',
    description: 'Application support for IIM Ahmedabad PGPX, IIM Bangalore EPGP, IIM Calcutta MBAEx, IIM Lucknow IPMX and other one-year programmes for experienced professionals.',
    h1: 'Move from experience to impact with the right management programme',
    lead: 'For experienced professionals, a full-time management degree can be an important career decision. We guide you through programme selection and the application process while helping you assess opportunity cost, career direction and the evidence your application needs.',
    hero: [{ label: 'Discuss your IIM application', path: '/enquiry', query: { service: 'admissions', programme: 'iim-one-year' } }, { label: 'India deadlines', path: '/admission/deadlines', query: { type: 'india' }, ghost: true }],
    blocks: [
      { points: [
        { title: 'Compare programmes', text: 'IIM Ahmedabad PGPX, IIM Bangalore EPGP, IIM Calcutta MBAEx, IIM Lucknow IPMX, IIM Kozhikode PGP-BL, IIM Indore EPGP and IIM Mumbai MBA-PGPEx each have their own rules.' },
        { title: 'Build your narrative', text: 'A coherent career story around progression, achievements, leadership potential and future goals. We review essays, résumé and interview answers in your own voice.' },
        { title: 'Check each programme', text: 'Work experience, score policies, degree title and duration are not identical across institutions. Check programme-specific eligibility on the official page.' },
      ] },
      { heading: 'Official programme pages', soft: true, schools: { group: 'India', ids: ['iim-ahmedabad-pgpx', 'iim-bangalore-epgp', 'iim-calcutta-mbaex', 'iim-lucknow-ipmx', 'iim-kozhikode-pgpbl', 'iim-indore-epgp', 'iim-mumbai-pgpex', 'xlri-pgdm-gm', 'spjimr-pgpm'] } },
      { heading: 'Questions', faqs: [{ q: 'Is every one-year programme the same?', a: 'No. Work experience, test policy, degree title and duration differ between institutions, so we look at each programme separately.' }] },
    ],
  },
  {
    key: 'deferred', path: 'admission/deferred-mba', crumb: 'Deferred MBA',
    title: 'Deferred MBA Applications for Students and Recent Graduates | GMATclap',
    description: 'Plan for your MBA before your career begins: deferred MBA eligibility, story bank, career exploration, essay feedback and interview preparation.',
    h1: 'Plan for your MBA before your career begins',
    lead: 'For eligible students and recent graduates, deferred admission can create an opportunity to secure a future MBA place while building professional experience. We help you explore eligible programmes, clarify your motivations and prepare an application grounded in what you have already accomplished.',
    hero: [{ label: 'Explore deferred MBA options', path: '/free-profile-evaluation', query: { programme: 'deferred-mba' } }],
    blocks: [
      { points: [
        { title: 'Support', text: 'Programme-specific eligibility and deadline research, an activity and leadership story bank, career exploration, essay feedback and interview preparation.' },
        { title: 'Good to know', text: 'Deferred admission does not mean immediate matriculation or guaranteed employment.' },
      ] },
      { heading: 'Questions', soft: true, faqs: [{ q: 'Who can apply for a deferred MBA?', a: 'Usually final-year students or recent graduates, but each school sets its own rules. We check the eligibility on each programme’s official page with you.' }] },
    ],
  },
  {
    key: 'essay', path: 'admission/essay-review', crumb: 'Essay and résumé review',
    title: 'MBA Essay and Résumé Review | GMATclap',
    description: 'Candid feedback on structure, relevance, evidence and alignment with your goals. Bring your draft and the school’s exact prompt; the final submission remains yours.',
    h1: 'Tell a clearer, more compelling story, in your own voice',
    lead: 'Bring your draft and the school’s exact prompt. We give candid feedback on structure, relevance, evidence and alignment with your goals. The final submission remains yours.',
    hero: [{ label: 'Get application feedback', path: '/enquiry', query: { service: 'essay' } }, { label: 'See a sample review', path: '/admission/mock-application', ghost: true }],
    blocks: [
      { points: [
        { title: 'Deliverables', text: 'Annotated feedback, priority areas for revision, suggestions to strengthen evidence and consistency, and a résumé review as agreed.' },
      ], pending: 'Number of revision rounds and turnaround to confirm with Raaj before release.' },
      { heading: 'Questions', soft: true, faqs: [{ q: 'Do you write my essays?', a: 'No. You remain the author. We give feedback on your drafts and never invent accomplishments.' }] },
    ],
  },
  {
    key: 'interview', path: 'admission/interview-prep', crumb: 'Interview preparation',
    title: 'MBA Interview Preparation and Mock Interviews | GMATclap',
    description: 'Practise your story, career goals, school fit and behavioural answers in a realistic mock interview, with actionable feedback.',
    h1: 'Walk into your admissions interview with clarity and confidence',
    lead: 'Practise articulating your motivations, experiences, leadership, school fit and career plans. We simulate a realistic discussion and give actionable feedback on content, communication and follow-up questions.',
    hero: [{ label: 'Prepare for your interview', path: '/enquiry', query: { service: 'interview' } }],
    blocks: [
      { points: [
        { title: 'Deliverables', text: 'An interview preparation plan, targeted mock interview(s) and a debrief as agreed. We use school-specific guidance where verified, not memorised scripts.' },
      ], pending: 'Number of mock interviews included to confirm with Raaj before release.' },
      { heading: 'Questions', soft: true, faqs: [{ q: 'Will you give me answers to memorise?', a: 'No. Memorised scripts tend to sound rehearsed. We help you structure your own examples and practise follow-up questions.' }] },
    ],
  },
  {
    key: 'mock', path: 'admission/mock-application', crumb: 'Mock application',
    title: 'Sample MBA Application Review: How a Strong Application Takes Shape | GMATclap',
    description: 'A fictional example of how a candidate moves from raw experience to a coherent application narrative: goals, story bank, feedback and final review.',
    h1: 'See how a strong application takes shape',
    lead: 'Explore a fictional example of how a candidate moves from raw experience to a coherent application narrative. Your own application will reflect your achievements and your voice.',
    hero: [{ label: 'Discuss your application', path: '/enquiry', query: { service: 'admissions' } }, evaluate()],
    blocks: [
      { heading: 'Fictional candidate: software implementation to product management', id: 'sample', soft: true,
        paras: ['A professional has delivered implementation projects and wants to move towards product strategy. The first draft says “I led a project and improved performance.” The review asks:'],
        points: [
          { title: 'Ownership', text: 'What problem did you take ownership of?' },
          { title: 'Influence', text: 'How did you influence people without formal authority?' },
          { title: 'Decision', text: 'What decision did you make?' },
          { title: 'Result', text: 'How was the result measured?' },
          { title: 'Readiness', text: 'Which example establishes readiness for the target role?' },
        ] },
      { heading: 'How the work is done', steps: [
        { title: 'Goals and school fit', text: 'Research realistic roles and employers; articulate why the degree, why now and why this programme.' },
        { title: 'Story bank', text: 'Identify specific leadership, collaboration, conflict, failure and impact examples with verifiable detail.' },
        { title: 'Revision and feedback', text: 'The applicant drafts; the consultant gives feedback on structure, precision and authenticity. No invented accomplishments.' },
        { title: 'Final review', text: 'Check consistency, prompt adherence, word counts and practical interview preparation.' },
      ] },
    ],
    note: 'This candidate is fictional. We never share real applicants’ applications.',
  },
];
