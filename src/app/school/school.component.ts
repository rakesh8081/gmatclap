import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';
import { Subscription, combineLatest } from 'rxjs';
import { GROUP_LABELS, School, schoolById } from '../schools.data';
import { DeadlinesService, SchoolDeadline } from '../deadlines.service';
import { AnalyticsService } from '../analytics.service';
import { SHOW_PENDING } from '../release.config';

// Programme profile (/universities/:id). Facts we have not reviewed say "Not published / not verified"
// and point to the official page, never a guessed number. Profiles stay noindex until content is reviewed.
@Component({
  selector: 'app-school',
  templateUrl: './school.component.html',
  styleUrls: ['../pages/page.component.css', './school.component.css'],
})
export class SchoolComponent implements OnInit, OnDestroy {
  s?: School;
  d?: SchoolDeadline;
  state = 'loading';
  readonly showPending = SHOW_PENDING;
  readonly modules = [
    { m: 'Overview', what: 'Official degree, format, duration, location, intake, curriculum' },
    { m: 'Admissions and deadlines', what: 'Eligibility, work experience, test policy, essays, references, application fee, interview' },
    { m: 'Class profile', what: 'Class size, test scores, work experience, with reporting year' },
    { m: 'Tuition and funding', what: 'Tuition and living costs with currency and intake year, scholarships' },
    { m: 'Career outcomes', what: 'Employment report with cohort and year; never guaranteed' },
  ];
  private sub?: Subscription;

  constructor(private route: ActivatedRoute, private svc: DeadlinesService, private title: Title, private meta: Meta, private analytics: AnalyticsService) {}

  ngOnInit(): void {
    this.sub = this.route.paramMap.subscribe((p) => {
      this.s = schoolById(p.get('id') || '');
      if (!this.s) return;
      this.title.setTitle(`${this.s.name} ${this.s.programmeLabel}: Admissions and Deadlines | GMATclap`);
      this.meta.updateTag({ name: 'description', content: `${this.s.name} ${this.s.programmeLabel}: official application calendar, what to check before applying and how GMATclap can help with your application.` });
      this.analytics.event('programme_view', { programme: this.s.id, category: this.s.kind });
    });
    this.svc.load();
    this.sub.add(combineLatest([this.svc.list$, this.svc.state$]).subscribe(([list, state]) => { this.d = list.find((x) => x.school.id === this.s?.id); this.state = state; }));
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  label(g: string): string {
    return (GROUP_LABELS as Record<string, string>)[g] || g;
  }

  get evalProgramme(): string {
    if (!this.s) return '';
    return this.s.kind === 'masters' ? 'masters' : this.s.deferred ? 'deferred-mba' : 'mba';
  }
}
