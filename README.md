# Steam Wrapped 🎮

A "Spotify Wrapped" style experience for Steam gamers, showing personalized gaming statistics, achievement progress, and friend comparisons.

## 🎮 Quick Start - Demo Mode

**Want to try it without setup?** We have a demo mode!

1. Clone and install:
   ```powershell
   git clone https://github.com/chrisvrose/wrapped-tessl.git
   cd warpped
   
   # Install backend
   cd backend
   npm install
   
   # Install frontend
   cd ../frontend
   npm install
   ```

2. Start servers:
   ```powershell
   # Terminal 1 - Backend
   cd backend
   npm run dev
   
   # Terminal 2 - Frontend
   cd frontend
   npm run dev
   ```

3. Open http://localhost:5173 and click **"🎮 Try Demo"**

**No API key or Steam profile needed!** See [DEMO.md](./DEMO.md) for more details.

## Features

- **Personal Wrapped** - View your gaming year statistics
  - Total playtime and top games
  - Achievement progress and rarity analysis
  - Perfect games showcase
  - Earned badges

- **Achievement Tracking** - Analyze achievement progress
  - Rarest achievements with global unlock rates
  - Perfect game completion tracking
  - Achievement rarity tiers

- **Friend Comparison** - Compare with 2-5 friends
  - Side-by-side playtime comparison
  - Achievement and completion rates
  - Common games analysis
  - Gaming buddies score
  - Individual game comparisons with rankings

- **Demo Mode** - Test without API key
  - Sample realistic gaming data
  - Pre-configured 3-user comparison
  - All features available
  - Perfect for testing and development

## Tech Stack

### Backend
- Node.js v20.10.0
- Express v4.18.2
- TypeScript v5.3.3
- Redis v7.2.0 (caching)
- axios v1.6.2

### Frontend
- React v18.2.0
- Vite v5.0.8
- TypeScript v5.3.3
- Tailwind CSS v3.4.0
- React Router v6.21.1
- Zustand v4.4.7
- Chart.js v4.4.1

## Prerequisites

### For Demo Mode
- Node.js v20.10.0 or higher
- npm v10.2.5 or higher

### For Real Steam Data
- Node.js v20.10.0 or higher
- npm v10.2.5 or higher
- Redis server (local or cloud)
- Steam Web API Key

## Installation

### 1. Clone the repository

```powershell
git clone https://github.com/chrisvrose/wrapped-tessl.git
cd warpped
```

### 2. Get Steam API Key

1. Visit https://steamcommunity.com/dev/apikey
2. Sign in with your Steam account
3. Register for an API key (free)
4. Copy your API key

### 3. Setup Redis

**Option A: Redis Cloud (Recommended for beginners)**
1. Sign up at https://redis.com/try-free/
2. Create a free database
3. Copy the connection URL

**Option B: Local Redis (Windows with WSL)**
```powershell
wsl --install
wsl
sudo apt-get update
sudo apt-get install redis-server
redis-server
```

**Option C: Docker**
```powershell
docker run -d -p 6379:6379 redis:7.2.0
```

### 4. Install Backend Dependencies

```powershell
cd backend
npm install
```

### 5. Configure Backend Environment

```powershell
# Copy the example env file
cp .env.example .env

# Edit .env and add your keys
notepad .env
```

Edit `.env` with your values:
```env
STEAM_API_KEY=your_steam_api_key_here
REDIS_URL=redis://localhost:6379
REDIS_PASSWORD=
PORT=3001
CORS_ORIGIN=http://localhost:5173
NODE_ENV=development
```

### 6. Install Frontend Dependencies

```powershell
cd frontend
npm install
```

### 7. Configure Frontend Environment

```powershell
# Copy the example env file
cp .env.example .env
```

The default `.env` should be:
```env
VITE_API_URL=http://localhost:3001
```

## Running the Application

### Start Backend (Terminal 1)

```powershell
cd backend
npm run dev
```

The backend will start on http://localhost:3001

### Start Frontend (Terminal 2)

```powershell
cd backend/frontend
npm run dev
```

The frontend will start on http://localhost:5173

### Access the Application

Open your browser and go to http://localhost:5173

## Usage

### Generate Your Wrapped

1. Enter your Steam ID or profile URL
   - Steam ID format: `76561198XXXXXXXXX`
   - Profile URL: `steamcommunity.com/id/yourname`
   - Find your Steam ID at https://steamid.io/

2. Click "Generate My Wrapped"

3. View your gaming statistics, achievements, and badges

### Compare with Friends

1. Click "Compare with Friends" from home or wrapped page

2. Add 2-5 Steam IDs (yours and friends)

3. Click "Compare Users"

4. View side-by-side statistics and common games

## Project Structure

```
warpped/
├── backend/
│   ├── src/
│   │   ├── config/           # Redis and Steam API config
│   │   ├── services/         # Business logic
│   │   ├── controllers/      # Request handlers
│   │   ├── routes/           # API endpoints
│   │   ├── types/            # TypeScript interfaces
│   │   └── index.ts          # Server entry point
│   ├── frontend/             # Frontend application
│   ├── package.json
│   └── tsconfig.json
│
├── spec.md                   # Project specification
├── KNOWLEDGE.md              # Dependency documentation
└── README.md                 # This file
```

## API Endpoints

### `GET /api/wrapped/:steamId`
Get complete wrapped data for a Steam user

### `GET /api/achievements/:steamId/:appId`
Get detailed achievement data for a specific game

### `POST /api/compare`
Compare 2-5 users
```json
{
  "steamIds": ["76561198...", "76561198..."]
}
```

## Troubleshooting

### "Profile must be public" error
- Make sure your Steam profile privacy is set to **Public**
- Go to Steam → Profile → Edit Profile → Privacy Settings
- Set "My profile" to Public

### Redis connection failed
- Verify Redis is running: `redis-cli ping` (should return "PONG")
- Check `REDIS_URL` in `.env` is correct
- If using Redis Cloud, verify the connection URL and password

### Steam API rate limit
- Steam API has a limit of 100,000 calls per day
- The app uses caching to minimize API calls
- Wait a few minutes if you hit the rate limit

### CORS errors
- Verify `CORS_ORIGIN` in backend `.env` matches your frontend URL
- Default should be `http://localhost:5173`

### Port already in use
- Backend (3001): Change `PORT` in backend `.env`
- Frontend (5173): Vite will automatically use next available port

## Known Limitations

1. Only works with **public** Steam profiles
2. Price estimates may vary by region
3. Not all games have achievement support
4. Maximum 5 users per comparison
5. Some older games may have incomplete data

## Development

### Build for Production

**Backend:**
```powershell
cd backend
npm run build
npm start
```

**Frontend:**
```powershell
cd backend/frontend
npm run build
```

The built files will be in `backend/frontend/dist`

### Environment Variables

See `.env.example` files for required variables.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is created for educational purposes.

## Acknowledgments

- Steam Web API for game data
- Inspired by Spotify Wrapped
- Built with React, Express, and Redis

## Support

For issues or questions:
- Check the [spec.md](./spec.md) for feature details
- Check the [KNOWLEDGE.md](./KNOWLEDGE.md) for dependency info
- Open an issue on GitHub

---

**Enjoy your Steam Wrapped! 🎮🏆**
