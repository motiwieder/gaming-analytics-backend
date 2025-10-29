import { Router } from 'express';
import { KillController } from '../controllers/kills';
const router = Router();

/**
 * GET /api/kills/top/:limit
 * Get the top killers
 */
router.get('/top/:limit', KillController.getTopKillers);

export default router;

