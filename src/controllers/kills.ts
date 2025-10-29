import { Request, Response } from 'express';
import { getTopKillers } from '../services/killes/kill';

export class KillController {
  /**
   * Controller: Handle GET request for top killers
   * GET /api/kills/top/:limit
   */
  static async getTopKillers(req: Request, res: Response) {
    try {
      const limit = parseInt(req.params.limit);

      // Validation
      if (isNaN(limit) || limit <= 0) {
        return res.status(400).json({
          success: false,
          error: {
            message: 'Invalid limit. Must be a positive number.',
            status: 'BAD_REQUEST'
          }
        });
      }

      // Get top killers from service
      const result = await getTopKillers(limit);

      // Return success response
      return res.status(200).json({
        success: true,
        data: result
      });

    } catch (error) {
      console.error('❌ Error in getTopKillers:', error);
      
      return res.status(500).json({
        success: false,
        error: {
          message: 'Internal server error while fetching top killers',
          status: 'INTERNAL_SERVER_ERROR'
        }
      });
    }
  }
}
