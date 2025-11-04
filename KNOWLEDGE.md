# Knowledge Index - Steam Wrapped Project

## Project Overview
This is the knowledge index for the Steam Wrapped project. All specifications, dependencies, and development guidelines are documented here.

---

## Core Documentation

### Main Specification
📄 **[spec.md](./spec.md)** - Complete project specification including:
- Project vision and core features
- Technology stack and versions
- API integration requirements
- Project structure
- Development phases

**IMPORTANT:** Always review `spec.md` before starting any development task.

---

## Required Dependencies & Versions

### Backend Dependencies

#### Runtime & Framework
- **Node.js**: `v20.10.0` (LTS)
  - Use this exact version for consistency
  - Download from: https://nodejs.org/
  
- **Express**: `v4.18.2`
  - Web framework for API endpoints
  - Install: `npm install express@4.18.2`

- **TypeScript**: `v5.3.3`
  - Type safety across the project
  - Install: `npm install -D typescript@5.3.3`

#### HTTP Client
- **axios**: `v1.6.2`
  - For Steam API requests
  - Install: `npm install axios@1.6.2`

#### Caching Layer
- **Redis**: `v7.2.0`
  - REQUIRED for performance and rate limiting
  - Install Redis locally or use Redis Cloud
  
- **ioredis**: `v5.3.2`
  - Node.js Redis client
  - Install: `npm install ioredis@5.3.2`

#### Environment Variables
- **dotenv**: `v16.3.1`
  - Load environment variables from `.env`
  - Install: `npm install dotenv@16.3.1`

#### Development Tools
- **@types/node**: `latest`
- **@types/express**: `latest`
- **ts-node**: `latest` (for development)
- **nodemon**: `latest` (for development)

---

### Frontend Dependencies

#### Core Framework
- **React**: `v18.2.0`
  - UI framework
  - Install: `npm create vite@latest` (select React + TypeScript)

- **Vite**: `v5.0.8`
  - Build tool and dev server
  - Comes with Vite setup

- **TypeScript**: `v5.3.3`
  - Type safety
  - Configured via `tsconfig.json`

#### Routing & State
- **React Router**: `v6.21.1`
  - Client-side routing
  - Install: `npm install react-router-dom@6.21.1`

- **Zustand**: `v4.4.7`
  - State management for comparison feature
  - Install: `npm install zustand@4.4.7`

#### Styling
- **Tailwind CSS**: `v3.4.0`
  - Utility-first CSS framework
  - Install: `npm install -D tailwindcss@3.4.0 postcss autoprefixer`
  - Init: `npx tailwindcss init -p`

#### Data Visualization
- **Chart.js**: `v4.4.1`
  - Charting library
  - Install: `npm install chart.js@4.4.1`

- **react-chartjs-2**: `v5.2.0`
  - React wrapper for Chart.js
  - Install: `npm install react-chartjs-2@5.2.0`

#### HTTP Client
- **axios**: `v1.6.2`
  - API requests to backend
  - Install: `npm install axios@1.6.2`

#### Development Tools
- **@types/react**: `latest`
- **@types/react-dom**: `latest`
- **ESLint**: `v8.56.0`
- **Prettier**: `v3.1.1`

---

## Version Lock Policy

### Why These Specific Versions?
1. **Stability**: All versions are tested and stable as of November 2024
2. **Security**: No known critical vulnerabilities
3. **Compatibility**: All dependencies work together without conflicts
4. **LTS Support**: Using Long-Term Support versions where applicable

### DO NOT Upgrade Without Review
⚠️ **IMPORTANT**: Do not use `@latest` or newer versions without:
1. Checking compatibility with other dependencies
2. Testing thoroughly
3. Updating this KNOWLEDGE.md file
4. Updating spec.md if needed

### Version Control Commands
```bash
# Install exact versions
npm install <package>@<version>

# Lock versions in package.json
# Use exact versions (no ^ or ~)
"dependencies": {
  "express": "4.18.2",  // ✅ Correct
  "express": "^4.18.2"  // ❌ Avoid
}
```

---

## Development Workflow

### Before Starting Any Task

1. **Read spec.md** - Understand the feature requirements
2. **Check this KNOWLEDGE.md** - Verify correct dependencies and versions
3. **Review relevant sections** - Focus on what you need for your specific task
4. **Ask for clarification** - If anything is unclear or seems outdated

### When Adding New Dependencies

1. **Check Tessl Spec Registry** first:
   ```bash
   tessl search <dependency-name>
   ```

2. **Install documentation** if available:
   ```bash
   tessl install <dependency-name>
   ```

3. **Update this KNOWLEDGE.md** with:
   - Package name and version
   - Purpose/reason for adding
   - Installation command

4. **Test compatibility** with existing dependencies

---

## Project Structure Reference

```
warpped/
├── KNOWLEDGE.md          # ← YOU ARE HERE
├── spec.md              # Main specification
├── README.md            # Setup and running instructions
│
├── backend/
│   ├── src/
│   │   ├── config/      # Configuration files
│   │   ├── services/    # Business logic
│   │   ├── controllers/ # Request handlers
│   │   ├── routes/      # API endpoints
│   │   └── types/       # TypeScript interfaces
│   ├── package.json     # Backend dependencies
│   ├── tsconfig.json    # TypeScript config
│   └── .env             # Environment variables (DO NOT COMMIT)
│
└── frontend/
    ├── src/
    │   ├── components/  # Reusable UI components
    │   ├── pages/       # Main views
    │   ├── services/    # API calls
    │   └── store/       # State management
    ├── package.json     # Frontend dependencies
    ├── tsconfig.json    # TypeScript config
    ├── vite.config.ts   # Vite configuration
    └── tailwind.config.js # Tailwind configuration
```

