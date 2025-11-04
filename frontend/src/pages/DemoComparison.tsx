import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import LoadingSpinner from '../components/LoadingSpinner';
import WrappedCard from '../components/WrappedCard';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

interface User {
  steamId: string;
  personaName: string;
  avatarUrl: string;
}

interface ComparisonData {
  users: User[];
  comparison: {
    playtime: Array<{ steamId: string; totalHours: number; rank: number }>;
    achievements: Array<{
      steamId: string;
      totalAchievements: number;
      completionRate: number;
      rarityScore: number;
      rank: number;
    }>;
    spending: Array<{ steamId: string; estimatedTotal: number; rank: number }>;
    commonGames: {
      totalCommonGames: number;
      sharedLibraryPercentage: number;
      gamingBuddiesScore: number;
      games: Array<{
        appId: number;
        name: string;
        iconUrl: string;
        userStats: Array<{
          steamId: string;
          playtimeHours: number;
          achievementsUnlocked: number;
          achievementsTotal: number;
          completionPercentage: number;
          isTopPlayer: boolean;
        }>;
        totalCombinedPlaytime: number;
        mostPlayedBy: string;
        closestMatch: boolean;
      }>;
    };
    badges: Array<{ steamId: string; badges: string[] }>;
    highlights: {
      mostPlaytime: string;
      mostAchievements: string;
      rarestAchievements: string;
      biggestSpender: string;
      mostPerfectGames: string;
    };
  };
}

