import { Component, ElementRef, HostListener } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { CONTACT } from '../site.data';
import { STAGING } from '../release.config';

interface MenuLink { label: string; path: string; fragment?: string; query?: Record<string, string>; href?: string; }
interface Menu { key: string; label: string; path?: string; links: MenuLink[]; }

// Shared site menu. Each group is one button that opens its list (the list starts with the group's
// overview page), so every row is a single tap target. Keyboard: Enter/Space opens, Escape closes.
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent {
  readonly contact = CONTACT;
  readonly staging = STAGING;
  open = '';
  mobileOpen = false;
  gmatContext = false;   // GMAT pages get "Book a free demo" as the header button

  readonly menus: Menu[] = [
    { key: 'home', label: 'Home', path: '/', links: [] },
    { key: 'gmat', label: 'GMAT Preparation', links: [
      { label: 'GMAT courses', path: '/gmatofferings' },
      { label: 'Exam guide', path: '/gmatstructure' },
      { label: 'How we teach', path: '/pedagogy' },
      { label: 'Practice questions', path: '/gmatquestions' },
      { label: 'Results', path: '/results' },
      { label: 'Book a free demo', path: '/enquiry', query: { service: 'demo' } },
    ] },
    { key: 'admission', label: 'Admission Consulting', links: [
      { label: 'Admissions overview', path: '/admission' },
      { label: 'Explore MBA', path: '/admission/mba' },
      { label: 'Explore Master’s', path: '/admission/masters' },
      { label: 'School directory', path: '/universities' },
      { label: 'Application deadlines', path: '/admission/deadlines' },
      { label: 'Free profile evaluation', path: '/free-profile-evaluation' },
      { label: 'ISB applications', path: '/admission/isb' },
      { label: 'IIM one-year MBA', path: '/admission/iim' },
      { label: 'Deferred MBA', path: '/admission/deferred-mba' },
      { label: 'Essay and résumé review', path: '/admission/essay-review' },
      { label: 'Interview preparation', path: '/admission/interview-prep' },
      { label: 'Sample application', path: '/admission/mock-application' },
    ] },
    { key: 'resources', label: 'Resources', links: [
      { label: 'Articles', path: '/blog' },
      { label: 'Results', path: '/results' },
      { label: 'Contact us', path: '/enquiry' },
      { label: 'Online test portal', path: '', href: CONTACT.testPortal },
    ] },
    { key: 'about', label: 'About', path: '/about', links: [] },
  ];

  constructor(private el: ElementRef<HTMLElement>, router: Router) {
    router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe((e) => {
      this.open = ''; this.mobileOpen = false;
      this.gmatContext = /^\/(gmat|pedagogy|master-gmat)/.test((e as NavigationEnd).urlAfterRedirects);
    });
  }

  toggle(key: string): void {
    this.open = this.open === key ? '' : key;
  }

  @HostListener('document:keydown.escape')
  close(): void {
    this.open = '';
  }

  @HostListener('document:click', ['$event'])
  outside(ev: MouseEvent): void {
    if (!this.el.nativeElement.contains(ev.target as Node)) this.open = '';
  }
}
