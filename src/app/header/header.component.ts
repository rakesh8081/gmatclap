import { Component, ElementRef, HostListener } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { CONTACT } from '../site.data';
import { STAGING } from '../release.config';

interface MenuLink { label: string; path: string; fragment?: string; query?: Record<string, string>; }
interface Menu { key: string; label: string; path?: string; links: MenuLink[]; }

// Shared site menu (Release 1). Each group with a list has its own disclosure button, so the
// group name can still be a normal link (MBA, Masters). Works with keyboard: Enter/Space opens,
// Escape closes, Tab moves through the links.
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

  readonly menus: Menu[] = [
    { key: 'gmat', label: 'GMAT Preparation', links: [
      { label: 'Classes', path: '/gmatofferings' },
      { label: 'Exam format', path: '/gmatstructure' },
      { label: 'How we teach', path: '/pedagogy' },
      { label: 'Practice', path: '/gmatquestions' },
    ] },
    { key: 'mba', label: 'MBA', path: '/mba', links: [
      { label: 'MBA overview', path: '/mba' },
      { label: 'Full-time MBA', path: '/mba/full-time' },
      { label: 'MBA or MiM?', path: '/mba', fragment: 'mba-vs-mim' },
    ] },
    { key: 'masters', label: 'Masters', path: '/masters', links: [
      { label: 'Masters overview', path: '/masters' },
      { label: 'Master in Management (MiM)', path: '/masters/mim' },
      { label: 'Master’s in Finance', path: '/masters/finance' },
      { label: 'Master’s in Business Analytics', path: '/masters/business-analytics' },
    ] },
    { key: 'schools', label: 'Business Schools', path: '/universities', links: [] },
    { key: 'admission', label: 'Admission Consulting', links: [
      { label: 'Overview', path: '/admission' },
      { label: 'ISB', path: '/admission', fragment: 'isb' },
      { label: 'MBA deadlines', path: '/universities' },
      { label: 'Sample review', path: '/admission', fragment: 'sample' },
      { label: 'Fees', path: '/admission', fragment: 'fees' },
      { label: 'FAQs', path: '/admission', fragment: 'faq' },
      { label: 'Applying to a master’s', path: '/masters' },
    ] },
    { key: 'resources', label: 'Resources', links: [
      { label: 'Results', path: '/results' },
      { label: 'Articles', path: '/blog' },
      { label: 'About', path: '/about' },
    ] },
  ];

  constructor(private el: ElementRef<HTMLElement>, router: Router) {
    router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => { this.open = ''; this.mobileOpen = false; });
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
