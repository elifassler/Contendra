import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ArenaService } from '../../services/arena.service';

@Component({
  selector: 'app-nav',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav aria-label="Main navigation">
      <div class="nav-logo">
        <span class="dot" aria-hidden="true"></span>
        Tech's Next Up
      </div>
      <nav class="nav-links" aria-label="Site sections">
        <button type="button">Dashboard</button>
        <button type="button">Leaderboard</button>
        <button type="button">Profile</button>
      </nav>
      <div class="nav-elo" aria-label="Your current ELO: 1340">ELO 1340</div>
    </nav>
  `,
})
export class NavComponent {
  protected readonly svc = inject(ArenaService);
}
