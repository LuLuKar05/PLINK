import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import { config } from './config/steam.config';
import { getRedisClient, closeRedisConnection } from './config/redis.config';
import apiRoutes from './routes/api.routes';

const app: Express = express();

// Middleware
app.use(cors({
  origin: config.corsOrigin,
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use((req: Request, _res: Response, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// API Routes
app.use('/api', apiRoutes);

// Root endpoint
app.get('/', (_req: Request, res: Response) => {
  res.json({
    message: 'Steam Wrapped API',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      wrapped: '/api/wrapped/:steamId',
      compare: '/api/compare (POST)',
    },
  });
});

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Error handler
app.use((err: any, _req: Request, res: Response, _next: any) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Initialize server
const startServer = async () => {
  try {
    // Test Redis connection (optional for demo mode)
    try {
      const redis = getRedisClient();
      if (redis && typeof redis.ping === 'function') {
        await redis.ping();
        console.log('✅ Redis connection verified');
      }
    } catch (redisError) {
      console.warn('⚠️  Redis not available, running without cache');
    }

    // Check Steam API key
    if (!config.steamApiKey) {
      console.warn('⚠️  Warning: STEAM_API_KEY not configured');
    } else {
      console.log('✅ Steam API key configured');
    }

    // Start listening
    app.listen(config.port, () => {
      console.log(`🚀 Server running on port ${config.port}`);
      console.log(`📍 Environment: ${config.nodeEnv}`);
      console.log(`🌐 CORS origin: ${config.corsOrigin}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Shutting down gracefully...');
  await closeRedisConnection();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n🛑 Shutting down gracefully...');
  await closeRedisConnection();
  process.exit(0);
});

startServer();
