import { Router } from 'express';
import * as messageController from '../controllers/messageController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = Router();

// Conversations list (works for both homeowners and technicians)
router.get('/conversations', authMiddleware, async (req, res, next) => {
  try {
    await messageController.getConversations(req, res);
  } catch (err) {
    next(err);
  }
});

// For homeowners: :techId is the technician listing ID
// For technicians: :techId is the homeowner's user ID
router.get('/conversations/:techId', authMiddleware, async (req, res, next) => {
  try {
    await messageController.getMessages(req, res);
  } catch (err) {
    next(err);
  }
});

// Send message (works for both homeowners and technicians)
router.post('/conversations/:techId', authMiddleware, async (req, res, next) => {
  try {
    await messageController.sendMessage(req, res);
  } catch (err) {
    next(err);
  }
});

export default router;
