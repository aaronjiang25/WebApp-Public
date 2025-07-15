import { Router } from 'express';
import { searchGames } from '../controllers/GameController.js';

const router = Router();

router.get('/search', searchGames);

export default router;