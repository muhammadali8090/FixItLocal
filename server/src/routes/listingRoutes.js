import { Router } from 'express';
import * as listingController from '../controllers/listingController.js';
import { adminMiddleware } from '../middleware/adminMiddleware.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { technicianMiddleware } from '../middleware/technicianMiddleware.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    await listingController.getAll(req, res);
  } catch (err) {
    next(err);
  }
});

// Auth-protected: get the current user's listing (must come before /:id)
router.get('/mine', authMiddleware, async (req, res, next) => {
  try {
    await listingController.getMyListing(req, res);
  } catch (err) {
    next(err);
  }
});

// Auth-protected (technician): create own listing
router.post('/my', authMiddleware, technicianMiddleware, async (req, res, next) => {
  try {
    await listingController.createMyListing(req, res);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    await listingController.getById(req, res);
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    await listingController.create(req, res);
  } catch (err) {
    next(err);
  }
});

// Auth-protected (technician): claim a listing
router.post('/:id/claim', authMiddleware, technicianMiddleware, async (req, res, next) => {
  try {
    await listingController.claimListing(req, res);
  } catch (err) {
    next(err);
  }
});

// Auth-protected (technician): update own listing
router.patch('/:id', authMiddleware, technicianMiddleware, async (req, res, next) => {
  try {
    await listingController.update(req, res);
  } catch (err) {
    next(err);
  }
});

router.put('/:id', adminMiddleware, async (req, res, next) => {
  try {
    await listingController.update(req, res);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', adminMiddleware, async (req, res, next) => {
  try {
    await listingController.remove(req, res);
  } catch (err) {
    next(err);
  }
});

export default router;
