# Demo & Testing Guide

## Demo Mode 🎮

The application includes a **Demo Mode** that works without requiring a Steam API key. This is perfect for testing and development.

### How to Use Demo Mode

1. Start the application (backend and frontend)
2. Click the **"🎮 Try Demo (No API Key Required)"** button on the home page
3. View sample wrapped data with realistic statistics
4. Click **"👥 Compare with Friends (Demo)"** to see comparison data

### Demo Features

The demo includes:

**Wrapped Stats:**
- Sample gaming statistics (2847 hours played)
- Top 5 games with playtime data
- Achievement tracking and rarity analysis
- Perfect games showcase
- Earned badges
- Estimated spending data

**Comparison Demo:**
- 3 demo users with fake Steam IDs
- **Gaming Compatibility Score** - How well your libraries overlap
- **Common Games Analysis** - Find games you all own
- **Combined Playtime Stats** - See total hours invested by group
- **Group Progress Tracking** - Average completion percentage
- **Game Recommendations** - Sorted by most played together
- **Perfect Match Indicator** - Games everyone actively plays
- **Gaming Tips** - Suggestions based on group progress
- Focus on **collaboration** not competition

### Demo Steam IDs

The demo uses these fake Steam IDs:
- **DemoPlayer1**: `76561197960287930` (2847 hours, 1247 achievements)
- **DemoPlayer2**: `76561197960287931` (1923 hours, 892 achievements)
- **DemoPlayer3**: `76561197960287932` (1456 hours, 654 achievements)

## Test Steam IDs

If you want to test with real Steam data (requires API key), here are some public Steam profiles you can use:

### Public Test Profiles

1. **Gabe Newell (Valve CEO)**
   - Steam ID: `76561197960287930`
   - Profile: `steamcommunity.com/id/gabelogannewell`

2. **Robin Walker (Valve Developer)**
   - Steam ID: `76561197960435530`
   - Profile: `steamcommunity.com/profiles/76561197960435530`

3. **Your Own Profile**
   - Find your Steam ID at: https://steamid.io/
   - Make sure your profile is set to **Public**

### How to Make Your Profile Public

1. Log in to Steam
2. Go to your Profile → Edit Profile
3. Click on "Privacy Settings"
4. Set "My profile" to **Public**
5. Set "Game details" to **Public**

## API Endpoints for Testing

### Demo Endpoints (No API Key Required)

```
GET /api/demo/wrapped           # Get demo wrapped data
GET /api/demo/wrapped/:steamId  # Get demo wrapped for specific ID
POST /api/demo/compare          # Get demo comparison data (3 users)
```

### Real Endpoints (Requires API Key)

```
GET /api/wrapped/:steamId       # Get real wrapped data
POST /api/compare               # Compare multiple Steam IDs
GET /api/health                 # Check API status
```

## Testing Comparison Feature

### Demo Comparison (Recommended)

1. Click **"🎮 Try Demo"** on the home page
2. View your demo wrapped stats
3. Click **"🤝 Find Games to Play Together"** button
4. See which games you all own and can play together

Features shown in demo comparison:
- **Gaming Compatibility**: Library overlap percentage and compatibility score
- **Common Games List**: All 23 games you collectively own, sorted by combined playtime
- **Group Investment**: Total hours your squad has put into each game
- **Individual Progress**: Each player's time and achievement completion per game
- **Perfect Match**: Games where everyone is actively playing
- **Smart Recommendations**: Suggestions based on group progress
- **Gaming Tips**: Contextual advice (e.g., "lots of content left to explore together!")
- **Quick Picks**: Top 4 games to play tonight with group stats

**The focus is collaboration, not competition!** Find games to enjoy together. 🤝

### Real Comparison

To test with real profiles:

1. Click "Compare with Friends"
2. Add 2-5 Steam IDs (use public profiles from above)
3. Click "Compare Users"

Example Steam IDs for testing:
- `76561197960287930` (Gabe Newell)
- `76561197960435530` (Robin Walker)
- Your own Steam ID

## Running the Application

### Backend (Terminal 1)
```powershell
cd backend
npm run dev
```
Server runs on: http://localhost:3001

### Frontend (Terminal 2)
```powershell
cd frontend
npm run dev
```
App runs on: http://localhost:5173

## Demo Mode vs Real Mode

| Feature | Demo Mode | Real Mode |
|---------|-----------|-----------|
| API Key Required | ❌ No | ✅ Yes |
| Real Steam Data | ❌ No | ✅ Yes |
| Achievements | ✅ Sample | ✅ Real |
| Comparisons | ✅ Sample | ✅ Real |
| Perfect for Testing | ✅ Yes | ⚠️ Rate Limited |

## Troubleshooting

### Demo Not Loading
- Check backend is running on port 3001
- Check browser console for errors
- Verify `/api/demo/wrapped` endpoint responds

### Real Mode Not Working
1. **"Profile must be public"** → Set Steam profile to Public
2. **"Invalid API key"** → Check STEAM_API_KEY in backend/.env
3. **Rate limit exceeded** → Wait an hour or use demo mode

## Sample Data in Demo

The demo includes realistic data for:
- **156 total games**
- **2,847 hours played**
- **1,247 achievements unlocked**
- **$1,847 estimated spending**
- **3 perfect games**
- **5 earned badges**

This gives you a complete view of all app features without needing a Steam API key!

## Next Steps

After testing the demo:
1. Get your Steam API key from https://steamcommunity.com/dev/apikey
2. Add it to `backend/.env`
3. Try with your own Steam ID
4. Compare with friends!

---

**Tip:** Use demo mode for development and testing. Switch to real mode when you have an API key and want actual data.
