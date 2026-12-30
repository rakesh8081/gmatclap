import { Component } from '@angular/core';
import { POSTS } from '../blog/blog.data';
import { CONTACT, COURSES } from '../site.data';
import { publishedResults } from '../results/results.data';
import { SHOW_PENDING } from '../release.config';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  readonly contact = CONTACT;
  readonly showPending = SHOW_PENDING;
  readonly live = COURSES[0];
  readonly results = publishedResults();
  // Proof strip: top scores, then admits, from published results only.
  readonly proof = [
    ...this.results.filter((r) => r.score).sort((a, b) => b.score! - a.score!).slice(0, 2).map((r) => ({ big: 'GMAT ' + r.score, small: r.name.split(' ')[0] + (r.year ? ', ' + r.year : '') })),
    ...this.results.filter((r) => r.school).map((r) => ({ big: r.school!.replace('Harvard Business School', 'Harvard'), small: 'Admit' + (r.year ? ', ' + r.year : '') })),
  ].slice(0, 6);
  readonly articles = [
    POSTS.find((p) => p.topics.includes('mba-essay')),
    POSTS.find((p) => p.slug === 'gmat-focus-edition-structure-and-scoring') ?? POSTS.find((p) => p.topics.includes('gmatprep-quant')),
  ].filter((p, i, a): p is NonNullable<typeof p> => !!p && a.indexOf(p) === i)
    .map((p) => ({ ...p, minutes: Math.max(1, Math.round(p.body.replace(/<[^>]+>/g, ' ').split(/\s+/).length / 220)) }));
}
