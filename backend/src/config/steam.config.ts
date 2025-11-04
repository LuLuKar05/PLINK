import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: process.env.PORT || 3001,
  steamApiKey: process.env.STEAM_API_KEY || '',
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379',
  redisPassword: process.env.REDIS_PASSWORD,
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  nodeEnv: process.env.NODE_ENV || 'development',
  cacheTTL: parseInt(process.env.CACHE_TTL || '3600', 10),
};

export const steamApiConfig = {
  baseUrl: 'http://api.steampowered.com',
  endpoints: {
    playerSummaries: '/ISteamUser/GetPlayerSummaries/v0002/',
    ownedGames: '/IPlayerService/GetOwnedGames/v0001/',
    recentlyPlayedGames: '/IPlayerService/GetRecentlyPlayedGames/v0001/',
    playerAchievements: '/ISteamUserStats/GetPlayerAchievements/v0001/',
    gameSchema: '/ISteamUserStats/GetSchemaForGame/v2/',
    globalAchievementPercentages: '/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v0002/',
  },
};
