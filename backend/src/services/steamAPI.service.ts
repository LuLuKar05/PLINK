import axios from 'axios';
import { config, steamApiConfig } from '../config/steam.config';
import {
  SteamPlayerSummary,
  SteamGame,
  SteamAchievement,
  AchievementSchema,
  GlobalAchievementPercentage,
} from '../types/steam.types';
import { cacheService } from '../utils/cache.util';

export class SteamAPIService {
  private apiKey: string;
  private baseUrl: string;

  constructor() {
    this.apiKey = config.steamApiKey;
    this.baseUrl = steamApiConfig.baseUrl;

    // Only require API key for non-demo endpoints
    // Demo mode works without API key
    if (!this.apiKey) {
      console.warn('⚠️  Steam API key is not configured. Only demo endpoints will work.');
    }
  }

  async getPlayerSummaries(steamIds: string[]): Promise<SteamPlayerSummary[]> {
    if (!this.apiKey) {
      throw new Error('Steam API key is required for this endpoint. Use demo mode instead.');
    }
    
    const cacheKey = `player:summary:${steamIds.join(',')}`;
    const cached = await cacheService.get<SteamPlayerSummary[]>(cacheKey);
    if (cached) return cached;

    try {
      const url = `${this.baseUrl}${steamApiConfig.endpoints.playerSummaries}`;
      const response = await axios.get(url, {
        params: {
          key: this.apiKey,
          steamids: steamIds.join(','),
        },
      });

      const players = response.data.response?.players || [];
      await cacheService.set(cacheKey, players, 3600); // 1 hour
      return players;
    } catch (error) {
      console.error('Error fetching player summaries:', error);
      throw new Error('Failed to fetch player data from Steam API');
    }
  }

  async getOwnedGames(steamId: string): Promise<SteamGame[]> {
    if (!this.apiKey) {
      throw new Error('Steam API key is required for this endpoint. Use demo mode instead.');
    }
    
    const cacheKey = `user:${steamId}:games`;
    const cached = await cacheService.get<SteamGame[]>(cacheKey);
    if (cached) return cached;

    try {
      const url = `${this.baseUrl}${steamApiConfig.endpoints.ownedGames}`;
      const response = await axios.get(url, {
        params: {
          key: this.apiKey,
          steamid: steamId,
          include_appinfo: 1,
          include_played_free_games: 1,
        },
      });

      const games = response.data.response?.games || [];
      await cacheService.set(cacheKey, games, 3600); // 1 hour
      return games;
    } catch (error) {
      console.error('Error fetching owned games:', error);
      throw new Error('Failed to fetch game library from Steam API');
    }
  }

  async getRecentlyPlayedGames(steamId: string, count: number = 5): Promise<SteamGame[]> {
    if (!this.apiKey) {
      throw new Error('Steam API key is required for this endpoint. Use demo mode instead.');
    }
    
    try {
      const url = `${this.baseUrl}${steamApiConfig.endpoints.recentlyPlayedGames}`;
      const response = await axios.get(url, {
        params: {
          key: this.apiKey,
          steamid: steamId,
          count,
        },
      });

      return response.data.response?.games || [];
    } catch (error) {
      console.error('Error fetching recently played games:', error);
      return [];
    }
  }

  async getPlayerAchievements(steamId: string, appId: number): Promise<SteamAchievement[]> {
    if (!this.apiKey) {
      throw new Error('Steam API key is required for this endpoint. Use demo mode instead.');
    }
    
    const cacheKey = `user:${steamId}:achievements:${appId}`;
    const cached = await cacheService.get<SteamAchievement[]>(cacheKey);
    if (cached) return cached;

    try {
      const url = `${this.baseUrl}${steamApiConfig.endpoints.playerAchievements}`;
      const response = await axios.get(url, {
        params: {
          key: this.apiKey,
          steamid: steamId,
          appid: appId,
        },
      });

      const achievements = response.data.playerstats?.achievements || [];
      await cacheService.set(cacheKey, achievements, 3600); // 1 hour
      return achievements;
    } catch (error) {
      // Game might not have achievements or profile is private
      return [];
    }
  }

  async getGameSchema(appId: number): Promise<AchievementSchema[]> {
    const cacheKey = `game:${appId}:schema`;
    const cached = await cacheService.get<AchievementSchema[]>(cacheKey);
    if (cached) return cached;

    try {
      const url = `${this.baseUrl}${steamApiConfig.endpoints.gameSchema}`;
      const response = await axios.get(url, {
        params: {
          key: this.apiKey,
          appid: appId,
        },
      });

      const schema = response.data.game?.availableGameStats?.achievements || [];
      await cacheService.set(cacheKey, schema, 86400); // 24 hours
      return schema;
    } catch (error) {
      return [];
    }
  }

  async getGlobalAchievementPercentages(appId: number): Promise<GlobalAchievementPercentage[]> {
    const cacheKey = `game:${appId}:global-stats`;
    const cached = await cacheService.get<GlobalAchievementPercentage[]>(cacheKey);
    if (cached) return cached;

    try {
      const url = `${this.baseUrl}${steamApiConfig.endpoints.globalAchievementPercentages}`;
      const response = await axios.get(url, {
        params: {
          gameid: appId,
        },
      });

      const percentages = response.data.achievementpercentages?.achievements || [];
      await cacheService.set(cacheKey, percentages, 86400); // 24 hours
      return percentages;
    } catch (error) {
      return [];
    }
  }
}

export const steamAPIService = new SteamAPIService();
