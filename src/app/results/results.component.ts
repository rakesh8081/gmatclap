import { Component } from '@angular/core';
import { publishedResults } from './results.data';

@Component({
  selector: 'app-results',
  templateUrl: './results.component.html',
  styleUrls: ['./results.component.css'],
})
export class ResultsComponent {
  // Title and description come from the route (app-routing.module.ts).
  readonly scores = publishedResults().filter((r) => r.score).length;
  readonly admits = publishedResults().filter((r) => !r.score && r.school).length;
}
