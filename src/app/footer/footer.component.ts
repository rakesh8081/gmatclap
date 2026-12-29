import { Component } from '@angular/core';
import { CONTACT } from '../site.data';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  year = new Date().getFullYear();
  readonly contact = CONTACT;
}
