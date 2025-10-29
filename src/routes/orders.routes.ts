import { Router } from 'express';
import { OrderController } from '../controllers/orders';

const router = Router();

/**
 * GET /api/orders/player/:playerId
 * Get the total amount of purchases for a specific player
 */
router.get('/player/:playerId', OrderController.getPlayerTotalPurchases);

export default router;

