import { Router } from 'express';
import * as categoryController from '../controllers/categoryController.js';
import { adminMiddleware } from '../middleware/adminMiddleware.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    await categoryController.getAll(req, res);
  } catch (err) {
    next(err);
  }
});

router.post('/', adminMiddleware, async (req, res, next) => {
  try {
    await categoryController.create(req, res);
  } catch (err) {
    next(err);
  }
});

router.put('/:id', adminMiddleware, async (req, res, next) => {
  try {
    await categoryController.update(req, res);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', adminMiddleware, async (req, res, next) => {
  try {
    await categoryController.remove(req, res);
  } catch (err) {
    next(err);
  }
});

export default router;
