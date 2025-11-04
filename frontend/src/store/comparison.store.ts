import { create } from 'zustand';
import type { ComparisonData } from '../types/wrapped.types';

interface ComparisonState {
  steamIds: string[];
  comparisonData: ComparisonData | null;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  addSteamId: (steamId: string) => void;
  removeSteamId: (steamId: string) => void;
  clearSteamIds: () => void;
  setComparisonData: (data: ComparisonData | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export const useComparisonStore = create<ComparisonState>((set) => ({
  steamIds: [],
  comparisonData: null,
  isLoading: false,
  error: null,

  addSteamId: (steamId) =>
    set((state) => {
      // Max 5 users
      if (state.steamIds.length >= 5) {
        return { error: 'Maximum 5 users allowed for comparison' };
      }
      
      // Don't add duplicates
      if (state.steamIds.includes(steamId)) {
        return { error: 'User already added to comparison' };
      }

      return {
        steamIds: [...state.steamIds, steamId],
        error: null,
      };
    }),

  removeSteamId: (steamId) =>
    set((state) => ({
      steamIds: state.steamIds.filter((id) => id !== steamId),
      error: null,
    })),

  clearSteamIds: () =>
    set({
      steamIds: [],
      error: null,
    }),

  setComparisonData: (data) =>
    set({
      comparisonData: data,
      error: null,
    }),

  setLoading: (loading) =>
    set({
      isLoading: loading,
    }),

  setError: (error) =>
    set({
      error,
      isLoading: false,
    }),

  reset: () =>
    set({
      steamIds: [],
      comparisonData: null,
      isLoading: false,
      error: null,
    }),
}));
