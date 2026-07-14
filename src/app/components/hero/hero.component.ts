import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ArenaService } from '../../services/arena.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hero" aria-label="Current battle">
      <div>
        <div class="hero-kicker">
          <span class="dot-live" aria-hidden="true"></span>
          <span>{{ svc.arenaConfig().label }}</span>
        </div>
        <div class="hero-title">Two portfolios.<br><span>One vote decides.</span></div>
      </div>

      <div class="timer-block">
        <div class="timer-num" [class.critical]="svc.timerCritical()">
          {{ svc.timerDisplay() }}
        </div>
        <div class="timer-tag">Time Left</div>
        <div
          class="timer-track"
          role="progressbar"
          [attr.aria-valuenow]="svc.timerPct()"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-label="Round time remaining"
        >
          <div
            class="timer-fill"
            [class.critical]="svc.timerCritical()"
            [style.width.%]="svc.timerPct()"
          ></div>
        </div>
        @if (svc.timerExpired()) {
          <div class="timer-expired" role="status">Time's up — voting closed</div>
        }
      </div>

      <div class="hero-right">
        <div class="vote-num">{{ svc.voteCount() }}</div>
        <div class="vote-tag">Votes this round</div>
        <span class="round-tag">Round {{ svc.battle().r }}</span>
      </div>
    </section>
  `,
})
export class HeroComponent {
  protected readonly svc = inject(ArenaService);
}
