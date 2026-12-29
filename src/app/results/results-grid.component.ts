import { Component, Input } from '@angular/core';
import { publishedResults, StudentResult } from './results.data';

// Grid of student result cards. Used on the home page (limit 5) and on /results (all).
@Component({
  selector: 'app-results-grid',
  templateUrl: './results-grid.component.html',
  styleUrls: ['./results-grid.component.css'],
})
export class ResultsGridComponent {
  @Input() limit = 0;
  @Input() kind: 'all' | 'scores' | 'admits' = 'all';

  get results(): StudentResult[] {
    let list = publishedResults();
    if (this.kind === 'scores') list = list.filter((r) => r.score);
    if (this.kind === 'admits') list = list.filter((r) => !r.score && r.school);
    return this.limit > 0 ? list.slice(0, this.limit) : list;
  }

  initials(name: string): string {
    return name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0].toUpperCase())
      .join('');
  }
}
