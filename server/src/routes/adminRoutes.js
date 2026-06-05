import { Router } from 'express';
import * as adminController from '../controllers/adminController.js';
import { adminMiddleware } from '../middleware/adminMiddleware.js';

const router = Router();

router.get('/listings', adminMiddleware, async (req, res, next) => {
  try {
    await adminController.getListingsByStatus(req, res);
  } catch (err) {
    next(err);
  }
});

router.patch('/listings/:id/status', adminMiddleware, async (req, res, next) => {
  try {
    await adminController.updateListingStatus(req, res);
  } catch (err) {
    next(err);
  }
});

router.get('/reviews', adminMiddleware, async (req, res, next) => {
  try {
    await adminController.getAllReviews(req, res);
  } catch (err) {
    next(err);
  }
});

router.get('/stats', adminMiddleware, async (req, res, next) => {
  try {
    await adminController.getStats(req, res);
  } catch (err) {
    next(err);
  }
});

export default router;
