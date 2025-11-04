import type { Request, Response } from 'express';

// Demo Steam ID for testing: 76561197960287930 (Gabe Newell's public profile)
const DEMO_STEAM_ID = '76561197960287930';

// Mock wrapped data for demo
export const getDemoWrapped = (_req: Request, res: Response) => {
  const mockData = {
    profile: {
      steamId: DEMO_STEAM_ID,
      personaName: 'DemoPlayer',
      avatarUrl: 'https://avatars.cloudflare.steamstatic.com/fef49e7fa7e1997310d705b2a6158ff8dc1cdfeb_full.jpg',
      profileUrl: `https://steamcommunity.com/profiles/${DEMO_STEAM_ID}`,
      accountAge: 20,
      accountLevel: 50,
    },
    statistics: {
      totalGames: 156,
      totalPlaytime: 2847,
      gamesPlayedThisYear: 42,
      playtimeThisYear: 486,
      averageDailyPlaytime: 8,
      longestSession: 12,
    },
    topGames: [
      {
        appId: 730,
        name: 'Counter-Strike 2',
        playtime: 62400,
        playtimePercentage: 36.5,
        iconUrl: 'https://cdn.cloudflare.steamstatic.com/steam/apps/730/header.jpg',
        achievements: { unlocked: 45, total: 100, percentage: 45 },
      },
      {
        appId: 570,
        name: 'Dota 2',
        playtime: 48600,
        playtimePercentage: 28.4,
        iconUrl: 'https://cdn.cloudflare.steamstatic.com/steam/apps/570/header.jpg',
        achievements: { unlocked: 23, total: 85, percentage: 27 },
      },
      {
        appId: 440,
        name: 'Team Fortress 2',
        playtime: 25200,
        playtimePercentage: 14.7,
        iconUrl: 'https://cdn.cloudflare.steamstatic.com/steam/apps/440/header.jpg',
        achievements: { unlocked: 78, total: 520, percentage: 15 },
      },
      {
        appId: 1938090,
        name: 'Call of Duty: Black Ops 6',
        playtime: 18000,
        playtimePercentage: 10.5,
        iconUrl: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1938090/header.jpg',
        achievements: { unlocked: 12, total: 50, percentage: 24 },
      },
      {
        appId: 271590,
        name: 'Grand Theft Auto V',
        playtime: 16200,
        playtimePercentage: 9.5,
        iconUrl: 'https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg',
        achievements: { unlocked: 34, total: 77, percentage: 44 },
      },
    ],
    recentActivity: [
      { appId: 730, name: 'Counter-Strike 2', playtime2Weeks: 2400 },
      { appId: 1938090, name: 'Call of Duty: Black Ops 6', playtime2Weeks: 1800 },
      { appId: 570, name: 'Dota 2', playtime2Weeks: 1200 },
    ],
    estimatedSpending: {
      total: 1847,
      thisYear: 234,
      breakdown: [
        { appId: 1938090, name: 'Call of Duty: Black Ops 6', price: 69.99 },
        { appId: 271590, name: 'Grand Theft Auto V', price: 29.99 },
        { appId: 1086940, name: 'Baldur\'s Gate 3', price: 59.99 },
      ],
    },
    achievements: {
      total: {
        unlocked: 1247,
        available: 3542,
        percentage: 35.2,
      },
      thisYear: {
        unlocked: 234,
        percentage: 6.6,
      },
      rarest: [
        {
          appId: 730,
          gameName: 'Counter-Strike 2',
          achievementName: 'The Dragon Awakes',
          description: 'Win a match with every weapon',
          iconUrl: 'https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/apps/730/achievement_icon.jpg',
          globalPercentage: 0.8,
          unlockTime: 1698876543,
        },
        {
          appId: 440,
          gameName: 'Team Fortress 2',
          achievementName: 'Chief of Staff',
          description: 'Achieve the highest rank',
          iconUrl: 'https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/apps/440/achievement_icon.jpg',
          globalPercentage: 1.2,
          unlockTime: 1696284543,
        },
        {
          appId: 570,
          gameName: 'Dota 2',
          achievementName: 'Legend Tier',
          description: 'Reach Legend rank',
          iconUrl: 'https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/apps/570/achievement_icon.jpg',
          globalPercentage: 2.5,
          unlockTime: 1693692543,
        },
      ],
      perfectGames: [
        {
          appId: 400,
          name: 'Portal',
          achievementCount: 15,
          iconUrl: 'https://cdn.cloudflare.steamstatic.com/steam/apps/400/header.jpg',
        },
        {
          appId: 620,
          name: 'Portal 2',
          achievementCount: 51,
          iconUrl: 'https://cdn.cloudflare.steamstatic.com/steam/apps/620/header.jpg',
        },
        {
          appId: 8930,
          name: 'Sid Meier\'s Civilization V',
          achievementCount: 287,
          iconUrl: 'https://cdn.cloudflare.steamstatic.com/steam/apps/8930/header.jpg',
        },
      ],
      badges: [
        {
          badgeId: 'completionist',
          name: 'Completionist',
          description: '10+ perfect games',
          iconUrl: '🏆',
          earnedDate: 1698876543,
        },
        {
          badgeId: 'rare-hunter',
          name: 'Rare Hunter',
          description: '50+ ultra-rare achievements',
          iconUrl: '💎',
          earnedDate: 1696284543,
        },
        {
          badgeId: 'achievement-master',
          name: 'Achievement Master',
          description: '1000+ total achievements',
          iconUrl: '⭐',
          earnedDate: 1693692543,
        },
      ],
      rarityScore: 87.5,
      huntingEfficiency: 5.6,
    },
  };

  res.json(mockData);
};

