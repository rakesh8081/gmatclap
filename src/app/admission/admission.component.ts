import { AfterViewInit, Component, ElementRef, Inject, OnDestroy, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FEES, ISB_FEE, rupees } from '../site.data';
import { SHOW_PENDING } from '../release.config';
import { AnalyticsService } from '../analytics.service';
import { publishedResults } from '../results/results.data';

@Component({
  selector: 'app-admission',
  templateUrl: './admission.component.html',
  styleUrl: './admission.component.css',
})
export class AdmissionComponent implements AfterViewInit, OnDestroy {
  readonly fees = FEES;
  readonly oneSchool = rupees(FEES[0].fee);
  readonly isbFee = rupees(ISB_FEE);
  readonly rupees = rupees;
  readonly showPending = SHOW_PENDING;
  readonly hasAdmits = publishedResults().some((r) => r.school);
  private io?: IntersectionObserver;

  constructor(private el: ElementRef<HTMLElement>, private analytics: AnalyticsService, @Inject(PLATFORM_ID) private pid: object) {}

  // sample_view: once per visit, when the sample is actually on screen.
  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.pid) || !('IntersectionObserver' in window)) return;
    const sample = this.el.nativeElement.querySelector('#sample');
    if (!sample) return;
    this.io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        try {
          if (!sessionStorage.getItem('gc_sample_view')) { sessionStorage.setItem('gc_sample_view', '1'); this.analytics.event('sample_view', { section: 'admission_sample' }); }
        } catch {}
        this.io?.disconnect();
      }
    }, { threshold: 0.4 });
    this.io.observe(sample);
  }

  ngOnDestroy(): void {
    this.io?.disconnect();
  }
}
