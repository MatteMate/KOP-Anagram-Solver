import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Difficulty } from '../types'; 

interface GameSettings {
  difficulty: Difficulty;
  timeLimit: number;
}

interface SettingsState {
  settings: GameSettings;
  updateSettings: (newSettings: Partial<GameSettings>) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      settings: {
        difficulty: 'medium',
        timeLimit: 60,
      },
      updateSettings: (newSettings) =>
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        })),
    }),
    {
      name: 'anagram-settings-storage',
    }
  )
);
