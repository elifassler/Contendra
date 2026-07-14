import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ArenaService } from './services/arena.service';
import { NavComponent } from './components/nav/nav.component';
import { ArenaRailComponent } from './components/arena-rail/arena-rail.component';
import { HeroComponent } from './components/hero/hero.component';
import { MatchComponent } from './components/match/match.component';
import { QueueComponent } from './components/queue/queue.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavComponent, ArenaRailComponent, HeroComponent, MatchComponent, QueueComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [attr.data-arena]="svc.currentArena()">
      <div class="sr-only" aria-live="polite" aria-atomic="true">{{ svc.announcement() }}</div>
      <app-nav />
      <app-arena-rail />
      <app-hero />
      <app-match />
      @if (svc.voted()) {
        <app-queue />
      }
    </div>
  `,
})
export class AppComponent {
  protected readonly svc = inject(ArenaService);
}
