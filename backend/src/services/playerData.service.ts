import { steamAPIService } from './steamAPI.service';
import {
  WrappedData,
  WrappedProfile,
  WrappedStatistics,
  TopGame,
  AchievementData,
  RareAchievement,
  PerfectGame,
} from '../types/steam.types';

export class PlayerDataService {
  async getWrappedData(steamId: string): Promise<WrappedData> {
    // Fetch all data in parallel
    const [playerSummaries, ownedGames] = await Promise.all([
      steamAPIService.getPlayerSummaries([steamId]),
      steamAPIService.getOwnedGames(steamId),
    ]);

    if (!playerSummaries || playerSummaries.length === 0) {
      throw new Error('Player not found or profile is private');
    }

    const player = playerSummaries[0];
    const profile = this.buildProfile(player);
    const statistics = this.calculateStatistics(ownedGames);
    const topGames = this.getTopGames(ownedGames);

    // Fetch achievements for top games
    const achievementData = await this.calculateAchievements(steamId, ownedGames);

    return {
      profile,
      statistics,
      topGames,
      achievements: achievementData,
    };
  }

  private buildProfile(player: any): WrappedProfile {
    const accountAge = player.timecreated
      ? Math.floor((Date.now() / 1000 - player.timecreated) / (365 * 24 * 60 * 60))
      : 0;

    return {
      steamId: player.steamid,
      personaName: player.personaname,
      avatarUrl: player.avatarfull || player.avatarmedium || player.avatar,
      profileUrl: player.profileurl,
      accountAge,
    };
  }

  private calculateStatistics(games: any[]): WrappedStatistics {
    const totalPlaytime = games.reduce((sum, game) => sum + game.playtime_forever, 0);

    // Estimate this year's playtime (games with 2 week playtime data)
    const recentGames = games.filter((game) => game.playtime_2weeks);
    const playtimeThisYear = recentGames.reduce((sum, game) => sum + game.playtime_2weeks, 0) * 26; // Rough estimate

    return {
      totalGames: games.length,
      totalPlaytime: Math.round(totalPlaytime / 60), // Convert to hours
      gamesPlayedThisYear: recentGames.length,
      playtimeThisYear: Math.round(playtimeThisYear / 60),
      averageDailyPlaytime: Math.round(totalPlaytime / 60 / 365), // Rough average
    };
  }

  private getTopGames(games: any[], limit: number = 5): TopGame[] {
    const totalPlaytime = games.reduce((sum, game) => sum + game.playtime_forever, 0);

    return games
      .filter((game) => game.playtime_forever > 0)
      .sort((a, b) => b.playtime_forever - a.playtime_forever)
      .slice(0, limit)
      .map((game) => ({
        appId: game.appid,
        name: game.name,
        playtime: Math.round(game.playtime_forever / 60), // Convert to hours
        playtimePercentage: Math.round((game.playtime_forever / totalPlaytime) * 100),
        iconUrl: game.img_icon_url
          ? `https://media.steampowered.com/steamcommunity/public/images/apps/${game.appid}/${game.img_icon_url}.jpg`
          : '',
      }));
  }

  private async calculateAchievements(steamId: string, games: any[]): Promise<AchievementData> {
    let totalUnlocked = 0;
    let totalAvailable = 0;
    const rarest: RareAchievement[] = [];
    const perfectGames: PerfectGame[] = [];

    // Check achievements for games with stats
    const gamesWithStats = games
      .filter((game) => game.has_community_visible_stats)
      .slice(0, 20); // Limit to avoid rate limits

    for (const game of gamesWithStats) {
      try {
        const [achievements, schema, globalStats] = await Promise.all([
          steamAPIService.getPlayerAchievements(steamId, game.appid),
          steamAPIService.getGameSchema(game.appid),
          steamAPIService.getGlobalAchievementPercentages(game.appid),
        ]);

        if (!achievements || achievements.length === 0) continue;

        const unlocked = achievements.filter((a) => a.achieved === 1);
        totalUnlocked += unlocked.length;
        totalAvailable += achievements.length;

        // Check for perfect game
        if (unlocked.length === achievements.length && achievements.length > 0) {
          perfectGames.push({
            appId: game.appid,
            name: game.name,
            achievementCount: achievements.length,
            iconUrl: game.img_icon_url
              ? `https://media.steampowered.com/steamcommunity/public/images/apps/${game.appid}/${game.img_icon_url}.jpg`
              : '',
          });
        }

        // Find rare achievements
        for (const achievement of unlocked) {
          const schemaData = schema.find((s: any) => s.name === achievement.apiname);
          const globalData = globalStats.find((g: any) => g.name === achievement.apiname);

          if (globalData && globalData.percent < 5) {
            // Rare: less than 5%
            rarest.push({
              appId: game.appid,
              gameName: game.name,
              achievementName: schemaData?.displayName || achievement.apiname,
              description: schemaData?.description || '',
              iconUrl: schemaData?.icon || '',
              globalPercentage: globalData.percent,
              unlockTime: achievement.unlocktime,
            });
          }
        }
      } catch (error) {
        // Skip games with errors
        continue;
      }
    }

    // Sort rarest achievements by percentage
    rarest.sort((a, b) => a.globalPercentage - b.globalPercentage);

    // Calculate rarity score
    const rarityScore = rarest.reduce((sum, ach) => sum + (100 - ach.globalPercentage), 0);

    return {
      total: {
        unlocked: totalUnlocked,
        available: totalAvailable,
        percentage: totalAvailable > 0 ? Math.round((totalUnlocked / totalAvailable) * 100) : 0,
      },
      thisYear: {
        unlocked: totalUnlocked, // Simplified - would need unlock time analysis
        percentage: totalAvailable > 0 ? Math.round((totalUnlocked / totalAvailable) * 100) : 0,
      },
      rarest: rarest.slice(0, 10),
      perfectGames,
      rarityScore: Math.round(rarityScore),
    };
  }
}

export const playerDataService = new PlayerDataService();
