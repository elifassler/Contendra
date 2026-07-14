import {
  ChangeDetectionStrategy, Component,
  computed, inject, input, signal,
} from '@angular/core';
import { ArenaService } from '../../services/arena.service';

@Component({
  selector: 'app-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article
      class="card"
      [class.win]="cardState() === 'win'"
      [class.lose]="cardState() === 'lose'"
      [class.win-pulse]="pulsing()"
      [attr.aria-hidden]="cardState() === 'lose' ? 'true' : null"
    >
      <div class="card-top">
        <div>
          <div class="student-name">{{ student().n }}</div>
          <div class="student-school">{{ student().s }}</div>
        </div>
        <div class="elo-display">
          <div class="elo-num">{{ student().elo }}</div>
          <div class="elo-tag">ELO</div>
        </div>
      </div>

      <div class="label-row">{{ svc.arenaConfig().tagLabel }}</div>
      <div class="tags">
        @for (tag of student().tags; track tag) {
          <span class="tag">{{ tag }}</span>
        }
      </div>

      <div class="divider" role="separator"></div>
      <div class="label-row">{{ svc.arenaConfig().xpLabel }}</div>
      <div class="xp-list">
        @for (xp of student().xp; track xp.n) {
          <div class="xp-item">
            <div>
              <div class="xp-name">{{ xp.n }}</div>
              <div class="xp-desc">{{ xp.d }}</div>
            </div>
            <div class="xp-badge">{{ xp.b }}</div>
          </div>
        }
      </div>

      <div class="divider" role="separator"></div>
      <div class="label-row">{{ svc.arenaConfig().statLabel }}</div>
      <div class="stat-trio">
        @for (stat of student().stats; track $index) {
          <div class="stat-cell">
            <div class="stat-n">{{ stat }}</div>
            <div class="stat-l">{{ student().sl[$index] }}</div>
          </div>
        }
      </div>

      <button
        class="vote-btn"
        type="button"
        [class.done]="svc.voted() || svc.timerExpired()"
        [disabled]="svc.voted() || svc.timerExpired()"
        (click)="onVote()"
      >
        <span>{{ voteLabel() }}</span>
        @if (!svc.voted() && !svc.timerExpired()) {
          <span class="vote-elo-hint" aria-hidden="true">{{ eloHint() }}</span>
        }
      </button>
    </article>
  `,
})
export class CardComponent {
  protected readonly svc = inject(ArenaService);

  readonly side    = input.required<'A' | 'B'>();
  readonly pulsing = signal(false);

  readonly student = computed(() => {
    const b = this.svc.battle();
    return this.side() === 'A' ? b.a : b.b;
  });

  readonly opponent = computed(() => {
    const b = this.svc.battle();
    return this.side() === 'A' ? b.b : b.a;
  });

  readonly cardState = computed<'idle' | 'win' | 'lose'>(() => {
    if (!this.svc.voted()) return 'idle';
    return this.svc.winnerSide() === this.side() ? 'win' : 'lose';
  });

  readonly voteLabel = computed(() => {
    const first = this.student().n.split(' ')[0];
    if (!this.svc.voted()) return `Vote ${first}`;
    return this.svc.winnerSide() === this.side() ? 'Voted' : `Vote ${first}`;
  });

  readonly eloHint = computed(() => {
    const my  = this.student().elo;
    const opp = this.opponent().elo;
    const expected = 1 / (1 + Math.pow(10, (opp - my) / 400));
    const gain = Math.max(1, Math.round(32 * (1 - expected)));
    return `+${gain} ELO if correct`;
  });

  onVote(): void {
    const side = this.side();
    this.svc.vote(side);
    if (this.svc.winnerSide() === side) {
      this.pulsing.set(true);
      setTimeout(() => this.pulsing.set(false), 300);
    }
  }
}
