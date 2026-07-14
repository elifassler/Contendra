import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ArenaService } from '../../services/arena.service';

@Component({
  selector: 'app-queue',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="queue" aria-label="More battles in this arena">
      <div class="queue-head">More battles in this arena</div>
      <div class="queue-grid">
        @for (item of svc.queueItems(); track item.vs) {
          <div
            class="q-card"
            role="button"
            tabindex="0"
            [attr.aria-label]="'Jump to: ' + item.vs"
            (click)="svc.jumpBattle($index)"
            (keydown.enter)="svc.jumpBattle($index)"
            (keydown.space)="onSpace($event, $index)"
          >
            <div class="q-vs">{{ item.vs }}</div>
            <div class="q-school">{{ item.s }}</div>
            <div class="q-elo">{{ item.elo }} ELO</div>
            <div class="q-time">&#x25cf; {{ item.t }} left</div>
          </div>
        }
      </div>
    </section>
  `,
})
export class QueueComponent {
  protected readonly svc = inject(ArenaService);

  onSpace(event: Event, idx: number): void {
    event.preventDefault();
    this.svc.jumpBattle(idx);
  }
}
