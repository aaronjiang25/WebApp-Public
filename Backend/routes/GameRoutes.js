import { Router } from 'express';
import { getRecommendations, searchGames } from '../controllers/GameController.js';

const router = Router();

router.get('/search', searchGames);
router.get('/recommendations', getRecommendations)
export default router;