export default function DemoComparison() {
  const navigate = useNavigate();
  const [data, setData] = useState<ComparisonData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDemoComparison = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE_URL}/api/demo/compare`);
        setData(response.data);
      } catch (err) {
        setError('Failed to load demo comparison');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDemoComparison();
  }, []);

  if (loading) {
    return <LoadingSpinner message="Loading comparison..." />;
  }

  if (error || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-steam-primary px-4">
        <WrappedCard>
          <h2 className="text-2xl font-bold text-red-400 mb-4">Error</h2>
          <p className="text-steam-text mb-6">{error || 'No data available'}</p>
          <button
            onClick={() => navigate('/')}
            className="bg-steam-accent hover:bg-steam-accent/80 text-steam-primary font-bold py-3 px-6 rounded-lg transition-all"
          >
            Go Home
          </button>
        </WrappedCard>
      </div>
    );
  }

  const getUserById = (steamId: string) => 
    data.users.find((u) => u.steamId === steamId);

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'text-yellow-400';
    if (rank === 2) return 'text-gray-300';
    if (rank === 3) return 'text-orange-400';
    return 'text-steam-text';
  };

  const getRankEmoji = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return '';
  };

  return (
    <div className="min-h-screen bg-steam-primary">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/')}
            className="text-steam-accent hover:text-steam-accent/80 mb-4 flex items-center gap-2"
          >
            ← Back to Home
          </button>
          <h1 className="text-4xl md:text-5xl font-bold text-steam-text mb-2">
            🤝 Gaming Buddies - Let's Play Together!
          </h1>
          <p className="text-steam-text/70 text-lg">
            Find games you all enjoy and decide what to play next
          </p>
        </div>

        {/* Players Overview */}
        <WrappedCard className="mb-8">
          <h2 className="text-2xl font-bold text-steam-text mb-6">Your Gaming Squad</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {data.users.map((user) => (
              <div
                key={user.steamId}
                className="bg-steam-secondary/50 p-4 rounded-lg flex items-center gap-4"
              >
                <img
                  src={user.avatarUrl}
                  alt={user.personaName}
                  className="w-16 h-16 rounded-full"
                />
                <div>
                  <h3 className="text-steam-text font-bold">{user.personaName}</h3>
                  <p className="text-steam-text/50 text-sm font-mono">
                    {user.steamId.slice(-8)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </WrappedCard>

        {/* Gaming Compatibility */}
        <WrappedCard className="mb-8">
          <h2 className="text-2xl font-bold text-steam-text mb-6">
            🎯 Gaming Compatibility
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="text-center p-6 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-lg">
              <p className="text-5xl font-bold text-purple-400 mb-2">
                {data.comparison.commonGames.totalCommonGames}
              </p>
              <p className="text-steam-text/70">Games You All Own</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-green-500/20 to-teal-500/20 rounded-lg">
              <p className="text-5xl font-bold text-green-400 mb-2">
                {data.comparison.commonGames.sharedLibraryPercentage}%
              </p>
              <p className="text-steam-text/70">Library Overlap</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-lg">
              <p className="text-5xl font-bold text-yellow-400 mb-2">
                {data.comparison.commonGames.gamingBuddiesScore}
              </p>
              <p className="text-steam-text/70">Compatibility Score</p>
            </div>
          </div>
          <p className="text-center text-steam-text/60 text-sm">
            💡 Higher compatibility means you have similar gaming interests!
          </p>
        </WrappedCard>

        {/* Common Games - Best to Play Together */}
        <WrappedCard className="mb-8">
          <h2 className="text-2xl font-bold text-steam-text mb-6">
            🎮 Games to Play Together
          </h2>
          <p className="text-steam-text/70 mb-6">
            Here are the games you all own, sorted by total time invested by your group. 
            These are great choices for your next gaming session!
          </p>

          <div className="space-y-6">
            {data.comparison.commonGames.games
              .sort((a, b) => b.totalCombinedPlaytime - a.totalCombinedPlaytime)
              .map((game, index) => {
                const totalHours = Math.floor(game.totalCombinedPlaytime / 60);
                const avgCompletion = Math.round(
                  game.userStats.reduce((sum, stat) => sum + stat.completionPercentage, 0) / 
                  game.userStats.length
                );
                const allPlayedRecently = game.userStats.every(stat => stat.playtimeHours > 0);
                
                return (
                  <div
                    key={game.appId}
                    className={`bg-steam-secondary/30 p-6 rounded-lg ${
                      game.closestMatch ? 'ring-2 ring-green-500' : ''
                    }`}
                  >
                    {/* Game Header */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex-shrink-0">
                        <img
                          src={game.iconUrl}
                          alt={game.name}
                          className="w-32 h-auto rounded-lg shadow-lg"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-3xl font-bold text-steam-accent">
                                #{index + 1}
                              </span>
                              <h3 className="text-steam-text font-bold text-2xl">
                                {game.name}
                              </h3>
                            </div>
                            {game.closestMatch && (
                              <div className="mt-2 inline-flex items-center gap-2 bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-semibold">
                                ⭐ Perfect Match - Everyone plays this!
                              </div>
                            )}
                            {allPlayedRecently && (
                              <div className="mt-2 inline-flex items-center gap-2 bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm font-semibold">
                                🔥 Active - Everyone's playing this recently
                              </div>
                            )}
                          </div>
                        </div>
                        
                        {/* Group Stats */}
                        <div className="grid grid-cols-2 gap-4 mt-3">
                          <div className="bg-steam-primary/50 p-3 rounded">
                            <p className="text-steam-text/70 text-sm">Combined Playtime</p>
                            <p className="text-steam-accent font-bold text-xl">
                              {totalHours} hours
                            </p>
                          </div>
                          <div className="bg-steam-primary/50 p-3 rounded">
                            <p className="text-steam-text/70 text-sm">Avg Completion</p>
                            <p className="text-yellow-400 font-bold text-xl">
                              {avgCompletion}%
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Individual Player Stats */}
                    <div className="mt-4 space-y-2">
                      <p className="text-steam-text/70 text-sm font-semibold mb-2">
                        Who has played:
                      </p>
                      {game.userStats.map((stat) => {
                        const user = getUserById(stat.steamId);
                        return (
                          <div
                            key={stat.steamId}
                            className="flex items-center justify-between p-3 rounded bg-steam-primary/30"
                          >
                            <div className="flex items-center gap-3">
                              <img
                                src={user?.avatarUrl}
                                alt={user?.personaName}
                                className="w-10 h-10 rounded-full"
                              />
                              <span className="text-steam-text font-medium">
                                {user?.personaName}
                              </span>
                            </div>
                            <div className="flex gap-6 text-sm">
                              <div className="text-right">
                                <p className="text-steam-text/70 text-xs">Time</p>
                                <p className="text-steam-accent font-bold">
                                  {stat.playtimeHours}h
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="text-steam-text/70 text-xs">Progress</p>
                                <p className="text-yellow-400 font-bold">
                                  {stat.completionPercentage}%
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="text-steam-text/70 text-xs">Achievements</p>
                                <p className="text-green-400 font-bold text-xs">
                                  {stat.achievementsUnlocked}/{stat.achievementsTotal}
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Recommendation */}
                    <div className="mt-4 p-4 bg-steam-accent/10 border border-steam-accent/30 rounded-lg">
                      <p className="text-steam-accent font-semibold mb-1">
                        💡 Gaming Tip:
                      </p>
                      <p className="text-steam-text/80 text-sm">
                        {avgCompletion < 30 
                          ? "This game has lots of content left to explore together!"
                          : avgCompletion < 70
                          ? "You're all making good progress - keep playing together!"
                          : "You've all spent significant time here - clearly a group favorite!"}
                      </p>
                    </div>
                  </div>
                );
              })}
          </div>
        </WrappedCard>

        {/* Quick Recommendations */}
        <WrappedCard className="mb-8">
          <h2 className="text-2xl font-bold text-steam-text mb-6">
            � What Should We Play Tonight?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.comparison.commonGames.games.slice(0, 4).map((game) => {
              const avgProgress = Math.round(
                game.userStats.reduce((sum, stat) => sum + stat.completionPercentage, 0) / 
                game.userStats.length
              );
              return (
                <div
                  key={game.appId}
                  className="bg-gradient-to-br from-steam-accent/10 to-purple-500/10 border border-steam-accent/30 p-4 rounded-lg"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <img
                      src={game.iconUrl}
                      alt={game.name}
                      className="w-16 h-16 rounded"
                    />
                    <div className="flex-1">
                      <h3 className="text-steam-text font-bold">{game.name}</h3>
                      <p className="text-steam-accent text-sm">
                        {(game.totalCombinedPlaytime / 60).toFixed(0)}h combined
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-steam-text/70">Group Progress:</span>
                    <span className="text-yellow-400 font-bold">{avgProgress}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </WrappedCard>

        {/* Navigation */}
        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={() => navigate('/demo')}
            className="bg-steam-secondary hover:bg-steam-secondary/80 text-steam-text font-bold py-3 px-6 rounded-lg transition-all"
          >
            View My Wrapped
          </button>
          <button
            onClick={() => navigate('/')}
            className="bg-steam-accent hover:bg-steam-accent/80 text-steam-primary font-bold py-3 px-6 rounded-lg transition-all"
          >
            Go Home
          </button>
        </div>
      </div>
    </div>
  );
}
