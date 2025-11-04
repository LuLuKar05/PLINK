import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getWrappedData } from '../services/api.service';
import type { WrappedData } from '../types/wrapped.types';
import LoadingSpinner from '../components/LoadingSpinner';
import WrappedCard from '../components/WrappedCard';
import StatCounter from '../components/StatCounter';
import { getRarityTier, getRarityColor } from '../types/wrapped.types';

export default function Wrapped() {
  const { steamId } = useParams<{ steamId: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<WrappedData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!steamId) {
      navigate('/');
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        const wrappedData = await getWrappedData(steamId);
        setData(wrappedData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [steamId, navigate]);

  if (loading) {
    return <LoadingSpinner message="Generating your wrapped..." />;
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-steam-primary px-4">
        <div className="text-center">
          <div className="text-6xl mb-4">😢</div>
          <h2 className="text-2xl text-steam-text mb-4">Oops! Something went wrong</h2>
          <p className="text-steam-text/70 mb-6">{error}</p>
          <button
            onClick={() => navigate('/')}
            className="bg-steam-accent hover:bg-steam-accent/80 text-steam-primary font-bold py-3 px-6 rounded-lg transition-all"
          >
            Go Back Home
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return null;
  }

  const { profile, statistics, topGames, achievements } = data;

  return (
    <div className="min-h-screen bg-steam-primary py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-steam-accent to-blue-400 bg-clip-text text-transparent">
            {profile.personaName}'s Steam Wrapped
          </h1>
          <img
            src={profile.avatarUrl}
            alt={profile.personaName}
            className="w-24 h-24 rounded-full mx-auto border-4 border-steam-accent"
          />
        </div>

        {/* Overview Stats */}
        <WrappedCard delay={0.1} className="mb-8">
          <h2 className="text-3xl font-bold text-steam-text mb-8 text-center">
            Your Gaming Year
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StatCounter
              value={Math.round(statistics.totalPlaytime / 60)}
              label="Hours Played"
              suffix="h"
            />
            <StatCounter
              value={statistics.totalGames}
              label="Games Owned"
            />
            <StatCounter
              value={achievements.total.unlocked}
              label="Achievements"
            />
          </div>
        </WrappedCard>

        {/* Top Games */}
        <WrappedCard delay={0.2} className="mb-8">
          <h2 className="text-3xl font-bold text-steam-text mb-6">
            Your Top Games
          </h2>
          <div className="space-y-4">
            {topGames.slice(0, 5).map((game, index) => (
              <div
                key={game.appId}
                className="flex items-center gap-4 p-4 bg-steam-primary rounded-lg"
              >
                <div className="text-2xl font-bold text-steam-accent w-8">
                  #{index + 1}
                </div>
                <img
                  src={game.iconUrl}
                  alt={game.name}
                  className="w-16 h-16 rounded"
                />
                <div className="flex-1">
                  <h3 className="text-steam-text font-semibold">{game.name}</h3>
                  <p className="text-steam-text/70">
                    {Math.round(game.playtime / 60)} hours · {game.playtimePercentage.toFixed(1)}% of total
                  </p>
                </div>
              </div>
            ))}
          </div>
        </WrappedCard>

        {/* Achievement Highlights */}
        {achievements.rarest.length > 0 && (
          <WrappedCard delay={0.3} className="mb-8">
            <h2 className="text-3xl font-bold text-steam-text mb-6">
              Rarest Achievements
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {achievements.rarest.slice(0, 4).map((achievement) => {
                const tier = getRarityTier(achievement.globalPercentage);
                const colorClass = getRarityColor(tier);
                
                return (
                  <div
                    key={`${achievement.appId}-${achievement.achievementName}`}
                    className="p-4 bg-steam-primary rounded-lg"
                  >
                    <div className="flex items-start gap-3">
                      <img
                        src={achievement.iconUrl}
                        alt={achievement.achievementName}
                        className="w-16 h-16 rounded"
                      />
                      <div className="flex-1">
                        <h3 className="text-steam-text font-semibold">
                          {achievement.achievementName}
                        </h3>
                        <p className="text-steam-text/70 text-sm mb-2">
                          {achievement.gameName}
                        </p>
                        <p className={`text-sm font-bold ${colorClass}`}>
                          {achievement.globalPercentage.toFixed(2)}% of players
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </WrappedCard>
        )}

        {/* Perfect Games */}
        {achievements.perfectGames.length > 0 && (
          <WrappedCard delay={0.4} className="mb-8">
            <h2 className="text-3xl font-bold text-steam-text mb-6">
              Perfect Games 🏆
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {achievements.perfectGames.map((game) => (
                <div
                  key={game.appId}
                  className="text-center p-4 bg-steam-primary rounded-lg"
                >
                  <img
                    src={game.iconUrl}
                    alt={game.name}
                    className="w-full aspect-square object-cover rounded mb-2"
                  />
                  <p className="text-steam-text text-sm font-semibold">{game.name}</p>
                  <p className="text-achievement-gold text-xs">
                    {game.achievementCount} achievements
                  </p>
                </div>
              ))}
            </div>
          </WrappedCard>
        )}

        {/* Badges */}
        {achievements.badges.length > 0 && (
          <WrappedCard delay={0.5} className="mb-8">
            <h2 className="text-3xl font-bold text-steam-text mb-6">
              Earned Badges
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {achievements.badges.map((badge) => (
                <div
                  key={badge.badgeId}
                  className="p-4 bg-steam-primary rounded-lg text-center"
                >
                  <div className="text-4xl mb-2">{badge.iconUrl}</div>
                  <h3 className="text-steam-text font-bold">{badge.name}</h3>
                  <p className="text-steam-text/70 text-sm">{badge.description}</p>
                </div>
              ))}
            </div>
          </WrappedCard>
        )}

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center mt-12">
          <button
            onClick={() => navigate('/compare')}
            className="bg-steam-accent hover:bg-steam-accent/80 text-steam-primary font-bold py-3 px-8 rounded-lg transition-all"
          >
            Compare with Friends
          </button>
          <button
            onClick={() => navigate('/')}
            className="bg-steam-secondary hover:bg-steam-secondary/80 border-2 border-steam-accent text-steam-accent font-bold py-3 px-8 rounded-lg transition-all"
          >
            Generate Another
          </button>
        </div>
      </div>
    </div>
  );
}
