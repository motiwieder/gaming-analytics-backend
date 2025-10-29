import { Request, Response } from 'express';
import { getPlayerTotalPurchases } from '../services/orders/order';
import { playerExists } from '../services/players/player';

export class OrderController {
  /**
   * Controller: Handle GET request for player's total purchase amount
   * GET /api/orders/player/:playerId
   */
  static async getPlayerTotalPurchases(req: Request, res: Response) {
    try {
      const playerId = parseInt(req.params.playerId);

      // Validation
      if (isNaN(playerId) || playerId <= 0) {
        return res.status(400).json({
          success: false,
          error: {
            message: 'Invalid player ID. Must be a positive number.',
            status: 'BAD_REQUEST'
          }
        });
      }

      // Check if player exists
      const exists = await playerExists(playerId);
      
      if (!exists) {
        return res.status(404).json({
          success: false,
          error: {
            message: `Player with ID ${playerId} not found`,
            status: 'NOT_FOUND'
          }
        });
      }

      // Get total purchases from service
      const result = await getPlayerTotalPurchases(playerId);

      // Return success response
      return res.status(200).json({
        success: true,
        data: result
      });

    } catch (error) {
      console.error('❌ Error in getPlayerTotalPurchases:', error);
      
      return res.status(500).json({
        success: false,
        error: {
          message: 'Internal server error while fetching player purchases',
          status: 'INTERNAL_SERVER_ERROR'
        }
      });
    }
  }
}
