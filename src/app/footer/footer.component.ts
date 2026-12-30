import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CONTACT } from '../site.data';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  year = new Date().getFullYear();
  readonly contact = CONTACT;
  // The phone quick-contact bar stays off form pages so it never covers fields, buttons or consent.
  readonly showBar: boolean;

  constructor(router: Router) {
    this.showBar = !/^\/(enquiry|free-profile-evaluation|contactus|studentRegistration)/.test(router.url);
  }

}
