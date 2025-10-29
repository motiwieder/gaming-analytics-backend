import { Router } from 'express';
import { PlayerController } from '../controllers/Players';

const router = Router();

/**
 * GET /api/players/count
 * Get the number of currently active players
 */
router.get('/count', PlayerController.getActivePlayersCount);

export default router;

