import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { GA_MEASUREMENT_ID } from './seo.config';
import { STAGING } from './release.config';

declare global { interface Window { dataLayer: any[]; gtag: (...args: any[]) => void; } }

const CONSENT_KEY = 'gc_analytics_consent'; // 'granted' | 'denied'

/**
 * Google Analytics 4 with Consent Mode. Loads only in the browser and only when
 * GA_MEASUREMENT_ID is set. Analytics storage stays denied until the visitor accepts.
 * Sends one page_view per route change. Never sends names, emails or phone numbers.
 */
@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private enabled = false;

  constructor(private router: Router, @Inject(PLATFORM_ID) private platformId: object, @Inject(DOCUMENT) private doc: Document) {}

  get needsConsentChoice(): boolean {
    return this.enabled && !this.storedConsent();
  }

  init(): void {
    if (!isPlatformBrowser(this.platformId) || !GA_MEASUREMENT_ID || STAGING) return; // staging never reports to the live GA4 property
    this.enabled = true;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    const granted = this.storedConsent() === 'granted';
    window.gtag('consent', 'default', {
      analytics_storage: granted ? 'granted' : 'denied',
      ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    });
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID, { send_page_view: false });

    const s = this.doc.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID;
    this.doc.head.appendChild(s);

    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => {
      // Wait a tick so the page title is set first.
      setTimeout(() => window.gtag('event', 'page_view', {
        page_location: window.location.origin + window.location.pathname,
        page_title: this.doc.title,
      }));
    });

    // Contact clicks anywhere on the site.
    this.doc.addEventListener('click', ev => {
      const a = (ev.target as HTMLElement)?.closest?.('a');
      const href = a?.getAttribute('href') || '';
      if (href.startsWith('tel:')) this.event('phone_click');
      else if (href.startsWith('mailto:')) this.event('email_click');
      else if (/wa\.me|whatsapp\.com/i.test(href)) this.event('whatsapp_click');
    }, true);
  }

  setConsent(granted: boolean): void {
    try { localStorage.setItem(CONSENT_KEY, granted ? 'granted' : 'denied'); } catch {}
    if (this.enabled) window.gtag('consent', 'update', { analytics_storage: granted ? 'granted' : 'denied' });
  }

  /** form_name only, never personal details. */
  lead(formName: string): void {
    this.event('generate_lead', { form_name: formName });
  }

  event(name: string, params: Record<string, string> = {}): void {
    if (this.enabled) window.gtag('event', name, params);
  }

  private storedConsent(): string | null {
    try { return localStorage.getItem(CONSENT_KEY); } catch { return null; }
  }
}
