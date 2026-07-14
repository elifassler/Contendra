import { Injectable, computed, signal } from '@angular/core';
import { ArenaConfig, ArenaKey, Battle, QueueItem } from '../models/arena.models';
import { ARENA_DATA, QUEUE_DATA } from '../data/arena.data';

@Injectable({ providedIn: 'root' })
export class ArenaService {
  readonly currentArena  = signal<ArenaKey>('tech');
  readonly currentBattleIdx = signal<number>(0);
  readonly voted         = signal<boolean>(false);
  readonly winnerSide    = signal<'A' | 'B' | null>(null);
  readonly voteCount     = signal<number>(ARENA_DATA['tech'].battles[0].v);
  readonly timerSeconds  = signal<number>(180);
  readonly announcement  = signal<string>('');

  readonly arenaConfig = computed<ArenaConfig>(() => ARENA_DATA[this.currentArena()]);
  readonly battle      = computed<Battle>(() => {
    const cfg = this.arenaConfig();
    return cfg.battles[this.currentBattleIdx() % cfg.battles.length];
  });
  readonly queueItems  = computed<QueueItem[]>(() => QUEUE_DATA[this.currentArena()]);
  readonly timerDisplay = computed<string>(() => {
    const s = this.timerSeconds();
    return `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;
  });
  readonly timerPct      = computed<number>(() => Math.round(this.timerSeconds() / 300 * 100));
  readonly timerCritical = computed<boolean>(() => this.timerSeconds() < 30 && this.timerSeconds() > 0);
  readonly timerExpired  = computed<boolean>(() => this.timerSeconds() === 0 && !this.voted());

  private timerHandle: ReturnType<typeof setInterval> | null = null;

  constructor() {
    this.startTimer();
  }

  switchArena(arena: ArenaKey): void {
    this.currentArena.set(arena);
    this.currentBattleIdx.set(0);
    this.voted.set(false);
    this.winnerSide.set(null);
    this.voteCount.set(ARENA_DATA[arena].battles[0].v);
    this.startTimer();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  vote(side: 'A' | 'B'): void {
    if (this.voted()) return;
    this.winnerSide.set(side);
    this.voted.set(true);
    const target = this.voteCount() + 1;
    this.countUp(target);
    const winner = side === 'A' ? this.battle().a.n : this.battle().b.n;
    this.pushAnnouncement(`Voted for ${winner}. Total votes: ${target}.`);
  }

  jumpBattle(idx: number): void {
    const nextIdx = idx + 1;
    this.currentBattleIdx.set(nextIdx);
    this.voted.set(false);
    this.winnerSide.set(null);
    const cfg = this.arenaConfig();
    this.voteCount.set(cfg.battles[nextIdx % cfg.battles.length].v);
    this.startTimer();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private startTimer(): void {
    if (this.timerHandle !== null) clearInterval(this.timerHandle);
    this.timerSeconds.set(180);
    this.timerHandle = setInterval(() => {
      const s = this.timerSeconds();
      if (s > 0) {
        this.timerSeconds.set(s - 1);
      } else {
        clearInterval(this.timerHandle!);
        this.timerHandle = null;
        if (!this.voted()) {
          this.pushAnnouncement('Time expired. Voting is closed for this round.');
        }
      }
    }, 1000);
  }

  private countUp(target: number): void {
    const start = this.voteCount();
    const steps = 8;
    let step = 0;
    const id = setInterval(() => {
      step++;
      this.voteCount.set(Math.round(start + (target - start) * step / steps));
      if (step >= steps) clearInterval(id);
    }, 40);
  }

  private pushAnnouncement(msg: string): void {
    this.announcement.set('');
    setTimeout(() => this.announcement.set(msg), 50);
  }
}
