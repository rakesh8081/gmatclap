import { Inject, Injectable } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { DEFAULT_SHARE_IMAGE, SITE_URL } from './seo.config';

/**
 * Sets the canonical URL, robots tag and social preview tags on every page,
 * and the title and description for routes that give them in their route `data`.
 * Pages that work out their own title (blog, results, profile evaluation) set it themselves.
 * Runs during pre-rendering too, so the tags are in the static HTML that search engines read.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private title: Title,
    private meta: Meta,
    @Inject(DOCUMENT) private doc: Document,
  ) {}

  init(): void {
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => this.apply());
  }

  private apply(): void {
    let r = this.route;
    while (r.firstChild) r = r.firstChild;
    const data = r.snapshot.data || {};

    const path = this.router.url.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
    const canonical = SITE_URL + (data['canonicalPath'] ?? (path === '/' ? '/' : path));

    if (data['title']) {
      this.title.setTitle(data['title']);
      this.meta.updateTag({ property: 'og:title', content: data['title'] });
    }
    if (data['description']) {
      this.meta.updateTag({ name: 'description', content: data['description'] });
      this.meta.updateTag({ property: 'og:description', content: data['description'] });
    }

    if (data['noindex']) {
      this.meta.updateTag({ name: 'robots', content: 'noindex, follow' });
      this.setCanonical(null);
    } else {
      this.meta.removeTag('name="robots"');
      this.setCanonical(canonical);
    }

    this.meta.updateTag({ property: 'og:url', content: canonical });
    this.meta.updateTag({ property: 'og:site_name', content: 'GMATclap' });
    if (!this.meta.getTag('property="og:type"')) this.meta.updateTag({ property: 'og:type', content: 'website' });
    if (!this.meta.getTag('property="og:image"')) this.meta.updateTag({ property: 'og:image', content: DEFAULT_SHARE_IMAGE });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary' });
  }

  private setCanonical(href: string | null): void {
    let link = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!href) { link?.remove(); return; }
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', href);
  }
}
