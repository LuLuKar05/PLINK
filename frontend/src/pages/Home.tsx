import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { extractSteamId, isValidSteamId } from '../services/api.service';

export default function Home() {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!input.trim()) {
      setError('Please enter a Steam ID or profile URL');
      return;
    }

    const steamId = extractSteamId(input.trim());

    if (!steamId) {
      setError('Invalid Steam ID or profile URL');
      return;
    }

    if (!isValidSteamId(steamId)) {
      setError('Invalid Steam ID format');
      return;
    }

    // Navigate to wrapped page
    navigate(`/wrapped/${steamId}`);
  };

  const handleCompare = () => {
    navigate('/compare');
  };

  const handleDemo = () => {
    // Use demo mode - navigates to demo wrapped page
    navigate('/demo');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-steam-primary px-4">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-steam-accent to-blue-400 bg-clip-text text-transparent">
            Steam Wrapped
          </h1>
          <p className="text-xl text-steam-text">
            Your year in gaming, visualized
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-steam-secondary rounded-lg shadow-2xl p-8 mb-6">
          <form onSubmit={handleSubmit}>
            <label
              htmlFor="steamId"
              className="block text-steam-text text-lg font-medium mb-3"
            >
              Enter Your Steam ID or Profile URL
            </label>
            <input
              id="steamId"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="76561198XXXXXXXXX or steamcommunity.com/id/..."
              className="w-full px-4 py-3 bg-steam-primary text-steam-text border-2 border-steam-accent/30 rounded-lg focus:outline-none focus:border-steam-accent transition-colors"
            />
            
            {error && (
              <p className="mt-2 text-red-400 text-sm">{error}</p>
            )}

            <button
              type="submit"
              className="w-full mt-6 bg-steam-accent hover:bg-steam-accent/80 text-steam-primary font-bold py-4 px-6 rounded-lg transition-all transform hover:scale-105 shadow-lg"
            >
              Generate My Wrapped
            </button>
          </form>
        </div>

        {/* Demo Button */}
        <button
          onClick={handleDemo}
          className="w-full mb-4 bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-6 rounded-lg transition-all transform hover:scale-105 shadow-lg"
        >
          🎮 Try Demo (No API Key Required)
        </button>

        {/* Compare Button */}
        <button
          onClick={handleCompare}
          className="w-full bg-steam-primary hover:bg-steam-secondary border-2 border-steam-accent text-steam-accent font-semibold py-3 px-6 rounded-lg transition-all"
        >
          Compare with Friends
        </button>

        {/* Info Text */}
        <div className="mt-8 text-center text-steam-text/70 text-sm">
          <p>Note: Your Steam profile must be set to public</p>
          <p className="mt-2">
            Get your Steam ID from{' '}
            <a
              href="https://steamid.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-steam-accent hover:underline"
            >
              steamid.io
            </a>
          </p>
        </div>

        {/* Features */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-steam-secondary/50 rounded-lg">
            <div className="text-4xl mb-2">🎮</div>
            <h3 className="text-steam-text font-semibold mb-2">Gaming Stats</h3>
            <p className="text-steam-text/70 text-sm">
              Total playtime, top games, and spending insights
            </p>
          </div>
          
          <div className="text-center p-6 bg-steam-secondary/50 rounded-lg">
            <div className="text-4xl mb-2">🏆</div>
            <h3 className="text-steam-text font-semibold mb-2">Achievements</h3>
            <p className="text-steam-text/70 text-sm">
              Rarest achievements and completion rates
            </p>
          </div>
          
          <div className="text-center p-6 bg-steam-secondary/50 rounded-lg">
            <div className="text-4xl mb-2">⚔️</div>
            <h3 className="text-steam-text font-semibold mb-2">Compare</h3>
            <p className="text-steam-text/70 text-sm">
              Head-to-head stats with friends
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
