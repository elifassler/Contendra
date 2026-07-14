export type ArenaKey = 'tech' | 'business' | 'arts' | 'social' | 'healthcare';

export interface XpItem {
  n: string;
  d: string;
  b: string;
}

export interface Student {
  n: string;
  s: string;
  elo: number;
  tags: string[];
  xp: XpItem[];
  stats: string[];
  sl: string[];
}

export interface Battle {
  a: Student;
  b: Student;
  r: string;
  v: number;
}

export interface ArenaConfig {
  label: string;
  tagLabel: string;
  xpLabel: string;
  statLabel: string;
  battles: Battle[];
}

export interface QueueItem {
  vs: string;
  s: string;
  elo: string;
  t: string;
}
