import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useComparisonStore } from '../store/comparison.store';
import { compareUsers, extractSteamId, isValidSteamId } from '../services/api.service';
import LoadingSpinner from '../components/LoadingSpinner';
import WrappedCard from '../components/WrappedCard';

export default function Compare() {
  const navigate = useNavigate();
  const {
    steamIds,
    addSteamId,
    removeSteamId,
    clearSteamIds,
    comparisonData,
    setComparisonData,
    setLoading,
    setError,
    isLoading,
    error: storeError,
  } = useComparisonStore();

  const [input, setInput] = useState('');
  const [inputError, setInputError] = useState('');

  const handleAddUser = () => {
    setInputError('');

    if (!input.trim()) {
      setInputError('Please enter a Steam ID');
      return;
    }

    const steamId = extractSteamId(input.trim());

    if (!steamId || !isValidSteamId(steamId)) {
      setInputError('Invalid Steam ID or profile URL');
      return;
    }

    addSteamId(steamId);
    setInput('');
  };

  const handleCompare = async () => {
    if (steamIds.length < 2) {
      setError('Please add at least 2 users to compare');
      return;
    }

    try {
      setLoading(true);
      const data = await compareUsers(steamIds);
      setComparisonData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to compare users');
    } finally {
      setLoading(false);
    }
  };

  if (isLoading) {
    return <LoadingSpinner message="Comparing users..." />;
  }

  if (comparisonData) {
    return (
      <div className="min-h-screen bg-steam-primary py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-8 text-steam-accent">
            Comparison Results
          </h1>

          {/* Users */}
          <WrappedCard className="mb-8">
            <h2 className="text-2xl font-bold text-steam-text mb-4">Players</h2>
            <div className="flex flex-wrap gap-4">
              {comparisonData.users.map((user) => (
                <div key={user.steamId} className="flex items-center gap-2 bg-steam-primary p-3 rounded-lg">
                  <img src={user.avatarUrl} alt={user.personaName} className="w-12 h-12 rounded-full" />
                  <span className="text-steam-text font-semibold">{user.personaName}</span>
                </div>
              ))}
            </div>
          </WrappedCard>

          {/* Playtime Comparison */}
          <WrappedCard className="mb-8">
            <h2 className="text-2xl font-bold text-steam-text mb-4">Total Playtime</h2>
            <div className="space-y-3">
              {comparisonData.comparison.playtime.map((entry) => {
                const user = comparisonData.users.find((u) => u.steamId === entry.steamId);
                return (
                  <div key={entry.steamId} className="flex items-center gap-4 bg-steam-primary p-4 rounded-lg">
                    <div className="text-2xl font-bold text-steam-accent w-8">#{entry.rank}</div>
                    <img src={user?.avatarUrl} alt={user?.personaName} className="w-12 h-12 rounded-full" />
                    <div className="flex-1">
                      <p className="text-steam-text font-semibold">{user?.personaName}</p>
                      <p className="text-steam-text/70">{entry.totalHours.toLocaleString()} hours</p>
                    </div>
                    {entry.rank === 1 && <span className="text-2xl">👑</span>}
                  </div>
                );
              })}
            </div>
          </WrappedCard>

          {/* Achievement Comparison */}
          <WrappedCard className="mb-8">
            <h2 className="text-2xl font-bold text-steam-text mb-4">Achievements</h2>
            <div className="space-y-3">
              {comparisonData.comparison.achievements.map((entry) => {
                const user = comparisonData.users.find((u) => u.steamId === entry.steamId);
                return (
                  <div key={entry.steamId} className="flex items-center gap-4 bg-steam-primary p-4 rounded-lg">
                    <div className="text-2xl font-bold text-steam-accent w-8">#{entry.rank}</div>
                    <img src={user?.avatarUrl} alt={user?.personaName} className="w-12 h-12 rounded-full" />
                    <div className="flex-1">
                      <p className="text-steam-text font-semibold">{user?.personaName}</p>
                      <p className="text-steam-text/70">
                        {entry.totalAchievements.toLocaleString()} achievements · {entry.completionRate.toFixed(1)}% completion
                      </p>
                    </div>
                    {entry.rank === 1 && <span className="text-2xl">🏆</span>}
                  </div>
                );
              })}
            </div>
          </WrappedCard>

          {/* Common Games */}
          {comparisonData.comparison.commonGames.games.length > 0 && (
            <WrappedCard className="mb-8">
              <h2 className="text-2xl font-bold text-steam-text mb-4">
                Common Games ({comparisonData.comparison.commonGames.totalCommonGames})
              </h2>
              <p className="text-steam-text/70 mb-4">
                Gaming Buddies Score: {comparisonData.comparison.commonGames.gamingBuddiesScore.toFixed(0)}%
              </p>
              <div className="space-y-4">
                {comparisonData.comparison.commonGames.games.slice(0, 5).map((game) => (
                  <div key={game.appId} className="bg-steam-primary p-4 rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <img src={game.iconUrl} alt={game.name} className="w-16 h-16 rounded" />
                      <h3 className="text-steam-text font-semibold flex-1">{game.name}</h3>
                    </div>
                    <div className="space-y-2">
                      {game.userStats.map((stat) => {
                        const user = comparisonData.users.find((u) => u.steamId === stat.steamId);
                        return (
                          <div key={stat.steamId} className="flex items-center justify-between text-sm">
                            <span className="text-steam-text">{user?.personaName}</span>
                            <span className="text-steam-text/70">
                              {stat.playtimeHours}h · {stat.completionPercentage.toFixed(0)}% achievements
                              {stat.isTopPlayer && ' 👑'}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </WrappedCard>
          )}

          {/* Actions */}
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => {
                setComparisonData(null);
                clearSteamIds();
              }}
              className="bg-steam-accent hover:bg-steam-accent/80 text-steam-primary font-bold py-3 px-6 rounded-lg transition-all"
            >
              New Comparison
            </button>
            <button
              onClick={() => navigate('/')}
              className="bg-steam-secondary hover:bg-steam-secondary/80 border-2 border-steam-accent text-steam-accent font-bold py-3 px-6 rounded-lg transition-all"
            >
              Go Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-steam-primary py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-steam-accent">
          Compare with Friends
        </h1>

        {/* Add Users */}
        <WrappedCard className="mb-8">
          <h2 className="text-2xl font-bold text-steam-text mb-4">Add Users (2-5)</h2>
          
          <div className="flex gap-3 mb-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddUser()}
              placeholder="Steam ID or profile URL"
              className="flex-1 px-4 py-3 bg-steam-primary text-steam-text border-2 border-steam-accent/30 rounded-lg focus:outline-none focus:border-steam-accent"
            />
            <button
              onClick={handleAddUser}
              className="bg-steam-accent hover:bg-steam-accent/80 text-steam-primary font-bold px-6 rounded-lg transition-all"
            >
              Add
            </button>
          </div>

          {inputError && <p className="text-red-400 text-sm mb-4">{inputError}</p>}
          {storeError && <p className="text-red-400 text-sm mb-4">{storeError}</p>}

          {/* Added Users */}
          <div className="space-y-2">
            {steamIds.map((id, index) => (
              <div
                key={id}
                className="flex items-center justify-between bg-steam-primary p-3 rounded-lg"
              >
                <span className="text-steam-text">
                  Player {index + 1}: {id}
                </span>
                <button
                  onClick={() => removeSteamId(id)}
                  className="text-red-400 hover:text-red-300 font-bold"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {steamIds.length === 0 && (
            <p className="text-steam-text/70 text-center py-8">
              No users added yet. Add at least 2 users to compare.
            </p>
          )}
        </WrappedCard>

        {/* Compare Button */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={handleCompare}
            disabled={steamIds.length < 2}
            className="bg-steam-accent hover:bg-steam-accent/80 disabled:bg-steam-accent/30 disabled:cursor-not-allowed text-steam-primary font-bold py-4 px-8 rounded-lg transition-all"
          >
            Compare Users
          </button>
          <button
            onClick={() => navigate('/')}
            className="bg-steam-secondary hover:bg-steam-secondary/80 border-2 border-steam-accent text-steam-accent font-bold py-4 px-8 rounded-lg transition-all"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
