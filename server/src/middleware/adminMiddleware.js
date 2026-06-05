import { authMiddleware } from './authMiddleware.js';

export function adminMiddleware(req, res, next) {
  authMiddleware(req, res, () => {
    if (req.user && req.user.role === 'admin') {
      return next();
    }
    return res.status(403).json({ success: false, error: 'Admin access required', statusCode: 403 });
  });
}
