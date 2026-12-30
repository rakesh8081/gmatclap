import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PAGES, Page, Block } from './pages.data';
import { SCHOOLS, School } from '../schools.data';
import { SHOW_PENDING } from '../release.config';
import { AnalyticsService } from '../analytics.service';

// One template for the admissions guides and service pages (/admission/mba, /admission/isb, ...).
@Component({
  selector: 'app-page',
  templateUrl: './page.component.html',
  styleUrls: ['./page.component.css'],
})
export class PageComponent implements OnInit {
  p!: Page;
  readonly showPending = SHOW_PENDING;

  constructor(private route: ActivatedRoute, private analytics: AnalyticsService) {}

  ngOnInit(): void {
    const key = this.route.snapshot.data['page'];
    this.p = PAGES.find((x) => x.key === key) || PAGES[0];
    if (this.p.key === 'mock') this.analytics.event('sample_view', { section: 'mock_application' });
    else this.analytics.event('programme_view', { programme: this.p.key });
  }

  schools(b: Block): School[] {
    const s = b.schools!;
    if (s.ids) return s.ids.map((id) => SCHOOLS.find((x) => x.id === id)).filter((x): x is School => !!x);
    return SCHOOLS.filter((x) => (!s.kind || x.kind === s.kind) && (!s.group || x.groups.includes(s.group as never)));
  }
}
