import { Router } from 'express';
import * as reviewController from '../controllers/reviewController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { adminMiddleware } from '../middleware/adminMiddleware.js';

const router = Router();

router.get('/technician/:techId', async (req, res, next) => {
  try {
    await reviewController.getByTech(req, res);
  } catch (err) {
    next(err);
  }
});

router.post('/technician/:techId', authMiddleware, async (req, res, next) => {
  try {
    await reviewController.create(req, res);
  } catch (err) {
    next(err);
  }
});

router.put('/:id', adminMiddleware, async (req, res, next) => {
  try {
    await reviewController.update(req, res);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', adminMiddleware, async (req, res, next) => {
  try {
    await reviewController.remove(req, res);
  } catch (err) {
    next(err);
  }
});

export default router;
