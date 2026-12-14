import type { SportifyWinner, WinnerPosition } from '@/types/database';

export type StaticSportifyWinner = Omit<SportifyWinner, 'id' | 'created_at' | 'updated_at'>;

/** Sports offered at Sportify; suggestions in the admin form, not a constraint. */
export const SPORTIFY_SPORTS = ['Cricket', 'Badminton', 'PickleBall', 'Carrom'] as const;

export const POSITION_LABELS: Record<WinnerPosition, string> = {
  winner: 'Winner',
  runner_up: 'Runner-up',
  third: 'Third place',
  special: 'Special award',
};

/** Results are entered in the CMS; there is no bundled fallback yet. */
export const SPORTIFY_WINNERS: StaticSportifyWinner[] = [];
