import { Component } from '@angular/core';
import { SHOW_PENDING } from '../release.config';

@Component({
  selector: 'app-pedagogy',
  templateUrl: './pedagogy.component.html',
  styleUrl: './pedagogy.component.css'
})
export class PedagogyComponent {
  readonly showPending = SHOW_PENDING; // 60 hours / test counts conflict across briefs: hidden on the live site until Raaj confirms

}
