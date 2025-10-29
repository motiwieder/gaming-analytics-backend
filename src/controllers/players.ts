import { Request, Response } from 'express';
import { getActivePlayersCount } from '../services/players/player';

export class PlayerController {
  /**
   * Controller: Handle GET request for number of active players
   * GET /api/players/count
   */
  static async getActivePlayersCount(req: Request, res: Response) {
    try {
      // Get active players count from service
      const count = await getActivePlayersCount();

      // Return success response
      return res.status(200).json({
        success: true,
        data: {
          activePlayers: count
        }
      });

    } catch (error) {
      console.error('❌ Error in getActivePlayersCount:', error);
      
      return res.status(500).json({
        success: false,
        error: {
          message: 'Internal server error while fetching active players count',
          status: 'INTERNAL_SERVER_ERROR'
        }
      });
    }
  }
}