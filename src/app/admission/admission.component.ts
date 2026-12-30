import { Component } from '@angular/core';
import { FEES, rupees } from '../site.data';
import { SHOW_PENDING } from '../release.config';
import { publishedResults } from '../results/results.data';

// Admission Consulting hub (/admission): degree guides, directory, deadlines and the service pages.
@Component({
  selector: 'app-admission',
  templateUrl: './admission.component.html',
  styleUrl: './admission.component.css',
})
export class AdmissionComponent {
  readonly fees = FEES;
  readonly rupees = rupees;
  readonly showPending = SHOW_PENDING;
  readonly hasAdmits = publishedResults().some((r) => r.school);
  readonly services: { title: string; text: string; path: string; query?: Record<string, string>; fragment?: string }[] = [
    { title: 'End-to-end MBA applications', text: 'A coordinated plan from programme selection to final review and interview preparation.', path: '/enquiry', query: { service: 'admissions', programme: 'mba' } },
    { title: 'Master’s applications', text: 'Identify programmes that match your academic background, desired field and career objectives; develop tailored applications.', path: '/admission/masters', fragment: 'support' },
    { title: 'ISB PGP / PGP YL', text: 'Separate guidance for each programme’s eligibility, prompts, stories and interview format.', path: '/admission/isb' },
    { title: 'IIM one-year MBA', text: 'Assess programme requirements, professional fit and career goals; plan essays and interview preparation.', path: '/admission/iim' },
    { title: 'Deferred MBA', text: 'Understand eligibility and apply before full-time work experience; plan authentic stories and future goals.', path: '/admission/deferred-mba' },
    { title: 'Essay and résumé review', text: 'Structured feedback on positioning, clarity, evidence and consistency. You remain the author.', path: '/admission/essay-review' },
    { title: 'Interview preparation', text: 'Practise your story, career goals, school fit and behavioural responses in a realistic mock setting.', path: '/admission/interview-prep' },
  ];
}
