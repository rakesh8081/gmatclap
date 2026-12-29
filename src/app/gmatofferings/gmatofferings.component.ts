import { Component } from '@angular/core';
import { CONTACT, COURSES } from '../site.data';
import { SHOW_PENDING } from '../release.config';

// GMAT programme comparison. Course facts live in one record (site.data.ts COURSES).
@Component({
  selector: 'app-gmatofferings',
  templateUrl: './gmatofferings.component.html',
  styleUrl: './gmatofferings.component.css',
})
export class GmatofferingsComponent {
  readonly courses = COURSES;
  readonly testPortal = CONTACT.testPortal;
  readonly showPending = SHOW_PENDING;
}
