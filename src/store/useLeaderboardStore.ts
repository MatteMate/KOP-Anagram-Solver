import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Difficulty } from '../types';

export interface GameResult {
  id: string;
  username: string;
  score: number;
  date: string;
  difficulty: Difficulty;
}

interface LeaderboardState {
  results: GameResult[];
  addResult: (result: Omit<GameResult, 'id' | 'date'>) => void;
  clearLeaderboard: () => void;
}

export const useLeaderboardStore = create<LeaderboardState>()(
  persist(
    (set) => ({
      results: [],
      addResult: (newResult) =>
        set((state) => ({
          results: [
            {
              ...newResult,
              id: Date.now().toString(),
              date: new Date().toISOString(),
            },
            ...state.results,
          ],
        })),
      clearLeaderboard: () => set({ results: [] }),
    }),
    {
      name: 'anagram-leaderboard-storage',
    }
  )
);