---

## Environment Setup

### Required Environment Variables

#### Backend `.env` file:
```env
STEAM_API_KEY=your_steam_api_key_here
REDIS_URL=redis://localhost:6379
REDIS_PASSWORD=your_redis_password
PORT=3001
CORS_ORIGIN=http://localhost:5173
NODE_ENV=development
```

### How to Get Steam API Key
1. Visit: https://steamcommunity.com/dev/apikey
2. Sign in with Steam account
3. Register for API key (free)
4. Copy key to `.env` file

### Redis Setup Options

#### Option 1: Local Redis (Windows)
```powershell
# Using Windows Subsystem for Linux (WSL)
wsl --install
wsl
sudo apt-get update
sudo apt-get install redis-server
redis-server
```

#### Option 2: Redis Cloud (Recommended for beginners)
1. Sign up at https://redis.com/try-free/
2. Create free database
3. Copy connection URL to `.env`

#### Option 3: Docker
```powershell
docker run -d -p 6379:6379 redis:7.2.0
```

---

## Steam Web API Documentation

### API Endpoints Used
All endpoints require `?key=STEAM_API_KEY` parameter.

1. **GetPlayerSummaries**
   - URL: `http://api.steampowered.com/ISteamUser/GetPlayerSummaries/v0002/`
   - Params: `steamids` (comma-separated)
   - Returns: Profile info

2. **GetOwnedGames**
   - URL: `http://api.steampowered.com/IPlayerService/GetOwnedGames/v0001/`
   - Params: `steamid`, `include_appinfo=1`, `include_played_free_games=1`
   - Returns: Game library with playtime

3. **GetRecentlyPlayedGames**
   - URL: `http://api.steampowered.com/IPlayerService/GetRecentlyPlayedGames/v0001/`
   - Params: `steamid`, `count=5`
   - Returns: Recently played games

4. **GetPlayerAchievements**
   - URL: `http://api.steampowered.com/ISteamUserStats/GetPlayerAchievements/v0001/`
   - Params: `steamid`, `appid`
   - Returns: Achievement data for specific game

5. **GetSchemaForGame**
   - URL: `http://api.steampowered.com/ISteamUserStats/GetSchemaForGame/v2/`
   - Params: `appid`
   - Returns: Achievement schema/definitions

6. **GetGlobalAchievementPercentagesForApp**
   - URL: `http://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v0002/`
   - Params: `gameid`
   - Returns: Global completion rates

### Rate Limits
- **100,000 calls per day** per API key
- Implement caching to stay under limits
- Cache user data for 1 hour
- Cache achievement schemas for 24 hours

---

## Code Standards

### TypeScript Configuration
- **Strict mode**: ALWAYS enabled
- **No implicit any**: Enforce proper typing
- **Null checks**: Enable strict null checks

### File Naming Conventions
- Components: `PascalCase.tsx` (e.g., `GameStats.tsx`)
- Services: `camelCase.service.ts` (e.g., `steamAPI.service.ts`)
- Types: `camelCase.types.ts` (e.g., `steam.types.ts`)
- Utilities: `camelCase.util.ts` (e.g., `cache.util.ts`)

### Code Style
- **Linting**: ESLint with strict rules
- **Formatting**: Prettier with consistent config
- **Comments**: Document complex logic
- **Error handling**: Try-catch blocks with meaningful errors

---

## Testing Strategy

### What to Test
1. Steam API integration (mock API responses)
2. Achievement calculation logic
3. Comparison algorithms
4. Caching functionality
5. Error handling for edge cases

### Testing Tools (Optional)
- **Jest**: Unit testing
- **Supertest**: API endpoint testing
- **React Testing Library**: Component testing

---

## Deployment Checklist

### Before Deploying
- [ ] All environment variables configured
- [ ] Redis connection tested
- [ ] Steam API key valid and working
- [ ] CORS configured for production domain
- [ ] Error handling tested
- [ ] Rate limiting implemented
- [ ] TypeScript compiles without errors
- [ ] Build process successful

### Recommended Platforms
- **Backend**: Render, Railway, Heroku
- **Frontend**: Vercel, Netlify
- **Redis**: Redis Cloud, Upstash

---

## Common Issues & Solutions

### Issue: Steam API Rate Limit
**Solution**: Implement aggressive caching with Redis, cache for 1 hour minimum

### Issue: Private Steam Profile
**Solution**: Return 403 error with message "Profile must be public"

### Issue: Game Without Achievements
**Solution**: Skip achievement calculation, show N/A in UI

### Issue: Redis Connection Failed
**Solution**: Check REDIS_URL in .env, ensure Redis server is running

### Issue: CORS Error
**Solution**: Verify CORS_ORIGIN in backend .env matches frontend URL

---

## Update History

### Initial Version - November 3, 2025
- Created knowledge index
- Documented all dependencies with exact versions
- Added Steam API documentation
- Defined code standards and project structure

---

## Notes for AI Agents

### Task Workflow
1. **READ** spec.md for feature requirements
2. **REVIEW** KNOWLEDGE.md for dependencies and standards
3. **FOCUS** on relevant sections (don't read everything)
4. **ASK** for clarification if something is unclear
5. **FOLLOW** exact dependency versions specified
6. **UPDATE** this file if adding new dependencies

### When in Doubt
- Check spec.md for feature goals
- Check KNOWLEDGE.md for technical requirements
- Ask the user before making assumptions
- Don't upgrade dependency versions without permission

### Version Conflicts
If you discover:
- A dependency version conflict
- A more recent stable version
- A security vulnerability in specified version

**ACTION**: Inform the user and wait for guidance before changing versions.

---

**Last Updated**: November 3, 2025
