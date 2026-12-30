import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { AnalyticsService } from '../analytics.service';
import { getAttribution } from '../attribution';
import { CONTACT, newRequestId } from '../site.data';
import { SCHOOLS } from '../schools.data';
import { STAGING } from '../release.config';

export interface EvalForm {
  name: string; degree: string; work_years: string;
  college: string; grad_year: string; grades: string; role: string; employer: string; industry: string; city: string;
  test_status: string; gmat_edition: string; gmat_score: string; gre_score: string; other_test: string;
  retake: string; target_score: string; test_date: string;
  programme: string; intake: string; countries: string[]; schools: string; school: string; career_goal: string;
  services: string[]; preferred_contact: string; email: string; phone: string;
  previous_apps: string; next_deadline: string; concern: string;
  consent: boolean; website: string;
}

export const PROGRAMMES = [
  { key: 'mba', label: 'MBA' },
  { key: 'deferred-mba', label: 'Deferred MBA' },
  { key: 'masters', label: 'Master’s (not sure which yet)' },
  { key: 'mim', label: 'Master in Management (MiM)' },
  { key: 'finance', label: 'Master’s in Finance' },
  { key: 'business-analytics', label: 'Master’s in Business Analytics' },
  { key: 'undecided', label: 'Undecided' },
];

// Free profile evaluation in three steps: background, test and goals, request.
// Saved by /api/profile.php into the admissions queue; shown under "Profile evaluations" in /api/admin.php.
// Links can preselect: ?programme=mim|mba|finance|business-analytics|undecided, ?service=shortlist,
// ?school={school id}, ?intake={year}. Unknown values are ignored and everything stays editable.
@Component({
  selector: 'app-profile-evaluation',
  templateUrl: './profile-evaluation.component.html',
  styleUrls: ['./profile-evaluation.component.css'],
})
export class ProfileEvaluationComponent implements OnInit {
  readonly contact = CONTACT;
  readonly staging = STAGING;
  readonly programmes = PROGRAMMES;
  readonly workYears = ['Student', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10+'];
  readonly industries = ['IT / Software', 'Consulting', 'Finance / Banking', 'Manufacturing / Engineering', 'Healthcare / Pharma', 'Family business', 'Government / Defence', 'Other'];
  readonly testStatuses = ['Not started', 'Preparing', 'GMAT taken', 'GRE taken', 'Other test taken', 'Undecided'];
  readonly countryOptions = ['India', 'USA', 'UK', 'Europe', 'Canada', 'Singapore', 'Other'];
  readonly helpOptions = ['Choosing schools', 'Profile and career story', 'GMAT or GRE preparation', 'Essay and résumé review', 'Interview preparation'];
  readonly intakes: string[];
  readonly schools = SCHOOLS;

  step = 1;
  form: EvalForm = this.blank();
  errors: Record<string, string> = {};
  sending = false;
  done = false;
  failed = '';
  started = false;
  private requestId = newRequestId();

  constructor(private http: HttpClient, private route: ActivatedRoute, private analytics: AnalyticsService) {
    // Rolling intakes: from September the current year's intakes have mostly closed, so start at next year.
    const now = new Date(), y = now.getFullYear() + (now.getMonth() >= 8 ? 1 : 0);
    this.intakes = [y, y + 1, y + 2, y + 3].map(String).concat('Not decided');
  }

  ngOnInit(): void {
    const q = this.route.snapshot.queryParamMap;
    const programme = q.get('programme') || '';
    if (this.programmes.some((p) => p.key === programme)) this.form.programme = programme;
    if (q.get('service') === 'shortlist') this.form.services = ['Choosing schools'];
    const intake = q.get('intake') || '';
    if (this.intakes.includes(intake)) this.form.intake = intake;
    this.form.school = this.validSchool(q.get('school') || '', this.form.programme);
  }

  /** A school from a link is kept only if it offers the chosen programme (MBA programmes for MBA, master's programmes otherwise). */
  validSchool(id: string, programme: string): string {
    const s = SCHOOLS.find((x) => x.id === id);
    if (!s) return '';
    if (!programme || programme === 'undecided') return s.id;
    const mba = programme === 'mba' || programme === 'deferred-mba';
    return (mba ? s.kind === 'mba' : s.kind === 'masters') ? s.id : '';
  }

  get schoolName(): string {
    return SCHOOLS.find((s) => s.id === this.form.school)?.name || '';
  }

  get programmeLabel(): string {
    return this.programmes.find((p) => p.key === this.form.programme)?.label || '';
  }

  private blank(): EvalForm {
    return {
      name: '', degree: '', work_years: '', college: '', grad_year: '', grades: '', role: '', employer: '', industry: '', city: '',
      test_status: '', gmat_edition: '', gmat_score: '', gre_score: '', other_test: '', retake: '', target_score: '', test_date: '',
      programme: '', intake: '', countries: [], schools: '', school: '', career_goal: '',
      services: [], preferred_contact: '', email: '', phone: '', previous_apps: '', next_deadline: '', concern: '',
      consent: false, website: '',
    };
  }

  get tookTest(): boolean {
    return ['GMAT taken', 'GRE taken', 'Other test taken'].includes(this.form.test_status);
  }

  get planningTest(): boolean {
    return this.form.test_status === 'Preparing' || (this.tookTest && this.form.retake === 'Yes');
  }

  touched(): void {
    if (this.started) return;
    this.started = true;
    this.analytics.event('form_start', { form_name: 'profile_evaluation' });
    this.analytics.event('evaluation_start', { programme: this.form.programme || 'none' });
  }

  onProgrammeChange(): void {
    // Clear a school that does not offer the new programme.
    this.form.school = this.validSchool(this.form.school, this.form.programme);
  }

  toggle(field: 'countries' | 'services', value: string, checked: boolean): void {
    const list = this.form[field].filter((v) => v !== value);
    this.form[field] = checked ? [...list, value] : list;
  }

  private check(step: number): boolean {
    const f = this.form, e: Record<string, string> = {};
    if (step === 1) {
      if (!f.name.trim()) e['name'] = 'Enter your name.';
      if (!f.degree.trim()) e['degree'] = 'Enter your degree or current qualification.';
      if (!f.work_years) e['work_years'] = 'Choose your years of full-time work. Students can choose Student.';
      if (f.grad_year && !/^(19|20)\d\d$/.test(f.grad_year)) e['grad_year'] = 'Use a year like 2022.';
    }
    if (step === 2) {
      if (!f.test_status) e['test_status'] = 'Choose where you are with the GMAT or GRE.';
      if (f.test_status === 'GMAT taken' && f.gmat_score) {
        const max = f.gmat_edition.startsWith('Earlier') ? 800 : 805, n = +f.gmat_score;
        if (!(n >= 200 && n <= max)) e['gmat_score'] = 'Check the score.';
      }
      if (f.test_status === 'GRE taken' && f.gre_score && !(+f.gre_score >= 260 && +f.gre_score <= 340)) e['gre_score'] = 'GRE scores run from 260 to 340.';
      if (this.planningTest && f.target_score && !(+f.target_score >= 200 && +f.target_score <= 805)) e['target_score'] = 'Check the target score.';
      if (!f.programme) e['programme'] = 'Choose a programme type, or Undecided.';
      if (!f.intake) e['intake'] = 'Choose an intake, or Not decided.';
    }
    if (step === 3) {
      if (!f.services.length) e['services'] = 'Choose at least one.';
      if (!f.preferred_contact) e['preferred_contact'] = 'Choose how we should reply.';
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim());
      const phoneOk = /^\+?[0-9][0-9 ()-]{6,24}$/.test(f.phone.trim());
      if (f.preferred_contact === 'email' && !emailOk) e['email'] = 'Enter the email we should reply to.';
      if (f.email.trim() && !emailOk) e['email'] = 'This email does not look right.';
      if ((f.preferred_contact === 'phone' || f.preferred_contact === 'whatsapp') && !phoneOk) e['phone'] = 'Enter a phone number with country code, e.g. +91 98xxxxxxxx.';
      if (f.phone.trim() && !phoneOk) e['phone'] = 'Use digits, with + and the country code for numbers outside India.';
      if (!f.consent) e['consent'] = 'Tick this box so we can reply to you.';
    }
    this.errors = e;
    if (Object.keys(e).length) this.analytics.event('form_error', { form_name: 'profile_evaluation', error_category: 'validation_step_' + step });
    return !Object.keys(e).length;
  }

