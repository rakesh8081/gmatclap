import { Component } from '@angular/core';
import { SeoService } from './seo.service';
import { AnalyticsService } from './analytics.service';
import { captureAttribution } from './attribution';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'gmatclap';
  showConsent = false;

  constructor(seo: SeoService, public analytics: AnalyticsService) {
    seo.init();
    analytics.init();
    captureAttribution();
    this.showConsent = analytics.needsConsentChoice;
  }

  consent(granted: boolean): void {
    this.analytics.setConsent(granted);
    this.showConsent = false;
  }
}
