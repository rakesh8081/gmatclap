import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription, combineLatest } from 'rxjs';
import { DeadlinesService, SchoolDeadline } from '../deadlines.service';
import { AnalyticsService } from '../analytics.service';

// Business school directory: one list of schools with the next verified MBA deadline beside each name.
// Filters live in the address (?programme=&region=&q=) so Back restores them and links can preselect.
@Component({
  selector: 'app-universities',
  templateUrl: './universities.component.html',
  styleUrl: './universities.component.css',
})
export class UniversitiesComponent implements OnInit, OnDestroy {
  readonly regions = ['USA', 'Europe', 'Asia', 'India'];
  readonly programmeOptions = [
    { key: '', label: 'MBA and ISB PGP' },
    { key: 'mba', label: 'Full-time MBA' },
    { key: 'isb-pgp', label: 'ISB PGP' },
    { key: 'mim', label: 'Master in Management (MiM)' },
    { key: 'finance', label: 'Master’s in Finance' },
    { key: 'business-analytics', label: 'Master’s in Business Analytics' },
  ];
  q = '';
  region = '';
  programme = '';
  intake = '';
  openId = '';
  all: SchoolDeadline[] = [];
  state = 'loading';
  private sub?: Subscription;

  constructor(private svc: DeadlinesService, private route: ActivatedRoute, private router: Router, private analytics: AnalyticsService) {}

  ngOnInit(): void {
    const p = this.route.snapshot.queryParamMap;
    this.q = (p.get('q') || '').slice(0, 60);
    this.region = this.regions.includes(p.get('region') || '') ? p.get('region')! : '';
    this.programme = this.programmeOptions.some((o) => o.key === p.get('programme')) ? p.get('programme')! : '';
    this.openId = p.get('school') || '';
    this.svc.load();
    this.sub = combineLatest([this.svc.list$, this.svc.state$]).subscribe(([list, state]) => { this.all = list; this.state = state; });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  get mastersView(): boolean {
    return ['mim', 'finance', 'business-analytics'].includes(this.programme);
  }

  get intakes(): string[] {
    return [...new Set(this.all.flatMap((x) => x.rounds.map((r) => r.intake)).filter(Boolean))].sort();
  }

  get rows(): SchoolDeadline[] {
    if (this.mastersView) return []; // master's programmes need their own verified sources first
    const q = this.q.trim().toLowerCase();
    return this.all
      .filter((x) => !this.region || x.school.region === this.region)
      .filter((x) => !this.programme || x.school.programme === this.programme)
      .filter((x) => !q || x.school.name.toLowerCase().includes(q) || x.school.country.toLowerCase().includes(q))
      .map((x) => {
        if (!this.intake) return x;
        const rounds = x.rounds.filter((r) => r.intake === this.intake);
        return { ...x, rounds, next: rounds[0] || null };
      })
      .sort((a, b) => (a.next ? 0 : 1) - (b.next ? 0 : 1) || (a.next && b.next ? a.next.sortKey - b.next.sortKey : 0) || a.school.name.localeCompare(b.school.name));
  }

  get filtered(): boolean {
    return !!(this.q || this.region || this.programme || this.intake);
  }

  sync(): void {
    this.router.navigate([], { queryParams: { q: this.q || null, region: this.region || null, programme: this.programme || null }, replaceUrl: true });
  }

  clear(): void {
    this.q = this.region = this.programme = this.intake = '';
    this.sync();
  }

  toggleRounds(id: string): void {
    this.openId = this.openId === id ? '' : id;
    if (this.openId) this.analytics.event('school_view', { school_id: id });
  }

  track(_: number, x: SchoolDeadline): string {
    return x.school.id;
  }
}
