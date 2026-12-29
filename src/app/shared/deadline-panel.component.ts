import { Component, Input, OnInit } from '@angular/core';
import { combineLatest, map } from 'rxjs';
import { DeadlinesService } from '../deadlines.service';

// The next few verified MBA deadlines from the shared directory (/universities).
// Shown on the homepage and the admissions page. Shows nothing misleading when no date is verified yet.
@Component({
  selector: 'app-deadline-panel',
  template: `
    <div class="panel" *ngIf="vm$ | async as vm">
      <h2 class="h">{{ heading }}</h2>
      <ul *ngIf="vm.items.length; else none" class="list">
        <li *ngFor="let x of vm.items">
          <a class="school" routerLink="/universities" [queryParams]="{ school: x.school.id }">{{ x.school.name }}</a>
          <span class="date">{{ x.next!.local }}<span *ngIf="x.next!.checkCutoff"> · Check cutoff</span></span>
          <span class="meta">{{ x.next!.round }}<ng-container *ngIf="x.next!.intake">, {{ x.next!.intake }}</ng-container><ng-container *ngIf="x.next!.ist"> · {{ x.next!.ist }}</ng-container> · Official deadline<ng-container *ngIf="x.next!.checked">, {{ x.next!.checked }}</ng-container></span>
        </li>
      </ul>
      <ng-template #none>
        <p class="g-muted" *ngIf="vm.state === 'loading'">Loading deadlines…</p>
        <p class="g-muted" *ngIf="vm.state !== 'loading'">We are checking this round's dates on the schools' official pages. Open the directory for each school's official link.</p>
      </ng-template>
      <p><a class="g-link" routerLink="/universities">View all MBA deadlines</a></p>
      <p class="g-muted">Dates can change. Check the school's official application page before submitting.</p>
    </div>
  `,
  styles: [`
    .panel { background: #fff; border: 1px solid #dfe3ea; border-radius: 10px; padding: 20px; }
    .h { font-size: 20px !important; margin: 0 0 10px !important; }
    .list { list-style: none; padding: 0; margin: 0 0 12px; }
    .list li { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 2px 12px; padding: 10px 0; border-bottom: 1px solid #eef1f5; }
    .school { font-weight: 700; color: #13213c; }
    .date { font-weight: 700; color: #a41212; text-align: right; }
    .meta { grid-column: 1 / -1; color: #55607a; font-size: 14px; }
  `],
})
export class DeadlinePanelComponent implements OnInit {
  @Input() count = 3;
  @Input() heading = 'Upcoming MBA deadlines';
  vm$ = combineLatest([this.svc.list$, this.svc.state$]).pipe(
    map(([list, state]) => ({ state, items: this.svc.nextFew(list, this.count) })),
  );

  constructor(private svc: DeadlinesService) {}

  ngOnInit(): void {
    this.svc.load();
  }
}
