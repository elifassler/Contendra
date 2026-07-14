import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CardComponent } from '../card/card.component';

@Component({
  selector: 'app-match',
  standalone: true,
  imports: [CardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main class="match" aria-label="Battle match">
      <app-card side="A" />
      <div class="vs-col" aria-hidden="true">
        <div class="vs-line"></div>
        <div class="vs-mark">VS</div>
        <div class="vs-line"></div>
      </div>
      <app-card side="B" />
    </main>
  `,
})
export class MatchComponent {}
