import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ArenaService } from '../../services/arena.service';
import { ArenaKey } from '../../models/arena.models';

const ARENA_OPTIONS: { key: ArenaKey; label: string }[] = [
  { key: 'tech',       label: 'Tech' },
  { key: 'business',   label: 'Business' },
  { key: 'arts',       label: 'Arts' },
  { key: 'social',     label: 'Social Sciences' },
  { key: 'healthcare', label: 'Healthcare' },
];

@Component({
  selector: 'app-arena-rail',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="arena-rail-wrap">
      <div class="arena-rail" role="tablist" aria-label="Arena selection">
        @for (arena of options; track arena.key) {
          <button
            class="rail-btn"
            role="tab"
            [class.active]="svc.currentArena() === arena.key"
            [attr.aria-selected]="svc.currentArena() === arena.key"
            (click)="svc.switchArena(arena.key)"
          >{{ arena.label }}</button>
        }
      </div>
    </div>
  `,
})
export class ArenaRailComponent {
  protected readonly svc = inject(ArenaService);
  readonly options = ARENA_OPTIONS;
}
