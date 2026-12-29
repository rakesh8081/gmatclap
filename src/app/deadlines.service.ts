import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { SCHOOLS, School } from './schools.data';
import { Round, ShownRound, shape } from './deadlines.shape';

export type { Round, ShownRound } from './deadlines.shape';

export interface SchoolDeadline {
  school: School;
  next: ShownRound | null;
  rounds: ShownRound[];   // upcoming published rounds, closest first
  published: boolean;     // staff switched publication on for this school
}

type State = 'loading' | 'ready' | 'failed';

@Injectable({ providedIn: 'root' })
export class DeadlinesService {
  readonly state$ = new BehaviorSubject<State>('loading');
  readonly list$ = new BehaviorSubject<SchoolDeadline[]>(SCHOOLS.map((school) => ({ school, next: null, rounds: [], published: false })));
  private started = false;

  constructor(private http: HttpClient, @Inject(PLATFORM_ID) private platformId: object) {}

  /** Loads saved, verified dates once per visit (never during pre-rendering). */
  load(): void {
    if (this.started || !isPlatformBrowser(this.platformId)) return;
    this.started = true;
    this.http.get<{ ok: boolean; sources: { school_id: string; publish_enabled: boolean }[]; rounds: Round[] }>('/api/deadlines.php').subscribe({
      next: (d) => {
        const on = new Set((d.sources || []).filter((s) => s.publish_enabled).map((s) => s.school_id));
        const shown = shape(d.rounds || []);
        this.list$.next(SCHOOLS.map((school) => {
          const rounds = on.has(school.id) ? shown.filter((r) => r.school_id === school.id) : [];
          return { school, rounds, next: rounds[0] || null, published: on.has(school.id) };
        }));
        this.state$.next('ready');
      },
      error: () => this.state$.next('failed'),
    });
  }

  /** Closest verified deadlines across schools (for the admissions page and homepage). */
  nextFew(list: SchoolDeadline[], n: number, programme: 'mba' | 'any' = 'any'): SchoolDeadline[] {
    return list.filter((x) => x.next && (programme === 'any' || x.school.programme === 'mba' || x.school.programme === 'isb-pgp'))
      .sort((a, b) => a.next!.sortKey - b.next!.sortKey || a.school.name.localeCompare(b.school.name))
      .slice(0, n);
  }
}
