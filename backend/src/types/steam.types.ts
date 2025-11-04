// TypeScript types for Steam API responses and application data

export interface SteamPlayerSummary {
  steamid: string;
  personaname: string;
  profileurl: string;
  avatar: string;
  avatarmedium: string;
  avatarfull: string;
  personastate: number;
  communityvisibilitystate: number;
  profilestate?: number;
  lastlogoff?: number;
  commentpermission?: number;
  realname?: string;
  timecreated?: number;
  loccountrycode?: string;
}

export interface SteamGame {
  appid: number;
  name: string;
  playtime_forever: number;
  playtime_2weeks?: number;
  img_icon_url: string;
  img_logo_url?: string;
  has_community_visible_stats?: boolean;
}

export interface SteamAchievement {
  apiname: string;
  achieved: number;
  unlocktime: number;
  name?: string;
  description?: string;
}

export interface AchievementSchema {
  name: string;
  displayName: string;
  description: string;
  icon: string;
  icongray: string;
}

export interface GlobalAchievementPercentage {
  name: string;
  percent: number;
}

export interface WrappedProfile {
  steamId: string;
  personaName: string;
  avatarUrl: string;
  profileUrl: string;
  accountAge: number;
}

export interface WrappedStatistics {
  totalGames: number;
  totalPlaytime: number;
  gamesPlayedThisYear: number;
  playtimeThisYear: number;
  averageDailyPlaytime: number;
}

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

export interface AchievementData {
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
  rarityScore: number;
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

export interface WrappedData {
  profile: WrappedProfile;
  statistics: WrappedStatistics;
  topGames: TopGame[];
  achievements: AchievementData;
}

export interface ComparisonUser {
  steamId: string;
  personaName: string;
  avatarUrl: string;
}

export interface CommonGame {
  appId: number;
  name: string;
  iconUrl: string;
  userStats: UserGameStats[];
  totalCombinedPlaytime: number;
  mostPlayedBy: string;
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

export interface ComparisonData {
  users: ComparisonUser[];
  comparison: {
    playtime: Array<{ steamId: string; totalHours: number; rank: number }>;
    achievements: Array<{
      steamId: string;
      totalAchievements: number;
      completionRate: number;
      rarityScore: number;
      rank: number;
    }>;
    commonGames: {
      totalCommonGames: number;
      games: CommonGame[];
    };
  };
}
