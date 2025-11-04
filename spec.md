# Steam Wrapped - Project Specification

## Project Vision
Create a "Spotify Wrapped" style experience for Steam gamers, showing personalized year-end statistics including playtime, spending, achievements, and comparisons with friends.

---

## Core Features

### 1. Personal Wrapped Summary
**What it does:** Generate a personalized gaming report for any Steam user

**Key Metrics to Display:**
- Total gaming hours (all-time and this year)
- Top 5 most played games with hours
- Total games owned vs. played
- Estimated money spent on games
- Gaming streak and peak activity times
- Average daily playtime

**User Experience:**
- Enter Steam ID or profile URL
- Animated loading screen
- Swipeable card-based results
- Share to social media
- Download as image

---

### 2. Achievement Tracking & Showcase
**What it does:** Analyze achievement progress across all games

**Achievement Statistics:**
- Total achievements unlocked (all-time and this year)
- Overall completion percentage
- Rarest achievements earned (with global unlock rates)
- Perfect games (100% completion)
- Achievement hunting efficiency

**Rarity Tiers:**
- Ultra-Rare: <1% global unlock (Red highlight)
- Very Rare: 1-5% (Purple)
- Rare: 5-15% (Blue)
- Uncommon: 15-50% (Green)
- Common: >50% (Gray)

**Special Badges:**
Users earn badges based on achievements:
- "Completionist" - 10+ perfect games
- "Rare Hunter" - 50+ ultra-rare achievements
- "Achievement Master" - 1000+ total achievements
- "Speed Runner" - Complete games quickly
- "Collector" - 500+ games with achievements

---

### 3. User Comparison
**What it does:** Compare gaming stats between 2-5 friends

**Comparison Categories:**
- Total playtime (who played most?)
- Achievement count and completion rate
- Rarity score (who has rarest achievements?)
- Estimated spending
- Perfect games count
- Common games analysis (head-to-head in shared games)

**Display Features:**
- Side-by-side stat cards
- Interactive comparison charts
- Winner badges for each category
- Shareable comparison results
- "Who wins overall?" summary

---

## Technology Requirements

### Backend Stack
- **Node.js v20.10.0** - Runtime environment
- **Express v4.18.2** - Web framework
- **TypeScript v5.3.3** - Type safety
- **Redis v7.2.0** - Caching layer (required for performance)
- **axios v1.6.2** - Steam API requests

### Frontend Stack
- **React v18.2.0** - UI framework
- **Vite v5.0.8** - Build tool (fast development)
- **TypeScript v5.3.3** - Type safety
- **Tailwind CSS v3.4.0** - Styling
- **Chart.js v4.4.1** - Data visualization
- **React Router v6.21.1** - Navigation
- **Zustand v4.4.7** - State management (for comparisons)

### Why These Versions?
- All are latest stable versions as of November 2024
- LTS versions where applicable
- No known security vulnerabilities
- Well-documented and community-supported

---

## Steam Web API Usage

### Required API Endpoints
1. **GetPlayerSummaries** - Basic profile info
2. **GetOwnedGames** - Game library with playtime
3. **GetRecentlyPlayedGames** - Recent activity
4. **GetPlayerAchievements** - Achievement data per game
5. **GetSchemaForGame** - Achievement definitions
6. **GetGlobalAchievementPercentagesForApp** - Rarity data

### API Key Setup
- Get key from: https://steamcommunity.com/dev/apikey
- Store in `.env` file (never commit to Git)
- Implement rate limiting (100k calls/day limit)
- Use Redis caching to minimize API calls

### Caching Strategy
- User profile data: Cache for 1 hour
- Achievement schemas: Cache for 24 hours
- Comparison results: Cache for 30 minutes
- Goal: >80% cache hit rate

---

## Project Structure

```
warpped/
├── backend/
│   ├── src/
│   │   ├── config/         # API and Redis configuration
│   │   ├── services/       # Business logic (Steam API, stats, achievements)
│   │   ├── controllers/    # Request handlers
│   │   ├── routes/         # API endpoints
│   │   └── types/          # TypeScript interfaces
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Main views (Home, Wrapped, Compare)
│   │   ├── services/       # API calls
│   │   └── store/          # State management
│   └── package.json
│
├── spec.md                 # This file
└── README.md              # Setup instructions
```

---

## API Endpoints to Build

### GET /api/wrapped/:steamId
Returns complete wrapped data for a user
- Profile info
- Gaming statistics
- Top games
- Achievement summary
- Spending estimate
- Earned badges

