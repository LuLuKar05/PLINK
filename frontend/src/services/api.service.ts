import axios from 'axios';
import type { WrappedData, ComparisonData } from '../types/wrapped.types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 seconds
  headers: {
    'Content-Type': 'application/json',
  },
});

// Error handling interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Server responded with error status
      const message = error.response.data?.message || error.response.data?.error || 'An error occurred';
      throw new Error(message);
    } else if (error.request) {
      // Request made but no response
      throw new Error('No response from server. Please check your connection.');
    } else {
      // Something else happened
      throw new Error(error.message || 'An unexpected error occurred');
    }
  }
);

/**
 * Get wrapped data for a Steam user
 */
export async function getWrappedData(steamId: string): Promise<WrappedData> {
  try {
    const response = await api.get<WrappedData>(`/api/wrapped/${steamId}`);
    return response.data;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to fetch wrapped data');
  }
}

/**
 * Get detailed achievement data for a specific game
 */
export async function getGameAchievements(steamId: string, appId: number) {
  try {
    const response = await api.get(`/api/achievements/${steamId}/${appId}`);
    return response.data;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to fetch achievement data');
  }
}

/**
 * Compare multiple users
 */
export async function compareUsers(steamIds: string[]): Promise<ComparisonData> {
  try {
    const response = await api.post<ComparisonData>('/api/compare', { steamIds });
    return response.data;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to compare users');
  }
}

/**
 * Get cached comparison by ID
 */
export async function getComparison(comparisonId: string): Promise<ComparisonData> {
  try {
    const response = await api.get<ComparisonData>(`/api/compare/${comparisonId}`);
    return response.data;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to fetch comparison data');
  }
}

/**
 * Validate Steam ID format
 */
export function isValidSteamId(steamId: string): boolean {
  // Steam ID 64 format: 17 digits starting with 7656119...
  const steamId64Pattern = /^765611\d{11}$/;
  return steamId64Pattern.test(steamId);
}

/**
 * Extract Steam ID from profile URL
 */
export function extractSteamId(input: string): string | null {
  // If it's already a Steam ID, return it
  if (isValidSteamId(input)) {
    return input;
  }

  // Try to extract from URL patterns
  const patterns = [
    /steamcommunity\.com\/profiles\/(\d{17})/,
    /steamcommunity\.com\/id\/([^\/]+)/,
  ];

  for (const pattern of patterns) {
    const match = input.match(pattern);
    if (match) {
      return match[1];
    }
  }

  return null;
}

export default api;