// Mock comparison data for demo
export const getDemoComparison = (_req: Request, res: Response) => {
  const mockComparison = {
    users: [
      {
        steamId: DEMO_STEAM_ID,
        personaName: 'DemoPlayer1',
        avatarUrl: 'https://avatars.cloudflare.steamstatic.com/fef49e7fa7e1997310d705b2a6158ff8dc1cdfeb_full.jpg',
      },
      {
        steamId: '76561197960287931',
        personaName: 'DemoPlayer2',
        avatarUrl: 'https://avatars.cloudflare.steamstatic.com/fef49e7fa7e1997310d705b2a6158ff8dc1cdfeb_full.jpg',
      },
      {
        steamId: '76561197960287932',
        personaName: 'DemoPlayer3',
        avatarUrl: 'https://avatars.cloudflare.steamstatic.com/fef49e7fa7e1997310d705b2a6158ff8dc1cdfeb_full.jpg',
      },
    ],
    comparison: {
      playtime: [
        { steamId: DEMO_STEAM_ID, totalHours: 2847, rank: 1 },
        { steamId: '76561197960287931', totalHours: 1923, rank: 2 },
        { steamId: '76561197960287932', totalHours: 1456, rank: 3 },
      ],
      achievements: [
        { steamId: DEMO_STEAM_ID, totalAchievements: 1247, completionRate: 35.2, rarityScore: 87.5, rank: 1 },
        { steamId: '76561197960287931', totalAchievements: 892, completionRate: 28.4, rarityScore: 64.2, rank: 2 },
        { steamId: '76561197960287932', totalAchievements: 654, completionRate: 22.1, rarityScore: 52.8, rank: 3 },
      ],
      spending: [
        { steamId: DEMO_STEAM_ID, estimatedTotal: 1847, rank: 1 },
        { steamId: '76561197960287931', estimatedTotal: 1234, rank: 2 },
        { steamId: '76561197960287932', estimatedTotal: 987, rank: 3 },
      ],
      commonGames: {
        totalCommonGames: 23,
        sharedLibraryPercentage: 68,
        gamingBuddiesScore: 72,
        games: [
          {
            appId: 730,
            name: 'Counter-Strike 2',
            iconUrl: 'https://cdn.cloudflare.steamstatic.com/steam/apps/730/header.jpg',
            userStats: [
              {
                steamId: DEMO_STEAM_ID,
                playtimeMinutes: 62400,
                playtimeHours: 1040,
                achievementsUnlocked: 45,
                achievementsTotal: 100,
                completionPercentage: 45,
                isTopPlayer: true,
              },
              {
                steamId: '76561197960287931',
                playtimeMinutes: 48600,
                playtimeHours: 810,
                achievementsUnlocked: 38,
                achievementsTotal: 100,
                completionPercentage: 38,
                isTopPlayer: false,
              },
              {
                steamId: '76561197960287932',
                playtimeMinutes: 32400,
                playtimeHours: 540,
                achievementsUnlocked: 28,
                achievementsTotal: 100,
                completionPercentage: 28,
                isTopPlayer: false,
              },
            ],
            totalCombinedPlaytime: 143400,
            mostPlayedBy: DEMO_STEAM_ID,
            closestMatch: false,
          },
          {
            appId: 570,
            name: 'Dota 2',
            iconUrl: 'https://cdn.cloudflare.steamstatic.com/steam/apps/570/header.jpg',
            userStats: [
              {
                steamId: DEMO_STEAM_ID,
                playtimeMinutes: 48600,
                playtimeHours: 810,
                achievementsUnlocked: 23,
                achievementsTotal: 85,
                completionPercentage: 27,
                isTopPlayer: false,
              },
              {
                steamId: '76561197960287931',
                playtimeMinutes: 52200,
                playtimeHours: 870,
                achievementsUnlocked: 31,
                achievementsTotal: 85,
                completionPercentage: 36,
                isTopPlayer: true,
              },
              {
                steamId: '76561197960287932',
                playtimeMinutes: 45600,
                playtimeHours: 760,
                achievementsUnlocked: 19,
                achievementsTotal: 85,
                completionPercentage: 22,
                isTopPlayer: false,
              },
            ],
            totalCombinedPlaytime: 146400,
            mostPlayedBy: '76561197960287931',
            closestMatch: true,
          },
        ],
      },
      badges: [
        { steamId: DEMO_STEAM_ID, badges: ['Completionist', 'Rare Hunter', 'Achievement Master'] },
        { steamId: '76561197960287931', badges: ['Rare Hunter'] },
        { steamId: '76561197960287932', badges: ['Collector'] },
      ],
      highlights: {
        mostPlaytime: DEMO_STEAM_ID,
        mostAchievements: DEMO_STEAM_ID,
        rarestAchievements: DEMO_STEAM_ID,
        biggestSpender: DEMO_STEAM_ID,
        mostPerfectGames: DEMO_STEAM_ID,
      },
    },
  };

  res.json(mockComparison);
};