  next(): void {
    if (!this.check(this.step)) return;
    this.analytics.event('step_complete', { form_name: 'profile_evaluation', step: String(this.step) });
    this.step++;
    this.scrollTop();
  }

  back(): void {
    this.errors = {};
    this.step--;
    this.scrollTop();
  }

  private scrollTop(): void {
    if (typeof window !== 'undefined') document.getElementById('pe-form')?.scrollIntoView({ block: 'start' });
  }

  /** Only the fields that belong to the answers given; hidden test fields are left out. */
  payload(): Record<string, unknown> {
    const f = { ...this.form } as Record<string, any>;
    if (f['test_status'] !== 'GMAT taken') { f['gmat_score'] = ''; f['gmat_edition'] = ''; }
    if (f['test_status'] !== 'GRE taken') f['gre_score'] = '';
    if (f['test_status'] !== 'Other test taken') f['other_test'] = '';
    if (!this.tookTest) f['retake'] = '';
    if (!this.planningTest) { f['target_score'] = ''; f['test_date'] = ''; }
    for (const k of Object.keys(f)) if (f[k] === '' || (Array.isArray(f[k]) && !f[k].length)) delete f[k];
    return { ...f, consent: this.form.consent, website: this.form.website, request_id: this.requestId, ...getAttribution() };
  }

  submit(): void {
    if (this.sending || !this.check(3)) return;
    this.sending = true;
    this.failed = '';
    this.http.post<{ ok: boolean; error?: string }>('/api/profile.php', this.payload()).subscribe({
      next: (r) => {
        this.sending = false;
        if (!r || !r.ok) { this.fail('save'); return; }
        this.done = true;
        this.analytics.event('step_complete', { form_name: 'profile_evaluation', step: '3' });
        this.analytics.event('lead_saved', { form_name: 'profile_evaluation' });
        this.analytics.event('evaluation_success', { programme: this.form.programme || 'none' });
        this.analytics.lead('profile_evaluation');
      },
      error: (e: HttpErrorResponse) => {
        this.sending = false;
        this.fail(e.status === 422 ? 'validation_server' : e.status === 429 ? 'rate_limited' : 'save', e.status === 422 || e.status === 429 ? e.error?.error : '');
      },
    });
  }

  private fail(category: string, message = ''): void {
    this.failed = message || 'We couldn’t save your request. Your answers are still here. Try again or call ' + CONTACT.phoneDisplay + '.';
    this.analytics.event('form_error', { form_name: 'profile_evaluation', error_category: category });
  }

  startAgain(): void {
    this.form = this.blank();
    this.requestId = newRequestId();
    this.step = 1;
    this.done = false;
    this.started = false;
  }
}
