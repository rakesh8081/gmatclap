import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription, combineLatest } from 'rxjs';
import { DeadlinesService, SchoolDeadline } from '../deadlines.service';
import { AnalyticsService } from '../analytics.service';
import { GROUP_LABELS, Group } from '../schools.data';

// Two views of the same school records (one record per programme):
//  /universities            school directory, browsed by group (M7, S15, E10, A5, India, other global, master's)
//  /admission/deadlines     deadline tracker: school name opens the official calendar, dates only when verified
// Filters live in the address so Back restores them and links can preselect (?type=&group=&region=&q=).
@Component({
  selector: 'app-universities',
  templateUrl: './universities.component.html',
  styleUrl: './universities.component.css',
})
export class UniversitiesComponent implements OnInit, OnDestroy {
  tracker = false;
  readonly regions = ['USA', 'Europe', 'Asia', 'India'];
  readonly groups = Object.entries(GROUP_LABELS).map(([key, label]) => ({ key, label }));
  readonly types = [
    { key: '', label: 'MBA and Master’s' },
    { key: 'mba', label: 'MBA' },
    { key: 'masters', label: 'Master’s' },
    { key: 'india', label: 'India' },
    { key: 'deferred', label: 'Deferred MBA' },
  ];
  q = '';
  type = '';
  group = '';
  region = '';
  intake = '';
  status = 'upcoming';
  all: SchoolDeadline[] = [];
  state = 'loading';
  private sub?: Subscription;

  constructor(private svc: DeadlinesService, private route: ActivatedRoute, private router: Router, private analytics: AnalyticsService) {}

  ngOnInit(): void {
    this.tracker = !!this.route.snapshot.data['tracker'];
    const p = this.route.snapshot.queryParamMap;
    const pick = (k: string, ok: string[]) => (ok.includes(p.get(k) || '') ? p.get(k)! : '');
    this.q = (p.get('q') || '').slice(0, 60);
    this.type = pick('type', this.types.map((t) => t.key));
    this.group = pick('group', this.groups.map((g) => g.key));
    this.region = pick('region', this.regions);
    this.status = p.get('status') === 'all' ? 'all' : 'upcoming';
    // Older links used ?programme=mba|isb-pgp|mim|finance|business-analytics
    const old = p.get('programme') || '';
    if (!this.type && old) this.type = ['mim', 'finance', 'business-analytics'].includes(old) ? 'masters' : old === 'isb-pgp' ? 'india' : 'mba';
    this.svc.load();
    this.sub = combineLatest([this.svc.list$, this.svc.state$]).subscribe(([list, state]) => { this.all = list; this.state = state; });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  get intakes(): string[] {
    return [...new Set(this.all.flatMap((x) => x.rounds.map((r) => r.intake)).filter(Boolean))].sort();
  }

  private typeOk(x: SchoolDeadline): boolean {
    const s = x.school;
    switch (this.type) {
      case 'mba': return s.kind === 'mba';
      case 'masters': return s.kind === 'masters';
      case 'india': return s.groups.includes('India');
      case 'deferred': return s.deferred;
      default: return true;
    }
  }

  get rows(): SchoolDeadline[] {
    const q = this.q.trim().toLowerCase();
    return this.all
      .filter((x) => this.typeOk(x))
      .filter((x) => !this.group || x.school.groups.includes(this.group as Group))
      .filter((x) => !this.region || x.school.region === this.region)
      .filter((x) => !q || (x.school.name + ' ' + x.school.programmeLabel + ' ' + x.school.country).toLowerCase().includes(q))
      .map((x) => {
        if (!this.intake) return x;
        const rounds = x.rounds.filter((r) => r.intake === this.intake);
        return { ...x, rounds, next: rounds[0] || null };
      })
      .sort((a, b) => this.tracker
        ? (a.next ? 0 : 1) - (b.next ? 0 : 1) || (a.next && b.next ? a.next.sortKey - b.next.sortKey : 0) || a.school.name.localeCompare(b.school.name)
        : a.school.name.localeCompare(b.school.name) || a.school.programmeLabel.localeCompare(b.school.programmeLabel));
  }

  get filtered(): boolean {
    return !!(this.q || this.type || this.group || this.region || this.intake || this.status === 'all');
  }

  sync(): void {
    this.router.navigate([], { queryParams: { q: this.q || null, type: this.type || null, group: this.group || null, region: this.region || null, status: this.status === 'all' ? 'all' : null }, replaceUrl: true });
  }

  clear(): void {
    this.q = this.type = this.group = this.region = this.intake = '';
    this.status = 'upcoming';
    this.sync();
  }

  label(g: string): string {
    return GROUP_LABELS[g as Group] || g;
  }

  official(id: string): void {
    this.analytics.event('school_view', { school_id: id, source: this.tracker ? 'tracker' : 'directory', target: 'official' });
  }

  track(_: number, x: SchoolDeadline): string {
    return x.school.id;
  }
}
