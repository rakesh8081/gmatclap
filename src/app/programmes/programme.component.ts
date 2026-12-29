import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { combineLatest, map } from 'rxjs';
import { MBA_FORMATS, MBA_VS_MIM, PROGRAMMES, Programme } from './programmes.data';
import { DeadlinesService } from '../deadlines.service';
import { AnalyticsService } from '../analytics.service';
import { SHOW_PENDING } from '../release.config';

// One template for every degree guide (/mba, /mba/full-time, /masters, /masters/mim, ...).
// The route's data.programme picks the record from programmes.data.ts.
@Component({
  selector: 'app-programme',
  templateUrl: './programme.component.html',
  styleUrls: ['./programme.component.css'],
})
export class ProgrammeComponent implements OnInit {
  p!: Programme;
  readonly vsMim = MBA_VS_MIM;
  readonly formats = MBA_FORMATS;
  readonly showPending = SHOW_PENDING;
  schools$ = combineLatest([this.svc.list$, this.svc.state$]).pipe(
    map(([list, state]) => ({
      state,
      items: list.filter((x) => (this.p.directoryKey === '' ? true : x.school.programme === this.p.directoryKey))
        .sort((a, b) => (a.next ? 0 : 1) - (b.next ? 0 : 1) || (a.next && b.next ? a.next.sortKey - b.next.sortKey : 0) || a.school.name.localeCompare(b.school.name))
        .slice(0, 8),
    })),
  );

  constructor(private route: ActivatedRoute, private svc: DeadlinesService, private analytics: AnalyticsService) {}

  ngOnInit(): void {
    const key = this.route.snapshot.data['programme'];
    this.p = PROGRAMMES.find((x) => x.key === key) || PROGRAMMES[0];
    this.analytics.event('programme_view', { programme: this.p.key });
    if (this.isMbaFamily) this.svc.load();
  }

  get isMbaFamily(): boolean {
    return this.p.key === 'mba' || this.p.key === 'mba-full-time';
  }
}