### GET /api/achievements/:steamId/:appId
Returns detailed achievements for a specific game
- All achievements (locked/unlocked)
- Global unlock percentages
- Completion stats

### POST /api/compare
Compare 2-5 users
- Request body: `{ steamIds: string[] }`
- Returns side-by-side comparison
- Highlights winners in each category
- Shows common games

### GET /api/compare/:comparisonId
Retrieve cached comparison by ID

---

## UI/UX Requirements

### Design Theme
- **Dark mode** (Steam aesthetic)
- **Colors:** Navy blues (#1b2838, #2a475e) with bright blue accents (#66c0f4)
- **Achievement colors:** Gold, Silver, Bronze, Rare (Purple), Ultra-Rare (Red)
- **Smooth animations** throughout (0.3s transitions)
- **Mobile-responsive** (mobile-first approach)

### Key Pages
1. **Landing Page**
   - Steam ID input
   - "Generate My Wrapped" button
   - "Compare with Friends" option

2. **Wrapped Results**
   - Animated card reveals
   - Swipe/scroll through sections
   - Share and download buttons

3. **Achievement Showcase**
   - Rarest achievements highlighted
   - Perfect games gallery
   - Badge collection display

4. **Comparison View**
   - Multi-user input (2-5 users)
   - Side-by-side stats
   - Interactive charts
   - Winner highlights

---

## Performance Goals
- Initial page load: <2 seconds
- API response time: <5 seconds
- Achievement fetch: <3 seconds per game
- Comparison generation: <10 seconds (5 users)
- Smooth 60fps animations
- Redis cache hit rate: >80%

---

## Security & Privacy

### Data Protection
- No permanent data storage
- Temporary caching only (1 hour max)
- Public profiles only (private profiles rejected)
- No authentication required
- No personal data collected

### Rate Limiting
- 100 requests/hour per IP
- 20 requests/hour per Steam ID
- 10 comparisons/hour per IP

---

## Known Limitations
1. Only works with **public** Steam profiles
2. Price estimates may vary (regional differences)
3. Not all games have achievement support
4. Steam API rate limits apply
5. Maximum 5 users in comparison
6. Achievement data depends on game developer implementation

---

## Development Phases

### Phase 1: Backend Foundation
- Set up Express server
- Connect to Steam API
- Implement caching with Redis
- Create basic wrapped endpoint

### Phase 2: Achievement System
- Fetch achievement data
- Calculate rarity scores
- Implement badge system
- Add achievement endpoint

### Phase 3: Comparison Feature
- Multi-user data fetching
- Comparison logic
- Common games analysis
- Comparison endpoint

### Phase 4: Frontend Core
- Create React app with Vite
- Build wrapped card components
- Implement animations
- Add routing

### Phase 5: Achievement UI
- Achievement showcase page
- Rarity indicators
- Badge display
- Perfect games grid

### Phase 6: Comparison UI
- Multi-user input
- Comparison charts
- Winner badges
- Share functionality

### Phase 7: Polish & Deploy
- Testing with real profiles
- Performance optimization
- Error handling
- Documentation
- Deployment

---

## Success Criteria

### Must Have
✅ Generate wrapped for any public Steam profile  
✅ Show accurate playtime and game stats  
✅ Display achievement progress and rarity  
✅ Compare 2-5 users side-by-side  
✅ Smooth, animated UI  
✅ Share and download functionality  

### Nice to Have
- Year-over-year comparisons
- Game genre analysis
- Friend auto-detection
- Leaderboards
- Mobile app

---

## Environment Variables

```
# Backend (.env)
STEAM_API_KEY=your_key_here
REDIS_URL=redis://localhost:6379
PORT=3001
CORS_ORIGIN=http://localhost:5173
NODE_ENV=development
```

---

## Quick Start Guide for AI Agents

1. **Start with backend**: Create Express server, connect to Steam API, test endpoints
2. **Add Redis**: Implement caching layer for performance
3. **Build achievement logic**: Fetch and calculate achievement stats
4. **Create comparison system**: Multi-user data fetching and analysis
5. **Frontend foundation**: React app with basic routing and components
6. **Integrate**: Connect frontend to backend APIs
7. **Polish**: Add animations, error handling, loading states
8. **Test**: Use real Steam profiles to verify accuracy
9. **Document**: Write clear README with setup instructions

**Remember:** 
- Use TypeScript strict mode everywhere
- Handle errors gracefully with user-friendly messages
- Cache aggressively to avoid Steam API rate limits
- Validate all Steam IDs before making API calls
- Test with both populated and sparse profiles
