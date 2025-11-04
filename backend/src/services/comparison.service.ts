import { steamAPIService } from './steamAPI.service';
import { ComparisonData, ComparisonUser, CommonGame, UserGameStats } from '../types/steam.types';

export class ComparisonService {
  async compareUsers(steamIds: string[]): Promise<ComparisonData> {
    if (steamIds.length < 2 || steamIds.length > 5) {
      throw new Error('Comparison requires 2-5 Steam IDs');
    }

    // Fetch player data for all users
    const [playerSummaries, ...gamesData] = await Promise.all([
      steamAPIService.getPlayerSummaries(steamIds),
      ...steamIds.map((id) => steamAPIService.getOwnedGames(id)),
    ]);

    const users: ComparisonUser[] = playerSummaries.map((player) => ({
      steamId: player.steamid,
      personaName: player.personaname,
      avatarUrl: player.avatarfull || player.avatarmedium || player.avatar,
    }));

    // Calculate playtime comparison
    const playtimeComparison = steamIds.map((steamId, index) => {
      const games = gamesData[index];
      const totalMinutes = games.reduce((sum: number, game: any) => sum + game.playtime_forever, 0);
      return {
        steamId,
        totalHours: Math.round(totalMinutes / 60),
        rank: 0,
      };
    });

    // Rank by playtime
    playtimeComparison.sort((a, b) => b.totalHours - a.totalHours);
    playtimeComparison.forEach((item, index) => {
      item.rank = index + 1;
    });

    // Find common games
    const commonGames = this.findCommonGames(steamIds, gamesData);

    // Calculate achievement comparison (simplified)
    const achievementComparison = steamIds.map((steamId) => ({
      steamId,
      totalAchievements: 0, // Would need full achievement calculation
      completionRate: 0,
      rarityScore: 0,
      rank: 0,
    }));

    return {
      users,
      comparison: {
        playtime: playtimeComparison,
        achievements: achievementComparison,
        commonGames: {
          totalCommonGames: commonGames.length,
          games: commonGames,
        },
      },
    };
  }

  private findCommonGames(steamIds: string[], gamesData: any[]): CommonGame[] {
    if (gamesData.length === 0) return [];

    // Create a map of appId to game occurrences
    const gameMap = new Map<number, any[]>();

    gamesData.forEach((userGames, userIndex) => {
      userGames.forEach((game: any) => {
        if (!gameMap.has(game.appid)) {
          gameMap.set(game.appid, []);
        }
        gameMap.get(game.appid)!.push({
          steamId: steamIds[userIndex],
          game,
        });
      });
    });

    // Filter games that appear for at least 2 users
    const commonGames: CommonGame[] = [];

    gameMap.forEach((occurrences, appId) => {
      if (occurrences.length >= 2) {
        const userStats: UserGameStats[] = occurrences.map((occ) => {
          const playtimeMinutes = occ.game.playtime_forever;
          return {
            steamId: occ.steamId,
            playtimeMinutes,
            playtimeHours: Math.round(playtimeMinutes / 60),
            achievementsUnlocked: 0, // Would need achievement data
            achievementsTotal: 0,
            completionPercentage: 0,
            isTopPlayer: false,
          };
        });

        // Determine top player
        const maxPlaytime = Math.max(...userStats.map((s) => s.playtimeMinutes));
        userStats.forEach((stat) => {
          if (stat.playtimeMinutes === maxPlaytime) {
            stat.isTopPlayer = true;
          }
        });

        const totalCombined = userStats.reduce((sum, stat) => sum + stat.playtimeMinutes, 0);
        const firstGame = occurrences[0].game;

        commonGames.push({
          appId,
          name: firstGame.name,
          iconUrl: firstGame.img_icon_url
            ? `https://media.steampowered.com/steamcommunity/public/images/apps/${appId}/${firstGame.img_icon_url}.jpg`
            : '',
          userStats,
          totalCombinedPlaytime: Math.round(totalCombined / 60),
          mostPlayedBy: userStats.find((s) => s.isTopPlayer)?.steamId || '',
        });
      }
    });

    // Sort by total combined playtime
    commonGames.sort((a, b) => b.totalCombinedPlaytime - a.totalCombinedPlaytime);

    return commonGames.slice(0, 50); // Limit to top 50 common games
  }
}

export const comparisonService = new ComparisonService();
