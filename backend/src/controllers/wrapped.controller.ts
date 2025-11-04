import { Request, Response } from 'express';
import { playerDataService } from '../services/playerData.service';
import { comparisonService } from '../services/comparison.service';

export class WrappedController {
  async getWrappedData(req: Request, res: Response): Promise<void> {
    try {
      const { steamId } = req.params;

      if (!steamId) {
        res.status(400).json({ error: 'Steam ID is required' });
        return;
      }

      const wrappedData = await playerDataService.getWrappedData(steamId);
      res.json(wrappedData);
    } catch (error: any) {
      console.error('Error getting wrapped data:', error);
      
      if (error.message?.includes('private')) {
        res.status(403).json({ error: 'Profile must be public to generate wrapped data' });
      } else if (error.message?.includes('not found')) {
        res.status(404).json({ error: 'Steam user not found' });
      } else {
        res.status(500).json({ error: 'Failed to generate wrapped data' });
      }
    }
  }

  async compareUsers(req: Request, res: Response): Promise<void> {
    try {
      const { steamIds } = req.body;

      if (!steamIds || !Array.isArray(steamIds)) {
        res.status(400).json({ error: 'steamIds array is required' });
        return;
      }

      if (steamIds.length < 2 || steamIds.length > 5) {
        res.status(400).json({ error: 'Comparison requires 2-5 Steam IDs' });
        return;
      }

      const comparisonData = await comparisonService.compareUsers(steamIds);
      res.json(comparisonData);
    } catch (error: any) {
      console.error('Error comparing users:', error);
      res.status(500).json({ error: 'Failed to compare users' });
    }
  }
}

export const wrappedController = new WrappedController();
