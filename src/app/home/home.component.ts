import { Component } from '@angular/core';
import { POSTS } from '../blog/blog.data';
import { COURSES } from '../site.data';
import { publishedResults } from '../results/results.data';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  readonly live = COURSES[0];
  readonly hasResults = publishedResults().length > 0;
  // One application article and one GMAT article, if they exist.
  readonly articles = [
    POSTS.find((p) => p.topics.includes('mba-essay')),
    POSTS.find((p) => p.topics.includes('gmatprep-quant') && p.slug !== 'how-we-teach-the-dcat-method') ?? POSTS.find((p) => p.topics.includes('gmatprep-quant')),
  ].filter((p, i, a): p is NonNullable<typeof p> => !!p && a.indexOf(p) === i);
}
