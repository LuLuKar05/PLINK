// User Profile Types
export interface UserProfile {
  steamId: string;
  personaName: string;
  avatarUrl: string;
  profileUrl: string;
  accountAge: number;
  accountLevel?: number;
}

// Gaming Statistics Types
export interface GamingStatistics {
  totalGames: number;
  totalPlaytime: number;
  gamesPlayedThisYear: number;
  playtimeThisYear: number;
  averageDailyPlaytime: number;
  longestSession?: number;
}

// Game Types
export interface TopGame {
  appId: number;
  name: string;
  playtime: number;
  playtimePercentage: number;
  iconUrl: string;
  achievements?: {
    unlocked: number;
    total: number;
    percentage: number;
  };
}

export interface RecentGame {
  appId: number;
  name: string;
  playtime2Weeks: number;
}

// Spending Types
export interface EstimatedSpending {
  total: number;
  thisYear: number;
  breakdown: GamePrice[];
}

export interface GamePrice {
  appId: number;
  name: string;
  price: number;
}

// Achievement Types
export interface AchievementStats {
  total: {
    unlocked: number;
    available: number;
    percentage: number;
  };
  thisYear: {
    unlocked: number;
    percentage: number;
  };
  rarest: RareAchievement[];
  perfectGames: PerfectGame[];
  badges: Badge[];
  rarityScore: number;
  huntingEfficiency: number;
}

export interface RareAchievement {
  appId: number;
  gameName: string;
  achievementName: string;
  description: string;
  iconUrl: string;
  globalPercentage: number;
  unlockTime: number;
}

export interface PerfectGame {
  appId: number;
  name: string;
  achievementCount: number;
  iconUrl: string;
}

export interface Badge {
  badgeId: string;
  name: string;
  description: string;
  iconUrl: string;
  earnedDate: number;
}

// Main Wrapped Data Type
export interface WrappedData {
  profile: UserProfile;
  statistics: GamingStatistics;
  topGames: TopGame[];
  recentActivity: RecentGame[];
  estimatedSpending: EstimatedSpending;
  achievements: AchievementStats;
}

// Comparison Types
export interface ComparisonUser {
  steamId: string;
  personaName: string;
  avatarUrl: string;
}

export interface PlaytimeComparison {
  steamId: string;
  totalHours: number;
  rank: number;
}

export interface AchievementComparison {
  steamId: string;
  totalAchievements: number;
  completionRate: number;
  rarityScore: number;
  rank: number;
}

export interface SpendingComparison {
  steamId: string;
  estimatedTotal: number;
  rank: number;
}

export interface CommonGame {
  appId: number;
  name: string;
  iconUrl: string;
  userStats: UserGameStats[];
  totalCombinedPlaytime: number;
  mostPlayedBy: string;
  closestMatch: boolean;
}

export interface UserGameStats {
  steamId: string;
  playtimeMinutes: number;
  playtimeHours: number;
  achievementsUnlocked: number;
  achievementsTotal: number;
  completionPercentage: number;
  isTopPlayer: boolean;
}

export interface ComparisonHighlights {
  mostPlaytime: string;
  mostAchievements: string;
  rarestAchievements: string;
  biggestSpender: string;
  mostPerfectGames: string;
}

export interface ComparisonData {
  users: ComparisonUser[];
  comparison: {
    playtime: PlaytimeComparison[];
    achievements: AchievementComparison[];
    spending: SpendingComparison[];
    commonGames: {
      totalCommonGames: number;
      sharedLibraryPercentage: number;
      gamingBuddiesScore: number;
      games: CommonGame[];
    };
    badges: Array<{
      steamId: string;
      badges: string[];
    }>;
    highlights: ComparisonHighlights;
  };
}

// Rarity Tiers
export type RarityTier = 'ultra-rare' | 'very-rare' | 'rare' | 'uncommon' | 'common';

export function getRarityTier(percentage: number): RarityTier {
  if (percentage < 1) return 'ultra-rare';
  if (percentage < 5) return 'very-rare';
  if (percentage < 15) return 'rare';
  if (percentage < 50) return 'uncommon';
  return 'common';
}

export function getRarityColor(tier: RarityTier): string {
  const colors = {
    'ultra-rare': 'text-achievement-ultraRare',
    'very-rare': 'text-achievement-rare',
    'rare': 'text-blue-400',
    'uncommon': 'text-green-400',
    'common': 'text-gray-400',
  };
  return colors[tier];
}
