import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import type { WrappedData } from '../types/wrapped.types';
import LoadingSpinner from '../components/LoadingSpinner';
import WrappedCard from '../components/WrappedCard';
import StatCounter from '../components/StatCounter';
import { getRarityTier, getRarityColor } from '../types/wrapped.types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export default function DemoWrapped() {
  const navigate = useNavigate();
  const [data, setData] = useState<WrappedData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDemoData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE_URL}/api/demo/wrapped`);
        setData(response.data);
      } catch (err) {
        setError('Failed to load demo data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDemoData();
  }, []);

  if (loading) {
    return <LoadingSpinner message="Loading demo..." />;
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

  return (
    <div className="min-h-screen bg-steam-primary py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Demo Banner */}
        <div className="bg-green-600 text-white text-center py-3 px-4 rounded-lg mb-6 font-bold">
          🎮 DEMO MODE - This is sample data for testing
        </div>

        {/* Header with Profile */}
        <WrappedCard className="text-center mb-8" delay={0}>
          <img
            src={data.profile.avatarUrl}
            alt={data.profile.personaName}
            className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-steam-accent"
          />
          <h1 className="text-4xl font-bold text-steam-accent mb-2">
            {data.profile.personaName}'s Wrapped
          </h1>
          <p className="text-steam-text/70">
            Account Age: {data.profile.accountAge} years
          </p>
        </WrappedCard>

        {/* Total Statistics */}
        <WrappedCard className="mb-8" delay={0.1}>
          <h2 className="text-2xl font-bold text-steam-text mb-6 text-center">
            Your Gaming Year
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCounter
              value={Math.round(data.statistics.totalPlaytime)}
              label="Total Hours Played"
            />
            <StatCounter
              value={data.statistics.gamesPlayedThisYear}
              label="Games Played This Year"
            />
            <StatCounter
              value={Math.round(data.statistics.averageDailyPlaytime)}
              label="Hours Per Day"
            />
          </div>
        </WrappedCard>

        {/* Top Games */}
        <WrappedCard className="mb-8" delay={0.2}>
          <h2 className="text-2xl font-bold text-steam-text mb-6">
            Your Top Games
          </h2>
          <div className="space-y-4">
            {data.topGames.slice(0, 5).map((game, index) => (
              <div
                key={game.appId}
                className="flex items-center gap-4 bg-steam-primary p-4 rounded-lg"
              >
                <div className="text-3xl font-bold text-steam-accent w-10">
                  #{index + 1}
                </div>
                <img
                  src={game.iconUrl}
                  alt={game.name}
                  className="w-16 h-16 rounded object-cover"
                />
                <div className="flex-1">
                  <h3 className="text-steam-text font-semibold">{game.name}</h3>
                  <p className="text-steam-text/70">
                    {Math.round(game.playtime / 60)} hours · {game.playtimePercentage.toFixed(1)}% of playtime
                  </p>
                </div>
              </div>
            ))}
          </div>
        </WrappedCard>

        {/* Achievements */}
        <WrappedCard className="mb-8" delay={0.3}>
          <h2 className="text-2xl font-bold text-steam-text mb-6">
            Achievement Hunter
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-achievement-gold mb-2">
                {data.achievements.total.unlocked.toLocaleString()}
              </div>
              <div className="text-steam-text/80">Total Achievements</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-steam-accent mb-2">
                {data.achievements.total.percentage.toFixed(1)}%
              </div>
              <div className="text-steam-text/80">Completion Rate</div>
            </div>
          </div>

          {data.achievements.rarest.length > 0 && (
            <>
              <h3 className="text-xl font-bold text-steam-text mb-4">
                Rarest Achievements
              </h3>
              <div className="space-y-3">
                {data.achievements.rarest.slice(0, 3).map((achievement) => {
                  const tier = getRarityTier(achievement.globalPercentage);
                  const colorClass = getRarityColor(tier);
                  return (
                    <div
                      key={`${achievement.appId}-${achievement.achievementName}`}
                      className="flex items-center gap-3 bg-steam-primary p-3 rounded-lg"
                    >
                      <div className="w-12 h-12 bg-steam-secondary rounded flex items-center justify-center text-2xl">
                        🏆
                      </div>
                      <div className="flex-1">
                        <h4 className={`font-semibold ${colorClass}`}>
                          {achievement.achievementName}
                        </h4>
                        <p className="text-steam-text/70 text-sm">
                          {achievement.gameName}
                        </p>
                        <p className="text-steam-text/60 text-xs">
                          Only {achievement.globalPercentage.toFixed(2)}% of players have this
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </WrappedCard>

        {/* Perfect Games */}
        {data.achievements.perfectGames.length > 0 && (
          <WrappedCard className="mb-8" delay={0.4}>
            <h2 className="text-2xl font-bold text-steam-text mb-6">
              Perfect Games 🏆
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {data.achievements.perfectGames.map((game) => (
                <div
                  key={game.appId}
                  className="text-center bg-steam-primary p-3 rounded-lg"
                >
                  <div className="w-full h-24 bg-steam-secondary rounded mb-2 flex items-center justify-center text-4xl">
                    🎮
                  </div>
                  <p className="text-steam-text text-sm font-semibold truncate">
                    {game.name}
                  </p>
                  <p className="text-steam-text/60 text-xs">
                    {game.achievementCount} achievements
                  </p>
                </div>
              ))}
            </div>
          </WrappedCard>
        )}

        {/* Badges */}
        {data.achievements.badges.length > 0 && (
          <WrappedCard className="mb-8" delay={0.5}>
            <h2 className="text-2xl font-bold text-steam-text mb-6">
              Earned Badges
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.achievements.badges.map((badge) => (
                <div
                  key={badge.badgeId}
                  className="flex items-center gap-3 bg-steam-primary p-4 rounded-lg"
                >
                  <div className="text-4xl">{badge.iconUrl}</div>
                  <div>
                    <h3 className="text-steam-text font-semibold">{badge.name}</h3>
                    <p className="text-steam-text/70 text-sm">{badge.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </WrappedCard>
        )}

        {/* Spending */}
        <WrappedCard className="mb-8" delay={0.6}>
          <h2 className="text-2xl font-bold text-steam-text mb-6 text-center">
            Estimated Spending
          </h2>
          <div className="text-center mb-4">
            <div className="text-5xl font-bold text-green-400 mb-2">
              ${data.estimatedSpending.total.toLocaleString()}
            </div>
            <div className="text-steam-text/70">Total Library Value</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-steam-accent mb-2">
              ${data.estimatedSpending.thisYear.toLocaleString()}
            </div>
            <div className="text-steam-text/70">Spent This Year</div>
          </div>
        </WrappedCard>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate('/')}
            className="bg-steam-accent hover:bg-steam-accent/80 text-steam-primary font-bold py-4 px-8 rounded-lg transition-all transform hover:scale-105 shadow-lg"
          >
            Try with Your Steam ID
          </button>
          <button
            onClick={() => navigate('/demo-compare')}
            className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 px-8 rounded-lg transition-all transform hover:scale-105 shadow-lg"
          >
            🤝 Find Games to Play Together
          </button>
        </div>
      </div>
    </div>
  );
}
