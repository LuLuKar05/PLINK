import { Router } from 'express';
import { wrappedController } from '../controllers/wrapped.controller';
import { getDemoWrapped, getDemoComparison } from '../controllers/demo.controller';

const router = Router();

// Health check
router.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Demo endpoints (no API key needed)
router.get('/demo/wrapped', getDemoWrapped);
router.get('/demo/wrapped/:steamId', getDemoWrapped);
router.get('/demo/compare', getDemoComparison);

// Get wrapped data for a user
router.get('/wrapped/:steamId', (req, res) => wrappedController.getWrappedData(req, res));

// Compare multiple users
router.post('/compare', (req, res) => wrappedController.compareUsers(req, res));

export default router;
