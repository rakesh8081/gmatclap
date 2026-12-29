// GMATclap student results. Source: GMATclap_2026.pdf, "Some of Our Star Performers".
// To add a result: add an entry below, put a square photo (about 360x360 jpg) in
// src/assets/images/results/ and set `photo` to its file name. Leave `photo` out to show initials.

// Release 1: each result is one record with a publication status. Only 'published' records appear,
// on the homepage, admissions page and /results together. Set a record back to 'draft' (or delete it)
// to withdraw it everywhere at the next deploy. Private details (verification references, written
// permission, approved scope and date) are kept by GMATclap offline, never in this file.
export type ResultStatus = 'draft' | 'verified' | 'approved' | 'published';

export interface StudentResult {
  status: ResultStatus;
  service?: 'GMAT coaching' | 'Admissions consulting' | 'GMAT coaching and admissions consulting';
  exam?: string;         // e.g. 'GMAT Focus Edition' once confirmed
  year?: number;         // year of the score or admit, once confirmed
  quote?: string;        // one line from the student, with their written permission
  logo?: string;         // school logo file in assets/images/schools/, only where the school permits it
  name: string;
  score?: number;        // GMAT score; leave out when the result is an admit only
  background?: string;   // education / work experience
  school?: string;       // admit
  photo?: string;        // file name in assets/images/results/
}

export const RESULTS_YEAR = 2026;

// The entries below were already on the live site (from GMATclap_2026.pdf). Owner to confirm, for each:
// written permission, service received, exam edition and year. Admits are shown as the student's admit only;
// the site does not claim consulting for an admit unless 'service' says so.
export const RESULTS: StudentResult[] = [
  { status: 'published', name: 'Abhishlok', score: 750, background: 'B.Tech, 6 years in IT', photo: 'abhishlok.jpg' },
  { status: 'published', name: 'Shreeya Singh', score: 735, background: 'IIT Bombay, 3 years experience', school: 'Harvard Business School', photo: 'shreeya-singh.jpg' },
  { status: 'published', name: 'Rahul Nawani', score: 715, background: 'IIIT Gwalior, 17 years experience', school: 'NTU Singapore', photo: 'rahul-nawani.jpg' },
  { status: 'published', name: 'Chano Casal', score: 710, background: 'B.A.S.C. (Switzerland), 6 years experience', school: 'HEC Paris', photo: 'chano-casal.jpg' },
  { status: 'published', name: 'Sweta', score: 700, background: 'B.Tech, 3 years experience', school: 'ISB', photo: 'sweta.jpg' },
  { status: 'published', name: 'Anshul Rajput', score: 675 },
  { status: 'published', name: 'Tanu Gupta', school: 'ISB YL' },
];

export function publishedResults(): StudentResult[] {
  return RESULTS.filter((r) => r.status === 'published');
}
