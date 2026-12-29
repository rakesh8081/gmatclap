import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { AnalyticsService } from '../analytics.service';
import { getAttribution } from '../attribution';
import { CONTACT, COURSES, ENQUIRY_SERVICES, FEES, PROGRAMME_CHOICES, newRequestId, rupees } from '../site.data';
import { SCHOOLS } from '../schools.data';

// General enquiry form, also the destination of the site's "Discuss…" and "Request a demo" buttons:
//   /enquiry?service=admissions&schools=1|3|5|7      fee packages
//   /enquiry?service=admissions&programme=isb-pgp    ISB section
//   /enquiry?service=essay | interview               drafts and interview help
//   /enquiry?service=demo&course=live|tutoring|testplus  GMAT courses
// Unrecognised values are ignored and every choice stays editable. Saved by /api/enquiry.php,
// routed to the admissions or GMAT queue in /api/admin.php.
@Component({
  selector: 'app-enquiry',
  templateUrl: './enquiry.component.html',
  styleUrls: ['./enquiry.component.css'],
})
export class EnquiryComponent implements OnInit {
  readonly contact = CONTACT;
  readonly services = ENQUIRY_SERVICES;
  readonly programmes = PROGRAMME_CHOICES;
  readonly packages = FEES;
  readonly courses = COURSES;
  readonly schools = SCHOOLS;
  readonly rupees = rupees;

  form = this.blank();
  errors: Record<string, string> = {};
  sending = false;
  done = false;
  failed = '';
  private started = false;
  private requestId = newRequestId();

  constructor(private http: HttpClient, private route: ActivatedRoute, private analytics: AnalyticsService) {}

  private blank() {
    return { service: '', package: '', programme: '', course: '', school: '', deadline: '', name: '', preferred_contact: '',
      email: '', phone: '', queries: '', consent: false, website: '' };
  }

  ngOnInit(): void {
    const q = this.route.snapshot.queryParamMap, ok = <T extends string>(v: string | null, list: readonly T[]) => (list as readonly string[]).includes(v || '') ? v! : '';
    this.form.service = ok(q.get('service'), this.services.map((s) => s.key));
    this.form.package = ok(q.get('schools'), ['1', '3', '5', '7']);
    this.form.programme = ok(q.get('programme'), this.programmes.map((p) => p.key));
    this.form.course = ok(q.get('course'), this.courses.map((c) => c.key));
    this.form.school = ok(q.get('school'), SCHOOLS.map((s) => s.id));
    if (!this.form.service && (this.form.package || this.form.programme)) this.form.service = 'admissions';
    if (!this.form.service && this.form.course) this.form.service = 'demo';
  }

  get consulting(): boolean {
    return ['admissions', 'essay', 'interview'].includes(this.form.service);
  }

  get serviceLabel(): string {
    return this.services.find((s) => s.key === this.form.service)?.label || '';
  }

  touched(): void {
    if (this.started) return;
    this.started = true;
    this.analytics.event('form_start', { form_name: 'enquiry' });
  }

  private check(): boolean {
    const f = this.form, e: Record<string, string> = {};
    if (!f.name.trim()) e['name'] = 'Enter your name.';
    if (!f.service) e['service'] = 'Choose what you need help with.';
    if (!f.preferred_contact) e['preferred_contact'] = 'Choose how we should reply.';
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim());
    const phoneOk = /^\+?[0-9][0-9 ()-]{6,24}$/.test(f.phone.trim());
    if (f.preferred_contact === 'email' && !emailOk) e['email'] = 'Enter the email we should reply to.';
    if (f.email.trim() && !emailOk) e['email'] = 'This email does not look right.';
    if ((f.preferred_contact === 'phone' || f.preferred_contact === 'whatsapp') && !phoneOk) e['phone'] = 'Enter a phone number with country code, e.g. +91 98xxxxxxxx.';
    if (f.phone.trim() && !phoneOk) e['phone'] = 'Use digits, with + and the country code for numbers outside India.';
    if (!f.consent) e['consent'] = 'Tick this box so we can reply to you.';
    this.errors = e;
    if (Object.keys(e).length) this.analytics.event('form_error', { form_name: 'enquiry', error_category: 'validation' });
    return !Object.keys(e).length;
  }

  submit(): void {
    if (this.sending || !this.check()) return;
    const f = this.form;
    // Send only the choices that belong to the chosen service.
    const body: Record<string, unknown> = {
      name: f.name, service: f.service, preferred_contact: f.preferred_contact, email: f.email, phone: f.phone,
      queries: f.queries, consent: f.consent, website: f.website, form: 'enquiry', request_id: this.requestId, ...getAttribution(),
    };
    if (f.service === 'admissions' && f.package) body['package'] = f.package;
    if (this.consulting && f.programme) body['programme'] = f.programme;
    if (this.consulting && f.school) body['school'] = SCHOOLS.find((s) => s.id === f.school)?.name || f.school;
    if ((f.service === 'essay' || f.service === 'interview') && f.deadline) body['deadline'] = f.deadline;
    if (f.service === 'demo' && f.course) body['course'] = f.course;
    this.sending = true;
    this.failed = '';
    this.http.post<{ ok: boolean }>('/api/enquiry.php', body).subscribe({
      next: (r) => {
        this.sending = false;
        if (!r || !r.ok) return this.fail('save');
        this.done = true;
        this.analytics.event('lead_saved', { form_name: 'enquiry', service: f.service });
        this.analytics.lead('enquiry');
      },
      error: (e: HttpErrorResponse) => {
        this.sending = false;
        this.fail(e.status === 422 ? 'validation_server' : e.status === 429 ? 'rate_limited' : 'save', e.status === 422 || e.status === 429 ? e.error?.error : '');
      },
    });
  }

  private fail(category: string, message = ''): void {
    this.failed = message || 'We couldn’t save your request. Your answers are still here. Try again or call ' + CONTACT.phoneDisplay + '.';
    this.analytics.event('form_error', { form_name: 'enquiry', error_category: category });
  }

  startAgain(): void {
    this.form = this.blank();
    this.requestId = newRequestId();
    this.done = false;
    this.started = false;
  }
}
